import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Vehicle } from '../../types';
import {
  Bike,
  Search,
  Plus,
  ShieldAlert,
  Calendar,
  Gauge,
  User,
  Clock,
  ChevronRight,
  FileText,
  X,
  ArrowRightLeft,
} from 'lucide-react';

export const VehiclesView: React.FC = () => {
  const { vehicles, jobCards, addVehicle } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);

  // New vehicle form state
  const [regNo, setRegNo] = useState('');
  const [brand, setBrand] = useState('Royal Enfield');
  const [model, setModel] = useState('Classic 350');
  const [year, setYear] = useState(2023);
  const [color, setColor] = useState('Black');
  const [chassis, setChassis] = useState('ME4CHASSIS881');
  const [engine, setEngine] = useState('ENG99120');
  const [odo, setOdo] = useState(10000);

  const filteredVehicles = vehicles.filter(
    (v) =>
      (v.registrationNumber || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (v.model || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (v.brand || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (v.customerName || '').toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addVehicle({
      customerId: 'CUST-101',
      customerName: 'Rajesh Subramanian',
      customerPhone: '+91 98765 43210',
      registrationNumber: regNo.toUpperCase() || 'TN 01 AB 1234',
      brand,
      model,
      year: Number(year),
      color,
      chassisNumber: chassis,
      engineNumber: engine,
      odometerReading: Number(odo),
      fuelLevel: '1/2',
      insuranceExpiryDate: '2027-01-01',
      pucExpiryDate: '2026-12-31',
      lastServiceDate: new Date().toISOString().split('T')[0],
      nextServiceDue: '2026-10-27',
    });
    setShowAddModal(false);
    setRegNo('');
  };

  return (
    <div className="space-y-6 pb-8 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Bike className="w-5 h-5 text-cyan-500" />
            <span>Vehicles Directory</span>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-cyan-100 dark:bg-cyan-950 text-cyan-600 dark:text-cyan-400">
              {filteredVehicles.length} Bikes
            </span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Track two-wheeler chassis, insurance & PUC expiries, and complete service histories.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-semibold text-xs shadow-md shadow-cyan-600/30 transition active:scale-[0.98]"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Vehicle</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by plate number e.g. TN 09 BX 4812, brand, model, owner..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-medium text-slate-900 dark:text-slate-100 focus:outline-none"
          />
        </div>
      </div>

      {/* Vehicles Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-slate-500 font-semibold uppercase text-[10px]">
                <th className="p-3.5">Registration No</th>
                <th className="p-3.5">Brand & Model</th>
                <th className="p-3.5">Owner</th>
                <th className="p-3.5">Odometer</th>
                <th className="p-3.5">Insurance Expiry</th>
                <th className="p-3.5">PUC Expiry</th>
                <th className="p-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
              {filteredVehicles.map((v) => (
                <tr key={v.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
                  <td className="p-3.5 font-mono font-bold text-indigo-600 dark:text-indigo-400">
                    {v.registrationNumber}
                  </td>
                  <td className="p-3.5">
                    <p className="font-bold text-slate-900 dark:text-slate-100">{v.brand} {v.model}</p>
                    <p className="text-[10px] text-slate-400">{v.year} • {v.color}</p>
                  </td>
                  <td className="p-3.5">
                    <p className="font-semibold text-slate-800 dark:text-slate-200">{v.customerName}</p>
                    <p className="text-[10px] text-slate-500">{v.customerPhone}</p>
                  </td>
                  <td className="p-3.5 font-mono font-bold text-slate-900 dark:text-slate-100">
                    {v.odometerReading.toLocaleString('en-IN')} km
                  </td>
                  <td className="p-3.5">
                    <span className="px-2 py-0.5 rounded font-mono text-[11px] bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 font-semibold">
                      {v.insuranceExpiryDate}
                    </span>
                  </td>
                  <td className="p-3.5">
                    <span className="px-2 py-0.5 rounded font-mono text-[11px] bg-amber-50 dark:bg-amber-950 text-amber-700 dark:text-amber-400 font-semibold">
                      {v.pucExpiryDate}
                    </span>
                  </td>
                  <td className="p-3.5 text-right">
                    <button
                      onClick={() => setSelectedVehicle(v)}
                      className="px-3 py-1 bg-slate-100 dark:bg-slate-800 hover:bg-cyan-50 dark:hover:bg-cyan-950 text-slate-700 dark:text-slate-200 hover:text-cyan-600 font-semibold rounded-lg text-xs"
                    >
                      Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Vehicle Detail Dialog */}
      {selectedVehicle && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-150">
          <div className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col">
            <div className="p-5 bg-slate-900 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Bike className="w-6 h-6 text-cyan-400" />
                <div>
                  <h3 className="font-mono font-bold text-base">{selectedVehicle.registrationNumber}</h3>
                  <p className="text-xs text-slate-400">{selectedVehicle.brand} {selectedVehicle.model} ({selectedVehicle.year})</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedVehicle(null)}
                className="p-1.5 rounded-xl hover:bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl">
                  <span className="text-slate-400 text-[10px] uppercase block">Owner</span>
                  <span className="font-bold text-slate-900 dark:text-slate-100">{selectedVehicle.customerName}</span>
                </div>
                <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl">
                  <span className="text-slate-400 text-[10px] uppercase block">Chassis No</span>
                  <span className="font-mono font-semibold text-slate-800 dark:text-slate-200">{selectedVehicle.chassisNumber}</span>
                </div>
                <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl">
                  <span className="text-slate-400 text-[10px] uppercase block">Engine No</span>
                  <span className="font-mono font-semibold text-slate-800 dark:text-slate-200">{selectedVehicle.engineNumber}</span>
                </div>
              </div>

              {/* Service History Linked Jobs */}
              <div>
                <h4 className="font-bold uppercase text-slate-500 mb-2">Service History Logs</h4>
                <div className="space-y-2">
                  {jobCards
                    .filter((j) => j.registrationNumber === selectedVehicle.registrationNumber)
                    .map((j) => (
                      <div
                        key={j.id}
                        className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-between"
                      >
                        <div>
                          <span className="font-bold font-mono text-indigo-600 dark:text-indigo-400 mr-2">{j.id}</span>
                          <span className="text-slate-700 dark:text-slate-300 font-semibold">{j.status}</span>
                        </div>
                        <span className="font-mono font-bold text-slate-900 dark:text-slate-100">₹{j.totalAmount}</span>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Vehicle Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">Add New Vehicle</h3>
              <button onClick={() => setShowAddModal(false)} className="p-1 text-slate-400">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Registration Plate No</label>
                <input
                  type="text"
                  required
                  value={regNo}
                  onChange={(e) => setRegNo(e.target.value)}
                  placeholder="e.g. TN 09 BX 4812"
                  className="w-full font-mono uppercase bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Brand</label>
                  <input
                    type="text"
                    required
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Model</label>
                  <input
                    type="text"
                    required
                    value={model}
                    onChange={(e) => setModel(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5"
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
                  className="px-5 py-2 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-xl shadow"
                >
                  Save Vehicle
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
