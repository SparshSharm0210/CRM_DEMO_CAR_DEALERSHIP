import React, { useState } from 'react';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { GlobalSearchModal } from './components/layout/GlobalSearchModal';
import { QuickActionModal } from './components/layout/QuickActionModal';
import { Toast } from './components/common/Toast';

import { LeadDetailDrawer } from './components/drawer/LeadDetailDrawer';
import { VehicleDetailModal } from './components/drawer/VehicleDetailModal';
import { CustomerDetailModal } from './components/drawer/CustomerDetailModal';

import { LoginModule } from './modules/LoginModule';
import { DashboardModule } from './modules/DashboardModule';
import { LeadsModule } from './modules/LeadsModule';
import { CustomersModule } from './modules/CustomersModule';
import { InventoryModule } from './modules/InventoryModule';
import { PipelineModule } from './modules/PipelineModule';
import { AppointmentsModule } from './modules/AppointmentsModule';
import { FinanceModule } from './modules/FinanceModule';
import { InsuranceModule } from './modules/InsuranceModule';
import { ExchangeModule } from './modules/ExchangeModule';
import { TasksModule } from './modules/TasksModule';
import { DocumentsModule } from './modules/DocumentsModule';
import { EmployeesModule } from './modules/EmployeesModule';
import { AnalyticsModule } from './modules/AnalyticsModule';
import { ReportsModule } from './modules/ReportsModule';
import { MarketingModule } from './modules/MarketingModule';
import { WhatsAppModule } from './modules/WhatsAppModule';
import { SettingsModule } from './modules/SettingsModule';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const [userRole, setUserRole] = useState('General Manager');
  const [activeModule, setActiveModule] = useState('dashboard');
  const [collapsed, setCollapsed] = useState(false);

  // Modals & Drawers state
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isQuickActionOpen, setIsQuickActionOpen] = useState(false);
  const [selectedLead, setSelectedLead] = useState(null);
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  // Toast state
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  const handleLogin = (role = 'General Manager') => {
    setUserRole(role);
    setIsAuthenticated(true);
    showToast(`Signed in as ${role}`, 'success');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    showToast('Signed out of SUPREET MOTORS DealerOS', 'info');
  };

  const handleSearchResultSelect = (moduleName, itemId) => {
    setActiveModule(moduleName);
    showToast(`Navigated to ${moduleName}`, 'info');
  };

  if (!isAuthenticated) {
    return <LoginModule onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-[#0b0e14] text-gray-100 font-sans flex relative">
      {/* Sidebar Component */}
      <Sidebar
        activeModule={activeModule}
        setActiveModule={setActiveModule}
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        onOpenQuickAction={() => setIsQuickActionOpen(true)}
      />

      {/* Main App Container */}
      <div className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ${collapsed ? 'ml-20' : 'ml-72'}`}>
        {/* Header Bar */}
        <Header
          activeModule={activeModule}
          onOpenSearch={() => setIsSearchOpen(true)}
          onOpenQuickAction={() => setIsQuickActionOpen(true)}
          onLogout={handleLogout}
          userRole={userRole}
          setUserRole={setUserRole}
        />

        {/* Content View Routing */}
        <main className="flex-1 p-6 overflow-y-auto">
          {activeModule === 'dashboard' && (
            <DashboardModule
              onNavigateModule={(mod) => setActiveModule(mod)}
              onOpenQuickAction={() => setIsQuickActionOpen(true)}
            />
          )}

          {activeModule === 'leads' && (
            <LeadsModule
              onSelectLead={(lead) => setSelectedLead(lead)}
              onOpenQuickAction={() => setIsQuickActionOpen(true)}
            />
          )}

          {activeModule === 'customers' && (
            <CustomersModule onSelectCustomer={(cust) => setSelectedCustomer(cust)} />
          )}

          {activeModule === 'inventory' && (
            <InventoryModule
              onSelectVehicle={(veh) => setSelectedVehicle(veh)}
              onOpenQuickAction={() => setIsQuickActionOpen(true)}
            />
          )}

          {activeModule === 'pipeline' && (
            <PipelineModule
              onSelectLead={(lead) => setSelectedLead(lead)}
              onToast={showToast}
            />
          )}

          {activeModule === 'appointments' && (
            <AppointmentsModule
              onOpenQuickAction={() => setIsQuickActionOpen(true)}
              onToast={showToast}
            />
          )}

          {activeModule === 'finance' && <FinanceModule onToast={showToast} />}

          {activeModule === 'insurance' && <InsuranceModule onToast={showToast} />}

          {activeModule === 'exchange' && <ExchangeModule onToast={showToast} />}

          {activeModule === 'tasks' && <TasksModule onToast={showToast} />}

          {activeModule === 'documents' && <DocumentsModule onToast={showToast} />}

          {activeModule === 'employees' && <EmployeesModule onToast={showToast} />}

          {activeModule === 'analytics' && <AnalyticsModule />}

          {activeModule === 'reports' && <ReportsModule onToast={showToast} />}

          {activeModule === 'marketing' && <MarketingModule onToast={showToast} />}

          {activeModule === 'whatsapp' && <WhatsAppModule onToast={showToast} />}

          {activeModule === 'settings' && <SettingsModule onToast={showToast} />}
        </main>
      </div>

      {/* Global Search Modal */}
      <GlobalSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectResult={handleSearchResultSelect}
      />

      {/* Quick Action Modal */}
      <QuickActionModal
        isOpen={isQuickActionOpen}
        onClose={() => setIsQuickActionOpen(false)}
        onAddLead={(newLead) => {
          setSelectedLead(newLead);
          setActiveModule('leads');
        }}
        onAddTestDrive={() => setActiveModule('appointments')}
        onAddVehicle={() => setActiveModule('inventory')}
        onToast={showToast}
      />

      {/* Slide-Over Drawers & Detail Modals */}
      <LeadDetailDrawer
        lead={selectedLead}
        onClose={() => setSelectedLead(null)}
        onToast={showToast}
      />

      <VehicleDetailModal
        vehicle={selectedVehicle}
        onClose={() => setSelectedVehicle(null)}
        onToast={showToast}
      />

      <CustomerDetailModal
        customer={selectedCustomer}
        onClose={() => setSelectedCustomer(null)}
        onToast={showToast}
      />

      {/* Global Toast Alerts */}
      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}
