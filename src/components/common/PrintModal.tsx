import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Printer, X, Download, Share2, FileText, Check, QrCode } from 'lucide-react';

export const PrintModal: React.FC = () => {
  const {
    selectedInvoiceForPrintId,
    setSelectedInvoiceForPrintId,
    invoices,
    settings,
    printFormat,
    setPrintFormat,
  } = useApp();

  if (!selectedInvoiceForPrintId) return null;

  const invoice = invoices.find((i) => i.id === selectedInvoiceForPrintId);
  if (!invoice) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-150">
      <div className="bg-white dark:bg-slate-900 w-full max-w-4xl rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Modal Controls Header */}
        <div className="p-4 bg-slate-900 text-white flex items-center justify-between shrink-0 print:hidden">
          <div className="flex items-center gap-3">
            <Printer className="w-5 h-5 text-indigo-400" />
            <div>
              <h3 className="font-bold text-sm">Print / Export Invoice: {invoice.id}</h3>
              <p className="text-[11px] text-slate-400">Customer: {invoice.customerName} ({invoice.registrationNumber})</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Format Switcher */}
            <div className="flex items-center bg-slate-800 p-1 rounded-xl text-xs">
              <button
                onClick={() => setPrintFormat('A4')}
                className={`px-3 py-1 rounded-lg font-medium transition ${
                  printFormat === 'A4'
                    ? 'bg-indigo-600 text-white shadow'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                A4 Tax Invoice
              </button>
              <button
                onClick={() => setPrintFormat('Thermal')}
                className={`px-3 py-1 rounded-lg font-medium transition ${
                  printFormat === 'Thermal'
                    ? 'bg-indigo-600 text-white shadow'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Thermal POS (3")
              </button>
            </div>

            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-4 py-1.5 bg-gradient-to-r from-indigo-600 to-emerald-600 hover:from-indigo-500 hover:to-emerald-500 text-white text-xs font-semibold rounded-xl shadow transition"
            >
              <Printer className="w-4 h-4" />
              <span>Print Now</span>
            </button>

            <button
              onClick={() => setSelectedInvoiceForPrintId(null)}
              className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Invoice Container */}
        <div className="p-6 overflow-y-auto bg-slate-100 dark:bg-slate-950 flex justify-center">
          {printFormat === 'A4' ? (
            /* A4 GST TAX INVOICE FORMAT */
            <div className="w-full max-w-[210mm] min-h-[297mm] bg-white text-slate-900 p-8 shadow-lg font-sans border border-slate-300 text-xs flex flex-col justify-between">
              <div>
                {/* Company Header & GSTIN */}
                <div className="flex justify-between items-start border-b-2 border-slate-900 pb-4 mb-4">
                  <div>
                    <h1 className="text-xl font-black tracking-tight text-slate-900 uppercase">
                      {settings.companyName}
                    </h1>
                    <p className="font-semibold text-slate-600 text-[11px] mb-1">{settings.tagline}</p>
                    <p className="text-slate-600">{settings.address}</p>
                    <p className="text-slate-600">{settings.cityStatePincode}</p>
                    <p className="text-slate-600 font-medium">Ph: {settings.phone} | Email: {settings.email}</p>
                  </div>
                  <div className="text-right">
                    <div className="inline-block bg-slate-900 text-white font-bold px-3 py-1 uppercase tracking-widest text-[11px] mb-2 rounded">
                      TAX INVOICE
                    </div>
                    <p className="font-bold text-slate-900">GSTIN: {settings.gstin}</p>
                    <p className="text-slate-600">PAN: {settings.panNumber}</p>
                  </div>
                </div>

                {/* Invoice Meta Grid */}
                <div className="grid grid-cols-2 gap-4 bg-slate-50 p-3 rounded border border-slate-200 mb-4">
                  <div className="space-y-1">
                    <p>
                      <span className="font-semibold text-slate-700">Invoice No:</span>{' '}
                      <span className="font-mono font-bold text-slate-900">{invoice.id}</span>
                    </p>
                    <p>
                      <span className="font-semibold text-slate-700">Invoice Date:</span> {invoice.invoiceDate}
                    </p>
                    <p>
                      <span className="font-semibold text-slate-700">Job Card Ref:</span>{' '}
                      <span className="font-mono">{invoice.jobCardId || 'N/A'}</span>
                    </p>
                    <p>
                      <span className="font-semibold text-slate-700">Payment Status:</span>{' '}
                      <span
                        className={`font-bold px-1.5 py-0.5 rounded text-[10px] ${
                          invoice.paymentStatus === 'Paid'
                            ? 'bg-emerald-100 text-emerald-800'
                            : invoice.paymentStatus === 'Partial'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-rose-100 text-rose-800'
                        }`}
                      >
                        {invoice.paymentStatus.toUpperCase()}
                      </span>
                    </p>
                  </div>

                  <div className="space-y-1 text-right">
                    <p>
                      <span className="font-semibold text-slate-700">Customer:</span>{' '}
                      <span className="font-bold text-slate-900">{invoice.customerName}</span>
                    </p>
                    <p>
                      <span className="font-semibold text-slate-700">Phone:</span> {invoice.customerPhone}
                    </p>
                    {invoice.customerGstin && (
                      <p>
                        <span className="font-semibold text-slate-700">Customer GSTIN:</span> {invoice.customerGstin}
                      </p>
                    )}
                    <p className="font-bold text-indigo-900">
                      Bike Reg No: <span className="font-mono">{invoice.registrationNumber}</span> ({invoice.brandModel})
                    </p>
                  </div>
                </div>

                {/* Items Table */}
                <table className="w-full border-collapse border border-slate-300 text-left mb-4">
                  <thead>
                    <tr className="bg-slate-900 text-white font-semibold text-[11px]">
                      <th className="p-2 border border-slate-300 w-8">#</th>
                      <th className="p-2 border border-slate-300">Item Description</th>
                      <th className="p-2 border border-slate-300 w-16 text-center">HSN/SAC</th>
                      <th className="p-2 border border-slate-300 w-12 text-center">Qty</th>
                      <th className="p-2 border border-slate-300 w-20 text-right">Rate (₹)</th>
                      <th className="p-2 border border-slate-300 w-16 text-center">GST %</th>
                      <th className="p-2 border border-slate-300 w-20 text-right">Total (₹)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {invoice.items.map((item, index) => (
                      <tr key={item.id} className={index % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                        <td className="p-2 border border-slate-300 text-center font-mono">{index + 1}</td>
                        <td className="p-2 border border-slate-300 font-medium">
                          {item.name}
                          <span className="text-[10px] font-normal text-slate-500 block">
                            Type: {item.type}
                          </span>
                        </td>
                        <td className="p-2 border border-slate-300 text-center font-mono">{item.codeOrHsn || '9987'}</td>
                        <td className="p-2 border border-slate-300 text-center font-semibold">{item.quantity}</td>
                        <td className="p-2 border border-slate-300 text-right font-mono">{item.unitPrice.toFixed(2)}</td>
                        <td className="p-2 border border-slate-300 text-center font-mono">{item.gstRate}%</td>
                        <td className="p-2 border border-slate-300 text-right font-mono font-semibold">
                          {item.totalAmount.toFixed(2)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {/* Tax & Total Calculation */}
                <div className="grid grid-cols-2 gap-6 items-start">
                  {/* Bank & Payment Info */}
                  <div className="p-3 bg-slate-50 rounded border border-slate-200 space-y-1">
                    <p className="font-bold text-slate-800 text-[11px] mb-1">Bank & UPI Payment Details</p>
                    <p><span className="font-semibold text-slate-600">Bank Name:</span> {settings.bankName}</p>
                    <p><span className="font-semibold text-slate-600">A/C Number:</span> {settings.accountNumber}</p>
                    <p><span className="font-semibold text-slate-600">IFSC Code:</span> {settings.ifscCode}</p>
                    <p><span className="font-semibold text-slate-600">UPI ID:</span> {settings.upiId}</p>
                  </div>

                  {/* Totals Table */}
                  <div className="space-y-1 text-right text-xs">
                    <div className="flex justify-between py-1 border-b border-slate-200">
                      <span className="text-slate-600 font-medium">Subtotal:</span>
                      <span className="font-mono font-semibold">₹{invoice.subtotal.toFixed(2)}</span>
                    </div>
                    {invoice.discountAmount > 0 && (
                      <div className="flex justify-between py-1 border-b border-slate-200 text-emerald-700">
                        <span>Discount:</span>
                        <span className="font-mono">-₹{invoice.discountAmount.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="flex justify-between py-1 border-b border-slate-200">
                      <span className="text-slate-600">CGST (9%):</span>
                      <span className="font-mono">₹{invoice.cgstAmount.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-slate-200">
                      <span className="text-slate-600">SGST (9%):</span>
                      <span className="font-mono">₹{invoice.sgstAmount.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between py-1.5 font-bold text-sm bg-slate-900 text-white px-2 rounded">
                      <span>NET AMOUNT PAYABLE:</span>
                      <span className="font-mono">₹{invoice.totalAmount.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between py-1 text-slate-600">
                      <span>Paid Amount:</span>
                      <span className="font-mono font-semibold text-emerald-700">₹{invoice.paidAmount.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between py-1 font-bold text-slate-900">
                      <span>Balance Due:</span>
                      <span className="font-mono text-rose-700">₹{invoice.balanceDue.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Terms & Authorized Signatory Footer */}
              <div className="pt-6 border-t border-slate-300 mt-6 grid grid-cols-2 gap-4 items-end">
                <div>
                  <p className="font-bold text-slate-800 text-[10px] uppercase mb-1">Terms & Conditions:</p>
                  <p className="text-[10px] text-slate-600 whitespace-pre-wrap">{invoice.termsAndConditions}</p>
                </div>
                <div className="text-right space-y-10">
                  <p className="font-bold text-slate-800 text-[11px]">For {settings.companyName}</p>
                  <p className="text-[10px] font-semibold text-slate-500 border-t border-slate-400 inline-block pt-1 px-4">
                    Authorized Signatory
                  </p>
                </div>
              </div>
            </div>
          ) : (
            /* THERMAL 3-INCH POS RECEIPT FORMAT */
            <div className="w-[80mm] min-h-[140mm] bg-white text-slate-900 p-4 shadow-xl font-mono text-[11px] leading-tight border border-slate-300 uppercase">
              <div className="text-center mb-3">
                <h2 className="font-black text-sm">{settings.companyName}</h2>
                <p className="text-[10px] text-slate-600">{settings.address}</p>
                <p className="text-[10px] text-slate-600">GSTIN: {settings.gstin}</p>
                <p className="text-[10px] font-bold">PH: {settings.phone}</p>
                <p className="border-b border-dashed border-slate-900 my-2" />
                <p className="font-bold text-xs">GST INVOICE: {invoice.id}</p>
                <p className="text-[10px]">DATE: {invoice.invoiceDate}</p>
              </div>

              <div className="mb-2 space-y-0.5">
                <p>CUST: {invoice.customerName}</p>
                <p>PH: {invoice.customerPhone}</p>
                <p className="font-bold">BIKE: {invoice.registrationNumber}</p>
                <p>MODEL: {invoice.brandModel}</p>
              </div>

              <p className="border-b border-dashed border-slate-900 my-2" />

              {/* Thermal Items list */}
              <div className="space-y-1 mb-2">
                {invoice.items.map((item) => (
                  <div key={item.id} className="flex justify-between">
                    <div>
                      <span>{item.name.substring(0, 18)}</span>
                      <span className="block text-[9px] text-slate-500">
                        {item.quantity} x ₹{item.unitPrice} ({item.gstRate}% GST)
                      </span>
                    </div>
                    <span className="font-bold">₹{item.totalAmount}</span>
                  </div>
                ))}
              </div>

              <p className="border-b border-dashed border-slate-900 my-2" />

              <div className="space-y-0.5 text-right font-bold">
                <div className="flex justify-between">
                  <span>SUBTOTAL:</span>
                  <span>₹{invoice.subtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span>GST TOTAL:</span>
                  <span>₹{invoice.cgstAmount + invoice.sgstAmount}</span>
                </div>
                <div className="flex justify-between text-xs my-1 pt-1 border-t border-slate-900">
                  <span>TOTAL:</span>
                  <span>₹{invoice.totalAmount}</span>
                </div>
                <div className="flex justify-between text-slate-700">
                  <span>PAID:</span>
                  <span>₹{invoice.paidAmount}</span>
                </div>
                <div className="flex justify-between text-slate-900">
                  <span>DUE:</span>
                  <span>₹{invoice.balanceDue}</span>
                </div>
              </div>

              <p className="border-b border-dashed border-slate-900 my-2" />

              <div className="text-center text-[9px] space-y-1 my-3">
                <p className="font-bold">THANK YOU FOR YOUR VISIT!</p>
                <p>SERVICE WARRANTY: 30 DAYS / 1000 KM</p>
                <p>PAY VIA UPI: {settings.upiId}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
