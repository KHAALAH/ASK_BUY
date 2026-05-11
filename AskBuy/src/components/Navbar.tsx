import React from 'react';
import { Link } from 'react-router-dom';

export const Navbar: React.FC = () => {
  return (
    <header className="fixed top-0 w-full z-50 bg-surface/90 backdrop-blur-md shadow-[0px_10px_30px_rgba(0,88,188,0.03)] border-b border-outline-variant/10">
      <div className="flex justify-between items-center px-6 py-4 w-full max-w-[1200px] mx-auto">
        <Link to="/" className="flex items-center gap-2 group transition-transform active:scale-95">
          <span className="material-symbols-outlined text-primary font-bold text-[28px]">local_mall</span>
          <span className="font-h2 text-2xl font-bold tracking-tight text-primary">AskBuy</span>
        </Link>

        <div className="flex items-center gap-6">
          <nav className="hidden md:flex gap-8">
            <Link to="/" className="font-label-sm text-sm text-primary font-semibold hover:opacity-80 transition-all">Home</Link>
            <Link to="/vendor/dashboard" className="font-label-sm text-sm text-on-surface-variant hover:text-primary transition-all">Vendor</Link>
            <Link to="/results?q=trends" className="font-label-sm text-sm text-on-surface-variant hover:text-primary transition-all">Trends</Link>
            <Link to="/results?q=saved" className="font-label-sm text-sm text-on-surface-variant hover:text-primary transition-all">Saved</Link>
          </nav>
          
          <button className="flex items-center justify-center p-2 text-on-surface-variant hover:bg-surface-container rounded-full transition-all active:scale-90">
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>
      </div>
    </header>
  );
};
