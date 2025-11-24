import React, { useState, useEffect } from 'react';
import { X, Lock, AlertTriangle } from 'lucide-react';
import { ToolCategory, ToolCard } from '../types';

interface AdminLayerProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: () => void;
  onAddTool: (tool: Partial<ToolCard>, categoryId: string) => void;
  onAddCategory: (title: string) => void;
  onDeleteCategory: (id: string) => void;
  categories: ToolCategory[];
  theme: string;
  activeModal: 'none' | 'addTool' | 'addCategory' | 'deleteCategory';
  setActiveModal: (mode: 'none' | 'addTool' | 'addCategory' | 'deleteCategory') => void;
}

const AdminLayer: React.FC<AdminLayerProps> = ({ isOpen, onClose, onLoginSuccess, onAddTool, onAddCategory, onDeleteCategory, categories, theme, activeModal, setActiveModal }) => {
  const [passwordInput, setPasswordInput] = useState('');
  const [showLogin, setShowLogin] = useState(false);
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [newTool, setNewTool] = useState({ title: '', url: '', description: '', categoryId: '' });
  const [newCatTitle, setNewCatTitle] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const isCyber = theme === 'cyberpunk';
  const modalBg = isCyber ? 'bg-black border border-cyan-500/50 shadow-[0_0_30px_rgba(6,182,212,0.2)]' : 'bg-white dark:bg-slate-800';
  const textPrimary = isCyber ? 'text-cyan-400' : 'text-slate-900 dark:text-white';
  const textSecondary = isCyber ? 'text-slate-400' : 'text-slate-500 dark:text-slate-400';
  const inputClass = `w-full p-2 rounded-lg border ${isCyber ? 'bg-slate-900 border-slate-700 text-cyan-400 focus:border-fuchsia-500' : 'bg-white dark:bg-slate-700 border-slate-300 dark:border-slate-600 dark:text-white'}`;

  useEffect(() => { if (isOpen) { setShowLogin(true); } else { setShowLogin(false); setShowChangePassword(false); setPasswordInput(''); } }, [isOpen]);
  useEffect(() => { if (activeModal === 'addTool' && categories.length > 0) { setNewTool(prev => ({ ...prev, categoryId: categories[0].id })); } }, [activeModal, categories]);

  const handleLogin = () => {
    const storedPwd = localStorage.getItem('navboard_admin_pwd');
    if (!storedPwd || storedPwd === 'admin') {
      if (passwordInput === 'admin') { setShowLogin(false); setShowChangePassword(true); } else { alert('密码错误 (默认密码: admin)'); }
    } else {
      if (passwordInput === storedPwd) { onLoginSuccess(); onClose(); } else { alert('密码错误'); }
    }
  };

  const handleChangePassword = () => {
    if (newPassword.length < 4) { alert('密码至少需要4个字符'); return; }
    if (newPassword !== confirmPassword) { alert('两次输入密码不一致'); return; }
    localStorage.setItem('navboard_admin_pwd', newPassword);
    alert('密码修改成功，请记住新密码'); onLoginSuccess(); onClose();
  };

  if (showLogin) {
    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div className={`w-full max-w-sm ${modalBg} p-8 rounded-2xl shadow-2xl transform transition-all`}>
          <div className="flex flex-col items-center mb-6"><div className={`p-3 rounded-full mb-4 ${isCyber ? 'bg-slate-900 text-fuchsia-500' : 'bg-indigo-100 text-indigo-600'}`}><Lock size={24} /></div><h2 className={`text-xl font-bold ${textPrimary}`}>管理员登录</h2><p className={`text-sm ${textSecondary} mt-2`}>请输入管理密码</p></div>
          <input type="password" className={`${inputClass} mb-4 text-center tracking-widest`} value={passwordInput} onChange={(e) => setPasswordInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleLogin()} placeholder="••••••" autoFocus />
          <button onClick={handleLogin} className={`w-full py-2.5 rounded-lg font-medium transition-colors ${isCyber ? 'bg-cyan-600 hover:bg-cyan-500 text-white' : 'bg-indigo-600 hover:bg-indigo-700 text-white'}`}>解锁</button>
          <button onClick={onClose} className={`mt-4 text-sm ${textSecondary} hover:underline w-full text-center`}>取消</button>
        </div>
      </div>
    );
  }

  if (showChangePassword) {
    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div className={`w-full max-w-sm ${modalBg} p-8 rounded-2xl shadow-2xl`}>
          <div className="flex flex-col items-center mb-6"><div className="p-3 rounded-full mb-4 bg-yellow-100 text-yellow-600"><AlertTriangle size={24} /></div><h2 className={`text-xl font-bold ${textPrimary}`}>修改默认密码</h2><p className={`text-sm ${textSecondary} mt-1 text-center`}>为了安全，首次登录请修改默认密码</p></div>
          <div className="space-y-3"><input type="password" className={inputClass} value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="新密码" /><input type="password" className={inputClass} value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="确认新密码" onKeyDown={(e) => e.key === 'Enter' && handleChangePassword()} /></div>
          <button onClick={handleChangePassword} className={`w-full py-2.5 rounded-lg font-medium transition-colors mt-6 ${isCyber ? 'bg-fuchsia-600 hover:bg-fuchsia-500 text-white' : 'bg-indigo-600 hover:bg-indigo-700 text-white'}`}>保存并登录</button>
        </div>
      </div>
    );
  }

  if (activeModal !== 'none') {
    return (
       <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
           <div className={`w-full max-w-md ${modalBg} rounded-2xl shadow-2xl p-6 animate-fadeIn`}>
               <div className="flex justify-between items-center mb-6 border-b border-slate-200 dark:border-slate-700 pb-2"><h3 className={`text-lg font-bold ${textPrimary}`}>{activeModal === 'addTool' && '添加新书签'}{activeModal === 'addCategory' && '添加新分类'}{activeModal === 'deleteCategory' && '删除分类'}</h3><button onClick={() => setActiveModal('none')} className={`${textSecondary} hover:text-red-500`}><X size={20}/></button></div>
               {activeModal === 'addTool' && (
                   <div className="space-y-4"><input placeholder="标题" value={newTool.title} onChange={e => setNewTool({...newTool, title: e.target.value})} className={inputClass} /><input placeholder="网址 (https://...)" value={newTool.url} onChange={e => setNewTool({...newTool, url: e.target.value})} className={inputClass} /><input placeholder="描述 (选填)" value={newTool.description} onChange={e => setNewTool({...newTool, description: e.target.value})} className={inputClass} /><select value={newTool.categoryId} onChange={e => setNewTool({...newTool, categoryId: e.target.value})} className={inputClass}>{categories.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}</select><button onClick={() => { if(!newTool.title || !newTool.url) return alert('标题和网址必填'); onAddTool(newTool, newTool.categoryId); setNewTool({ title: '', url: '', description: '', categoryId: categories[0]?.id || '' }); setActiveModal('none'); }} className="w-full bg-indigo-600 text-white py-2 rounded-lg mt-2 hover:bg-indigo-700">确认添加</button></div>
               )}
               {activeModal === 'addCategory' && (
                   <div className="space-y-4"><input placeholder="分类名称" value={newCatTitle} onChange={e => setNewCatTitle(e.target.value)} className={inputClass} /><button onClick={() => { if(!newCatTitle) return alert('分类名不能为空'); onAddCategory(newCatTitle); setNewCatTitle(''); setActiveModal('none'); }} className="w-full bg-purple-600 text-white py-2 rounded-lg mt-2 hover:bg-purple-700">创建分类</button></div>
               )}
               {activeModal === 'deleteCategory' && (
                   <div className="space-y-2 max-h-60 overflow-y-auto custom-scrollbar">{categories.length === 0 && <p className="text-slate-400 text-center">暂无分类</p>}{categories.map(c => (<div key={c.id} className={`flex justify-between items-center p-3 rounded-lg ${isCyber ? 'bg-slate-900' : 'bg-slate-50 dark:bg-slate-700'}`}><span className={textPrimary}>{c.title}</span><button onClick={() => { if(window.confirm(`确定删除分类 "${c.title}" 及其所有书签吗?`)) { onDeleteCategory(c.id); } }} className="text-red-500 hover:bg-red-50 p-1.5 rounded"><X size={16} /></button></div>))}</div>
               )}
           </div>
       </div>
    );
  }
  return null;
};
export default AdminLayer;