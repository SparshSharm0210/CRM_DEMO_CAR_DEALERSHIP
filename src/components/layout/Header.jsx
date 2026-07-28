import React, { useState } from 'react';
import {
  Search,
  Bell,
  Sparkles,
  ChevronDown,
  User,
  LogOut,
  Shield,
  CheckCircle,
  Clock,
  Car,
  DollarSign
} from 'lucide-react';
import { sidebarModules } from './Sidebar';

export const Header = ({
  activeModule,
  onOpenSearch,
  onOpenQuickAction,
  onLogout,
  userRole,
  setUserRole
}) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const activeModuleObj = sidebarModules.find((m) => m.id === activeModule);

  const notifications = [
    { id: 1, title: 'Lead Assigned', desc: 'Vikramaditya Singhania assigned to Rajesh Oberoi', time: '10 mins ago', type: 'lead', icon: User },
    { id: 2, title: 'Test Drive Scheduled', desc: 'Rohan Kapoor test drive for Audi Q8 today at 11:00 AM', time: '25 mins ago', type: 'testdrive', icon: Car },
    { id: 3, title: 'Finance Approved', desc: 'HDFC Bank approved ₹75 Lakh loan for Ananya Sharma', time: '1 hour ago', type: 'finance', icon: DollarSign },
    { id: 4, title: 'Insurance Expiring', desc: 'Mercedes S-Class policy expiring in 12 days', time: '2 hours ago', type: 'insurance', icon: Clock }
  ];

  return (
    <header className="sticky top-0 z-30 h-20 bg-[#0c1017]/80 backdrop-blur-md border-b border-white/10 px-6 flex items-center justify-between">
      {/* Breadcrumb & Module Title */}
      <div className="flex items-center gap-3">
        <h1 className="text-xl font-bold text-white tracking-wide flex items-center gap-2">
          {activeModuleObj?.label || 'Dashboard'}
        </h1>
        <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#d4af37]/10 text-[#d4af37] border border-[#d4af37]/20 flex items-center gap-1">
          <Sparkles className="w-3 h-3" /> Live Operations
        </span>
      </div>

      {/* Center/Right Actions */}
      <div className="flex items-center gap-4">
        {/* Global Search Button Trigger */}
        <button
          onClick={onOpenSearch}
          className="flex items-center gap-3 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-gray-200 border border-white/10 text-sm transition-all shadow-inner group"
        >
          <Search className="w-4 h-4 text-gray-400 group-hover:text-[#d4af37]" />
          <span className="hidden sm:inline">Search vehicles, leads, customers...</span>
          <kbd className="hidden md:inline-block px-1.5 py-0.5 text-[10px] font-mono font-semibold bg-white/10 rounded text-gray-300 border border-white/10">
            Ctrl+K
          </kbd>
        </button>

        {/* Notifications Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white border border-white/10 transition-colors"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-[#d4af37] shadow-glow" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-3 w-80 sm:w-96 rounded-2xl glass-panel border border-[#d4af37]/20 p-4 shadow-2xl z-50 animate-fade-in">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <h3 className="font-bold text-white flex items-center gap-2 text-sm">
                  Notifications <span className="text-xs px-2 py-0.5 rounded-full bg-[#d4af37] text-black">4 New</span>
                </h3>
                <button className="text-xs text-[#d4af37] hover:underline">Mark all read</button>
              </div>

              <div className="divide-y divide-white/5 max-h-80 overflow-y-auto py-2">
                {notifications.map((n) => {
                  const IconComp = n.icon;
                  return (
                    <div key={n.id} className="py-3 flex items-start gap-3 hover:bg-white/5 px-2 rounded-xl transition-colors cursor-pointer">
                      <div className="w-8 h-8 rounded-lg bg-[#d4af37]/10 border border-[#d4af37]/30 flex items-center justify-center flex-shrink-0 text-[#d4af37] mt-0.5">
                        <IconComp className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-white truncate">{n.title}</p>
                        <p className="text-xs text-gray-400 leading-snug">{n.desc}</p>
                        <span className="text-[10px] text-gray-500 mt-1 block">{n.time}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* User Role Switcher & Profile Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="flex items-center gap-3 p-1.5 pr-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
          >
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=80"
              alt="User Avatar"
              className="w-8 h-8 rounded-lg object-cover border border-[#d4af37]/50"
            />
            <div className="text-left hidden lg:block">
              <p className="text-xs font-bold text-white leading-none">Supreet Singh</p>
              <p className="text-[10px] text-[#d4af37] leading-tight font-medium capitalize">{userRole}</p>
            </div>
            <ChevronDown className="w-4 h-4 text-gray-400" />
          </button>

          {showProfileMenu && (
            <div className="absolute right-0 mt-3 w-64 rounded-2xl glass-panel border border-[#d4af37]/20 p-3 shadow-2xl z-50 animate-fade-in text-xs">
              <div className="pb-3 border-b border-white/10 px-2 pt-1">
                <p className="font-bold text-white text-sm">Supreet Singh</p>
                <p className="text-gray-400">supreet@supreetmotors.com</p>
                <span className="inline-block mt-1.5 px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-mono text-[10px]">
                  DL-NCR Authorized Franchise
                </span>
              </div>

              {/* Role Selector */}
              <div className="py-2 border-b border-white/10">
                <p className="text-[10px] uppercase tracking-wider text-gray-400 font-bold px-2 mb-1">Switch View Role</p>
                {[
                  { role: 'General Manager', label: 'General Manager (Full Access)' },
                  { role: 'Sales Director', label: 'Sales Director (Leads & Inventory)' },
                  { role: 'Finance Officer', label: 'Finance Manager (Loans & Rates)' }
                ].map((item) => (
                  <button
                    key={item.role}
                    onClick={() => {
                      setUserRole(item.role);
                      setShowProfileMenu(false);
                    }}
                    className={`w-full text-left px-2 py-1.5 rounded-lg flex items-center justify-between hover:bg-white/5 transition-colors ${
                      userRole === item.role ? 'text-[#d4af37] font-semibold bg-[#d4af37]/10' : 'text-gray-300'
                    }`}
                  >
                    <span>{item.label}</span>
                    {userRole === item.role && <CheckCircle className="w-3.5 h-3.5" />}
                  </button>
                ))}
              </div>

              <div className="pt-2">
                <button
                  onClick={onLogout}
                  className="w-full text-left px-2 py-1.5 rounded-lg text-rose-400 hover:bg-rose-500/10 transition-colors flex items-center gap-2 font-medium"
                >
                  <LogOut className="w-4 h-4" /> Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
