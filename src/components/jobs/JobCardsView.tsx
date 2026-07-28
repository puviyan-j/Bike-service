import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { JobStatus } from '../../types';
import {
  Wrench,
  PlusCircle,
  Search,
  Filter,
  Eye,
  MessageSquare,
  FileSpreadsheet,
  Clock,
  User,
  CheckCircle,
  AlertCircle,
  ChevronRight,
  Sparkles,
} from 'lucide-react';

export const JobCardsView: React.FC = () => {
  const {
    jobCards,
    updateJobCardStatus,
    setCreateJobModalOpen,
    setCreateInvoiceModalOpen,
    setSelectedJobCardId,
    setWhatsAppModalData,
    addInvoice,
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<string>('All');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');

  const statusList = [
    'All',
    'Pending',
    'In Inspection',
    'Work In Progress',
    'Waiting Parts',
    'Quality Check',
    'Ready For Delivery',
    'Completed',
    'Invoiced',
  ];

  const filteredJobs = jobCards.filter((job) => {
    const matchesSearch =
      (job.id || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (job.registrationNumber || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (job.customerName || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (job.brandModel || '').toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = selectedStatusFilter === 'All' || job.status === selectedStatusFilter;

    return matchesSearch && matchesStatus;
  });

  const handleWhatsAppAlert = (job: typeof jobCards[0]) => {
    const msg = `Dear ${job.customerName},\nYour bike ${job.brandModel} (${job.registrationNumber}) Job Card ${job.id} status is now: *${job.status}*.\nEstimated Amount: ₹${job.totalAmount}.\nThank you for choosing Bike Service Pro!`;
    setWhatsAppModalData({
      phone: job.customerPhone,
      name: job.customerName,
      text: msg,
    });
  };

  const handleQuickConvertInvoice = (job: typeof jobCards[0]) => {
    if (job.invoiceId) {
      alert(`Invoice ${job.invoiceId} already exists for this Job Card.`);
      return;
    }
    const newInv = addInvoice({
      jobCardId: job.id,
      customerId: job.customerId,
      customerName: job.customerName,
      customerPhone: job.customerPhone,
      registrationNumber: job.registrationNumber,
      brandModel: job.brandModel,
      items: job.items,
      subtotal: job.finalLaborCost + job.finalPartsCost,
      discountAmount: job.discountAmount,
      cgstAmount: job.taxAmount / 2,
      sgstAmount: job.taxAmount / 2,
      igstAmount: 0,
      totalAmount: job.totalAmount,
      paidAmount: 0,
      balanceDue: job.totalAmount,
      paymentStatus: 'Unpaid',
      termsAndConditions: 'Warranty 30 days or 1000 km.',
    });
    alert(`Success! Invoice ${newInv.id} created for Job Card ${job.id}`);
  };

  return (
    <div className="space-y-6 pb-8 animate-in fade-in duration-200">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Wrench className="w-5 h-5 text-indigo-500" />
            <span>Service Job Cards</span>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
              {filteredJobs.length} Jobs
            </span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Manage intake, mechanic assignments, visual inspections, and repair workflow.
          </p>
        </div>

        <button
          onClick={() => setCreateJobModalOpen(true)}
          className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-white font-semibold text-xs shadow-md shadow-indigo-600/30 transition active:scale-[0.98]"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Create New Job Card</span>
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* Search Box */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by Job ID, Vehicle No, Customer Name, Bike model..."
              className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-medium text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:border-indigo-500 transition"
            />
          </div>

          {/* View Toggle */}
          <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl shrink-0 text-xs">
            <button
              onClick={() => setViewMode('grid')}
              className={`px-3 py-1 rounded-lg font-medium transition ${
                viewMode === 'grid' ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-2xs' : 'text-slate-500'
              }`}
            >
              Grid Cards
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`px-3 py-1 rounded-lg font-medium transition ${
                viewMode === 'table' ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-2xs' : 'text-slate-500'
              }`}
            >
              List Table
            </button>
          </div>
        </div>

        {/* Status Pill Filters */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs">
          {statusList.map((st) => (
            <button
              key={st}
              onClick={() => setSelectedStatusFilter(st)}
              className={`px-3 py-1.5 rounded-xl font-medium whitespace-nowrap transition ${
                selectedStatusFilter === st
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Grid or Table Display */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredJobs.map((job) => (
            <div
              key={job.id}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-xs hover:border-indigo-500/50 transition duration-150 flex flex-col justify-between"
            >
              <div>
                {/* Header info */}
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div>
                    <span className="font-mono text-xs font-bold text-slate-900 dark:text-slate-100">
                      {job.id}
                    </span>
                    <span className="text-[10px] font-mono font-bold block text-indigo-600 dark:text-indigo-400 mt-0.5">
                      {job.registrationNumber}
                    </span>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                      job.status === 'Ready For Delivery'
                        ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400'
                        : job.status === 'Work In Progress'
                        ? 'bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-400'
                        : job.status === 'Waiting Parts'
                        ? 'bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-400'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {job.status}
                  </span>
                </div>

                {/* Bike & Customer */}
                <div className="space-y-1 mb-3">
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200">{job.brandModel}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
                    <User className="w-3.5 h-3.5" />
                    <span>{job.customerName} ({job.customerPhone})</span>
                  </p>
                </div>

                {/* Complaints Summary */}
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 mb-4 text-xs">
                  <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Complaints</span>
                  <ul className="list-disc list-inside space-y-0.5 text-slate-600 dark:text-slate-300">
                    {job.complaints.slice(0, 2).map((c, i) => (
                      <li key={i} className="truncate">{c}</li>
                    ))}
                    {job.complaints.length > 2 && (
                      <span className="text-[10px] text-indigo-500 font-semibold">
                        +{job.complaints.length - 2} more...
                      </span>
                    )}
                  </ul>
                </div>

                {/* Mechanic & Estimate */}
                <div className="flex items-center justify-between text-xs py-2 border-t border-slate-100 dark:border-slate-800">
                  <span className="text-slate-500">Mechanic:</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                    {job.assignedMechanicName || 'Unassigned'}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs py-1">
                  <span className="text-slate-500">Est. Total:</span>
                  <span className="font-mono font-bold text-slate-900 dark:text-slate-100">
                    ₹{job.totalAmount.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              {/* Actions Footer */}
              <div className="pt-4 mt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                <button
                  onClick={() => setSelectedJobCardId(job.id)}
                  className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 text-slate-700 dark:text-slate-200 hover:text-indigo-600 text-xs font-medium transition"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Inspect</span>
                </button>

                <button
                  onClick={() => handleWhatsAppAlert(job)}
                  className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-100 transition"
                  title="Send WhatsApp Update"
                >
                  <MessageSquare className="w-4 h-4" />
                </button>

                {!job.invoiceId && (
                  <button
                    onClick={() => handleQuickConvertInvoice(job)}
                    className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 transition"
                    title="Generate GST Invoice"
                  >
                    <FileSpreadsheet className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Table View */
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-slate-500 font-semibold uppercase text-[10px]">
                  <th className="p-3.5">Job ID</th>
                  <th className="p-3.5">Vehicle & Customer</th>
                  <th className="p-3.5">Mechanic</th>
                  <th className="p-3.5">Status</th>
                  <th className="p-3.5">Est. Total</th>
                  <th className="p-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                {filteredJobs.map((job) => (
                  <tr key={job.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
                    <td className="p-3.5 font-mono font-bold text-slate-900 dark:text-slate-100">{job.id}</td>
                    <td className="p-3.5">
                      <p className="font-bold text-slate-900 dark:text-slate-100">{job.registrationNumber}</p>
                      <p className="text-[11px] text-slate-500">{job.brandModel} • {job.customerName}</p>
                    </td>
                    <td className="p-3.5 font-medium text-slate-700 dark:text-slate-300">
                      {job.assignedMechanicName || 'Unassigned'}
                    </td>
                    <td className="p-3.5">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
                        {job.status}
                      </span>
                    </td>
                    <td className="p-3.5 font-mono font-bold text-slate-900 dark:text-slate-100">
                      ₹{job.totalAmount.toLocaleString('en-IN')}
                    </td>
                    <td className="p-3.5 text-right space-x-2">
                      <button
                        onClick={() => setSelectedJobCardId(job.id)}
                        className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-indigo-100 text-slate-600 dark:text-slate-300 hover:text-indigo-600 transition"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
