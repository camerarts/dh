import React, { useState } from 'react';
import { Globe, Settings, Sun, Moon, Zap, ChevronLeft, ChevronRight, Plus, Minus, FolderPlus, FolderMinus, LogOut, Video, Code2, Palette, Wrench, Briefcase, Hash, GripVertical, X } from 'lucide-react';
import { ThemeOption, ToolCategory } from '../types';

interface SidebarProps {
  currentTheme: ThemeOption;
  onThemeChange: (theme: ThemeOption) => void;
  onSettingsClick: () => void;
  isLoggedIn: boolean;
  onLogout: () => void;
  categories: ToolCategory[];
  onAddTool?: () => void;
  onAddCategory?: () => void;
  onDeleteCategory?: () => void;
  toggleDeleteMode?: () => void;
  isDeleteMode?: boolean;
  onReorderCategories?: (fromIndex: number, toIndex: number) => void;
  mobileOpen?: boolean;
  setMobileOpen?: (open: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentTheme, onThemeChange, onSettingsClick, isLoggedIn, onLogout, categories, onAddTool, onAddCategory, onDeleteCategory, toggleDeleteMode, isDeleteMode, onReorderCategories, mobileOpen = false, setMobileOpen }) => {
  const [collapsed, setCollapsed] = useState(false);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  const getLinkClass = (isActive: boolean, isDragging: boolean) => {
    const base = "flex items-center gap-4 px-6 py-3.5 mx-2 rounded-2xl transition-all duration-200 group whitespace-nowrap mb-2 relative select-none";
    const active = "bg-indigo-600 text-white shadow-sm dark:bg-indigo-600 dark:text-white font-medium";
    const inactive = "text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100";
    const dragging = isDragging ? "opacity-50 scale-95 ring-2 ring-indigo-300 ring-dashed bg-slate-50" : "";
    return `${base} ${isActive ? active : inactive} ${dragging}`;
  };

  const getCategoryIcon = (id: string) => {
    if (id.includes('video') || id.includes('media')) return Video;
    if (id.includes('dev') || id.includes('code')) return Code2;
    if (id.includes('design') || id.includes('art')) return Palette;
    if (id.includes('ops') || id.includes('system')) return Wrench;
    if (id.includes('office') || id.includes('doc')) return Briefcase;
    return Hash;
  };

  const handleDragStart = (e: React.DragEvent, index: number) => { setDraggedIndex(index); e.dataTransfer.effectAllowed = "move"; };
  const handleDragOver = (e: React.DragEvent, index: number) => { e.preventDefault(); };
  const handleDrop = (e: React.DragEvent, index: number) => { e.preventDefault(); if (draggedIndex === null || !onReorderCategories) return; if (draggedIndex !== index) { onReorderCategories(draggedIndex, index); } setDraggedIndex(null); };
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, categoryId: string) => { if (setMobileOpen && window.innerWidth < 1024) { setMobileOpen(false); } };

  return (
    <>
      {mobileOpen && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm transition-opacity" onClick={() => setMobileOpen && setMobileOpen(false)} />}
      <aside className={`bg-white dark:bg-[#1e293b] h-screen fixed left-0 top-0 shadow-2xl lg:shadow-none flex flex-col z-50 transition-all duration-300 border-r border-slate-100 dark:border-slate-800 ${collapsed ? 'lg:w-24' : 'lg:w-72'} ${mobileOpen ? 'translate-x-0 w-[40vw] min-w-[200px]' : '-translate-x-full lg:translate-x-0'}`}>
        <button onClick={() => setCollapsed(!collapsed)} className="hidden lg:flex absolute -right-4 top-12 bg-white dark:bg-slate-700 border border-slate-100 dark:border-slate-600 rounded-full p-1.5 shadow-md text-slate-400 hover:text-indigo-600 items-center justify-center z-50 transition-colors">{collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}</button>
        <button onClick={() => setMobileOpen && setMobileOpen(false)} className="lg:hidden absolute right-4 top-4 text-slate-400 p-1 active:bg-slate-100 rounded-full"><X size={20} /></button>
        <div className={`h-28 flex items-center flex-shrink-0 ${collapsed ? 'justify-center px-2' : 'px-6 lg:px-8'}`}>
          <div className={`relative flex-shrink-0 transition-all duration-500 ${collapsed ? 'w-10 h-10' : 'w-12 h-12'}`}>
            <div className="absolute inset-0 bg-indigo-500 rounded-2xl blur-md opacity-30"></div>
            <div className="relative w-full h-full bg-gradient-to-br from-indigo-600 to-violet-700 rounded-2xl flex items-center justify-center text-white shadow-lg ring-1 ring-white/20"><Globe size={collapsed ? 20 : 24} className="drop-shadow-md" /></div>
          </div>
          <div className={`ml-4 flex flex-col justify-center overflow-hidden transition-all duration-500 ${collapsed ? 'w-0 opacity-0 translate-x-[-10px]' : 'w-auto opacity-100 translate-x-0'}`}>
            <h1 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white leading-none font-sans">Nav<span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600 dark:from-indigo-400 dark:to-violet-400">Board</span></h1>
            <div className="flex items-center mt-1.5 space-x-2"><span className="px-1.5 py-0.5 rounded text-[9px] font-bold tracking-wider text-indigo-600 bg-indigo-50 dark:bg-indigo-900/30 dark:text-indigo-300 uppercase">Pro</span><span className="text-[10px] font-bold text-slate-400 tracking-wider uppercase">Workspace</span></div>
          </div>
        </div>
        <nav className="flex-1 px-2 lg:px-3 py-2 space-y-2 overflow-y-auto no-scrollbar overflow-x-hidden">
          {categories.map((category, index) => {
            const Icon = getCategoryIcon(category.id);
            return (
              <a key={category.id} href={`#${category.id}`} onClick={(e) => handleLinkClick(e, category.id)} className={`${getLinkClass(false, draggedIndex === index)} ${isLoggedIn ? 'cursor-grab active:cursor-grabbing' : ''} ${collapsed ? 'justify-center !px-2' : ''}`} title={collapsed ? category.title : ''} draggable={isLoggedIn} onDragStart={(e) => isLoggedIn && handleDragStart(e, index)} onDragOver={(e) => isLoggedIn && handleDragOver(e, index)} onDrop={(e) => isLoggedIn && handleDrop(e, index)}>
                {isLoggedIn && !collapsed && <div className="absolute left-1.5 text-slate-300 dark:text-slate-600 cursor-grab opacity-0 group-hover:opacity-100 transition-opacity"><GripVertical size={14} /></div>}
                <Icon size={22} className="flex-shrink-0 transition-colors duration-200" />
                <span className={`${collapsed ? 'hidden lg:hidden' : 'block'} text-base font-medium truncate`}>{category.title}</span>
              </a>
            );
          })}
        </nav>
        <div className="p-4 lg:p-6 border-t border-slate-100 dark:border-slate-800 space-y-4 bg-white dark:bg-[#1e293b]">
          <div className={`flex items-center ${collapsed ? 'flex-col gap-3' : 'justify-between gap-2'} bg-slate-50 dark:bg-slate-800 rounded-xl p-1.5`}>
            <button onClick={() => onThemeChange('light')} className={`flex-1 py-2 rounded-lg flex justify-center transition-all ${currentTheme === 'light' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300'}`}><Sun size={18} /></button>
            <button onClick={() => onThemeChange('dark')} className={`flex-1 py-2 rounded-lg flex justify-center transition-all ${currentTheme === 'dark' ? 'bg-slate-600 shadow-sm text-white' : 'text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300'}`}><Moon size={18} /></button>
            <button onClick={() => onThemeChange('cyberpunk')} className={`flex-1 py-2 rounded-lg flex justify-center transition-all ${currentTheme === 'cyberpunk' ? 'bg-black shadow-sm text-cyan-400' : 'text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300'}`}><Zap size={18} /></button>
          </div>
          {isLoggedIn ? (
             <div className={`bg-slate-50 dark:bg-slate-800 rounded-2xl p-3 space-y-3 ${collapsed ? 'flex flex-col items-center' : ''}`}>
               <div className={`grid ${collapsed ? 'grid-cols-1 gap-3' : 'grid-cols-4 gap-2'}`}>
                  <button onClick={onAddTool} className="h-10 rounded-xl bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-300 flex items-center justify-center hover:bg-indigo-200 dark:hover:bg-indigo-800 transition-colors"><Plus size={20} /></button>
                  <button onClick={toggleDeleteMode} className={`h-10 rounded-xl flex items-center justify-center transition-colors ${isDeleteMode ? 'bg-red-500 text-white shadow-red-200 shadow-lg' : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-600'}`}><Minus size={20} /></button>
                  <button onClick={onAddCategory} className="h-10 rounded-xl bg-purple-100 dark:bg-purple-900/50 text-purple-600 dark:text-purple-300 flex items-center justify-center hover:bg-purple-200 dark:hover:bg-purple-800 transition-colors"><FolderPlus size={20} /></button>
                  <button onClick={onDeleteCategory} className="h-10 rounded-xl bg-pink-100 dark:bg-pink-900/50 text-pink-600 dark:text-pink-300 flex items-center justify-center hover:bg-pink-200 dark:hover:bg-pink-800 transition-colors"><FolderMinus size={20} /></button>
               </div>
               <button onClick={onLogout} className={`w-full mt-2 bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-xl py-3 flex items-center justify-center gap-2 text-sm font-medium hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors`}><LogOut size={18} /><span className={collapsed ? 'hidden' : 'block'}>退出登录</span></button>
             </div>
          ) : (
            <button onClick={onSettingsClick} className={`w-full bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-3 lg:p-4 flex items-center gap-4 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors ${collapsed ? 'justify-center p-3' : ''}`}>
              <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400 flex-shrink-0"><Settings size={20} /></div>
              <div className={`flex-1 text-left overflow-hidden ${collapsed ? 'hidden' : 'block'}`}><p className="text-base font-semibold text-slate-800 dark:text-slate-100 truncate">系统设置</p><p className="text-xs text-slate-400 dark:text-slate-500">管理 & 配置</p></div>
            </button>
          )}
        </div>
      </aside>
    </>
  );
};
export default Sidebar;