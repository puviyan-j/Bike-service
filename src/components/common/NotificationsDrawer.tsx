import React, { useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { AlertCircle, CheckCircle, Info, AlertTriangle, X, Trash2 } from 'lucide-react';

export const NotificationsDrawer: React.FC<{ onClose?: () => void }> = ({ onClose }) => {
  const { notifications, markNotificationRead, deleteNotification, clearAllNotifications, setActiveTab, setSelectedJobCardId } = useApp();
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (drawerRef.current && !drawerRef.current.contains(event.target as Node)) {
        const target = event.target as HTMLElement;
        if (!target.closest('button[title="Notifications"]')) {
          onClose?.();
        }
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onClose]);

  const handleNotificationClick = (id: string, linkTab?: string, linkId?: string) => {
    markNotificationRead(id);
    if (linkTab) {
      setActiveTab(linkTab as any);
      if (linkTab === 'jobs' && linkId) {
        setSelectedJobCardId(linkId);
      }
    }
    onClose?.();
  };

  return (
    <div
      ref={drawerRef}
      className="absolute right-0 mt-2 w-80 sm:w-96 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200"
    >
      <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h3 className="font-semibold text-sm text-slate-900 dark:text-slate-100">Workshop Alerts</h3>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
            {notifications.filter((n) => !n.read).length} New
          </span>
        </div>
        <div className="flex items-center gap-2">
          {notifications.length > 0 && (
            <button
              onClick={clearAllNotifications}
              className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1 font-medium"
              title="Clear all notifications"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear all</span>
            </button>
          )}
          <button
            onClick={() => onClose?.()}
            className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            title="Close notifications"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="max-h-80 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/60">
        {notifications.length === 0 ? (
          <div className="p-8 text-center text-slate-400 text-xs">No notifications at the moment.</div>
        ) : (
          notifications.map((n) => {
            let Icon = Info;
            let iconColor = 'text-blue-500 bg-blue-50 dark:bg-blue-950/50';
            if (n.type === 'alert') {
              Icon = AlertCircle;
              iconColor = 'text-rose-500 bg-rose-50 dark:bg-rose-950/50';
            } else if (n.type === 'warning') {
              Icon = AlertTriangle;
              iconColor = 'text-amber-500 bg-amber-50 dark:bg-amber-950/50';
            } else if (n.type === 'success') {
              Icon = CheckCircle;
              iconColor = 'text-emerald-500 bg-emerald-50 dark:bg-emerald-950/50';
            }

            return (
              <div
                key={n.id}
                className={`p-3.5 flex gap-3 transition hover:bg-slate-50 dark:hover:bg-slate-800/50 group ${
                  !n.read ? 'bg-indigo-50/40 dark:bg-indigo-950/20' : ''
                }`}
              >
                <div
                  onClick={() => handleNotificationClick(n.id, n.linkTab, n.linkId)}
                  className={`w-8 h-8 rounded-xl shrink-0 flex items-center justify-center cursor-pointer ${iconColor}`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <div
                  onClick={() => handleNotificationClick(n.id, n.linkTab, n.linkId)}
                  className="min-w-0 flex-1 cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-1 mb-0.5">
                    <p className={`text-xs font-semibold ${!n.read ? 'text-slate-900 dark:text-slate-100' : 'text-slate-700 dark:text-slate-300'}`}>
                      {n.title}
                    </p>
                    <span className="text-[10px] text-slate-400 shrink-0">{n.timestamp}</span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                    {n.message}
                  </p>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteNotification(n.id);
                  }}
                  className="opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-rose-500 transition shrink-0 self-start"
                  title="Remove notification"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
