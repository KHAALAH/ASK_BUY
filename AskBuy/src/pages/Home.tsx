import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const suggestions = [
  { icon: 'headphones', label: 'Best wireless earbuds with ANC', gradient: 'from-violet-500/10 to-purple-600/10' },
  { icon: 'laptop_mac', label: 'Laptops under $1,000 for students', gradient: 'from-blue-500/10 to-cyan-600/10' },
  { icon: 'hub', label: 'Smart Home Hub under $200', gradient: 'from-emerald-500/10 to-teal-600/10' },
  { icon: 'smartphone', label: 'Best flagship phones in 2026', gradient: 'from-rose-500/10 to-pink-600/10' },
  { icon: 'sports_esports', label: 'Gaming gear for beginners', gradient: 'from-amber-500/10 to-orange-600/10' },
  { icon: 'chair', label: 'Ergonomic office chairs under $400', gradient: 'from-sky-500/10 to-indigo-600/10' },
];

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good Morning';
  if (hour < 17) return 'Good Afternoon';
  return 'Good Evening';
}

export const Home: React.FC = () => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) navigate(`/chat?q=${encodeURIComponent(query.trim())}`);
  };

  const handleSuggestion = (label: string) => {
    navigate(`/chat?q=${encodeURIComponent(label)}`);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      
      {/* CENTERED MAIN CONTENT */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 pt-12 pb-8 md:pt-16 relative">
        
        {/* VENDOR PORTAL SHORTCUT */}
        <div className="absolute top-0 right-0 p-6 hidden md:block">
          <button 
            onClick={() => navigate('/vendor/dashboard')}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-50 border border-slate-100 text-slate-500 hover:text-primary hover:border-primary/20 hover:bg-primary/5 transition-all font-bold text-xs uppercase tracking-widest shadow-sm"
          >
            <span className="material-symbols-outlined text-sm">storefront</span>
            Vendor Portal
          </button>
        </div>
        
        {/* GLOWING ORB */}
        <div className="relative mb-8 animate-in fade-in zoom-in-90 duration-700">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-violet-400 via-purple-500 to-indigo-600 shadow-[0_0_60px_20px_rgba(139,92,246,0.35)] flex items-center justify-center">
            <span className="material-symbols-outlined text-white text-3xl">shopping_bag</span>
          </div>
          {/* Ping ring */}
          <span className="absolute inset-0 rounded-full bg-purple-400/20 animate-ping"></span>
        </div>

        {/* GREETING */}
        <div className="text-center mb-10 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-800 tracking-tight mb-2">
            {getGreeting()}!
          </h1>
          <p className="text-3xl md:text-4xl font-bold">
            <span className="text-slate-800">What are you </span>
            <span className="bg-gradient-to-r from-violet-600 to-purple-500 bg-clip-text text-transparent">looking for?</span>
          </p>
        </div>

        {/* MAIN INPUT */}
        <div className="w-full max-w-2xl animate-in fade-in zoom-in-95 duration-700 delay-200 mb-10">
          <form
            onSubmit={handleSubmit}
            className="relative bg-white rounded-2xl border border-slate-200 shadow-[0_2px_20px_rgba(0,0,0,0.06)] focus-within:shadow-[0_4px_30px_rgba(139,92,246,0.15)] focus-within:border-purple-300 transition-all duration-300"
          >
            <div className="flex items-start gap-3 p-4">
              <span className="material-symbols-outlined text-purple-400 mt-0.5 shrink-0">auto_awesome</span>
              <textarea
                rows={2}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSubmit(e as unknown as React.FormEvent); }
                }}
                placeholder="Ask AI — e.g. cheap wireless earbuds under $50 with good bass..."
                className="flex-1 bg-transparent resize-none border-none outline-none text-slate-700 placeholder:text-slate-400 text-base leading-relaxed"
              />
            </div>
            <div className="flex items-center justify-between px-4 pb-3 border-t border-slate-100 pt-3">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => navigate('/chat')}
                  className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-purple-600 bg-slate-50 hover:bg-purple-50 px-3 py-1.5 rounded-full transition-colors font-medium"
                >
                  <span className="material-symbols-outlined text-sm">mic</span> Voice
                </button>
                <button
                  type="button"
                  className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-purple-600 bg-slate-50 hover:bg-purple-50 px-3 py-1.5 rounded-full transition-colors font-medium"
                >
                  <span className="material-symbols-outlined text-sm">tune</span> Filters
                </button>
              </div>
              <button
                type="submit"
                disabled={!query.trim()}
                className="w-9 h-9 rounded-full bg-purple-600 hover:bg-purple-700 disabled:bg-slate-200 disabled:text-slate-400 text-white flex items-center justify-center transition-all active:scale-90 shadow-sm disabled:shadow-none"
              >
                <span className="material-symbols-outlined text-lg">arrow_upward</span>
              </button>
            </div>
          </form>
        </div>

        {/* SUGGESTION CARDS */}
        <div className="w-full max-w-2xl animate-in fade-in duration-700 delay-300">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-4 text-center">Get started with an example</p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {suggestions.map((s, i) => (
              <button
                key={i}
                onClick={() => handleSuggestion(s.label)}
                className={`text-left p-4 rounded-2xl bg-gradient-to-br ${s.gradient} border border-white/60 backdrop-blur-sm hover:shadow-md hover:-translate-y-1 active:scale-95 transition-all duration-300 group`}
              >
                <span className="material-symbols-outlined text-slate-500 group-hover:text-purple-600 transition-colors text-xl mb-2 block">{s.icon}</span>
                <p className="text-xs font-semibold text-slate-600 group-hover:text-slate-800 leading-tight">{s.label}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
