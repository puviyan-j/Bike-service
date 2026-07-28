import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { UserCheck, Clock, Award, Phone, CheckCircle, Shield, Plus, X } from 'lucide-react';

export const EmployeesView: React.FC = () => {
  const { employees, jobCards, toggleEmployeeClock, addEmployee } = useApp();

  const [showAddModal, setShowAddModal] = useState(false);
  const [empName, setEmpName] = useState('');
  const [empRole, setEmpRole] = useState<'Mechanic' | 'Head Mechanic' | 'Electrician' | 'Helper' | 'Manager'>('Mechanic');
  const [empPhone, setEmpPhone] = useState('+91 98400 11223');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    addEmployee({
      name: empName,
      role: empRole,
      phone: empPhone,
      clockedIn: true,
      activeJobsCount: 0,
      completedJobsThisMonth: 0,
      incentiveEarned: 0,
      specialization: ['General Service'],
    });
    setShowAddModal(false);
    setEmpName('');
  };

  return (
    <div className="space-y-6 pb-8 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-indigo-500" />
            <span>Staff & Mechanics Directory</span>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
              {employees.length} Staff Members
            </span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Mechanic clock-in/out, active job distribution, and performance incentives.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-md shadow-indigo-600/30 transition active:scale-[0.98]"
        >
          <Plus className="w-4 h-4" />
          <span>Add Employee</span>
        </button>
      </div>

      {/* Staff Roster Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {employees.map((emp) => {
          const assignedJobs = jobCards.filter((j) => j.assignedMechanicId === emp.id);

          return (
            <div
              key={emp.id}
              className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 font-bold text-sm flex items-center justify-center">
                      {emp.name ? emp.name[0] : 'E'}
                    </div>
                    <div>
                      <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">{emp.name || 'Unnamed Employee'}</h3>
                      <p className="text-xs text-indigo-600 dark:text-indigo-400 font-medium">{emp.role}</p>
                    </div>
                  </div>

                  <button
                    onClick={() => toggleEmployeeClock(emp.id)}
                    className={`px-3 py-1 rounded-full text-[10px] font-bold transition flex items-center gap-1 ${
                      emp.clockedIn
                        ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                    }`}
                  >
                    <Clock className="w-3 h-3" />
                    <span>{emp.clockedIn ? 'Clocked In' : 'Off Duty'}</span>
                  </button>
                </div>

                <div className="space-y-1.5 text-xs">
                  <p className="text-slate-500 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-slate-400" />
                    <span>{emp.phone}</span>
                  </p>
                  <div className="flex flex-wrap gap-1 pt-1">
                    {(emp.specialization || []).map((s, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[10px]"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Stats Footer */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 grid grid-cols-3 gap-2 text-center text-xs">
                <div>
                  <span className="text-slate-400 text-[10px] uppercase block">Active Jobs</span>
                  <span className="font-bold text-slate-900 dark:text-slate-100">{assignedJobs.length}</span>
                </div>
                <div>
                  <span className="text-slate-400 text-[10px] uppercase block">Completed</span>
                  <span className="font-bold text-emerald-600">{emp.completedJobsThisMonth}</span>
                </div>
                <div>
                  <span className="text-slate-400 text-[10px] uppercase block">Incentive</span>
                  <span className="font-bold text-indigo-600 font-mono">₹{emp.incentiveEarned}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">Add Staff Member</h3>
              <button onClick={() => setShowAddModal(false)} className="p-1 text-slate-400">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAdd} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={empName}
                  onChange={(e) => setEmpName(e.target.value)}
                  placeholder="e.g. Manikandan V."
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Designation</label>
                <select
                  value={empRole}
                  onChange={(e) => setEmpRole(e.target.value as any)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5"
                >
                  <option value="Head Mechanic">Head Mechanic</option>
                  <option value="Mechanic">Mechanic</option>
                  <option value="Electrician">Electrician</option>
                  <option value="Helper">Helper</option>
                  <option value="Manager">Manager</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Phone</label>
                <input
                  type="text"
                  required
                  value={empPhone}
                  onChange={(e) => setEmpPhone(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5"
                />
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
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl shadow"
                >
                  Save Employee
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
