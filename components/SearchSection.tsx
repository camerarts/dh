import React, { useState } from 'react';
import { Search } from 'lucide-react';

const SearchSection: React.FC = () => {
  const [query, setQuery] = useState('');
  const handleSearch = () => {
    if (query.trim()) {
      window.open(`https://www.google.com/search?q=${encodeURIComponent(query)}`, '_blank');
    }
  };
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSearch();
  };
  return (
    <div className="relative mb-12">
      <div className="relative max-w-3xl mx-auto group">
        <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
           <span className="text-slate-400 text-lg font-bold">G</span> 
        </div>
        <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} onKeyDown={handleKeyDown} className="block w-full pl-12 pr-12 py-4 bg-white border-0 rounded-full text-slate-900 shadow-[0_8px_30px_rgb(0,0,0,0.04)] placeholder:text-slate-400 focus:ring-2 focus:ring-indigo-100 focus:outline-none text-lg transition-shadow" placeholder="Google 搜索..." />
        <div className="absolute inset-y-0 right-2 flex items-center space-x-2">
          <button onClick={handleSearch} className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-full transition-colors"><Search size={20} /></button>
        </div>
      </div>
    </div>
  );
};
export default SearchSection;