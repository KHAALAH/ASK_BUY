import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SearchBar } from '../components/SearchBar';
import { ProductCard } from '../components/ProductCard';
import { getCombinedProducts } from '../utils/productUtils';
import type { Product } from '../data/mockProducts';

import { parseQuery } from '../utils/searchUtils';

export const Results: React.FC = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  
  const [isLoading, setIsLoading] = useState(true);
  const [results, setResults] = useState<Product[]>([]);

  useEffect(() => {
    setIsLoading(true);
    
    // Simulate network delay
    const timer = setTimeout(() => {
      if (!query.trim()) {
         setResults(getCombinedProducts());
         setIsLoading(false);
         return;
      }
      
      const { keywords, maxPrice, sortType } = parseQuery(query);
      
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
      
      if (sortType === 'cheap') {
        filtered.sort((a, b) => a.price - b.price);
      } else if (sortType === 'expensive') {
        filtered.sort((a, b) => b.price - a.price);
      }
      
      setResults(filtered);
      setIsLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, [query]);

  return (
    <div className="flex-1 w-full flex flex-col bg-background pt-20">
      
      {/* Search Header Container - v2 Logic */}
      <div className="bg-surface/50 backdrop-blur-xl border-b border-outline-variant/10 py-8 px-6">
        <div className="max-w-4xl mx-auto w-full">
          <SearchBar initialQuery={query} />
          <div className="mt-4 flex flex-wrap gap-2 animate-in fade-in slide-in-from-top-2 duration-500">
             {['Cheap', 'Modern', 'Gift Ideas', 'Best Sellers'].map(tag => (
               <button key={tag} className="px-5 py-2 rounded-full bg-surface-container-highest/30 border border-outline-variant/10 text-on-surface-variant text-xs font-bold hover:bg-primary/5 hover:text-primary transition-all">
                 {tag}
               </button>
             ))}
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="max-w-6xl w-full mx-auto px-6 py-10 md:py-16">
        <div className="mb-12 flex flex-col sm:flex-row items-baseline justify-between gap-6 border-b border-outline-variant/5 pb-8 animate-in fade-in duration-700">
          <div>
            <h1 className="font-h1 text-4xl text-on-surface font-black tracking-tighter">
              {isLoading ? 'Searching...' : `Analysis for "${query}"`}
            </h1>
            <p className="text-on-surface-variant text-sm mt-1 opacity-70">Expertly curated matches across the web.</p>
          </div>
          {!isLoading && (
            <span className="text-primary font-bold px-6 py-2 bg-primary/5 rounded-full text-xs uppercase tracking-widest border border-primary/10">
              {results.length} Intel Found
            </span>
          )}
        </div>

        {/* Loading State */}
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-32">
            <div className="relative">
                <div className="w-20 h-20 rounded-full border-[3px] border-primary/10 border-t-primary animate-spin"></div>
                <span className="material-symbols-outlined absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-primary text-3xl animate-pulse">search_spark</span>
            </div>
            <p className="text-on-surface font-bold text-xl mt-8">Synthesizing market data...</p>
          </div>
        ) : results.length > 0 ? (
          
          /* Product Grid */
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            {results.map(product => (
               <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
        ) : (
          
          /* Empty State */
          <div className="flex flex-col items-center justify-center py-32 bg-surface-container-lowest rounded-[3rem] border border-outline-variant/10 shadow-sm text-center px-6 max-w-2xl mx-auto animate-in zoom-in-95 duration-500">
            <div className="w-24 h-24 bg-primary/5 rounded-full flex items-center justify-center mb-8">
               <span className="material-symbols-outlined text-primary text-[56px]">search_off</span>
            </div>
            <h3 className="text-3xl font-h2 font-black text-on-surface mb-4">Discovery Failed</h3>
            <p className="text-on-surface-variant text-lg leading-relaxed opacity-70">
              We couldn't synthesize results for "{query}". Try broadening your criteria or checking for typos.
            </p>
            <button 
              onClick={() => window.history.back()}
              className="mt-10 px-8 py-4 bg-primary text-on-primary rounded-full font-bold shadow-xl shadow-primary/20 hover:scale-105 active:scale-95 transition-all"
            >
              Return Home
            </button>
          </div>
        )}
      </main>
    </div>
  );
};
