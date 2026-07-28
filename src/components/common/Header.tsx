import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Search,
  Bell,
  Sun,
  Moon,
  Lock,
  Menu,
  Plus,
  FileSpreadsheet,
  Wrench,
  Clock,
  Sparkles,
} from 'lucide-react';
import { NotificationsDrawer } from './NotificationsDrawer';

export const Header: React.FC<{ onToggleMobileSidebar: () => void }> = ({ onToggleMobileSidebar }) => {
  const {
    theme,
    toggleTheme,
    notifications,
    setCommandPaletteOpen,
    setIsLocked,
    setCreateJobModalOpen,
    setCreateInvoiceModalOpen,
  } = useApp();

  const [notifDrawerOpen, setNotifDrawerOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState<string>('');

  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleDateString('en-IN', {
          weekday: 'short',
          day: '2-digit',
          month: 'short',
        }) +
          ' • ' +
          now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
      );
    };
    update();
    const timer = setInterval(update, 30000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="sticky top-0 z-30 h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 md:px-8 flex items-center justify-between transition-colors">
      {/* Left: Mobile Toggle & Global Search Trigger */}
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleMobileSidebar}
          className="md:hidden p-2 rounded-md text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Search Trigger */}
        <button
          onClick={() => setCommandPaletteOpen(true)}
          className="flex items-center gap-2 px-3 py-1.5 w-48 sm:w-80 md:w-96 rounded-md bg-slate-100 dark:bg-slate-800 hover:bg-slate-200/70 dark:hover:bg-slate-700/80 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 text-sm transition font-normal"
        >
          <Search className="w-4 h-4 text-slate-400 mr-1 shrink-0" />
          <span className="truncate text-slate-500">Search jobs, vehicles...</span>
          <span className="ml-auto text-[10px] bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 px-1.5 rounded text-slate-400 font-mono">
            Ctrl + K
          </span>
        </button>
      </div>

      {/* Right: Actions, Notifications, Clock & Theme Toggle */}
      <div className="flex items-center gap-3">
        {/* Live Date / Time Badge */}
        <div className="hidden lg:flex items-center gap-1.5 px-3 py-1 rounded-md bg-slate-50 dark:bg-slate-800/60 text-slate-600 dark:text-slate-300 text-xs font-medium border border-slate-200 dark:border-slate-700">
          <Clock className="w-3.5 h-3.5 text-blue-600" />
          <span>{currentTime}</span>
        </div>

        {/* Quick Action Primary Button */}
        <button
          onClick={() => setCreateJobModalOpen(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-semibold hover:bg-blue-700 transition shadow-xs flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          <span>New Job Card</span>
        </button>

        {/* Notifications Toggle */}
        <div className="relative">
          <button
            onClick={() => setNotifDrawerOpen((prev) => !prev)}
            className="relative p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition"
            title="Notifications"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500 border-2 border-white dark:border-slate-900" />
            )}
          </button>
          {notifDrawerOpen && <NotificationsDrawer onClose={() => setNotifDrawerOpen(false)} />}
        </div>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-md text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition"
          title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
        >
          {theme === 'light' ? <Moon className="w-5 h-5 text-slate-600" /> : <Sun className="w-5 h-5 text-amber-400" />}
        </button>
      </div>
    </header>
  );
};
