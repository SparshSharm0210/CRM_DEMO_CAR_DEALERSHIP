import React from 'react';
import {
  LayoutDashboard,
  Users,
  UserCheck,
  Car,
  Kanban,
  CalendarCheck,
  Landmark,
  ShieldAlert,
  Repeat,
  CheckSquare,
  FileText,
  BadgeCheck,
  BarChart3,
  FileSpreadsheet,
  Megaphone,
  MessageSquare,
  Settings,
  ChevronLeft,
  ChevronRight,
  PlusCircle,
  Crown,
  Sparkles
} from 'lucide-react';

export const sidebarModules = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'leads', label: 'Lead Management', icon: Users, badge: '55' },
  { id: 'customers', label: 'Customers', icon: UserCheck, badge: '52' },
  { id: 'inventory', label: 'Vehicle Inventory', icon: Car, badge: '82' },
  { id: 'pipeline', label: 'Sales Pipeline', icon: Kanban, badge: 'Active' },
  { id: 'appointments', label: 'Test Drives', icon: CalendarCheck, badge: '22' },
  { id: 'finance', label: 'Finance', icon: Landmark, badge: '26' },
  { id: 'insurance', label: 'Insurance', icon: ShieldAlert, badge: '16' },
  { id: 'exchange', label: 'Vehicle Exchange', icon: Repeat, badge: '15' },
  { id: 'tasks', label: 'Tasks', icon: CheckSquare, badge: '15' },
  { id: 'documents', label: 'Documents', icon: FileText, badge: '20' },
  { id: 'employees', label: 'Employees', icon: BadgeCheck, badge: '15' },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'reports', label: 'Reports', icon: FileSpreadsheet },
  { id: 'marketing', label: 'Marketing', icon: Megaphone },
  { id: 'whatsapp', label: 'WhatsApp Auto', icon: MessageSquare, badge: 'Live' },
  { id: 'settings', label: 'Settings', icon: Settings }
];

export const Sidebar = ({
  activeModule,
  setActiveModule,
  collapsed,
  setCollapsed,
  onOpenQuickAction
}) => {
  return (
    <aside
      className={`fixed top-0 left-0 z-40 h-screen transition-all duration-300 flex flex-col border-r border-[#d4af37]/20 bg-[#0c1017]/95 backdrop-blur-xl ${
        collapsed ? 'w-20' : 'w-72'
      }`}
    >
      {/* Brand Header */}
      <div className="flex items-center justify-between h-20 px-4 border-b border-white/10">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#d4af37] via-[#b8860b] to-[#8b6508] p-0.5 shadow-lg shadow-[#d4af37]/20 flex-shrink-0 flex items-center justify-center">
            <div className="w-full h-full bg-[#0b0e14] rounded-[10px] flex items-center justify-center">
              <Crown className="w-6 h-6 text-[#d4af37] animate-pulse" />
            </div>
          </div>

          {!collapsed && (
            <div className="flex flex-col">
              <span className="font-extrabold text-lg tracking-wider text-white flex items-center gap-1.5 font-mono">
                SUPREET <span className="text-[#d4af37]">MOTORS</span>
              </span>
              <span className="text-[10px] tracking-widest text-gray-400 font-semibold uppercase flex items-center gap-1">
                DealerOS <Sparkles className="w-2.5 h-2.5 text-[#d4af37]" /> Enterprise
              </span>
            </div>
          )}
        </div>

        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1.5 rounded-lg bg-white/5 hover:bg-[#d4af37]/20 text-gray-400 hover:text-[#d4af37] transition-colors border border-white/10"
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Quick Action Button */}
      <div className="p-3">
        <button
          onClick={onOpenQuickAction}
          className={`w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-[#d4af37] to-[#b8860b] text-[#0b0e14] font-bold text-sm shadow-lg shadow-[#d4af37]/20 hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-2 ${
            collapsed ? 'px-0' : ''
          }`}
        >
          <PlusCircle className="w-5 h-5 flex-shrink-0" />
          {!collapsed && <span>Quick Action</span>}
        </button>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 overflow-y-auto px-3 py-2 space-y-1">
        {sidebarModules.map((item) => {
          const Icon = item.icon;
          const isActive = activeModule === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveModule(item.id)}
              title={collapsed ? item.label : undefined}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all group relative ${
                isActive
                  ? 'bg-gradient-to-r from-[#d4af37]/20 to-[#d4af37]/5 text-white border-l-4 border-[#d4af37] shadow-md shadow-[#d4af37]/10'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <Icon
                  className={`w-5 h-5 transition-colors flex-shrink-0 ${
                    isActive ? 'text-[#d4af37]' : 'text-gray-400 group-hover:text-gray-200'
                  }`}
                />
                {!collapsed && <span className="truncate">{item.label}</span>}
              </div>

              {!collapsed && item.badge && (
                <span
                  className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                    isActive
                      ? 'bg-[#d4af37] text-black shadow-sm'
                      : 'bg-white/10 text-gray-300 group-hover:bg-white/20'
                  }`}
                >
                  {item.badge}
                </span>
              )}

              {/* Collapsed Tooltip Indicator */}
              {collapsed && isActive && (
                <div className="absolute right-2 w-2 h-2 rounded-full bg-[#d4af37] shadow-glow" />
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer Location & Role */}
      {!collapsed && (
        <div className="p-4 border-t border-white/10 bg-black/40 text-xs text-gray-400 flex items-center justify-between">
          <div>
            <p className="font-semibold text-gray-200">Delhi NCR Flagship</p>
            <p className="text-[10px] text-[#d4af37]">Vasant Vihar • Gurgaon</p>
          </div>
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
        </div>
      )}
    </aside>
  );
};
