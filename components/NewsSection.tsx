import React, { useState } from 'react';
import { NEWS_TABS, MOCK_NEWS } from '../constants';
import { TrendingUp } from 'lucide-react';

const NewsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState(NEWS_TABS[0]);
  return (
    <div className="bg-white rounded-2xl shadow-sm p-4 mb-8">
      <div className="flex items-center space-x-6 border-b border-slate-100 pb-3 mb-3 overflow-x-auto no-scrollbar">
        <div className="p-1.5 bg-slate-800 rounded-md"><TrendingUp size={14} className="text-white" /></div>
        {NEWS_TABS.map((tab) => (
          <button key={tab} onClick={() => setActiveTab(tab)} className={`text-sm font-medium whitespace-nowrap transition-colors ${activeTab === tab ? 'text-indigo-600' : 'text-slate-500 hover:text-slate-800'}`}>{tab}</button>
        ))}
      </div>
      <div className="space-y-2">
        {MOCK_NEWS.map((item, index) => (
          <div key={item.id} className="flex items-center justify-between text-sm py-1 hover:bg-slate-50 rounded px-2 transition-colors cursor-pointer group">
            <div className="flex items-center space-x-3 truncate">
              <span className={`w-4 h-4 flex items-center justify-center rounded text-[10px] font-bold ${index < 3 ? 'bg-red-50 text-red-500' : 'bg-slate-100 text-slate-500'}`}>{index + 1}</span>
              <span className="text-slate-700 group-hover:text-indigo-600 truncate">{item.title}</span>
            </div>
            <span className="text-xs text-slate-400 font-mono">{item.hotness}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
export default NewsSection;