import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { SparePart } from '../../types';
import {
  Package,
  Search,
  Plus,
  AlertTriangle,
  Barcode,
  Layers,
  ArrowUpRight,
  ArrowDownRight,
  Edit2,
  X,
} from 'lucide-react';

export const InventoryView: React.FC = () => {
  const { spareParts, addSparePart, updateSparePartStock } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [showLowStockOnly, setShowLowStockOnly] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);

  // New Part Form
  const [partName, setPartName] = useState('');
  const [hsn, setHsn] = useState('8714');
  const [category, setCategory] = useState('Engine & Oil');
  const [stockQty, setStockQty] = useState(20);
  const [minQty, setMinQty] = useState(5);
  const [costPrice, setCostPrice] = useState(350);
  const [sellingPrice, setSellingPrice] = useState(500);
  const [gstRate, setGstRate] = useState(18);
  const [location, setLocation] = useState('Rack A-1');

  const categories = ['All', 'Engine & Oil', 'Brakes', 'Filters', 'Transmission', 'Electricals'];

  const lowStockCount = spareParts.filter((p) => p.stockQuantity <= p.minReorderLevel).length;

  const filteredParts = spareParts.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.hsnCode.includes(searchQuery);

    const matchesCategory = categoryFilter === 'All' || p.category === categoryFilter;
    const matchesLowStock = !showLowStockOnly || p.stockQuantity <= p.minReorderLevel;

    return matchesSearch && matchesCategory && matchesLowStock;
  });

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addSparePart({
      name: partName,
      sku: `SP-${Date.now().toString().slice(-4)}`,
      hsnCode: hsn,
      category,
      brandApplicability: ['Universal'],
      unitOfMeasure: 'PCS',
      costPrice: Number(costPrice),
      sellingPrice: Number(sellingPrice),
      gstRate: Number(gstRate),
      stockQuantity: Number(stockQty),
      minReorderLevel: Number(minQty),
      shelfLocation: location,
    });
    setShowAddModal(false);
    setPartName('');
  };

  return (
    <div className="space-y-6 pb-8 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Package className="w-5 h-5 text-amber-500" />
            <span>Spare Parts & Inventory</span>
            {lowStockCount > 0 && (
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-rose-100 dark:bg-rose-950 text-rose-600 dark:text-rose-400 flex items-center gap-1">
                <AlertTriangle className="w-3 h-3" />
                <span>{lowStockCount} Low Stock</span>
              </span>
            )}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Stock management, HSN codes, shelf bin locations, and reorder alerts.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-semibold text-xs shadow-md shadow-amber-600/30 transition active:scale-[0.98]"
        >
          <Plus className="w-4 h-4" />
          <span>Add Spare Part</span>
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by part name, SKU, HSN code..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-medium text-slate-900 dark:text-slate-100 focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto text-xs">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-1.5 rounded-xl font-medium transition ${
                categoryFilter === cat
                  ? 'bg-amber-600 text-white shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              {cat}
            </button>
          ))}

          <button
            onClick={() => setShowLowStockOnly(!showLowStockOnly)}
            className={`px-3 py-1.5 rounded-xl font-bold transition flex items-center gap-1 ${
              showLowStockOnly
                ? 'bg-rose-600 text-white'
                : 'bg-rose-50 dark:bg-rose-950 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-800'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Low Stock</span>
          </button>
        </div>
      </div>

      {/* Inventory Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-slate-500 font-semibold uppercase text-[10px]">
                <th className="p-3.5">SKU / HSN</th>
                <th className="p-3.5">Part Name & Category</th>
                <th className="p-3.5">Shelf Location</th>
                <th className="p-3.5 text-center">In Stock Qty</th>
                <th className="p-3.5 text-right">Cost Price</th>
                <th className="p-3.5 text-right">Selling Price</th>
                <th className="p-3.5 text-center">Stock Adjustment</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
              {filteredParts.map((part) => {
                const isLow = part.stockQuantity <= part.minReorderLevel;

                return (
                  <tr key={part.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
                    <td className="p-3.5">
                      <span className="font-mono font-bold text-slate-900 dark:text-slate-100 block">{part.sku}</span>
                      <span className="text-[10px] text-slate-400 font-mono">HSN: {part.hsnCode}</span>
                    </td>
                    <td className="p-3.5">
                      <p className="font-bold text-slate-900 dark:text-slate-100">{part.name}</p>
                      <p className="text-[10px] text-slate-400">{part.category} • GST {part.gstRate}%</p>
                    </td>
                    <td className="p-3.5 font-mono text-slate-600 dark:text-slate-300">
                      {part.shelfLocation || 'Main Rack'}
                    </td>
                    <td className="p-3.5 text-center">
                      <span
                        className={`px-2.5 py-1 rounded-full text-[11px] font-mono font-bold ${
                          isLow
                            ? 'bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-400'
                            : 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400'
                        }`}
                      >
                        {part.stockQuantity} {part.unitOfMeasure}
                      </span>
                    </td>
                    <td className="p-3.5 text-right font-mono text-slate-500">₹{part.costPrice}</td>
                    <td className="p-3.5 text-right font-mono font-bold text-slate-900 dark:text-slate-100">
                      ₹{part.sellingPrice}
                    </td>
                    <td className="p-3.5 text-center space-x-1">
                      <button
                        onClick={() => updateSparePartStock(part.id, 1)}
                        className="px-2 py-1 rounded bg-emerald-50 dark:bg-emerald-950 text-emerald-600 font-bold hover:bg-emerald-100 transition"
                        title="Quick Stock In (+1)"
                      >
                        +1
                      </button>
                      <button
                        onClick={() => updateSparePartStock(part.id, -1)}
                        className="px-2 py-1 rounded bg-rose-50 dark:bg-rose-950 text-rose-600 font-bold hover:bg-rose-100 transition"
                        title="Quick Stock Out (-1)"
                      >
                        -1
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Part Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">Add New Spare Part</h3>
              <button onClick={() => setShowAddModal(false)} className="p-1 text-slate-400">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Part Name</label>
                <input
                  type="text"
                  required
                  value={partName}
                  onChange={(e) => setPartName(e.target.value)}
                  placeholder="e.g. Motul 15W50 Engine Oil 1L"
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5"
                  >
                    <option value="Engine & Oil">Engine & Oil</option>
                    <option value="Brakes">Brakes</option>
                    <option value="Filters">Filters</option>
                    <option value="Transmission">Transmission</option>
                    <option value="Electricals">Electricals</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">HSN Code</label>
                  <input
                    type="text"
                    value={hsn}
                    onChange={(e) => setHsn(e.target.value)}
                    className="w-full font-mono bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Selling Price (₹)</label>
                  <input
                    type="number"
                    value={sellingPrice}
                    onChange={(e) => setSellingPrice(Number(e.target.value))}
                    className="w-full font-mono font-bold bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Stock Quantity</label>
                  <input
                    type="number"
                    value={stockQty}
                    onChange={(e) => setStockQty(Number(e.target.value))}
                    className="w-full font-mono font-bold bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5"
                  />
                </div>
              </div>

              <div className="pt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 font-semibold text-slate-500"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-amber-600 hover:bg-amber-500 text-white font-bold rounded-xl shadow"
                >
                  Save Item
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
