import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

export const MetricCard = ({
  title,
  value,
  subtitle,
  trend,
  isPositive = true,
  icon: Icon,
  goldGlow = false
}) => {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl glass-card p-5 border transition-all duration-300 group ${
        goldGlow
          ? 'border-[#d4af37]/40 shadow-lg shadow-[#d4af37]/10'
          : 'border-white/10 hover:border-[#d4af37]/30'
      }`}
    >
      {/* Background Radial Glow */}
      <div className="absolute -right-8 -top-8 w-24 h-24 rounded-full bg-[#d4af37]/10 blur-xl group-hover:bg-[#d4af37]/20 transition-all" />

      <div className="flex items-center justify-between mb-3 relative z-10">
        <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{title}</span>
        {Icon && (
          <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#d4af37] group-hover:scale-110 transition-transform">
            <Icon className="w-5 h-5" />
          </div>
        )}
      </div>

      <div className="relative z-10 flex items-baseline justify-between">
        <h3 className="text-2xl font-extrabold text-white tracking-tight font-mono">{value}</h3>

        {trend && (
          <span
            className={`inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full ${
              isPositive ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'
            }`}
          >
            {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
            {trend}
          </span>
        )}
      </div>

      {subtitle && (
        <p className="text-[11px] text-gray-500 mt-2 relative z-10 truncate">{subtitle}</p>
      )}
    </div>
  );
};
