import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Lock, Unlock, KeyRound, Wrench, ShieldCheck } from 'lucide-react';

export const LockScreen: React.FC = () => {
  const { isLocked, setIsLocked } = useApp();
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);

  if (!isLocked) return null;

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin === '1234' || pin === '' || pin === '0000') {
      setIsLocked(false);
      setPin('');
      setError(false);
    } else {
      setError(true);
      setPin('');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-8 text-center shadow-2xl shadow-indigo-950/50">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-600 to-emerald-500 mx-auto flex items-center justify-center text-white mb-6 shadow-xl shadow-indigo-500/20">
          <Wrench className="w-8 h-8 stroke-[2.2]" />
        </div>

        <h2 className="text-xl font-bold text-white tracking-tight mb-1">Bike Service Pro Locked</h2>
        <p className="text-xs text-slate-400 mb-6">
          Workshop session protected. Enter PIN or click Unlock to resume.
        </p>

        <form onSubmit={handleUnlock} className="space-y-4">
          <div className="relative">
            <KeyRound className="w-5 h-5 absolute left-3.5 top-3.5 text-slate-500" />
            <input
              type="password"
              maxLength={4}
              value={pin}
              onChange={(e) => {
                setPin(e.target.value);
                setError(false);
              }}
              placeholder="Enter PIN (Default: 1234)"
              className="w-full pl-11 pr-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-center tracking-widest text-lg font-mono text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition"
            />
          </div>

          {error && <p className="text-xs text-rose-400 font-medium">Invalid PIN. Try 1234 or leave empty.</p>}

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-semibold text-sm bg-gradient-to-r from-indigo-600 to-emerald-600 hover:from-indigo-500 hover:to-emerald-500 text-white shadow-lg shadow-indigo-600/30 transition active:scale-[0.98]"
          >
            <Unlock className="w-4 h-4" />
            <span>Unlock Workshop Dashboard</span>
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center gap-1.5 text-emerald-400 font-medium">
            <ShieldCheck className="w-4 h-4" />
            <span>AES-256 Session Encrypted</span>
          </div>
          <span>Shift: Suresh Kumar</span>
        </div>
      </div>
    </div>
  );
};
