import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  IndianRupee,
  Wrench,
  FileCheck2,
  AlertTriangle,
  Clock,
  CheckCircle2,
  TrendingUp,
  UserCheck,
  Package,
  PlusCircle,
  FileSpreadsheet,
  ArrowRight,
  Eye,
  Printer,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
} from 'recharts';

export const DashboardView: React.FC = () => {
  const {
    jobCards,
    invoices,
    spareParts,
    employees,
    setActiveTab,
    setCreateJobModalOpen,
    setCreateInvoiceModalOpen,
    setSelectedJobCardId,
    setSelectedInvoiceForPrintId,
  } = useApp();

  // Metrics calculations
  const totalRevenueToday = invoices.reduce((acc, inv) => acc + inv.paidAmount, 0);
  const totalOutstanding = invoices.reduce((acc, inv) => acc + inv.balanceDue, 0);
  const activeJobs = jobCards.filter((j) => j.status !== 'Invoiced' && j.status !== 'Cancelled');
  const completedJobsToday = jobCards.filter(
    (j) => j.status === 'Completed' || j.status === 'Ready For Delivery' || j.status === 'Invoiced'
  ).length;
  const lowStockParts = spareParts.filter((s) => s.stockQuantity <= s.minReorderLevel);

  // Status counts for pipeline
  const pendingCount = jobCards.filter((j) => j.status === 'Pending' || j.status === 'In Inspection').length;
  const wipCount = jobCards.filter((j) => j.status === 'Work In Progress').length;
  const waitingPartsCount = jobCards.filter((j) => j.status === 'Waiting Parts').length;
  const qcCount = jobCards.filter((j) => j.status === 'Quality Check').length;
  const readyCount = jobCards.filter((j) => j.status === 'Ready For Delivery').length;

  // Recharts Chart Data
  const chartData = [
    { day: 'Mon', revenue: 14200, jobsCount: 8, partsCount: 14 },
    { day: 'Tue', revenue: 18500, jobsCount: 11, partsCount: 22 },
    { day: 'Wed', revenue: 12900, jobsCount: 7, partsCount: 11 },
    { day: 'Thu', revenue: 21400, jobsCount: 14, partsCount: 26 },
    { day: 'Fri', revenue: 19800, jobsCount: 12, partsCount: 19 },
    { day: 'Sat', revenue: 26500, jobsCount: 18, partsCount: 34 },
    { day: 'Today', revenue: totalRevenueToday + 12400, jobsCount: jobCards.length, partsCount: 18 },
  ];

  return (
    <div className="space-y-6 pb-8 animate-in fade-in duration-200">
      {/* Overview Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Workshop Overview</h1>
          <p className="text-slate-500 text-sm">
            Performance metrics and active service queue for today
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <div className="flex items-center gap-1.5 bg-green-50 dark:bg-green-950/40 text-green-700 dark:text-green-400 px-2.5 py-1 rounded-md text-xs font-medium border border-green-200/60 dark:border-green-800/60">
            <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
            <span>Workshop Live</span>
          </div>
          <button
            onClick={() => setCreateJobModalOpen(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-3.5 py-1.5 rounded-md text-xs font-semibold transition shadow-xs flex items-center gap-1"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>+ New Job Card</span>
          </button>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Daily Revenue</p>
          <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">₹{totalRevenueToday.toLocaleString('en-IN')}</p>
          <p className="text-xs text-green-600 dark:text-green-400 mt-2 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> ↑ 12% vs yesterday
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Jobs Pending</p>
          <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">{activeJobs.length}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
            {readyCount} ready for pickup
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Spare Parts Stock</p>
          <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">
            {Math.round(((spareParts.length - lowStockParts.length) / (spareParts.length || 1)) * 100)}%
          </p>
          <p className={`text-xs mt-2 flex items-center gap-1 ${lowStockParts.length > 0 ? 'text-amber-600 dark:text-amber-400 font-medium' : 'text-slate-500'}`}>
            ⚠ {lowStockParts.length} items low stock
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Avg. Service Time</p>
          <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">1h 45m</p>
          <p className="text-xs text-green-600 dark:text-green-400 mt-2 flex items-center gap-1">
            ↓ 8m improvement
          </p>
        </div>
      </div>

      {/* Tables & Side Widgets Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Active Jobs Service Queue */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col">
          <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">Active Service Queue</h3>
            <button
              onClick={() => setActiveTab('jobs')}
              className="text-xs text-blue-600 dark:text-blue-400 font-medium hover:underline"
            >
              View All
            </button>
          </div>

          <div className="flex-1 overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-100 dark:border-slate-800">
                <tr>
                  <th className="px-4 py-2.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase">Vehicle</th>
                  <th className="px-4 py-2.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase">Service Type</th>
                  <th className="px-4 py-2.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase">Mechanic</th>
                  <th className="px-4 py-2.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase">Status</th>
                  <th className="px-4 py-2.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase">ETC</th>
                </tr>
              </thead>
              <tbody className="text-sm divide-y divide-slate-100 dark:divide-slate-800/60">
                {activeJobs.slice(0, 5).map((job) => {
                  let badgeStyle = 'bg-slate-100 text-slate-600';
                  if (job.status === 'Work In Progress') badgeStyle = 'bg-blue-100 text-blue-700 dark:bg-blue-950/80 dark:text-blue-300';
                  else if (job.status === 'Waiting Parts') badgeStyle = 'bg-amber-100 text-amber-700 dark:bg-amber-950/80 dark:text-amber-300';
                  else if (job.status === 'Ready For Delivery') badgeStyle = 'bg-green-100 text-green-700 dark:bg-green-950/80 dark:text-green-300';

                  return (
                    <tr
                      key={job.id}
                      onClick={() => setSelectedJobCardId(job.id)}
                      className="border-b border-slate-50 dark:border-slate-800/40 hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition cursor-pointer"
                    >
                      <td className="px-4 py-3">
                        <span className="font-semibold text-slate-900 dark:text-slate-100 block">{job.vehicleModel}</span>
                        <span className="text-[11px] text-slate-400 font-mono">{job.registrationNumber}</span>
                      </td>
                      <td className="px-4 py-3 text-slate-700 dark:text-slate-300">{job.serviceType}</td>
                      <td className="px-4 py-3 text-slate-600 dark:text-slate-400">{job.assignedMechanicName}</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium uppercase tracking-wider ${badgeStyle}`}>
                          {job.status === 'Work In Progress' ? 'In-Work' : job.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 font-mono text-xs text-slate-600 dark:text-slate-400">
                        {job.estimatedDeliveryTime ? new Date(job.estimatedDeliveryTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '15:30'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Side Widgets */}
        <div className="space-y-6">
          {/* Low Stock Alert Card */}
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm p-5">
            <div className="flex items-center gap-2 mb-3 text-amber-600 dark:text-amber-400">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">Low Stock Alert</h4>
            </div>
            <div className="space-y-3">
              {lowStockParts.slice(0, 3).map((p) => (
                <div key={p.id} className="flex justify-between items-center text-xs">
                  <span className="text-slate-600 dark:text-slate-300 font-medium truncate max-w-[170px]">{p.name}</span>
                  <span className={`font-bold ${p.stockQuantity === 0 ? 'text-red-600 dark:text-red-400' : 'text-amber-600 dark:text-amber-400'}`}>
                    {p.stockQuantity} units
                  </span>
                </div>
              ))}
            </div>
            <button
              onClick={() => setActiveTab('inventory')}
              className="w-full mt-4 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 py-2 rounded-md text-xs font-semibold hover:bg-slate-200 dark:hover:bg-slate-700 transition"
            >
              Order Supplies
            </button>
          </div>

          {/* Service Target Card */}
          <div className="bg-blue-600 rounded-xl p-5 text-white shadow-sm">
            <h4 className="text-xs font-semibold uppercase tracking-wider opacity-80 mb-4">Service Target</h4>
            <div className="flex items-center justify-between">
              <div className="text-3xl font-bold italic">{completedJobsToday} / 20</div>
              <div className="w-12 h-12 rounded-full border-4 border-blue-400 border-t-white flex items-center justify-center text-[11px] font-bold">
                {Math.min(100, Math.round((completedJobsToday / 20) * 100))}%
              </div>
            </div>
            <p className="text-xs mt-3 opacity-80">
              {Math.max(0, 20 - completedJobsToday)} more jobs to hit today's target.
            </p>
          </div>
        </div>
      </div>

      {/* Revenue & Weekly Trends Chart */}
      <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Weekly Revenue & Service Trends</h3>
            <p className="text-xs text-slate-500">Service labour and spare parts revenue breakdown</p>
          </div>
          <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950 px-2.5 py-1 rounded-md border border-blue-100 dark:border-blue-900">
            This Week
          </span>
        </div>

        <div className="h-60 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563eb" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" opacity={0.6} />
              <XAxis dataKey="day" tickLine={false} tick={{ fill: '#64748b', fontSize: 11 }} />
              <YAxis tickLine={false} tick={{ fill: '#64748b', fontSize: 11 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1e293b',
                  borderColor: '#334155',
                  borderRadius: '0.5rem',
                  color: '#fff',
                  fontSize: '12px',
                }}
                formatter={(val: any) => [`₹${val}`, 'Revenue']}
              />
              <Area type="monotone" dataKey="revenue" stroke="#2563eb" strokeWidth={2.5} fillOpacity={1} fill="url(#colorRev)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
