import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Widgets from './components/Widgets';
import SearchSection from './components/SearchSection';
import ToolGrid from './components/ToolGrid';
import AdminLayer from './components/AdminLayer';
import { ThemeOption, ToolCategory, ToolCard } from './types';
import { TOOL_CATEGORIES } from './constants';
import { Menu } from 'lucide-react';

const generateId = () => Math.random().toString(36).substr(2, 9);

const App: React.FC = () => {
  const [currentTheme, setCurrentTheme] = useState<ThemeOption>('light');
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isDeleteMode, setIsDeleteMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeAdminModal, setActiveAdminModal] = useState<'none' | 'addTool' | 'addCategory' | 'deleteCategory'>('none');
  
  const [categories, setCategories] = useState<ToolCategory[]>(() => {
    const saved = localStorage.getItem('navboard_categories');
    if (saved) return JSON.parse(saved);
    return TOOL_CATEGORIES.map(c => ({ ...c, tools: c.tools.map(t => ({ ...t, id: t.id || generateId() })) }));
  });

  useEffect(() => { localStorage.setItem('navboard_categories', JSON.stringify(categories)); }, [categories]);

  const handleAddTool = (tool: Partial<ToolCard>, categoryId: string) => {
    const newToolItem: ToolCard = { id: generateId(), title: tool.title || 'New Tool', description: tool.description || '', url: tool.url || '', color: 'text-indigo-500' };
    setCategories(prev => prev.map(cat => { if (cat.id === categoryId) return { ...cat, tools: [...cat.tools, newToolItem] }; return cat; }));
  };

  const handleDeleteTool = (categoryId: string, toolId: string) => {
    setCategories(prev => prev.map(cat => { if (cat.id === categoryId) return { ...cat, tools: cat.tools.filter(t => t.id !== toolId) }; return cat; }));
  };

  const handleAddCategory = (title: string) => {
    const newCat: ToolCategory = { id: generateId(), title, subtitle: 'Custom', tools: [] };
    setCategories(prev => [...prev, newCat]);
  };

  const handleDeleteCategory = (id: string) => { setCategories(prev => prev.filter(c => c.id !== id)); };
  const handleReorderCategories = (fromIndex: number, toIndex: number) => { setCategories(prev => { const updated = [...prev]; const [movedItem] = updated.splice(fromIndex, 1); updated.splice(toIndex, 0, movedItem); return updated; }); };
  const getThemeClasses = () => { if (currentTheme === 'dark') return 'dark bg-[#0f172a] text-slate-300'; if (currentTheme === 'cyberpunk') return 'bg-zinc-950 text-cyan-400 selection:bg-fuchsia-500 selection:text-white'; return 'bg-[#f8f9fb] text-slate-900'; };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${getThemeClasses()}`}>
      <div className="lg:hidden fixed top-4 left-4 z-40"><button onClick={() => setMobileMenuOpen(true)} className="p-2 rounded-lg bg-white dark:bg-slate-800 shadow-md text-slate-600 dark:text-slate-200"><Menu size={20} /></button></div>
      <Sidebar currentTheme={currentTheme} onThemeChange={setCurrentTheme} onSettingsClick={() => setIsLoginModalOpen(true)} isLoggedIn={isLoggedIn} onLogout={() => { setIsLoggedIn(false); setIsDeleteMode(false); }} categories={categories} onAddTool={() => setActiveAdminModal('addTool')} onAddCategory={() => setActiveAdminModal('addCategory')} onDeleteCategory={() => setActiveAdminModal('deleteCategory')} toggleDeleteMode={() => setIsDeleteMode(!isDeleteMode)} isDeleteMode={isDeleteMode} onReorderCategories={handleReorderCategories} mobileOpen={mobileMenuOpen} setMobileOpen={setMobileMenuOpen} />
      <main className="lg:ml-24 lg:pl-8 min-h-screen p-4 md:p-6 transition-all pt-16 lg:pt-10">
        <div className="max-w-7xl mx-auto">
          <Widgets theme={currentTheme} /> 
          <SearchSection />
          <ToolGrid categories={categories} isDeleteMode={isDeleteMode} onDeleteTool={handleDeleteTool} theme={currentTheme} />
        </div>
        <footer className="mt-10 text-center text-xs opacity-50 pb-6"><p>&copy; 2025 NavBoard Pro. 保留所有权利.</p></footer>
      </main>
      <AdminLayer isOpen={isLoginModalOpen} onClose={() => setIsLoginModalOpen(false)} onLoginSuccess={() => setIsLoggedIn(true)} onAddTool={handleAddTool} onAddCategory={handleAddCategory} onDeleteCategory={handleDeleteCategory} categories={categories} theme={currentTheme} activeModal={activeAdminModal} setActiveModal={setActiveAdminModal} />
    </div>
  );
};
export default App;