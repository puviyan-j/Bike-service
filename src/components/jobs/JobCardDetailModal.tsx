import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { JobStatus, JobCardLineItem } from '../../types';
import {
  Wrench,
  X,
  User,
  Bike,
  CheckCircle2,
  AlertCircle,
  Plus,
  Trash2,
  Clock,
  Send,
  FileSpreadsheet,
  Gauge,
  Fuel,
  ShieldCheck,
  Camera,
  Image as ImageIcon,
} from 'lucide-react';

export const JobCardDetailModal: React.FC = () => {
  const {
    selectedJobCardId,
    setSelectedJobCardId,
    jobCards,
    employees,
    spareParts,
    services,
    updateJobCard,
    updateJobCardStatus,
    setWhatsAppModalData,
    addInvoice,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'inspection' | 'items' | 'timeline'>('items');
  const [selectedPartId, setSelectedPartId] = useState('');
  const [selectedServiceId, setSelectedServiceId] = useState('');

  if (!selectedJobCardId) return null;

  const job = jobCards.find((j) => j.id === selectedJobCardId);
  if (!job) return null;

  const statusOptions: JobStatus[] = [
    'Pending',
    'In Inspection',
    'Work In Progress',
    'Waiting Parts',
    'Quality Check',
    'Ready For Delivery',
    'Completed',
    'Invoiced',
    'Cancelled',
  ];

  const handleMechanicChange = (mechanicId: string) => {
    const mech = employees.find((e) => e.id === mechanicId);
    if (!mech) return;
    updateJobCard({
      ...job,
      assignedMechanicId: mech.id,
      assignedMechanicName: mech.name,
    });
  };

  const handleStatusChange = (status: JobStatus) => {
    updateJobCardStatus(job.id, status, `Manual status update to ${status}`);
  };

  const handleAddSparePartItem = () => {
    if (!selectedPartId) return;
    const part = spareParts.find((s) => s.id === selectedPartId);
    if (!part) return;

    const newItem: JobCardLineItem = {
      id: `L-${Date.now()}`,
      type: 'SparePart',
      itemId: part.id,
      name: part.name,
      codeOrHsn: part.hsnCode,
      quantity: 1,
      unitPrice: part.sellingPrice,
      discountPct: 0,
      gstRate: part.gstRate,
      totalAmount: part.sellingPrice,
    };

    const newItems = [...job.items, newItem];
    recalculateAndUpdateJob(newItems);
    setSelectedPartId('');
  };

  const handleAddServiceItem = () => {
    if (!selectedServiceId) return;
    const srv = services.find((s) => s.id === selectedServiceId);
    if (!srv) return;

    const newItem: JobCardLineItem = {
      id: `L-${Date.now()}`,
      type: 'Service',
      itemId: srv.id,
      name: srv.name,
      quantity: 1,
      unitPrice: srv.standardPrice,
      discountPct: 0,
      gstRate: srv.gstRate,
      totalAmount: srv.standardPrice,
    };

    const newItems = [...job.items, newItem];
    recalculateAndUpdateJob(newItems);
    setSelectedServiceId('');
  };

  const handleRemoveItem = (itemId: string) => {
    const newItems = job.items.filter((i) => i.id !== itemId);
    recalculateAndUpdateJob(newItems);
  };

  const recalculateAndUpdateJob = (newItems: JobCardLineItem[]) => {
    let laborSub = 0;
    let partsSub = 0;
    let tax = 0;

    newItems.forEach((item) => {
      const lineNet = item.quantity * item.unitPrice * (1 - item.discountPct / 100);
      const lineTax = lineNet * (item.gstRate / 100);
      if (item.type === 'Service') laborSub += lineNet;
      else partsSub += lineNet;
      tax += lineTax;
    });

    const total = laborSub + partsSub + tax;

    updateJobCard({
      ...job,
      items: newItems,
      finalLaborCost: Math.round(laborSub),
      finalPartsCost: Math.round(partsSub),
      taxAmount: Math.round(tax),
      totalAmount: Math.round(total),
    });
  };

  const handleGenerateInvoice = () => {
    if (job.invoiceId) {
      alert(`Invoice already created: ${job.invoiceId}`);
      return;
    }
    const inv = addInvoice({
      jobCardId: job.id,
      customerId: job.customerId,
      customerName: job.customerName,
      customerPhone: job.customerPhone,
      registrationNumber: job.registrationNumber,
      brandModel: job.brandModel,
      items: job.items,
      subtotal: job.finalLaborCost + job.finalPartsCost,
      discountAmount: job.discountAmount,
      cgstAmount: Math.round(job.taxAmount / 2),
      sgstAmount: Math.round(job.taxAmount / 2),
      igstAmount: 0,
      totalAmount: job.totalAmount,
      paidAmount: 0,
      balanceDue: job.totalAmount,
      paymentStatus: 'Unpaid',
      termsAndConditions: 'Warranty 30 days or 1,000 km.',
    });
    alert(`Success! Generated Invoice ${inv.id}`);
    setSelectedJobCardId(null);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-150">
      <div className="bg-white dark:bg-slate-900 w-full max-w-4xl rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-5 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white">
              <Wrench className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-base font-mono">{job.id}</h3>
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  {job.registrationNumber}
                </span>
              </div>
              <p className="text-xs text-slate-400">
                {job.brandModel} • Customer: {job.customerName} ({job.customerPhone})
              </p>
            </div>
          </div>

          <button
            onClick={() => setSelectedJobCardId(null)}
            className="p-1.5 rounded-xl hover:bg-slate-800 text-slate-400 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Workflow Toolbar */}
        <div className="px-5 py-3 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
          {/* Status Selector */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Current Status:</span>
            <select
              value={job.status}
              onChange={(e) => handleStatusChange(e.target.value as JobStatus)}
              className="bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-400 focus:outline-none"
            >
              {statusOptions.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          {/* Mechanic Selector */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Assigned Mechanic:</span>
            <select
              value={job.assignedMechanicId || ''}
              onChange={(e) => handleMechanicChange(e.target.value)}
              className="bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-1.5 text-xs font-semibold text-slate-800 dark:text-slate-200 focus:outline-none"
            >
              <option value="">-- Select Mechanic --</option>
              {employees.map((emp) => (
                <option key={emp.id} value={emp.id}>
                  {emp.name} ({emp.role})
                </option>
              ))}
            </select>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2">
            {!job.invoiceId ? (
              <button
                onClick={handleGenerateInvoice}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow transition"
              >
                <FileSpreadsheet className="w-3.5 h-3.5" />
                <span>Generate Invoice</span>
              </button>
            ) : (
              <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950 px-2.5 py-1 rounded-lg">
                Invoiced ({job.invoiceId})
              </span>
            )}
          </div>
        </div>

        {/* Modal Tabs Navigation */}
        <div className="flex border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-5 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('items')}
            className={`py-3 px-4 border-b-2 transition ${
              activeTab === 'items'
                ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Services & Spare Parts ({job.items.length})
          </button>
          <button
            onClick={() => setActiveTab('inspection')}
            className={`py-3 px-4 border-b-2 transition ${
              activeTab === 'inspection'
                ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Visual Bike Inspection & Photos
          </button>
          <button
            onClick={() => setActiveTab('timeline')}
            className={`py-3 px-4 border-b-2 transition ${
              activeTab === 'timeline'
                ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Job Timeline & Notes ({job.timeline.length})
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-5 overflow-y-auto space-y-5 flex-1">
          {activeTab === 'items' && (
            <div className="space-y-5">
              {/* Add Spares or Service Controls */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50 dark:bg-slate-800/40 p-4 rounded-2xl border border-slate-200 dark:border-slate-700">
                {/* Add Service Labour */}
                <div className="flex gap-2">
                  <select
                    value={selectedServiceId}
                    onChange={(e) => setSelectedServiceId(e.target.value)}
                    className="flex-1 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-800 dark:text-slate-200 focus:outline-none"
                  >
                    <option value="">+ Add Service Labour Charge...</option>
                    {services.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} (₹{s.standardPrice})
                      </option>
                    ))}
                  </select>
                  <button
                    onClick={handleAddServiceItem}
                    className="px-3 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold"
                  >
                    Add
                  </button>
                </div>

                {/* Add Spare Part */}
                <div className="flex gap-2">
                  <select
                    value={selectedPartId}
                    onChange={(e) => setSelectedPartId(e.target.value)}
                    className="flex-1 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-800 dark:text-slate-200 focus:outline-none"
                  >
                    <option value="">+ Add Spare Part from Inventory...</option>
                    {spareParts.map((sp) => (
                      <option key={sp.id} value={sp.id}>
                        {sp.name} - ₹{sp.sellingPrice} ({sp.stockQuantity} in stock)
                      </option>
                    ))}
                  </select>
                  <button
                    onClick={handleAddSparePartItem}
                    className="px-3 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-semibold"
                  >
                    Add
                  </button>
                </div>
              </div>

              {/* Items Table */}
              <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-2xl">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="bg-slate-100 dark:bg-slate-800 text-slate-500 font-semibold uppercase text-[10px]">
                      <th className="p-3">Item Description</th>
                      <th className="p-3 text-center">Type</th>
                      <th className="p-3 text-center">Qty</th>
                      <th className="p-3 text-right">Unit Rate</th>
                      <th className="p-3 text-center">GST %</th>
                      <th className="p-3 text-right">Total</th>
                      <th className="p-3 text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {job.items.map((item) => (
                      <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                        <td className="p-3 font-semibold text-slate-900 dark:text-slate-100">{item.name}</td>
                        <td className="p-3 text-center">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              item.type === 'Service'
                                ? 'bg-indigo-100 text-indigo-700'
                                : 'bg-emerald-100 text-emerald-700'
                            }`}
                          >
                            {item.type}
                          </span>
                        </td>
                        <td className="p-3 text-center font-bold">{item.quantity}</td>
                        <td className="p-3 text-right font-mono">₹{item.unitPrice}</td>
                        <td className="p-3 text-center font-mono">{item.gstRate}%</td>
                        <td className="p-3 text-right font-mono font-bold text-slate-900 dark:text-slate-100">
                          ₹{item.totalAmount}
                        </td>
                        <td className="p-3 text-center">
                          <button
                            onClick={() => handleRemoveItem(item.id)}
                            className="p-1 rounded text-rose-500 hover:bg-rose-50 transition"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Totals Summary */}
              <div className="p-4 bg-slate-900 text-white rounded-2xl flex flex-wrap justify-between items-center gap-4">
                <div className="space-y-1 text-xs text-slate-300">
                  <p>Labor Subtotal: <span className="font-mono font-bold text-white">₹{job.finalLaborCost}</span></p>
                  <p>Spare Parts Subtotal: <span className="font-mono font-bold text-white">₹{job.finalPartsCost}</span></p>
                  <p>GST Taxes: <span className="font-mono font-bold text-white">₹{job.taxAmount}</span></p>
                </div>
                <div className="text-right">
                  <span className="text-xs uppercase tracking-wider text-slate-400 block">Total Payable Estimate</span>
                  <span className="text-2xl font-black text-emerald-400 font-mono">
                    ₹{job.totalAmount.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'inspection' && (
            <div className="space-y-6">
              {/* Bike Parameters */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs">
                  <span className="text-slate-400 block mb-1 flex items-center gap-1">
                    <Gauge className="w-3.5 h-3.5 text-indigo-500" />
                    <span>Odometer</span>
                  </span>
                  <span className="font-bold text-slate-800 dark:text-slate-100 font-mono">{job.odometer} km</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs">
                  <span className="text-slate-400 block mb-1 flex items-center gap-1">
                    <Fuel className="w-3.5 h-3.5 text-amber-500" />
                    <span>Fuel Level</span>
                  </span>
                  <span className="font-bold text-slate-800 dark:text-slate-100">{job.inspection.fuelLevel}</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs">
                  <span className="text-slate-400 block mb-1">Battery Status</span>
                  <span className="font-bold text-emerald-600">{job.inspection.batteryStatus}</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs">
                  <span className="text-slate-400 block mb-1">Brake Condition</span>
                  <span className="font-bold text-amber-600">{job.inspection.brakeCondition}</span>
                </div>
              </div>

              {/* Scratches & Accessories Checklist */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                  <h4 className="font-bold text-xs text-slate-900 dark:text-slate-100 mb-2">
                    Scratches & Dents Logged
                  </h4>
                  {job.inspection.scratchesOrDents.length === 0 ? (
                    <p className="text-xs text-slate-400">No major body scratches logged.</p>
                  ) : (
                    <ul className="list-disc list-inside text-xs text-slate-700 dark:text-slate-300 space-y-1">
                      {job.inspection.scratchesOrDents.map((s, i) => (
                        <li key={i}>{s}</li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                  <h4 className="font-bold text-xs text-slate-900 dark:text-slate-100 mb-2">
                    Accessories Handover Checklist
                  </h4>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className={`w-4 h-4 ${job.inspection.helmetLeft ? 'text-emerald-500' : 'text-slate-300'}`} />
                      <span>Helmet Handed Over</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className={`w-4 h-4 ${job.inspection.toolKitPresent ? 'text-emerald-500' : 'text-slate-300'}`} />
                      <span>Tool Kit Present</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className={`w-4 h-4 ${job.inspection.mirrorsIntact ? 'text-emerald-500' : 'text-slate-300'}`} />
                      <span>Both Mirrors Intact</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Photos Gallery */}
              <div>
                <h4 className="font-bold text-xs text-slate-900 dark:text-slate-100 mb-2 flex items-center gap-2">
                  <Camera className="w-4 h-4 text-indigo-500" />
                  <span>Before Service Condition Photos</span>
                </h4>
                {job.inspection.beforePhotos.length === 0 ? (
                  <div className="p-6 bg-slate-100 dark:bg-slate-800/40 rounded-2xl text-center text-slate-400 text-xs">
                    No intake photos uploaded.
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {job.inspection.beforePhotos.map((url, i) => (
                      <img
                        key={i}
                        src={url}
                        alt={`Before intake ${i}`}
                        className="w-full h-32 object-cover rounded-xl border border-slate-200 dark:border-slate-700 shadow-xs"
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'timeline' && (
            <div className="space-y-4">
              <h4 className="font-bold text-xs text-slate-900 dark:text-slate-100 mb-2 flex items-center gap-2">
                <Clock className="w-4 h-4 text-indigo-500" />
                <span>Job Workflow Audit Log</span>
              </h4>

              <div className="space-y-3 relative before:absolute before:inset-0 before:left-3.5 before:w-0.5 before:bg-slate-200 dark:before:bg-slate-800">
                {job.timeline.map((ev) => (
                  <div key={ev.id} className="relative pl-8 flex items-start gap-3">
                    <div className="absolute left-2 top-1.5 w-3 h-3 rounded-full bg-indigo-600 ring-4 ring-white dark:ring-slate-900" />
                    <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 flex-1 text-xs">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-bold text-indigo-600 dark:text-indigo-400">{ev.status}</span>
                        <span className="text-[10px] text-slate-400">{ev.timestamp}</span>
                      </div>
                      <p className="text-slate-700 dark:text-slate-300">{ev.notes || 'Status updated'}</p>
                      <p className="text-[10px] text-slate-400 mt-1">By: {ev.updatedBy}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
