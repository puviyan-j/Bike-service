import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { PaymentMethod, JobCardLineItem } from '../../types';
import { FileSpreadsheet, X, Plus, Trash2, IndianRupee, Printer } from 'lucide-react';

export const CreateInvoiceModal: React.FC = () => {
  const {
    createInvoiceModalOpen,
    setCreateInvoiceModalOpen,
    customers,
    vehicles,
    jobCards,
    spareParts,
    services,
    addInvoice,
    setSelectedInvoiceForPrintId,
  } = useApp();

  const [fromJobCardId, setFromJobCardId] = useState('');
  const [selectedCustId, setSelectedCustId] = useState(customers[0]?.id || '');
  const [custName, setCustName] = useState(customers[0]?.name || '');
  const [custPhone, setCustPhone] = useState(customers[0]?.phone || '');
  const [regNo, setRegNo] = useState('TN 09 BX 4812');
  const [brandModel, setBrandModel] = useState('Royal Enfield Classic 350');

  const [lineItems, setLineItems] = useState<JobCardLineItem[]>([
    {
      id: `L1`,
      type: 'Service',
      itemId: services[0]?.id || 'SRV-01',
      name: services[0]?.name || 'General Periodic Service',
      quantity: 1,
      unitPrice: services[0]?.standardPrice || 650,
      discountPct: 0,
      gstRate: 18,
      totalAmount: services[0]?.standardPrice || 650,
    },
  ]);

  const [discountAmt, setDiscountAmt] = useState(0);
  const [initialPaid, setInitialPaid] = useState(0);
  const [payMethod, setPayMethod] = useState<PaymentMethod>('UPI');

  if (!createInvoiceModalOpen) return null;

  // Load items from Job Card if selected
  const handleSelectJobCard = (jcId: string) => {
    setFromJobCardId(jcId);
    const jc = jobCards.find((j) => j.id === jcId);
    if (jc) {
      setSelectedCustId(jc.customerId);
      setCustName(jc.customerName);
      setCustPhone(jc.customerPhone);
      setRegNo(jc.registrationNumber);
      setBrandModel(jc.brandModel);
      setLineItems(jc.items);
      setInitialPaid(jc.totalAmount);
    }
  };

  const handleAddItem = (type: 'Service' | 'SparePart', itemId: string) => {
    if (!itemId) return;
    if (type === 'Service') {
      const srv = services.find((s) => s.id === itemId);
      if (!srv) return;
      setLineItems((prev) => [
        ...prev,
        {
          id: `L-${Date.now()}`,
          type: 'Service',
          itemId: srv.id,
          name: srv.name,
          quantity: 1,
          unitPrice: srv.standardPrice,
          discountPct: 0,
          gstRate: srv.gstRate,
          totalAmount: srv.standardPrice,
        },
      ]);
    } else {
      const part = spareParts.find((p) => p.id === itemId);
      if (!part) return;
      setLineItems((prev) => [
        ...prev,
        {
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
        },
      ]);
    }
  };

  const handleRemoveItem = (id: string) => {
    setLineItems((prev) => prev.filter((i) => i.id !== id));
  };

  // Calculations
  const subtotal = lineItems.reduce((acc, i) => acc + i.quantity * i.unitPrice, 0);
  const taxTotal = lineItems.reduce((acc, i) => acc + (i.quantity * i.unitPrice * i.gstRate) / 100, 0);
  const netTotal = Math.max(0, subtotal + taxTotal - discountAmt);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const inv = addInvoice(
      {
        jobCardId: fromJobCardId || undefined,
        customerId: selectedCustId || 'CUST-GENERIC',
        customerName: custName,
        customerPhone: custPhone,
        registrationNumber: regNo,
        brandModel: brandModel,
        items: lineItems,
        subtotal: subtotal,
        discountAmount: discountAmt,
        cgstAmount: Math.round(taxTotal / 2),
        sgstAmount: Math.round(taxTotal / 2),
        igstAmount: 0,
        totalAmount: Math.round(netTotal),
        paidAmount: Math.min(initialPaid, Math.round(netTotal)),
        balanceDue: Math.max(0, Math.round(netTotal) - initialPaid),
        paymentStatus: initialPaid >= netTotal ? 'Paid' : initialPaid > 0 ? 'Partial' : 'Unpaid',
        paymentMethod: payMethod,
        termsAndConditions: '1. Service warranty 30 days or 1000 km.\n2. Goods sold not returnable.',
      },
      initialPaid > 0
        ? {
            amount: initialPaid,
            method: payMethod,
            ref: `UPI/${Date.now().toString().slice(-6)}`,
          }
        : undefined
    );

    setCreateInvoiceModalOpen(false);
    setSelectedInvoiceForPrintId(inv.id);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-150">
      <div className="bg-white dark:bg-slate-900 w-full max-w-3xl rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="p-5 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base">Generate GST Tax Invoice</h3>
              <p className="text-xs text-slate-400">Direct Counter Bill or Job Card Invoice</p>
            </div>
          </div>

          <button
            onClick={() => setCreateInvoiceModalOpen(false)}
            className="p-1.5 rounded-xl hover:bg-slate-800 text-slate-400 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5 overflow-y-auto">
          {/* Optional: Load from existing Job Card */}
          <div className="p-3 bg-emerald-50 dark:bg-emerald-950/30 rounded-2xl border border-emerald-200 dark:border-emerald-800/60">
            <label className="block text-xs font-semibold text-emerald-800 dark:text-emerald-300 mb-1">
              Load Items from Active Job Card (Optional)
            </label>
            <select
              value={fromJobCardId}
              onChange={(e) => handleSelectJobCard(e.target.value)}
              className="w-full bg-white dark:bg-slate-900 border border-emerald-300 dark:border-emerald-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-slate-100 focus:outline-none"
            >
              <option value="">-- Standalone Counter Sale Bill --</option>
              {jobCards.map((j) => (
                <option key={j.id} value={j.id}>
                  {j.id} - {j.customerName} ({j.registrationNumber}) - Est: ₹{j.totalAmount}
                </option>
              ))}
            </select>
          </div>

          {/* Customer & Vehicle Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Customer Name
              </label>
              <input
                type="text"
                required
                value={custName}
                onChange={(e) => setCustName(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 text-xs font-medium text-slate-900 dark:text-slate-100 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Phone</label>
              <input
                type="text"
                required
                value={custPhone}
                onChange={(e) => setCustPhone(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 text-xs font-medium text-slate-900 dark:text-slate-100 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Bike Plate No
              </label>
              <input
                type="text"
                required
                value={regNo}
                onChange={(e) => setRegNo(e.target.value.toUpperCase())}
                className="w-full font-mono bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 text-xs font-bold text-slate-900 dark:text-slate-100 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Brand & Model
              </label>
              <input
                type="text"
                required
                value={brandModel}
                onChange={(e) => setBrandModel(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 text-xs font-medium text-slate-900 dark:text-slate-100 focus:outline-none"
              />
            </div>
          </div>

          {/* Quick Add Items Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-slate-200 dark:border-slate-700">
            <div>
              <select
                onChange={(e) => {
                  handleAddItem('Service', e.target.value);
                  e.target.value = '';
                }}
                className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-800 dark:text-slate-200 focus:outline-none"
              >
                <option value="">+ Add Service Labour...</option>
                {services.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} (₹{s.standardPrice})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <select
                onChange={(e) => {
                  handleAddItem('SparePart', e.target.value);
                  e.target.value = '';
                }}
                className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-800 dark:text-slate-200 focus:outline-none"
              >
                <option value="">+ Add Spare Part from Inventory...</option>
                {spareParts.map((sp) => (
                  <option key={sp.id} value={sp.id}>
                    {sp.name} - ₹{sp.sellingPrice}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Line Items Table */}
          <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-2xl">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-slate-100 dark:bg-slate-800 text-slate-500 font-semibold uppercase text-[10px]">
                  <th className="p-3">Item Description</th>
                  <th className="p-3 text-center">Qty</th>
                  <th className="p-3 text-right">Price</th>
                  <th className="p-3 text-center">GST %</th>
                  <th className="p-3 text-right">Total</th>
                  <th className="p-3 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {lineItems.map((item) => (
                  <tr key={item.id}>
                    <td className="p-3 font-semibold text-slate-900 dark:text-slate-100">{item.name}</td>
                    <td className="p-3 text-center">
                      <input
                        type="number"
                        min={1}
                        value={item.quantity}
                        onChange={(e) => {
                          const qty = Number(e.target.value);
                          setLineItems((prev) =>
                            prev.map((i) =>
                              i.id === item.id
                                ? { ...i, quantity: qty, totalAmount: qty * i.unitPrice }
                                : i
                            )
                          );
                        }}
                        className="w-12 text-center bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-1 font-bold"
                      />
                    </td>
                    <td className="p-3 text-right font-mono">₹{item.unitPrice}</td>
                    <td className="p-3 text-center font-mono">{item.gstRate}%</td>
                    <td className="p-3 text-right font-mono font-bold">₹{item.quantity * item.unitPrice}</td>
                    <td className="p-3 text-center">
                      <button
                        type="button"
                        onClick={() => handleRemoveItem(item.id)}
                        className="p-1 text-rose-500 hover:bg-rose-50 rounded"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Totals & Initial Payment */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-900 text-white p-5 rounded-2xl">
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">Items Subtotal:</span>
                <span className="font-mono font-bold">₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">CGST (9%) + SGST (9%):</span>
                <span className="font-mono font-bold">₹{taxTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400">Discount (₹):</span>
                <input
                  type="number"
                  value={discountAmt}
                  onChange={(e) => setDiscountAmt(Number(e.target.value))}
                  className="w-24 text-right bg-slate-800 border border-slate-700 rounded-lg px-2 py-1 text-white font-mono font-bold"
                />
              </div>
            </div>

            <div className="text-right space-y-2">
              <span className="text-xs uppercase tracking-wider text-slate-400 block">Net Total Bill</span>
              <span className="text-2xl font-black text-emerald-400 font-mono">
                ₹{Math.round(netTotal).toLocaleString('en-IN')}
              </span>

              <div className="pt-2 border-t border-slate-800 flex items-center justify-end gap-2 text-xs">
                <span className="text-slate-400">Collect Payment:</span>
                <input
                  type="number"
                  value={initialPaid}
                  onChange={(e) => setInitialPaid(Number(e.target.value))}
                  placeholder="Amount"
                  className="w-24 text-right bg-slate-800 border border-slate-700 rounded-lg px-2 py-1 text-emerald-400 font-mono font-bold"
                />
                <select
                  value={payMethod}
                  onChange={(e) => setPayMethod(e.target.value as PaymentMethod)}
                  className="bg-slate-800 border border-slate-700 rounded-lg px-2 py-1 text-white font-semibold"
                >
                  <option value="UPI">UPI</option>
                  <option value="Cash">Cash</option>
                  <option value="Card">Card</option>
                </select>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setCreateInvoiceModalOpen(false)}
              className="px-4 py-2.5 text-xs font-semibold text-slate-500"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-xs shadow-lg shadow-emerald-600/30 transition flex items-center gap-2"
            >
              <Printer className="w-4 h-4" />
              <span>Generate & Print Tax Invoice</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
