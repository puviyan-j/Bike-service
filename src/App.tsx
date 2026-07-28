import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Sidebar } from './components/common/Sidebar';
import { Header } from './components/common/Header';
import { CommandPalette } from './components/common/CommandPalette';
import { LockScreen } from './components/common/LockScreen';
import { WhatsAppModal } from './components/common/WhatsAppModal';
import { PrintModal } from './components/common/PrintModal';

import { DashboardView } from './components/dashboard/DashboardView';
import { JobCardsView } from './components/jobs/JobCardsView';
import { JobCardDetailModal } from './components/jobs/JobCardDetailModal';
import { CreateJobCardModal } from './components/jobs/CreateJobCardModal';
import { BillingView } from './components/billing/BillingView';
import { CreateInvoiceModal } from './components/billing/CreateInvoiceModal';
import { CustomersView } from './components/customers/CustomersView';
import { VehiclesView } from './components/vehicles/VehiclesView';
import { InventoryView } from './components/inventory/InventoryView';
import { EmployeesView } from './components/employees/EmployeesView';
import { ReportsView } from './components/reports/ReportsView';
import { SettingsView } from './components/settings/SettingsView';

const AppContent: React.FC = () => {
  const { activeTab } = useApp();
  const [mobileSidebarOpen, setMobileSidebarOpen] = React.useState(false);

  return (
    <div className="flex h-screen bg-[#F9FAFB] dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans overflow-hidden antialiased">
      {/* Navigation Sidebar */}
      <Sidebar isOpenMobile={mobileSidebarOpen} onCloseMobile={() => setMobileSidebarOpen(false)} />

      {/* Main Content Workspace */}
      <div className="flex-1 flex flex-col h-full overflow-hidden md:pl-64">
        {/* Header */}
        <Header onToggleMobileSidebar={() => setMobileSidebarOpen((prev) => !prev)} />

        {/* View Router Container */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          {activeTab === 'dashboard' && <DashboardView />}
          {activeTab === 'jobs' && <JobCardsView />}
          {activeTab === 'billing' && <BillingView />}
          {activeTab === 'customers' && <CustomersView />}
          {activeTab === 'vehicles' && <VehiclesView />}
          {activeTab === 'inventory' && <InventoryView />}
          {activeTab === 'employees' && <EmployeesView />}
          {activeTab === 'reports' && <ReportsView />}
          {activeTab === 'settings' && <SettingsView />}
        </main>
      </div>

      {/* Global Overlays & Modals */}
      <JobCardDetailModal />
      <CreateJobCardModal />
      <CreateInvoiceModal />
      <PrintModal />
      <WhatsAppModal />
      <CommandPalette />
      <LockScreen />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
