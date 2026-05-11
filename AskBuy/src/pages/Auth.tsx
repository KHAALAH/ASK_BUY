import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const Auth: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple mock auth logic
    localStorage.setItem('askbuy_vendor_token', 'mock-session-active');
    navigate('/vendor/dashboard');
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6 font-body-md overflow-hidden relative">
      <div className="absolute top-10 left-10 z-20">
        <button 
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-on-surface-variant hover:text-primary font-bold transition-colors group"
        >
          <span className="material-symbols-outlined group-hover:-translate-x-1 transition-transform">arrow_back</span>
          <span className="uppercase tracking-widest text-xs">Back to Store</span>
        </button>
      </div>

      <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/20 blur-[120px] rounded-full animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-secondary/20 blur-[120px] rounded-full animate-pulse [animation-delay:2s]"></div>
      </div>

      <div className="w-full max-w-xl bg-white/70 backdrop-blur-3xl rounded-[4rem] p-12 md:p-20 shadow-[0_40px_100px_rgba(0,0,0,0.06)] border border-outline-variant/10 relative z-10 animate-in fade-in zoom-in-95 duration-1000">
        <div className="text-center mb-16">
          <div className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center text-primary mx-auto mb-8 shadow-sm">
             <span className="material-symbols-outlined text-4xl font-bold">lock</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-on-surface tracking-tighter mb-4">
            {isLogin ? 'Vendor Access' : 'Join the Network'}
          </h1>
          <p className="text-on-surface-variant font-medium opacity-60">Synthesize your business with AskBuy.</p>
        </div>

        <form onSubmit={handleAuth} className="space-y-8">
          <div className="space-y-3">
             <label className="text-[10px] font-black text-primary uppercase tracking-[0.3em] ml-2">Digital Identity</label>
             <input 
               type="email" 
               required
               placeholder="name@company.com" 
               value={email}
               onChange={(e) => setEmail(e.target.value)}
               className="w-full px-10 py-6 rounded-full bg-surface-container-lowest border border-outline-variant/10 focus:border-primary/50 focus:ring-4 focus:ring-primary/5 outline-none font-bold text-lg transition-all"
             />
          </div>

          <div className="space-y-3">
             <label className="text-[10px] font-black text-primary uppercase tracking-[0.3em] ml-2">Security Key</label>
             <input 
               type="password" 
               required
               placeholder="••••••••" 
               value={password}
               onChange={(e) => setPassword(e.target.value)}
               className="w-full px-10 py-6 rounded-full bg-surface-container-lowest border border-outline-variant/10 focus:border-primary/50 focus:ring-4 focus:ring-primary/5 outline-none font-bold text-lg transition-all"
             />
          </div>

          <button type="submit" className="w-full py-8 bg-primary text-on-primary rounded-full font-black text-2xl shadow-2xl shadow-primary/30 hover:scale-[1.02] active:scale-95 transition-all">
            {isLogin ? 'Initialize Session' : 'Create Intelligence Profile'}
          </button>
        </form>

        <div className="mt-12 text-center">
            <button 
              onClick={() => setIsLogin(!isLogin)}
              className="text-primary text-sm font-black uppercase tracking-[0.2em] hover:underline underline-offset-8"
            >
              {isLogin ? "Need a Vendor Account?" : "Return to Access Panel"}
            </button>
        </div>
      </div>
    </div>
  );
};
