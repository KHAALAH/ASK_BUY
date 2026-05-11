import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface SearchBarProps {
  initialQuery?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({ initialQuery = "" }) => {
  const [query, setQuery] = useState(initialQuery);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/chat?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <section className="w-full max-w-[800px] mx-auto mb-8">
      <div className="intelligence-bar-gradient relative group">
        <form 
          onSubmit={handleSubmit}
          className="flex items-center bg-surface-container-lowest rounded-full p-2 shadow-[0px_10px_40px_rgba(0,0,0,0.04)] focus-within:shadow-[0px_10px_50px_rgba(0,88,188,0.1)] transition-all duration-300"
        >
          <span className="material-symbols-outlined ml-4 text-outline" aria-hidden="true">search</span>
          <input 
            type="text" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. cheap shoes under 20k in Abuja"
            className="flex-grow bg-transparent border-none focus:ring-0 font-body-md text-on-surface placeholder:text-outline-variant px-4 py-3 outline-none"
            autoFocus={!initialQuery}
            aria-label="Search items"
          />
          <button 
            type="submit" 
            className="bg-primary hover:bg-primary-container text-on-primary px-8 py-3 rounded-full font-label-sm text-sm font-semibold transition-all active:scale-95"
          >
            Search
          </button>
        </form>
      </div>
    </section>
  );
};
