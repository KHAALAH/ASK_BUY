import React from 'react';
import { useNavigate } from 'react-router-dom';

export const BottomNav: React.FC = () => {
  const navigate = useNavigate();
  return (
    <nav className="fixed bottom-0 w-full z-50 rounded-t-2xl border-t border-outline-variant/10 bg-surface/80 backdrop-blur-lg shadow-[0px_-10px_40px_rgba(0,0,0,0.04)] md:hidden">
      <div className="flex justify-around items-center h-16 w-full px-4 pb-safe">
        <button onClick={() => navigate('/')} className="flex flex-col items-center justify-center text-primary bg-primary-container/10 rounded-full px-4 py-1.5 transition-all">
          <span className="material-symbols-outlined text-2xl">explore</span>
          <span className="font-label-sm text-[10px] mt-0.5 font-semibold">Discover</span>
        </button>
        <button onClick={() => navigate('/results')} className="flex flex-col items-center justify-center text-on-surface-variant opacity-60 hover:opacity-100 transition-all">
          <span className="material-symbols-outlined text-2xl">search</span>
          <span className="font-label-sm text-[10px] mt-0.5 font-semibold">Search</span>
        </button>
        <button onClick={() => navigate('/results?q=cart')} className="flex flex-col items-center justify-center text-on-surface-variant opacity-60 hover:opacity-100 transition-all">
          <span className="material-symbols-outlined text-2xl">shopping_cart</span>
          <span className="font-label-sm text-[10px] mt-0.5 font-semibold">Cart</span>
        </button>
        <button 
          onClick={() => navigate('/vendor/dashboard')}
          className="flex flex-col items-center justify-center text-on-surface-variant opacity-60 hover:opacity-100 transition-all"
        >
          <span className="material-symbols-outlined text-2xl">storefront</span>
          <span className="font-label-sm text-[10px] mt-0.5 font-semibold">Vendor</span>
        </button>
      </div>
    </nav>
  );
};
