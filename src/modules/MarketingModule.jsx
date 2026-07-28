import React from 'react';
import { Megaphone, DollarSign, TrendingUp, Users, Target, ArrowRight } from 'lucide-react';
import { marketingData } from '../data/marketingData';
import { formatINR } from '../utils/formatters';

export const MarketingModule = ({ onToast }) => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-white tracking-wide flex items-center gap-2">
            Marketing & Lead Sources ROI <Megaphone className="w-5 h-5 text-[#d4af37]" />
          </h2>
          <p className="text-xs text-gray-400">Campaign spend vs revenue generated across Instagram, Facebook, Google Ads, & CarWale.</p>
        </div>
      </div>

      {/* Top Marketing KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl glass-card border border-white/10 space-y-1">
          <span className="text-[10px] text-gray-400 font-bold uppercase">Total Campaign Spend</span>
          <p className="text-xl font-extrabold text-white font-mono">{formatINR(marketingData.summary.totalSpend)}</p>
        </div>
        <div className="p-4 rounded-2xl glass-card border border-white/10 space-y-1">
          <span className="text-[10px] text-gray-400 font-bold uppercase">Leads Generated</span>
          <p className="text-xl font-extrabold text-[#d4af37] font-mono">{marketingData.summary.totalLeadsGenerated}</p>
        </div>
        <div className="p-4 rounded-2xl glass-card border border-white/10 space-y-1">
          <span className="text-[10px] text-gray-400 font-bold uppercase">Revenue Attributed</span>
          <p className="text-xl font-extrabold text-emerald-400 font-mono">{formatINR(marketingData.summary.totalRevenueGenerated)}</p>
        </div>
        <div className="p-4 rounded-2xl glass-card border border-[#d4af37]/40 space-y-1">
          <span className="text-[10px] text-gray-400 font-bold uppercase">Overall Campaign ROI</span>
          <p className="text-xl font-extrabold text-[#d4af37] font-mono">{marketingData.summary.overallROI}x</p>
        </div>
      </div>

      {/* Campaign Performance Table */}
      <div className="rounded-2xl glass-panel border border-white/10 overflow-hidden shadow-2xl">
        <div className="p-4 border-b border-white/10 bg-black/40">
          <h3 className="font-bold text-white text-sm">Active Marketing Campaigns</h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-black/50 border-b border-white/10 text-gray-400 uppercase font-mono text-[10px]">
              <tr>
                <th className="py-3 px-4">Campaign Name</th>
                <th className="py-3 px-4">Channel</th>
                <th className="py-3 px-4">Spend</th>
                <th className="py-3 px-4">Leads</th>
                <th className="py-3 px-4">Test Drives</th>
                <th className="py-3 px-4">Closed Deals</th>
                <th className="py-3 px-4">Revenue</th>
                <th className="py-3 px-4">ROI Multiple</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 font-medium">
              {marketingData.campaigns.map((c) => (
                <tr key={c.id} className="hover:bg-white/5 transition-colors">
                  <td className="py-3 px-4 font-bold text-white">{c.name}</td>
                  <td className="py-3 px-4 text-[#d4af37]">{c.channel}</td>
                  <td className="py-3 px-4 font-mono text-gray-300">{formatINR(c.spend)}</td>
                  <td className="py-3 px-4 font-bold text-white">{c.leads}</td>
                  <td className="py-3 px-4 text-gray-300">{c.testDrives}</td>
                  <td className="py-3 px-4 font-bold text-emerald-400">{c.dealsClosed}</td>
                  <td className="py-3 px-4 font-mono font-bold text-emerald-400">{formatINR(c.revenue)}</td>
                  <td className="py-3 px-4 font-mono font-bold text-[#d4af37]">{c.roi}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
