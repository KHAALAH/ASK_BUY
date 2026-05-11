import React from 'react';
import type { Product } from '../data/mockProducts';

export const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  return (
    <div className="group bg-surface-container-lowest rounded-2xl overflow-hidden shadow-[0px_10px_30px_rgba(0,0,0,0.02)] hover:shadow-[0px_20px_40px_rgba(0,0,0,0.06)] transition-all duration-500 flex flex-col h-full border border-outline-variant/10">
      <div className="aspect-square bg-surface-container-low overflow-hidden relative">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
          loading="lazy"
        />
        <div className="absolute top-3 right-3">
          <button className="w-8 h-8 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center text-on-surface-variant hover:text-red-500 transition-colors">
            <span className="material-symbols-outlined text-[18px]">favorite</span>
          </button>
        </div>
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <p className="font-label-sm text-[10px] text-outline-variant mb-1 uppercase tracking-wider font-semibold">{product.category}</p>
        <h3 className="font-body-md text-sm font-semibold text-on-surface truncate mb-1">{product.name}</h3>
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1">
            <span className="material-symbols-outlined text-tertiary text-[14px]">star</span>
            <span className="font-label-sm text-xs text-on-surface-variant">4.8</span>
          </div>
          {(product as any).isVendor && (
            <span className="px-2 py-0.5 rounded-md bg-primary/5 text-primary text-[8px] font-black uppercase tracking-widest border border-primary/10">Verified</span>
          )}
        </div>
        <p className="font-body-md text-base font-bold text-primary mt-auto">${product.price.toFixed(2)}</p>
      </div>
    </div>
  );
};
