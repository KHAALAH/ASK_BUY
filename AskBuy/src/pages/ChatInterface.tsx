import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { VoiceAssistant } from '../components/VoiceAssistant';
import { getCombinedProducts } from '../utils/productUtils';
import type { Product } from '../data/mockProducts';
import { parseQuery } from '../utils/searchUtils';

interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  products?: Product[];
  isTyping?: boolean;
}

export const ChatInterface: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([{
    id: 'intro', sender: 'ai', text: 'Hello! I am your AskBuy Intelligence Assistant. What can I help you find today?'
  }]);
  const [input, setInput] = useState('');
  const [isPredicting, setIsPredicting] = useState(false);
  const endOfMessagesRef = useRef<HTMLDivElement>(null);

  const handleTranscription = React.useCallback((text: string) => {
    setInput(text);
  }, []);

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage: ChatMessage = { id: Date.now().toString(), sender: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsPredicting(true);

    const aiMessageId = 'ai-' + Date.now();
    
    // Add an initial empty AI message that will be filled by the stream
    setMessages(prev => [...prev, { id: aiMessageId, sender: 'ai', text: '', isTyping: true }]);

    try {
      const response = await fetch('http://localhost:5000/api/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: input })
      });

      if (!response.ok) throw new Error("Network error");
      
      const reader = response.body?.getReader();
      if (!reader) throw new Error("No reader");

      const decoder = new TextDecoder();
      let fullContent = '';
      let filterText = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split('\n');

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const dataStr = line.slice(6);
            if (dataStr === '[DONE]') break;

            try {
              const data = JSON.parse(dataStr);
              if (data.error) throw new Error(data.error);

              const content = data.content || '';
              fullContent += content;

              // Parse the "MESSAGE: ... FILTERS: ..." format
              let displayMessage = fullContent;
              if (fullContent.includes('FILTERS:')) {
                const parts = fullContent.split('FILTERS:');
                displayMessage = parts[0].replace('MESSAGE:', '').trim();
                filterText = parts[1].trim();
              } else if (fullContent.includes('MESSAGE:')) {
                displayMessage = fullContent.replace('MESSAGE:', '').trim();
              }

              setMessages(prev => prev.map(m => 
                m.id === aiMessageId ? { ...m, text: displayMessage } : m
              ));

            } catch (e) {
              console.error("Parse error", e);
            }
          }
        }
      }

      // Final step: process filters if any
      if (filterText) {
        try {
          const filters = JSON.parse(filterText);
          const { keywords, category, maxPrice, color, sort } = filters;

          let filtered = getCombinedProducts();
          if (maxPrice) filtered = filtered.filter(p => p.price <= maxPrice);
          if (category) filtered = filtered.filter(p => p.category.toLowerCase().includes(category.toLowerCase()));
          if (color) {
            filtered = filtered.filter(p => 
              p.name.toLowerCase().includes(color.toLowerCase()) || 
              p.description.toLowerCase().includes(color.toLowerCase())
            );
          }
          if (keywords && keywords.length > 0) {
            filtered = filtered.filter(p => {
                const textToSearch = `${p.name} ${p.description} ${p.category}`.toLowerCase();
                return keywords.some((kw: string) => textToSearch.includes(kw.toLowerCase()));
            });
          }
          if (sort === 'cheap') filtered.sort((a, b) => a.price - b.price);
          else if (sort === 'expensive') filtered.sort((a, b) => b.price - a.price);

          setMessages(prev => prev.map(m => 
            m.id === aiMessageId ? { ...m, products: filtered, isTyping: false } : m
          ));
        } catch (e) {
          console.error("Filter parse error", e);
          setMessages(prev => prev.map(m => 
            m.id === aiMessageId ? { ...m, isTyping: false } : m
          ));
        }
      } else {
        setMessages(prev => prev.map(m => 
          m.id === aiMessageId ? { ...m, isTyping: false } : m
        ));
      }

    } catch (err) {
      console.warn("Backend unavailable, synthesizing local intelligence.");
      
      const { keywords, maxPrice, sortType } = parseQuery(input);
      let filtered = getCombinedProducts().filter((p) => {
        if (p.price > maxPrice) return false;
        if (keywords) {
          const match = 
            p.name.toLowerCase().includes(keywords) ||
            p.category.toLowerCase().includes(keywords) ||
            p.description.toLowerCase().includes(keywords);
          if (!match) return false;
        }
        return true;
      });
      
      if (sortType === 'cheap') filtered.sort((a, b) => a.price - b.price);
      else if (sortType === 'expensive') filtered.sort((a, b) => b.price - a.price);

      setMessages(prev => prev.map(m => 
        m.id === aiMessageId ? { 
          ...m, 
          text: `I've analyzed our local catalogue for "${input}". Here are the best matches I found in our inventory.`,
          products: filtered,
          isTyping: false 
        } : m
      ));
    } finally {
      setIsPredicting(false);
    }
  };

  return (
    <div className="h-screen w-full bg-background flex flex-col font-body-md overflow-hidden relative pt-20">
      
      {/* Premium Header */}
      <header className="relative z-20 flex items-center justify-between px-8 py-5 border-b border-outline-variant/10 bg-white/70 backdrop-blur-2xl">
        <div className="flex items-center gap-4">
          <Link to="/" className="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface-variant hover:text-primary transition-all mr-2">
            <span className="material-symbols-outlined font-bold text-xl">arrow_back</span>
          </Link>
          <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shadow-sm">
            <span className="material-symbols-outlined font-bold">query_stats</span>
          </div>
          <div>
            <h1 className="font-h2 text-xl font-black text-on-surface tracking-tighter">AskBuy Intelligence</h1>
            <div className="flex items-center gap-2">
               <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
               <span className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest opacity-60">Engine: Active</span>
            </div>
          </div>
        </div>
      </header>

      {/* Chat Area */}
      <main className="flex-1 overflow-y-auto p-6 md:p-10 relative z-10 scrollbar-hide">
        <div className="max-w-5xl mx-auto flex flex-col gap-10 pb-32">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'} animate-in fade-in slide-in-from-bottom-2 duration-500`}>
              
              <div className={`max-w-[85%] md:max-w-[70%] p-6 rounded-[2rem] relative shadow-sm
                ${msg.sender === 'user' 
                  ? 'bg-primary text-on-primary rounded-br-none shadow-xl shadow-primary/10' 
                  : 'bg-white border border-outline-variant/10 rounded-bl-none text-on-surface'}
              `}>
                <p className="leading-relaxed text-sm md:text-base font-medium">
                  {msg.isTyping ? (
                    <span className="flex items-center gap-3 italic opacity-70">
                       <span className="material-symbols-outlined animate-spin text-sm">hub</span>
                       {msg.text}
                    </span>
                  ) : msg.text}
                </p>
              </div>

              {/* AI Product Results View */}
              {msg.products && msg.products.length > 0 && (
                <div className="mt-8 grid grid-cols-2 md:grid-cols-3 gap-6 w-full animate-in fade-in slide-in-from-bottom-5 duration-700 delay-300 fill-mode-both">
                    <div className="col-span-full mb-2">
                        <span className="text-[10px] font-black text-primary uppercase tracking-[0.3em] bg-primary/5 px-4 py-1.5 rounded-full">Top Predictions</span>
                    </div>
                  {msg.products.map(product => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              )}
              
              {msg.products && msg.products.length === 0 && !msg.isTyping && msg.sender === 'ai' && (
                <div className="mt-6 px-8 py-4 bg-red-50 text-red-600 rounded-3xl border border-red-100 text-xs font-black uppercase tracking-widest flex items-center gap-3">
                  <span className="material-symbols-outlined text-lg">error_outline</span>
                  <span>Synthesis error: No matching inventory located.</span>
                </div>
              )}

            </div>
          ))}
          <div ref={endOfMessagesRef} />
        </div>
      </main>

      {/* Input Console */}
      <footer className="relative z-30 p-6 md:p-8 bg-white/80 backdrop-blur-3xl border-t border-outline-variant/10">
        <div className="max-w-4xl mx-auto flex flex-col gap-4">
          <form onSubmit={handleSend} className="relative group flex items-center">
             <div className="absolute left-6 text-on-surface-variant flex items-center transition-colors group-focus-within:text-primary">
               <span className="material-symbols-outlined text-2xl font-bold">bolt</span>
             </div>
             <input
               type="text"
               value={input}
               onChange={e => setInput(e.target.value)}
               placeholder="Chat with your intelligence assistant..."
               className="w-full pl-16 pr-20 py-6 bg-surface-container-low border border-outline-variant/10 focus:border-primary/50 focus:bg-white rounded-full text-on-surface font-semibold focus:outline-none focus:ring-4 focus:ring-primary/5 shadow-inner transition-all duration-300"
               disabled={isPredicting}
             />
             <div className="absolute right-3 flex items-center gap-2">
               <VoiceAssistant 
                 onTranscription={handleTranscription} 
                 isPredicting={isPredicting} 
               />
               <button
                 type="submit"
                 disabled={!input.trim() || isPredicting}
                 className="w-14 h-14 bg-primary text-on-primary rounded-full shadow-lg shadow-primary/20 hover:scale-110 active:scale-90 transition-all flex items-center justify-center disabled:opacity-30 disabled:grayscale"
               >
                 <span className="material-symbols-outlined font-bold">send</span>
               </button>
             </div>
          </form>
          
          <div className="flex flex-wrap justify-center gap-4 opacity-50 hover:opacity-100 transition-opacity">
            <button onClick={() => setInput("Smart outfit ideas for dinner")} className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors">Dinner Style</button>
            <span className="text-outline-variant opacity-30">|</span>
            <button onClick={() => setInput("Gadgets under $50")} className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors">Budget Tech</button>
            <span className="text-outline-variant opacity-30">|</span>
            <button onClick={() => setInput("Home decor minimalist")} className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors">Minimalism</button>
          </div>
        </div>
      </footer>

    </div>
  );
};
