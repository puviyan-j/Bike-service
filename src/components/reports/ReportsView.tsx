import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  AreaChart,
  Area,
} from 'recharts';
import { BarChart3, Download, TrendingUp, IndianRupee, Calendar, FileSpreadsheet, Layers } from 'lucide-react';

export const ReportsView: React.FC = () => {
  const { invoices, jobCards, spareParts } = useApp();

  const [dateRange, setDateRange] = useState('This Month');

  // Revenue trend data
  const revenueTrendData = [
    { day: 'Mon', labor: 12000, parts: 18000, total: 30000 },
    { day: 'Tue', labor: 15000, parts: 22000, total: 37000 },
    { day: 'Wed', labor: 18000, parts: 24000, total: 42000 },
    { day: 'Thu', labor: 14000, parts: 19000, total: 33000 },
    { day: 'Fri', labor: 22000, parts: 31000, total: 53000 },
    { day: 'Sat', labor: 28000, parts: 45000, total: 73000 },
    { day: 'Sun', labor: 9000, parts: 12000, total: 21000 },
  ];

  // Bike Brand Share
  const brandShareData = [
    { name: 'Royal Enfield', value: 45, color: '#6366f1' },
    { name: 'Honda Activa', value: 25, color: '#10b981' },
    { name: 'Yamaha', value: 15, color: '#f59e0b' },
    { name: 'KTM & TVS', value: 15, color: '#ec4899' },
  ];

  const handleExportCSV = () => {
    const headers = 'InvoiceID,Date,Customer,PlateNo,TotalAmount,PaidAmount,BalanceDue\n';
    const rows = invoices
      .map(
        (i) => `${i.id},${i.invoiceDate},"${i.customerName}",${i.registrationNumber},${i.totalAmount},${i.paidAmount},${i.balanceDue}`
      )
      .join('\n');
    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `GST_Sales_Report_${dateRange.replace(' ', '_')}.csv`;
    a.click();
  };

  return (
    <div className="space-y-6 pb-8 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-indigo-500" />
            <span>Financial & Workshop Analytics</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            GST sales breakdown, repair volume trends, and inventory velocity reports.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800 dark:text-slate-200 focus:outline-none"
          >
            <option value="Today">Today</option>
            <option value="This Week">This Week</option>
            <option value="This Month">This Month</option>
            <option value="This Quarter">This Quarter (Q1 FY26)</option>
          </select>

          <button
            onClick={handleExportCSV}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-bold text-xs shadow transition hover:opacity-90"
          >
            <Download className="w-4 h-4" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Revenue Split Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-500" />
              <span>Weekly Service Revenue Split (Labor vs Parts)</span>
            </h3>
            <span className="text-xs font-mono font-bold text-emerald-600">Total: ₹2,89,000</span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueTrendData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#33415522" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 11 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11 }} />
                <Tooltip
                  formatter={(val: number) => [`₹${val.toLocaleString('en-IN')}`, 'Amount']}
                  contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', border: 'none', color: '#fff' }}
                />
                <Bar dataKey="labor" name="Labor Charges" fill="#6366f1" radius={[4, 4, 0, 0]} />
                <Bar dataKey="parts" name="Spare Parts Sales" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bike Models Pie */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">Bike Brand Breakdown</h3>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={brandShareData} innerRadius={50} outerRadius={75} paddingAngle={5} dataKey="value">
                  {brandShareData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend tick={{ fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Top Parts Leaderboard */}
      <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
        <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">Top Selling Spare Parts</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {spareParts.slice(0, 4).map((p) => (
            <div
              key={p.id}
              className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-between text-xs"
            >
              <div>
                <p className="font-bold text-slate-900 dark:text-slate-100">{p.name}</p>
                <p className="text-[10px] text-slate-400">Stock: {p.stockQuantity} {p.unitOfMeasure}</p>
              </div>
              <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">₹{p.sellingPrice}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
