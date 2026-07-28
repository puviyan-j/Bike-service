import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { FuelLevel } from '../../types';
import { Wrench, X, User, Bike, Check, Plus, AlertCircle } from 'lucide-react';

export const CreateJobCardModal: React.FC = () => {
  const {
    createJobModalOpen,
    setCreateJobModalOpen,
    customers,
    vehicles,
    employees,
    services,
    spareParts,
    addCustomer,
    addVehicle,
    addJobCard,
  } = useApp();

  // Customer & Vehicle fields
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedCustomerId, setSelectedCustomerId] = useState('');
  const [custName, setCustName] = useState('');
  const [custPhone, setCustPhone] = useState('');
  const [regNo, setRegNo] = useState('');
  const [bikeBrand, setBikeBrand] = useState('Royal Enfield');
  const [bikeModel, setBikeModel] = useState('Classic 350');
  const [odometer, setOdometer] = useState<number>(12000);
  const [fuelLevel, setFuelLevel] = useState<FuelLevel>('1/2');

  // Complaints & Checklist
  const [complaintsInput, setComplaintsInput] = useState('General Periodic Service\nEngine noise check');
  const [scratchInput, setScratchInput] = useState('Minor scratch on left tank');
  const [helmetLeft, setHelmetLeft] = useState(true);
  const [toolKitPresent, setToolKitPresent] = useState(true);

  // Mechanic & Services
  const [assignedMechanicId, setAssignedMechanicId] = useState(employees[0]?.id || '');
  const [selectedServices, setSelectedServices] = useState<string[]>([services[0]?.id || 'SRV-01']);

  if (!createJobModalOpen) return null;

  const handleSelectExistingCustomer = (id: string) => {
    setSelectedCustomerId(id);
    const c = customers.find((cust) => cust.id === id);
    if (c) {
      setCustName(c.name);
      setCustPhone(c.phone);
      const v = vehicles.find((veh) => veh.customerId === c.id);
      if (v) {
        setRegNo(v.registrationNumber);
        setBikeBrand(v.brand);
        setBikeModel(v.model);
        setOdometer(v.odometerReading);
      }
    }
  };

  const handleSubmitJobCard = (e: React.FormEvent) => {
    e.preventDefault();

    let finalCustId = selectedCustomerId;
    let finalCustName = custName;
    let finalCustPhone = custPhone;

    if (!finalCustId) {
      const newCust = addCustomer({
        name: custName || 'New Customer',
        phone: custPhone || '+91 99000 00000',
        email: '',
        address: 'Chennai',
        vehiclesCount: 1,
        preferredContact: 'WhatsApp',
      });
      finalCustId = newCust.id;
      finalCustName = newCust.name;
      finalCustPhone = newCust.phone;
    }

    const newVeh = addVehicle({
      customerId: finalCustId,
      customerName: finalCustName,
      customerPhone: finalCustPhone,
      registrationNumber: regNo || 'TN 09 XX 0000',
      brand: bikeBrand,
      model: bikeModel,
      year: 2023,
      color: 'Black',
      chassisNumber: 'ME4CHASSIS001',
      engineNumber: 'ENG001',
      odometerReading: Number(odometer),
      fuelLevel,
      insuranceExpiryDate: '2027-01-01',
      pucExpiryDate: '2026-12-31',
      lastServiceDate: new Date().toISOString().split('T')[0],
      nextServiceDue: '2026-10-27',
    });

    const mech = employees.find((e) => e.id === assignedMechanicId);

    // Initial items based on selected services
    const initialItems = selectedServices
      .map((srvId) => {
        const srv = services.find((s) => s.id === srvId);
        if (!srv) return null;
        return {
          id: `L-${Math.random()}`,
          type: 'Service' as const,
          itemId: srv.id,
          name: srv.name,
          quantity: 1,
          unitPrice: srv.standardPrice,
          discountPct: 0,
          gstRate: srv.gstRate,
          totalAmount: srv.standardPrice,
        };
      })
      .filter(Boolean) as any[];

    const laborSub = initialItems.reduce((acc, i) => acc + i.totalAmount, 0);
    const tax = laborSub * 0.18;

    addJobCard({
      customerId: finalCustId,
      customerName: finalCustName,
      customerPhone: finalCustPhone,
      vehicleId: newVeh.id,
      registrationNumber: newVeh.registrationNumber,
      brandModel: `${newVeh.brand} ${newVeh.model}`,
      odometer: Number(odometer),
      assignedMechanicId: mech?.id,
      assignedMechanicName: mech?.name,
      status: 'In Inspection',
      complaints: complaintsInput.split('\n').filter(Boolean),
      inspection: {
        scratchesOrDents: scratchInput.split('\n').filter(Boolean),
        tireCondition: 'Good',
        brakeCondition: 'Good',
        batteryStatus: 'Ok',
        electricalsWorking: true,
        mirrorsIntact: true,
        toolKitPresent,
        helmetLeft,
        fuelLevel,
        odometer: Number(odometer),
        beforePhotos: [],
        afterPhotos: [],
      },
      items: initialItems,
      estimatedCost: Math.round(laborSub + tax),
      finalLaborCost: laborSub,
      finalPartsCost: 0,
      taxAmount: Math.round(tax),
      discountAmount: 0,
      totalAmount: Math.round(laborSub + tax),
      expectedDeliveryTime: 'Today, 05:00 PM',
    });

    setCreateJobModalOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-150">
      <div className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col">
        {/* Header */}
        <div className="p-5 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white">
              <Wrench className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base">Create New Job Card</h3>
              <p className="text-xs text-slate-400">Step {step} of 3 • Bike Service Intake</p>
            </div>
          </div>

          <button
            onClick={() => setCreateJobModalOpen(false)}
            className="p-1.5 rounded-xl hover:bg-slate-800 text-slate-400 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Wizard Form */}
        <form onSubmit={handleSubmitJobCard} className="p-6 space-y-6">
          {step === 1 && (
            <div className="space-y-4">
              <h4 className="font-bold text-xs uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                1. Customer & Vehicle Information
              </h4>

              {/* Select Existing Customer */}
              <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Select Existing Customer (Optional)
                </label>
                <select
                  value={selectedCustomerId}
                  onChange={(e) => handleSelectExistingCustomer(e.target.value)}
                  className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-800 dark:text-slate-200 focus:outline-none"
                >
                  <option value="">-- New Customer Intake --</option>
                  {customers.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} ({c.phone})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Customer Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={custName}
                    onChange={(e) => setCustName(e.target.value)}
                    placeholder="e.g. Ramesh Shankar"
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-slate-100 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Mobile Number
                  </label>
                  <input
                    type="text"
                    required
                    value={custPhone}
                    onChange={(e) => setCustPhone(e.target.value)}
                    placeholder="+91 98765 00000"
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-slate-100 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Registration No (Plate)
                  </label>
                  <input
                    type="text"
                    required
                    value={regNo}
                    onChange={(e) => setRegNo(e.target.value.toUpperCase())}
                    placeholder="TN 09 BX 4812"
                    className="w-full font-mono bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-slate-100 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Brand & Model
                  </label>
                  <input
                    type="text"
                    required
                    value={`${bikeBrand} ${bikeModel}`}
                    onChange={(e) => {
                      const parts = e.target.value.split(' ');
                      setBikeBrand(parts[0] || 'Royal Enfield');
                      setBikeModel(parts.slice(1).join(' ') || 'Classic 350');
                    }}
                    placeholder="Royal Enfield Classic 350"
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-slate-100 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Odometer Reading (KM)
                  </label>
                  <input
                    type="number"
                    value={odometer}
                    onChange={(e) => setOdometer(Number(e.target.value))}
                    className="w-full font-mono bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-slate-100 focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex justify-end pt-4">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-semibold text-xs transition"
                >
                  Next: Intake Inspection →
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <h4 className="font-bold text-xs uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                2. Complaints & Visual Inspection
              </h4>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Customer Complaints (One per line)
                </label>
                <textarea
                  rows={3}
                  value={complaintsInput}
                  onChange={(e) => setComplaintsInput(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl p-3 text-xs text-slate-900 dark:text-slate-100 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Pre-Existing Scratches & Dents
                </label>
                <textarea
                  rows={2}
                  value={scratchInput}
                  onChange={(e) => setScratchInput(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl p-3 text-xs text-slate-900 dark:text-slate-100 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Fuel Level
                  </label>
                  <select
                    value={fuelLevel}
                    onChange={(e) => setFuelLevel(e.target.value as FuelLevel)}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-slate-100 focus:outline-none"
                  >
                    <option value="Reserve">Reserve</option>
                    <option value="1/4">1/4 Tank</option>
                    <option value="1/2">1/2 Tank</option>
                    <option value="3/4">3/4 Tank</option>
                    <option value="Full">Full Tank</option>
                  </select>
                </div>

                <div className="flex flex-col justify-end gap-2 text-xs">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={helmetLeft}
                      onChange={(e) => setHelmetLeft(e.target.checked)}
                      className="rounded text-indigo-600 focus:ring-0"
                    />
                    <span>Helmet Left in Workshop</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={toolKitPresent}
                      onChange={(e) => setToolKitPresent(e.target.checked)}
                      className="rounded text-indigo-600 focus:ring-0"
                    />
                    <span>Bike Toolkit Present</span>
                  </label>
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-4 py-2.5 text-slate-500 hover:text-slate-800 text-xs font-semibold"
                >
                  ← Back
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-semibold text-xs transition"
                >
                  Next: Assign Mechanic →
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <h4 className="font-bold text-xs uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                3. Mechanic Assignment & Service Package
              </h4>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Assign Lead Mechanic
                </label>
                <select
                  value={assignedMechanicId}
                  onChange={(e) => setAssignedMechanicId(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-slate-100 focus:outline-none"
                >
                  {employees.map((emp) => (
                    <option key={emp.id} value={emp.id}>
                      {emp.name} ({emp.role} - {emp.activeJobsCount} Active Jobs)
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Select Intake Service Labor Packages
                </label>
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {services.map((srv) => {
                    const isChecked = selectedServices.includes(srv.id);
                    return (
                      <label
                        key={srv.id}
                        className={`p-2.5 rounded-xl border flex items-center justify-between text-xs cursor-pointer transition ${
                          isChecked
                            ? 'bg-indigo-50 dark:bg-indigo-950/40 border-indigo-500/50 text-indigo-700 dark:text-indigo-300'
                            : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => {
                              if (isChecked) {
                                setSelectedServices(selectedServices.filter((s) => s !== srv.id));
                              } else {
                                setSelectedServices([...selectedServices, srv.id]);
                              }
                            }}
                            className="rounded text-indigo-600 focus:ring-0"
                          />
                          <span className="font-semibold">{srv.name}</span>
                        </div>
                        <span className="font-mono font-bold">₹{srv.standardPrice}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-4 py-2.5 text-slate-500 hover:text-slate-800 text-xs font-semibold"
                >
                  ← Back
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-gradient-to-r from-indigo-600 to-emerald-600 hover:from-indigo-500 hover:to-emerald-500 text-white rounded-xl font-bold text-xs shadow-lg shadow-indigo-600/30 transition"
                >
                  Confirm & Open Job Card
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};
