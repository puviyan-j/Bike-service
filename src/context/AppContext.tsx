import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Customer,
  Vehicle,
  SparePart,
  ServiceItem,
  JobCard,
  Invoice,
  Employee,
  SystemNotification,
  WorkshopSettings,
  JobStatus,
  PaymentStatus,
  PaymentMethod,
  ThemeMode,
} from '../types';
import {
  initialCustomers,
  initialVehicles,
  initialSpareParts,
  initialServices,
  initialEmployees,
  initialJobCards,
  initialInvoices,
  initialNotifications,
  initialSettings,
} from '../data/mockData';

export type TabType =
  | 'dashboard'
  | 'jobs'
  | 'billing'
  | 'customers'
  | 'vehicles'
  | 'inventory'
  | 'employees'
  | 'reports'
  | 'settings';

interface AppContextType {
  theme: ThemeMode;
  toggleTheme: () => void;
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  isLocked: boolean;
  setIsLocked: (locked: boolean) => void;
  commandPaletteOpen: boolean;
  setCommandPaletteOpen: (open: boolean) => void;

  // Data
  customers: Customer[];
  vehicles: Vehicle[];
  spareParts: SparePart[];
  services: ServiceItem[];
  employees: Employee[];
  jobCards: JobCard[];
  invoices: Invoice[];
  notifications: SystemNotification[];
  settings: WorkshopSettings;

  // Modals state
  createJobModalOpen: boolean;
  setCreateJobModalOpen: (open: boolean) => void;
  createInvoiceModalOpen: boolean;
  setCreateInvoiceModalOpen: (open: boolean) => void;
  selectedJobCardId: string | null;
  setSelectedJobCardId: (id: string | null) => void;
  selectedInvoiceForPrintId: string | null;
  setSelectedInvoiceForPrintId: (id: string | null) => void;
  printFormat: 'A4' | 'Thermal';
  setPrintFormat: (fmt: 'A4' | 'Thermal') => void;
  whatsAppModalData: { phone: string; name: string; text: string } | null;
  setWhatsAppModalData: (data: { phone: string; name: string; text: string } | null) => void;

  // Actions
  addCustomer: (cust: Omit<Customer, 'id' | 'totalSpent' | 'outstandingBalance' | 'createdAt' | 'loyaltyPoints'>) => Customer;
  updateCustomer: (cust: Customer) => void;
  addVehicle: (veh: Omit<Vehicle, 'id'>) => Vehicle;
  updateVehicle: (veh: Vehicle) => void;
  addJobCard: (jc: Omit<JobCard, 'id' | 'createdAt' | 'timeline'>) => JobCard;
  updateJobCardStatus: (id: string, status: JobStatus, notes?: string) => void;
  updateJobCard: (jc: JobCard) => void;
  addInvoice: (inv: Omit<Invoice, 'id' | 'invoiceDate' | 'paymentHistory'>, initialPayment?: { amount: number; method: PaymentMethod; ref: string }) => Invoice;
  recordPayment: (invoiceId: string, amount: number, method: PaymentMethod, ref: string) => void;
  addSparePart: (part: Omit<SparePart, 'id'>) => void;
  updateSparePartStock: (partId: string, delta: number) => void;
  updateSettings: (newSettings: Partial<WorkshopSettings>) => void;
  markNotificationRead: (id: string) => void;
  deleteNotification: (id: string) => void;
  clearAllNotifications: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    return (localStorage.getItem('theme_mode') as ThemeMode) || 'light';
  });

  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [isLocked, setIsLocked] = useState<boolean>(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState<boolean>(false);

  const [customers, setCustomers] = useState<Customer[]>(initialCustomers);
  const [vehicles, setVehicles] = useState<Vehicle[]>(initialVehicles);
  const [spareParts, setSpareParts] = useState<SparePart[]>(initialSpareParts);
  const [services, setServices] = useState<ServiceItem[]>(initialServices);
  const [employees, setEmployees] = useState<Employee[]>(initialEmployees);
  const [jobCards, setJobCards] = useState<JobCard[]>(initialJobCards);
  const [invoices, setInvoices] = useState<Invoice[]>(initialInvoices);
  const [notifications, setNotifications] = useState<SystemNotification[]>(initialNotifications);
  const [settings, setSettings] = useState<WorkshopSettings>(() => {
    const saved = localStorage.getItem('remix_bike_settings');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to load saved settings', e);
      }
    }
    return initialSettings;
  });

  useEffect(() => {
    localStorage.setItem('remix_bike_settings', JSON.stringify(settings));
  }, [settings]);

  // Modals
  const [createJobModalOpen, setCreateJobModalOpen] = useState(false);
  const [createInvoiceModalOpen, setCreateInvoiceModalOpen] = useState(false);
  const [selectedJobCardId, setSelectedJobCardId] = useState<string | null>(null);
  const [selectedInvoiceForPrintId, setSelectedInvoiceForPrintId] = useState<string | null>(null);
  const [printFormat, setPrintFormat] = useState<'A4' | 'Thermal'>('A4');
  const [whatsAppModalData, setWhatsAppModalData] = useState<{ phone: string; name: string; text: string } | null>(null);

  useEffect(() => {
    localStorage.setItem('theme_mode', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const addCustomer = (custData: Omit<Customer, 'id' | 'totalSpent' | 'outstandingBalance' | 'createdAt' | 'loyaltyPoints'>): Customer => {
    const newCust: Customer = {
      ...custData,
      id: `CUST-${100 + customers.length + 1}`,
      totalSpent: 0,
      outstandingBalance: 0,
      createdAt: new Date().toISOString().split('T')[0],
      loyaltyPoints: 0,
    };
    setCustomers((prev) => [newCust, ...prev]);
    return newCust;
  };

  const updateCustomer = (updated: Customer) => {
    setCustomers((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
  };

  const addVehicle = (vehData: Omit<Vehicle, 'id'>): Vehicle => {
    const newVeh: Vehicle = {
      ...vehData,
      id: `VEH-${200 + vehicles.length + 1}`,
    };
    setVehicles((prev) => [newVeh, ...prev]);
    // increment customer vehicle count
    setCustomers((prev) =>
      prev.map((c) => (c.id === vehData.customerId ? { ...c, vehiclesCount: c.vehiclesCount + 1 } : c))
    );
    return newVeh;
  };

  const updateVehicle = (updated: Vehicle) => {
    setVehicles((prev) => prev.map((v) => (v.id === updated.id ? updated : v)));
  };

  const addJobCard = (jcData: Omit<JobCard, 'id' | 'createdAt' | 'timeline'>): JobCard => {
    const now = new Date();
    const formattedDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
      now.getDate()
    ).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    const newJc: JobCard = {
      ...jcData,
      id: `JC-2026-0${420 + jobCards.length + 1}`,
      createdAt: formattedDate,
      timeline: [
        {
          id: `T-${Date.now()}`,
          timestamp: formattedDate,
          status: jcData.status || 'Pending',
          updatedBy: 'Workshop Reception',
          notes: 'Job Card created',
        },
      ],
    };
    setJobCards((prev) => [newJc, ...prev]);

    // Push notification
    const newNotif: SystemNotification = {
      id: `NOTIF-${Date.now()}`,
      title: 'New Job Card Created',
      message: `Job Card ${newJc.id} created for ${newJc.customerName} (${newJc.registrationNumber})`,
      type: 'info',
      timestamp: 'Just now',
      read: false,
      linkTab: 'jobs',
      linkId: newJc.id,
    };
    setNotifications((prev) => [newNotif, ...prev]);

    return newJc;
  };

  const updateJobCardStatus = (id: string, newStatus: JobStatus, notes?: string) => {
    const now = new Date();
    const formattedDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
      now.getDate()
    ).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    setJobCards((prev) =>
      prev.map((jc) => {
        if (jc.id !== id) return jc;
        const newTimeline = [
          ...jc.timeline,
          {
            id: `T-${Date.now()}`,
            timestamp: formattedDate,
            status: newStatus,
            updatedBy: 'Workshop Manager',
            notes: notes || `Status changed to ${newStatus}`,
          },
        ];
        const isComplete = newStatus === 'Completed' || newStatus === 'Ready For Delivery' || newStatus === 'Invoiced';
        return {
          ...jc,
          status: newStatus,
          completedAt: isComplete ? formattedDate : jc.completedAt,
          timeline: newTimeline,
        };
      })
    );
  };

  const updateJobCard = (updated: JobCard) => {
    setJobCards((prev) => prev.map((j) => (j.id === updated.id ? updated : j)));
  };

  const addInvoice = (
    invData: Omit<Invoice, 'id' | 'invoiceDate' | 'paymentHistory'>,
    initialPayment?: { amount: number; method: PaymentMethod; ref: string }
  ): Invoice => {
    const now = new Date();
    const dateStr = now.toISOString().split('T')[0];
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    const paidAmt = initialPayment ? initialPayment.amount : invData.paidAmount || 0;
    const balance = Math.max(0, invData.totalAmount - paidAmt);
    let payStatus: PaymentStatus = 'Unpaid';
    if (paidAmt >= invData.totalAmount) {
      payStatus = 'Paid';
    } else if (paidAmt > 0) {
      payStatus = 'Partial';
    }

    const newInv: Invoice = {
      ...invData,
      id: `INV-2026-0${88 + invoices.length + 1}`,
      invoiceDate: dateStr,
      dueDate: dateStr,
      paidAmount: paidAmt,
      balanceDue: balance,
      paymentStatus: payStatus,
      paymentHistory: initialPayment
        ? [
            {
              id: `PAY-${Date.now()}`,
              amount: initialPayment.amount,
              method: initialPayment.method,
              transactionRef: initialPayment.ref || 'Direct Record',
              date: `${dateStr} ${timeStr}`,
              recordedBy: 'Billing Exec',
            },
          ]
        : [],
    };

    setInvoices((prev) => [newInv, ...prev]);

    // Update customer total spent & outstanding balance
    setCustomers((prev) =>
      prev.map((c) => {
        if (c.id === invData.customerId) {
          return {
            ...c,
            totalSpent: c.totalSpent + paidAmt,
            outstandingBalance: c.outstandingBalance + balance,
          };
        }
        return c;
      })
    );

    // If linked to job card, update job card status to Invoiced
    if (invData.jobCardId) {
      updateJobCardStatus(invData.jobCardId, 'Invoiced', `Invoice ${newInv.id} generated`);
      setJobCards((prev) =>
        prev.map((j) => (j.id === invData.jobCardId ? { ...j, invoiceId: newInv.id } : j))
      );
    }

    return newInv;
  };

  const recordPayment = (invoiceId: string, amount: number, method: PaymentMethod, ref: string) => {
    const now = new Date();
    const dateStr = now.toISOString().split('T')[0];
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    setInvoices((prev) =>
      prev.map((inv) => {
        if (inv.id !== invoiceId) return inv;
        const newPaid = inv.paidAmount + amount;
        const newBalance = Math.max(0, inv.totalAmount - newPaid);
        let newStatus: PaymentStatus = inv.paymentStatus;
        if (newBalance === 0) newStatus = 'Paid';
        else if (newPaid > 0) newStatus = 'Partial';

        // update customer
        setCustomers((cList) =>
          cList.map((c) => {
            if (c.id === inv.customerId) {
              return {
                ...c,
                totalSpent: c.totalSpent + amount,
                outstandingBalance: Math.max(0, c.outstandingBalance - amount),
              };
            }
            return c;
          })
        );

        return {
          ...inv,
          paidAmount: newPaid,
          balanceDue: newBalance,
          paymentStatus: newStatus,
          paymentMethod: method,
          paymentHistory: [
            ...inv.paymentHistory,
            {
              id: `PAY-${Date.now()}`,
              amount,
              method,
              transactionRef: ref || 'Manual Payment',
              date: `${dateStr} ${timeStr}`,
              recordedBy: 'Billing Exec',
            },
          ],
        };
      })
    );
  };

  const addSparePart = (partData: Omit<SparePart, 'id'>) => {
    const newPart: SparePart = {
      ...partData,
      id: `PART-00${spareParts.length + 1}`,
    };
    setSpareParts((prev) => [newPart, ...prev]);
  };

  const updateSparePartStock = (partId: string, delta: number) => {
    setSpareParts((prev) =>
      prev.map((sp) => {
        if (sp.id !== partId) return sp;
        const newQty = Math.max(0, sp.stockQuantity + delta);
        if (newQty <= sp.minReorderLevel) {
          // add warning notif
          setNotifications((nList) => [
            {
              id: `NOTIF-${Date.now()}`,
              title: 'Low Stock Alert',
              message: `${sp.name} is low on stock (${newQty} left). Reorder level is ${sp.minReorderLevel}.`,
              type: 'alert',
              timestamp: 'Just now',
              read: false,
              linkTab: 'inventory',
            },
            ...nList,
          ]);
        }
        return { ...sp, stockQuantity: newQty };
      })
    );
  };

  const updateSettings = (newSet: Partial<WorkshopSettings>) => {
    setSettings((prev) => ({ ...prev, ...newSet }));
  };

  const markNotificationRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const deleteNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const clearAllNotifications = () => {
    setNotifications([]);
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        activeTab,
        setActiveTab,
        isLocked,
        setIsLocked,
        commandPaletteOpen,
        setCommandPaletteOpen,
        customers,
        vehicles,
        spareParts,
        services,
        employees,
        jobCards,
        invoices,
        notifications,
        settings,
        createJobModalOpen,
        setCreateJobModalOpen,
        createInvoiceModalOpen,
        setCreateInvoiceModalOpen,
        selectedJobCardId,
        setSelectedJobCardId,
        selectedInvoiceForPrintId,
        setSelectedInvoiceForPrintId,
        printFormat,
        setPrintFormat,
        whatsAppModalData,
        setWhatsAppModalData,
        addCustomer,
        updateCustomer,
        addVehicle,
        updateVehicle,
        addJobCard,
        updateJobCardStatus,
        updateJobCard,
        addInvoice,
        recordPayment,
        addSparePart,
        updateSparePartStock,
        updateSettings,
        markNotificationRead,
        deleteNotification,
        clearAllNotifications,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
