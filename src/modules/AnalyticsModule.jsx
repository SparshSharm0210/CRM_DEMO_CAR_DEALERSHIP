import React, { useState } from 'react';
import { BarChart3, TrendingUp, DollarSign, Users, Award, Clock, ArrowRight } from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { formatINR } from '../utils/formatters';

const momData = [
  { month: 'Jan', revenue: 54000000, profit: 7200000, units: 18 },
  { month: 'Feb', revenue: 62000000, profit: 8400000, units: 21 },
  { month: 'Mar', revenue: 71000000, profit: 9600000, units: 24 },
  { month: 'Apr', revenue: 68000000, profit: 8900000, units: 22 },
  { month: 'May', revenue: 79000000, profit: 10500000, units: 26 },
  { month: 'Jun', revenue: 82000000, profit: 11000000, units: 27 },
  { month: 'Jul', revenue: 88500000, profit: 11200000, units: 28 }
];

const inventoryAgeingData = [
  { group: '0-15 Days', count: 42, color: '#10B981' },
  { group: '16-30 Days', count: 24, color: '#D4AF37' },
  { group: '31-60 Days', count: 12, color: '#F59E0B' },
  { group: '60+ Days', count: 4, color: '#EF4444' }
];

export const AnalyticsModule = () => {
  const [timeframe, setTimeframe] = useState('MoM'); // MoM, QoQ, YoY

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-white tracking-wide flex items-center gap-2">
            Executive Analytics Suite <BarChart3 className="w-5 h-5 text-[#d4af37]" />
          </h2>
          <p className="text-xs text-gray-400">Deep commercial insights, inventory ageing, & financial growth.</p>
        </div>

        <div className="flex gap-1.5 bg-white/5 border border-white/10 p-1 rounded-xl text-xs font-bold">
          {['MoM', 'QoQ', 'YoY'].map((t) => (
            <button
              key={t}
              onClick={() => setTimeframe(t)}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                timeframe === t ? 'bg-[#d4af37] text-black shadow' : 'text-gray-400 hover:text-white'
              }`}
            >
              {t} Growth
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Revenue Growth Chart */}
        <div className="lg:col-span-8 p-6 rounded-2xl glass-card border border-white/10 space-y-4">
          <h3 className="font-bold text-white text-sm uppercase tracking-wider flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-[#d4af37]" /> {timeframe} Financial Revenue & Units Sold
          </h3>

          <div className="h-72 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={momData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="month" stroke="#9CA3AF" tick={{ fontSize: 12 }} />
                <YAxis stroke="#9CA3AF" tickFormatter={(v) => `₹${v / 10000000}Cr`} tick={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ backgroundColor: '#0C1017', borderColor: '#D4AF37', borderRadius: '12px' }} formatter={(v) => formatINR(v)} />
                <Bar dataKey="revenue" fill="#D4AF37" radius={[6, 6, 0, 0]} name="Revenue" />
                <Bar dataKey="profit" fill="#10B981" radius={[6, 6, 0, 0]} name="Net Profit" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Inventory Ageing Analysis */}
        <div className="lg:col-span-4 p-6 rounded-2xl glass-card border border-white/10 space-y-4">
          <h3 className="font-bold text-white text-sm uppercase tracking-wider">Inventory Ageing Breakdown</h3>
          <p className="text-xs text-gray-400">Stock turnover velocity in showroom</p>

          <div className="space-y-3 pt-4">
            {inventoryAgeingData.map((item) => (
              <div key={item.group} className="space-y-1 text-xs">
                <div className="flex justify-between font-semibold">
                  <span className="text-gray-300">{item.group}</span>
                  <span className="font-mono font-bold text-white">{item.count} Cars</span>
                </div>
                <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${(item.count / 82) * 100}%`, backgroundColor: item.color }} />
                </div>
              </div>
            ))}
          </div>

          <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
            Average stock turnaround time: 24 Days
          </div>
        </div>
      </div>
    </div>
  );
};
