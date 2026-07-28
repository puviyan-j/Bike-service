import React, { useState, useEffect } from 'react';
import { useApp, TabType } from '../../context/AppContext';
import {
  Search,
  Wrench,
  FileSpreadsheet,
  Users,
  Bike,
  Package,
  UserCheck,
  BarChart3,
  Settings,
  PlusCircle,
  X,
  ChevronRight,
  Sparkles,
} from 'lucide-react';

export const CommandPalette: React.FC = () => {
  const {
    commandPaletteOpen,
    setCommandPaletteOpen,
    setActiveTab,
    setCreateJobModalOpen,
    setCreateInvoiceModalOpen,
    jobCards,
    invoices,
    customers,
    vehicles,
    setSelectedJobCardId,
    setSelectedInvoiceForPrintId,
  } = useApp();

  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandPaletteOpen(!commandPaletteOpen);
      }
      if (e.key === 'Escape' && commandPaletteOpen) {
        setCommandPaletteOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [commandPaletteOpen, setCommandPaletteOpen]);

  if (!commandPaletteOpen) return null;

  const handleSelectTab = (tab: TabType) => {
    setActiveTab(tab);
    setCommandPaletteOpen(false);
    setQuery('');
  };

  const handleAction = (type: 'job' | 'invoice') => {
    if (type === 'job') setCreateJobModalOpen(true);
    if (type === 'invoice') setCreateInvoiceModalOpen(true);
    setCommandPaletteOpen(false);
    setQuery('');
  };

  // Filter items based on query
  const filteredJobs = jobCards.filter(
    (j) =>
      (j.id || '').toLowerCase().includes(query.toLowerCase()) ||
      (j.registrationNumber || '').toLowerCase().includes(query.toLowerCase()) ||
      (j.customerName || '').toLowerCase().includes(query.toLowerCase()) ||
      (j.brandModel || '').toLowerCase().includes(query.toLowerCase())
  );

  const filteredInvoices = invoices.filter(
    (i) =>
      (i.id || '').toLowerCase().includes(query.toLowerCase()) ||
      (i.registrationNumber || '').toLowerCase().includes(query.toLowerCase()) ||
      (i.customerName || '').toLowerCase().includes(query.toLowerCase())
  );

  const filteredCustomers = customers.filter(
    (c) =>
      (c.name || '').toLowerCase().includes(query.toLowerCase()) ||
      (c.phone || '').includes(query) ||
      (c.gstin && c.gstin.toLowerCase().includes(query.toLowerCase()))
  );

  const filteredVehicles = vehicles.filter(
    (v) =>
      (v.registrationNumber || '').toLowerCase().includes(query.toLowerCase()) ||
      (v.model || '').toLowerCase().includes(query.toLowerCase()) ||
      (v.brand || '').toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 px-4 animate-in fade-in duration-150">
      <div className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[80vh] divide-y divide-slate-100 dark:divide-slate-800">
        {/* Search Header */}
        <div className="p-4 flex items-center gap-3">
          <Search className="w-5 h-5 text-indigo-500 shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or search jobs, invoices, bikes, customers..."
            className="w-full bg-transparent border-0 text-sm font-medium text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none"
          />
          <button
            onClick={() => setCommandPaletteOpen(false)}
            className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results Body */}
        <div className="overflow-y-auto p-2 space-y-4 max-h-[60vh]">
          {/* Quick Actions */}
          {query === '' && (
            <div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-3 py-1">
                Quick Actions
              </div>
              <div className="space-y-1">
                <button
                  onClick={() => handleAction('job')}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 hover:text-indigo-600 dark:hover:text-indigo-400 transition"
                >
                  <div className="flex items-center gap-2.5">
                    <PlusCircle className="w-4 h-4 text-indigo-500" />
                    <span>Create New Job Card</span>
                  </div>
                  <span className="text-[10px] text-slate-400">Shortcut: +J</span>
                </button>
                <button
                  onClick={() => handleAction('invoice')}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 hover:text-emerald-600 dark:hover:text-emerald-400 transition"
                >
                  <div className="flex items-center gap-2.5">
                    <FileSpreadsheet className="w-4 h-4 text-emerald-500" />
                    <span>Generate New GST Invoice</span>
                  </div>
                  <span className="text-[10px] text-slate-400">Shortcut: +I</span>
                </button>
              </div>
            </div>
          )}

          {/* Navigation Pages */}
          {query === '' && (
            <div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-3 py-1">
                Modules Navigation
              </div>
              <div className="grid grid-cols-2 gap-1">
                <button
                  onClick={() => handleSelectTab('dashboard')}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                >
                  <Wrench className="w-3.5 h-3.5 text-indigo-500" />
                  <span>Dashboard</span>
                </button>
                <button
                  onClick={() => handleSelectTab('jobs')}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                >
                  <Wrench className="w-3.5 h-3.5 text-amber-500" />
                  <span>Job Cards</span>
                </button>
                <button
                  onClick={() => handleSelectTab('billing')}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Invoices</span>
                </button>
                <button
                  onClick={() => handleSelectTab('inventory')}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                >
                  <Package className="w-3.5 h-3.5 text-rose-500" />
                  <span>Inventory & Spares</span>
                </button>
                <button
                  onClick={() => handleSelectTab('customers')}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                >
                  <Users className="w-3.5 h-3.5 text-blue-500" />
                  <span>Customers</span>
                </button>
                <button
                  onClick={() => handleSelectTab('vehicles')}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                >
                  <Bike className="w-3.5 h-3.5 text-cyan-500" />
                  <span>Vehicles</span>
                </button>
              </div>
            </div>
          )}

          {/* Filtered Job Cards */}
          {filteredJobs.length > 0 && query !== '' && (
            <div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-3 py-1">
                Job Cards ({filteredJobs.length})
              </div>
              <div className="space-y-1">
                {filteredJobs.map((jc) => (
                  <button
                    key={jc.id}
                    onClick={() => {
                      setActiveTab('jobs');
                      setSelectedJobCardId(jc.id);
                      setCommandPaletteOpen(false);
                    }}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                  >
                    <div className="flex items-center gap-2.5">
                      <Wrench className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                      <div className="text-left">
                        <span className="font-semibold text-slate-900 dark:text-slate-100 mr-2">{jc.id}</span>
                        <span className="text-slate-500 font-mono">{jc.registrationNumber}</span>
                        <span className="text-slate-400 ml-2">({jc.customerName})</span>
                      </div>
                    </div>
                    <span className="text-[10px] px-2 py-0.5 rounded-full font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                      {jc.status}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Filtered Invoices */}
          {filteredInvoices.length > 0 && query !== '' && (
            <div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-3 py-1">
                Invoices ({filteredInvoices.length})
              </div>
              <div className="space-y-1">
                {filteredInvoices.map((inv) => (
                  <button
                    key={inv.id}
                    onClick={() => {
                      setActiveTab('billing');
                      setSelectedInvoiceForPrintId(inv.id);
                      setCommandPaletteOpen(false);
                    }}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                  >
                    <div className="flex items-center gap-2.5">
                      <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      <div className="text-left">
                        <span className="font-semibold text-slate-900 dark:text-slate-100 mr-2">{inv.id}</span>
                        <span className="text-slate-500 font-mono">{inv.registrationNumber}</span>
                        <span className="text-slate-400 ml-2">({inv.customerName})</span>
                      </div>
                    </div>
                    <span className="font-semibold text-slate-900 dark:text-slate-100">
                      ₹{inv.totalAmount.toLocaleString('en-IN')}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Filtered Customers */}
          {filteredCustomers.length > 0 && query !== '' && (
            <div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-3 py-1">
                Customers ({filteredCustomers.length})
              </div>
              <div className="space-y-1">
                {filteredCustomers.map((cust) => (
                  <button
                    key={cust.id}
                    onClick={() => {
                      setActiveTab('customers');
                      setCommandPaletteOpen(false);
                    }}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                  >
                    <div className="flex items-center gap-2.5">
                      <Users className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                      <div className="text-left">
                        <span className="font-semibold text-slate-900 dark:text-slate-100 mr-2">{cust.name}</span>
                        <span className="text-slate-500">{cust.phone}</span>
                      </div>
                    </div>
                    <span className="text-[10px] text-slate-400">{cust.vehiclesCount} Bike(s)</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="p-3 bg-slate-50 dark:bg-slate-950 text-[11px] text-slate-400 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span>Navigation: <kbd className="px-1 bg-slate-200 dark:bg-slate-800 rounded">↑</kbd> <kbd className="px-1 bg-slate-200 dark:bg-slate-800 rounded">↓</kbd></span>
            <span>Select: <kbd className="px-1 bg-slate-200 dark:bg-slate-800 rounded">↵</kbd></span>
          </div>
          <span>Press <kbd className="px-1 bg-slate-200 dark:bg-slate-800 rounded">Esc</kbd> to exit</span>
        </div>
      </div>
    </div>
  );
};
