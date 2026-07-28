import React from 'react';
import {
  Users,
  Clock,
  CheckCircle,
  TrendingUp,
  DollarSign,
  PieChart as PieChartIcon,
  Car,
  Landmark,
  ShieldCheck,
  Award,
  ArrowRight,
  Eye,
  CalendarCheck,
  Sparkles,
  ChevronRight
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { MetricCard } from '../components/common/MetricCard';
import { formatINR } from '../utils/formatters';

const revenueData = [
  { month: 'Jan', revenue: 54000000, profit: 7200000 },
  { month: 'Feb', revenue: 62000000, profit: 8400000 },
  { month: 'Mar', revenue: 71000000, profit: 9600000 },
  { month: 'Apr', revenue: 68000000, profit: 8900000 },
  { month: 'May', revenue: 79000000, profit: 10500000 },
  { month: 'Jun', revenue: 82000000, profit: 11000000 },
  { month: 'Jul', revenue: 88500000, profit: 11200000 }
];

const leadSourceData = [
  { name: 'Instagram', value: 32.7, color: '#D4AF37' },
  { name: 'Facebook', value: 24.8, color: '#3B82F6' },
  { name: 'Google Ads', value: 19.8, color: '#10B981' },
  { name: 'CarWale', value: 15.2, color: '#8B5CF6' },
  { name: 'WhatsApp', value: 7.5, color: '#EC4899' }
];

const brandSalesData = [
  { brand: 'Mercedes', units: 9, revenue: '₹32.5 Cr' },
  { brand: 'BMW', units: 7, revenue: '₹24.8 Cr' },
  { brand: 'Audi', units: 5, revenue: '₹18.2 Cr' },
  { brand: 'Toyota', units: 4, revenue: '₹8.5 Cr' },
  { brand: 'Mahindra', units: 3, revenue: '₹4.5 Cr' }
];

export const DashboardModule = ({ onNavigateModule, onOpenQuickAction }) => {
  return (
    <div className="space-y-6">
      {/* Top Welcome & Quick Actions Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-2xl glass-panel border border-[#d4af37]/30 bg-gradient-to-r from-black/80 via-[#121722] to-black/60">
        <div>
          <h2 className="text-2xl font-extrabold text-white tracking-wide flex items-center gap-2">
            Welcome back, Supreet Singh <Sparkles className="w-5 h-5 text-[#d4af37]" />
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            SUPREET MOTORS Delhi NCR Flagship Operations • Real-time Executive Summary
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigateModule('pipeline')}
            className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs flex items-center gap-2 border border-white/10 transition-all"
          >
            <PieChartIcon className="w-4 h-4 text-[#d4af37]" /> Sales Pipeline
          </button>
          <button
            onClick={onOpenQuickAction}
            className="px-5 py-2.5 rounded-xl gold-gradient-bg text-black font-extrabold text-xs shadow-lg shadow-[#d4af37]/20 flex items-center gap-2 hover:brightness-110 active:scale-95 transition-all"
          >
            <Car className="w-4 h-4" /> Quick Action
          </button>
        </div>
      </div>

      {/* 12 Top Executive KPI Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <MetricCard title="Today's Leads" value="14" subtitle="6 Inbound WhatsApp" trend="+18.4%" icon={Users} goldGlow />
        <MetricCard title="Pending Follow-ups" value="8" subtitle="Requires Call" trend="-12.0%" isPositive={false} icon={Clock} />
        <MetricCard title="Cars Sold (Jul)" value="28" subtitle="Target: 30 Units" trend="+14.2%" icon={CheckCircle} />
        <MetricCard title="Total Revenue" value="₹8.85 Cr" subtitle="MoM Growth" trend="+12.5%" icon={DollarSign} goldGlow />
        <MetricCard title="Net Profit" value="₹1.12 Cr" subtitle="12.6% Margin" trend="+9.8%" icon={TrendingUp} />
        <MetricCard title="Conversion Rate" value="26.4%" subtitle="Industry Avg: 18%" trend="+4.1%" icon={Award} />

        <MetricCard title="Test Drives Today" value="22" subtitle="5 Home Deliveries" trend="+25.0%" icon={CalendarCheck} />
        <MetricCard title="Finance Apps" value="26" subtitle="84% Sanctioned" trend="+8.5%" icon={Landmark} />
        <MetricCard title="Insurance Cases" value="16" subtitle="4 Expiring Soon" trend="+2.1%" icon={ShieldCheck} />
        <MetricCard title="Avg Closing Time" value="11 Days" subtitle="Fastest in NCR" trend="-2 Days" icon={Clock} />
        <MetricCard title="Inventory Count" value="82 Cars" subtitle="₹74.5 Cr Valuation" trend="Available" icon={Car} goldGlow />
        <MetricCard title="Deliveries Due" value="6 Cars" subtitle="This Weekend" trend="Scheduled" icon={Sparkles} />
      </div>

      {/* Main Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Monthly Revenue & Net Profit Trend (8 Cols) */}
        <div className="lg:col-span-8 p-6 rounded-2xl glass-card border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-white text-sm uppercase tracking-wider flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-[#d4af37]" /> Revenue & Profit Performance (₹ INR)
              </h3>
              <p className="text-xs text-gray-400">Monthly breakdown for 2026 pre-owned luxury sales</p>
            </div>
            <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
              ₹88.5M Revenue • ₹11.2M Profit
            </span>
          </div>

          <div className="h-72 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="goldRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#D4AF37" stopOpacity={0.0} />
                  </linearGradient>
                  <linearGradient id="greenProf" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="month" stroke="#9CA3AF" tick={{ fontSize: 12 }} />
                <YAxis stroke="#9CA3AF" tickFormatter={(v) => `₹${v / 10000000}Cr`} tick={{ fontSize: 11 }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0C1017', borderColor: '#D4AF37', borderRadius: '12px', fontSize: '12px' }}
                  formatter={(val) => formatINR(val)}
                />
                <Area type="monotone" dataKey="revenue" stroke="#D4AF37" strokeWidth={3} fillOpacity={1} fill="url(#goldRev)" name="Revenue" />
                <Area type="monotone" dataKey="profit" stroke="#10B981" strokeWidth={2} fillOpacity={1} fill="url(#greenProf)" name="Net Profit" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Lead Source Breakdown Pie Chart (4 Cols) */}
        <div className="lg:col-span-4 p-6 rounded-2xl glass-card border border-white/10 flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-white text-sm uppercase tracking-wider flex items-center gap-2 mb-1">
              <PieChartIcon className="w-4 h-4 text-[#d4af37]" /> Lead Sources Breakdown
            </h3>
            <p className="text-xs text-gray-400">Marketing acquisition channels</p>

            <div className="h-48 w-full my-3">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={leadSourceData} innerRadius={50} outerRadius={75} paddingAngle={4} dataKey="value">
                    {leadSourceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(val) => `${val}%`} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="space-y-1.5 border-t border-white/10 pt-3 text-xs">
            {leadSourceData.map((src) => (
              <div key={src.name} className="flex items-center justify-between text-gray-300">
                <span className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: src.color }} />
                  {src.name}
                </span>
                <span className="font-bold font-mono">{src.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Brand Sales & Recent Activities Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Best Selling Luxury Brands (6 Cols) */}
        <div className="lg:col-span-6 p-6 rounded-2xl glass-card border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-white text-sm uppercase tracking-wider flex items-center gap-2">
              <Car className="w-4 h-4 text-[#d4af37]" /> Best Selling Luxury Brands
            </h3>
            <button onClick={() => onNavigateModule('inventory')} className="text-xs text-[#d4af37] hover:underline">
              View Inventory
            </button>
          </div>

          <div className="space-y-3">
            {brandSalesData.map((b, i) => (
              <div key={b.brand} className="p-3 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-lg bg-[#d4af37]/10 text-[#d4af37] font-bold text-xs flex items-center justify-center font-mono">
                    #{i + 1}
                  </span>
                  <div>
                    <p className="font-bold text-white text-xs">{b.brand}</p>
                    <p className="text-[10px] text-gray-400">{b.units} Units Sold This Month</p>
                  </div>
                </div>
                <span className="font-mono font-bold text-emerald-400 text-xs">{b.revenue}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Live Dealership Activity Feed (6 Cols) */}
        <div className="lg:col-span-6 p-6 rounded-2xl glass-card border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-white text-sm uppercase tracking-wider flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#d4af37]" /> Live Dealership Activity Feed
            </h3>
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
          </div>

          <div className="space-y-3 max-h-64 overflow-y-auto text-xs">
            {[
              { time: '10:42 AM', title: 'Token Amount Received', desc: '₹10 Lakh token received for Mercedes AMG G63 from Harpreet Singh.', color: 'text-emerald-400' },
              { time: '10:15 AM', title: 'HDFC Loan Approved', desc: '₹75 Lakh loan approved for Ananya Sharma (BMW 7 Series).', color: 'text-cyan-400' },
              { time: '09:30 AM', title: 'Test Drive Slot Scheduled', desc: 'Rohan Kapoor scheduled Audi Q8 test drive for 11:00 AM.', color: 'text-[#d4af37]' },
              { time: 'Yesterday', title: 'Vehicle Acquired', desc: 'BMW 5 Series trade-in appraised & acquired for ₹32.5 Lakh.', color: 'text-purple-400' }
            ].map((act, i) => (
              <div key={i} className="p-3 rounded-xl bg-white/5 border border-white/5 flex items-start gap-3">
                <span className="text-[10px] font-mono text-gray-400 w-16 flex-shrink-0 pt-0.5">{act.time}</span>
                <div className="flex-1">
                  <p className={`font-bold text-xs ${act.color}`}>{act.title}</p>
                  <p className="text-gray-300 text-[11px] mt-0.5">{act.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
