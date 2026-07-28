import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { PaymentMethod } from '../../types';
import {
  FileSpreadsheet,
  PlusCircle,
  Search,
  Printer,
  MessageSquare,
  IndianRupee,
  CheckCircle2,
  Clock,
  AlertCircle,
  CreditCard,
  X,
  Plus,
} from 'lucide-react';

export const BillingView: React.FC = () => {
  const {
    invoices,
    setCreateInvoiceModalOpen,
    setSelectedInvoiceForPrintId,
    setWhatsAppModalData,
    recordPayment,
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('All');

  // Record Payment Modal State
  const [recordingInvoiceId, setRecordingInvoiceId] = useState<string | null>(null);
  const [payAmount, setPayAmount] = useState<number>(0);
  const [payMethod, setPayMethod] = useState<PaymentMethod>('UPI');
  const [payRef, setPayRef] = useState('UPI/GPay/Ref');

  // Calculated Summary Metrics
  const totalInvoiced = invoices.reduce((acc, i) => acc + i.totalAmount, 0);
  const totalCollected = invoices.reduce((acc, i) => acc + i.paidAmount, 0);
  const totalDue = invoices.reduce((acc, i) => acc + i.balanceDue, 0);
  const totalCGST = invoices.reduce((acc, i) => acc + i.cgstAmount, 0);
  const totalSGST = invoices.reduce((acc, i) => acc + i.sgstAmount, 0);

  const filteredInvoices = invoices.filter((inv) => {
    const matchesSearch =
      (inv.id || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (inv.customerName || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (inv.registrationNumber || '').toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = filterStatus === 'All' || inv.paymentStatus === filterStatus;

    return matchesSearch && matchesStatus;
  });

  const handleOpenRecordPayment = (inv: typeof invoices[0]) => {
    setRecordingInvoiceId(inv.id);
    setPayAmount(inv.balanceDue);
    setPayRef(`UPI/${Date.now().toString().slice(-6)}/GPay`);
  };

  const handleConfirmPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!recordingInvoiceId || payAmount <= 0) return;
    recordPayment(recordingInvoiceId, payAmount, payMethod, payRef);
    setRecordingInvoiceId(null);
  };

  const handleWhatsAppInvoice = (inv: typeof invoices[0]) => {
    const msg = `Dear ${inv.customerName},\nThank you for choosing Bike Service Pro.\nYour Tax Invoice *${inv.id}* for vehicle *${inv.registrationNumber}* is generated.\nTotal Amount: ₹${inv.totalAmount}\nPaid: ₹${inv.paidAmount}\nBalance Due: ₹${inv.balanceDue}.\nUPI Pay: bikeservicepro@hdfcbank`;
    setWhatsAppModalData({
      phone: inv.customerPhone,
      name: inv.customerName,
      text: msg,
    });
  };

  return (
    <div className="space-y-6 pb-8 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <FileSpreadsheet className="w-5 h-5 text-emerald-500" />
            <span>Billing & GST Invoices</span>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400">
              {filteredInvoices.length} Invoices
            </span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            GST compliant tax invoices, partial payments, and POS thermal receipts.
          </p>
        </div>

        <button
          onClick={() => setCreateInvoiceModalOpen(true)}
          className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white font-semibold text-xs shadow-md shadow-emerald-600/30 transition active:scale-[0.98]"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Generate New Invoice</span>
        </button>
      </div>

      {/* GST Financial Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400 block">Total Billed Sales</span>
          <div className="text-xl font-bold font-mono text-slate-900 dark:text-slate-100 mt-1">
            ₹{totalInvoiced.toLocaleString('en-IN')}
          </div>
          <span className="text-[10px] text-slate-400">All tax invoices</span>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400 block">Collected Payment</span>
          <div className="text-xl font-bold font-mono text-emerald-600 dark:text-emerald-400 mt-1">
            ₹{totalCollected.toLocaleString('en-IN')}
          </div>
          <span className="text-[10px] text-emerald-500">Received via UPI/Cash/Card</span>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400 block">Outstanding Due</span>
          <div className="text-xl font-bold font-mono text-rose-600 dark:text-rose-400 mt-1">
            ₹{totalDue.toLocaleString('en-IN')}
          </div>
          <span className="text-[10px] text-rose-500">Unpaid balances</span>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400 block">Total GST Collected (CGST+SGST)</span>
          <div className="text-xl font-bold font-mono text-indigo-600 dark:text-indigo-400 mt-1">
            ₹{(totalCGST + totalSGST).toLocaleString('en-IN')}
          </div>
          <span className="text-[10px] text-indigo-400">CGST ₹{totalCGST} + SGST ₹{totalSGST}</span>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by Invoice No, Customer, Plate No..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-medium text-slate-900 dark:text-slate-100 focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto text-xs">
          {['All', 'Paid', 'Partial', 'Unpaid'].map((st) => (
            <button
              key={st}
              onClick={() => setFilterStatus(st)}
              className={`px-3 py-1.5 rounded-xl font-medium transition ${
                filterStatus === st
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Invoices Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-slate-500 font-semibold uppercase text-[10px]">
                <th className="p-3.5">Invoice ID</th>
                <th className="p-3.5">Date</th>
                <th className="p-3.5">Customer & Bike</th>
                <th className="p-3.5">Total Amount</th>
                <th className="p-3.5">Paid / Due</th>
                <th className="p-3.5">Payment Status</th>
                <th className="p-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
              {filteredInvoices.map((inv) => (
                <tr key={inv.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
                  <td className="p-3.5 font-mono font-bold text-slate-900 dark:text-slate-100">{inv.id}</td>
                  <td className="p-3.5 text-slate-500">{inv.invoiceDate}</td>
                  <td className="p-3.5">
                    <p className="font-bold text-slate-900 dark:text-slate-100">{inv.customerName}</p>
                    <p className="text-[11px] text-slate-500 font-mono">{inv.registrationNumber}</p>
                  </td>
                  <td className="p-3.5 font-mono font-bold text-slate-900 dark:text-slate-100">
                    ₹{inv.totalAmount.toLocaleString('en-IN')}
                  </td>
                  <td className="p-3.5 font-mono">
                    <span className="text-emerald-600 font-semibold block">Paid: ₹{inv.paidAmount}</span>
                    {inv.balanceDue > 0 && <span className="text-rose-600 block">Due: ₹{inv.balanceDue}</span>}
                  </td>
                  <td className="p-3.5">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        inv.paymentStatus === 'Paid'
                          ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400'
                          : inv.paymentStatus === 'Partial'
                          ? 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-400'
                          : 'bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-400'
                      }`}
                    >
                      {inv.paymentStatus}
                    </span>
                  </td>
                  <td className="p-3.5 text-right space-x-1">
                    {inv.balanceDue > 0 && (
                      <button
                        onClick={() => handleOpenRecordPayment(inv)}
                        className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-[11px] transition shadow-xs"
                      >
                        + Pay
                      </button>
                    )}
                    <button
                      onClick={() => setSelectedInvoiceForPrintId(inv.id)}
                      className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-indigo-600"
                      title="Print Invoice / Thermal POS"
                    >
                      <Printer className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleWhatsAppInvoice(inv)}
                      className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-emerald-600 hover:bg-emerald-50"
                      title="Share via WhatsApp"
                    >
                      <MessageSquare className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Record Payment Drawer / Modal */}
      {recordingInvoiceId && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">
                Record Payment for Invoice: {recordingInvoiceId}
              </h3>
              <button
                onClick={() => setRecordingInvoiceId(null)}
                className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleConfirmPayment} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Payment Amount (₹)
                </label>
                <input
                  type="number"
                  required
                  value={payAmount}
                  onChange={(e) => setPayAmount(Number(e.target.value))}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl p-3 font-mono font-bold text-lg text-slate-900 dark:text-slate-100 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Payment Method
                </label>
                <select
                  value={payMethod}
                  onChange={(e) => setPayMethod(e.target.value as PaymentMethod)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl p-3 text-xs text-slate-900 dark:text-slate-100 focus:outline-none"
                >
                  <option value="UPI">UPI / PhonePe / GPay</option>
                  <option value="Cash">Cash</option>
                  <option value="Card">Debit / Credit Card</option>
                  <option value="NetBanking">Net Banking / NEFT</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Transaction Reference / Receipt Ref
                </label>
                <input
                  type="text"
                  value={payRef}
                  onChange={(e) => setPayRef(e.target.value)}
                  placeholder="e.g. UPI/6201928371"
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl p-3 font-mono text-xs text-slate-900 dark:text-slate-100 focus:outline-none"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setRecordingInvoiceId(null)}
                  className="px-4 py-2 text-xs font-semibold text-slate-500"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-xs shadow-md shadow-emerald-600/30 transition"
                >
                  Confirm Payment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
