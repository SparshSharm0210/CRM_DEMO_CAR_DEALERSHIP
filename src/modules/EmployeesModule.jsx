import React from 'react';
import { BadgeCheck, Trophy, Star, TrendingUp, DollarSign, Award, Car } from 'lucide-react';
import { employeesData } from '../data/employeesData';
import { formatINR } from '../utils/formatters';

export const EmployeesModule = ({ onToast }) => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-white tracking-wide flex items-center gap-2">
            Sales Leaderboard & Employees <span className="text-xs font-normal text-gray-400 font-mono">({employeesData.length} Staff)</span>
          </h2>
          <p className="text-xs text-gray-400">Monthly targets, commission payouts, & team performance metrics.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {employeesData.map((emp, index) => {
          const pct = Math.min(100, Math.round((emp.monthlyAchieved / emp.monthlyTarget) * 100));

          return (
            <div key={emp.id} className="p-6 rounded-2xl glass-card border border-white/10 hover:border-[#d4af37]/40 space-y-4 transition-all relative overflow-hidden group">
              {index === 0 && (
                <div className="absolute top-0 right-0 bg-gradient-to-l from-[#d4af37] to-[#b8860b] text-black text-[10px] font-extrabold px-3 py-1 rounded-bl-xl shadow-md flex items-center gap-1">
                  <Trophy className="w-3 h-3" /> TOP PRODUCER #1
                </div>
              )}

              <div className="flex items-center gap-4">
                <img src={emp.avatar} alt={emp.name} className="w-14 h-14 rounded-2xl object-cover border-2 border-[#d4af37]" />
                <div>
                  <h3 className="font-bold text-white text-base group-hover:text-[#d4af37] transition-colors">{emp.name}</h3>
                  <p className="text-xs text-gray-400">{emp.role}</p>
                  <span className="text-[10px] font-mono font-bold text-[#d4af37]">{emp.department}</span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="space-y-1 text-xs">
                <div className="flex justify-between font-bold">
                  <span className="text-gray-400">Monthly Target</span>
                  <span className="text-emerald-400 font-mono">{pct}% Achieved</span>
                </div>
                <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-[#d4af37] to-emerald-400 rounded-full" style={{ width: `${pct}%` }} />
                </div>
                <div className="flex justify-between text-[11px] text-gray-400 pt-0.5">
                  <span>{formatINR(emp.monthlyAchieved)}</span>
                  <span>Target: {formatINR(emp.monthlyTarget)}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-center text-xs pt-2 border-t border-white/10">
                <div className="p-2.5 rounded-xl bg-white/5">
                  <span className="text-[10px] text-gray-400 block">Cars Sold</span>
                  <span className="font-bold text-white text-sm">{emp.carsSoldThisMonth} Units</span>
                </div>
                <div className="p-2.5 rounded-xl bg-white/5">
                  <span className="text-[10px] text-gray-400 block">Commission</span>
                  <span className="font-bold text-emerald-400 font-mono text-sm">{formatINR(emp.commissionEarned)}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
