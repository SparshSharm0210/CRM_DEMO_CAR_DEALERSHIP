import React, { useState } from 'react';
import { UserCheck, Search, ShieldCheck, Phone, Mail, MapPin, Eye, Car } from 'lucide-react';
import { customersData } from '../data/customersData';
import { formatINR } from '../utils/formatters';

export const CustomersModule = ({ onSelectCustomer }) => {
  const [search, setSearch] = useState('');

  const filtered = customersData.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.phone.includes(search) ||
      c.city.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-white tracking-wide flex items-center gap-2">
            Customer Profiles <span className="text-xs font-normal text-gray-400 font-mono">({filtered.length} VIP Accounts)</span>
          </h2>
          <p className="text-xs text-gray-400">Complete 360-degree customer records, lifetime value, & past vehicle purchases.</p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search customer name, city, phone..."
            className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-4 py-2 text-xs text-white focus:outline-none focus:border-[#d4af37]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((c) => (
          <div
            key={c.id}
            onClick={() => onSelectCustomer(c)}
            className="p-5 rounded-2xl glass-card border border-white/10 hover:border-[#d4af37]/40 space-y-4 transition-all cursor-pointer group"
          >
            <div className="flex items-center gap-3">
              <img src={c.photo} alt={c.name} className="w-12 h-12 rounded-xl object-cover border border-[#d4af37]" />
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-white group-hover:text-[#d4af37] transition-colors truncate">{c.name}</h3>
                <p className="text-[11px] text-gray-400">{c.occupation}</p>
                <p className="text-[10px] text-[#d4af37] font-medium mt-0.5">{c.city}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-white/10">
              <div className="p-2.5 rounded-xl bg-white/5">
                <span className="text-[10px] text-gray-400 block">Lifetime Value</span>
                <span className="font-bold text-emerald-400 font-mono">{formatINR(c.lifetimeValue)}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-white/5">
                <span className="text-[10px] text-gray-400 block">Cars Purchased</span>
                <span className="font-bold text-white">{c.totalPurchases} Unit(s)</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[11px] text-gray-400 pt-1">
              <span className="flex items-center gap-1"><Phone className="w-3 h-3 text-[#d4af37]" /> {c.phone}</span>
              <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 font-semibold text-[10px]">KYC Verified</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
