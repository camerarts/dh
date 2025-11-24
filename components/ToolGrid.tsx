import React from 'react';
import { ToolCategory } from '../types';
import { X, Image, Download, Film, Scissors, FileVideo, Eraser, Code2, Smartphone, Terminal, Palette, PenTool, Server, Globe, FileText, Mail, Hash } from 'lucide-react';

interface ToolGridProps {
  categories: ToolCategory[];
  isDeleteMode: boolean;
  onDeleteTool: (categoryId: string, toolId: string) => void;
  theme: string;
}

const ICON_MAP: Record<string, React.ElementType> = {
  'image': Image, 'download': Download, 'film': Film, 'scissors': Scissors, 'fileVideo': FileVideo, 'eraser': Eraser,
  'code2': Code2, 'smartphone': Smartphone, 'terminal': Terminal, 'palette': Palette, 'penTool': PenTool,
  'server': Server, 'globe': Globe, 'fileText': FileText, 'mail': Mail, 'hash': Hash
};

const ToolGrid: React.FC<ToolGridProps> = ({ categories, isDeleteMode, onDeleteTool, theme }) => {
  const isCyber = theme === 'cyberpunk';
  const getIcon = (name?: string) => (name ? (ICON_MAP[name] || Hash) : null);
  
  const CardContent = ({ tool, IconComponent }: { tool: any, IconComponent: any }) => (
    <div className="flex flex-col items-center text-center space-y-1 md:space-y-3">
      <div className={`w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl flex items-center justify-center transition-transform ${isDeleteMode ? 'rotate-3' : 'group-hover:scale-110'} ${isCyber ? 'bg-slate-900 text-cyan-400' : 'bg-slate-50 dark:bg-[#172033] ' + (tool.color || 'text-slate-600 dark:text-slate-400')}`}>
        {IconComponent ? <><IconComponent size={20} className="md:hidden" /><IconComponent size={24} className="hidden md:block" /></> : <span className="text-lg font-bold">{tool.title.charAt(0)}</span>}
      </div>
      <div className="w-full px-1">
        <h3 className={`font-medium text-[10px] md:text-sm md:font-semibold leading-tight truncate w-full ${isCyber ? 'text-cyan-50' : 'text-slate-800 dark:text-slate-200'}`}>{tool.title}</h3>
        <p className={`hidden md:block text-xs line-clamp-2 mt-1 ${isCyber ? 'text-slate-400' : 'text-slate-400 dark:text-slate-500'}`}>{tool.description}</p>
      </div>
    </div>
  );

  return (
    <div className="space-y-8 md:space-y-10 pb-20">
      {categories.map((category) => (
        <div key={category.id} id={category.id} className="animate-fadeIn scroll-mt-24 md:scroll-mt-6">
          <div className={`flex items-center space-x-3 mb-3 md:mb-5 border-l-4 pl-3 ${isCyber ? 'border-cyan-500' : 'border-indigo-600'}`}>
            <h2 className={`text-base md:text-lg font-bold ${isCyber ? 'text-fuchsia-400' : 'text-slate-800 dark:text-slate-200'}`}>{category.title}</h2>
            {category.subtitle && <span className={`text-[10px] md:text-xs px-2 py-0.5 rounded-full ${isCyber ? 'bg-slate-800 text-cyan-400' : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400'}`}>{category.subtitle}</span>}
          </div>
          <div className="grid grid-cols-4 sm:grid-cols-3 lg:grid-cols-4 gap-2 md:gap-4">
            {category.tools.map((tool) => {
              const IconComponent = getIcon(tool.iconName);
              const cardClasses = `relative p-2 md:p-4 rounded-xl shadow-sm border transition-all duration-300 group cursor-pointer block ${isDeleteMode ? 'animate-pulse' : 'hover:shadow-lg hover:-translate-y-1'} ${isCyber ? 'bg-black border-slate-800 shadow-[0_0_10px_rgba(0,0,0,0.5)] hover:border-fuchsia-500' : 'bg-white dark:bg-[#1e293b] border-slate-100 dark:border-slate-700/50'}`;
              return (
                <React.Fragment key={tool.id}>
                  {isDeleteMode ? (
                    <div className={cardClasses}>
                      <button onClick={(e) => { e.stopPropagation(); onDeleteTool(category.id, tool.id); }} className="absolute -top-1 -right-1 md:-top-2 md:-right-2 bg-red-500 text-white p-0.5 md:p-1 rounded-full shadow-md z-10 hover:bg-red-600"><X size={12} className="md:w-3.5 md:h-3.5" /></button>
                      <CardContent tool={tool} IconComponent={IconComponent} />
                    </div>
                  ) : (
                    <a href={tool.url} target="_blank" rel="noopener noreferrer" className={cardClasses}><CardContent tool={tool} IconComponent={IconComponent} /></a>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      ))}
      {categories.length === 0 && <div className="text-center py-20 text-slate-400">暂无分类，请在管理设置中添加。</div>}
    </div>
  );
};
export default ToolGrid;