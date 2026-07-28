import React, { useState } from 'react';
import { Car, Search, Filter, ShieldCheck, Eye, Plus, LayoutGrid, List, Sparkles } from 'lucide-react';
import { vehiclesData as initialVehicles } from '../data/vehiclesData';
import { formatINR, getStatusBadgeStyle } from '../utils/formatters';

export const InventoryModule = ({ onSelectVehicle, onOpenQuickAction }) => {
  const [vehicles, setVehicles] = useState(initialVehicles);
  const [search, setSearch] = useState('');
  const [brandFilter, setBrandFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'table'

  const brands = ['All', 'Mercedes-Benz', 'BMW', 'Audi', 'Land Rover', 'Porsche', 'Toyota', 'Mahindra', 'Tata', 'Hyundai', 'Kia', 'Skoda', 'Volkswagen'];
  const statuses = ['All', 'Available', 'Reserved', 'Sold', 'Under Inspection', 'Service Due'];

  const filtered = vehicles.filter((v) => {
    const matchesSearch =
      v.brand.toLowerCase().includes(search.toLowerCase()) ||
      v.model.toLowerCase().includes(search.toLowerCase()) ||
      v.registration.toLowerCase().includes(search.toLowerCase());
    const matchesBrand = brandFilter === 'All' || v.brand === brandFilter;
    const matchesStatus = statusFilter === 'All' || v.status === statusFilter;
    return matchesSearch && matchesBrand && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-white tracking-wide flex items-center gap-2">
            Vehicle Inventory <span className="text-xs font-normal text-gray-400 font-mono">({filtered.length} Vehicles)</span>
          </h2>
          <p className="text-xs text-gray-400">Delhi NCR Pre-Owned Luxury Stock • 150-Point Digital Certified</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center bg-white/5 border border-white/10 rounded-xl p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-[#d4af37] text-black' : 'text-gray-400'}`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`p-1.5 rounded-lg transition-colors ${viewMode === 'table' ? 'bg-[#d4af37] text-black' : 'text-gray-400'}`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={onOpenQuickAction}
            className="px-5 py-2.5 rounded-xl gold-gradient-bg text-black font-extrabold text-xs shadow-lg shadow-[#d4af37]/20 flex items-center gap-2"
          >
            <Plus className="w-4 h-4" /> Add Vehicle
          </button>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="p-4 rounded-2xl glass-card border border-white/10 space-y-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search brand, model, registration (DL/HR/UP)..."
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-4 py-2 text-xs text-white focus:outline-none focus:border-[#d4af37]"
            />
          </div>

          <div className="flex items-center gap-2 w-full md:w-auto">
            <Filter className="w-4 h-4 text-[#d4af37]" />
            <span className="text-xs text-gray-400 font-semibold">Status:</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-[#121722] border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-[#d4af37]"
            >
              {statuses.map((st) => (
                <option key={st} value={st}>{st}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Brand Selector Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
          {brands.map((b) => (
            <button
              key={b}
              onClick={() => setBrandFilter(b)}
              className={`px-3 py-1.5 rounded-xl font-bold transition-all whitespace-nowrap ${
                brandFilter === b
                  ? 'bg-[#d4af37] text-black shadow-md'
                  : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {b}
            </button>
          ))}
        </div>
      </div>

      {/* Grid View */}
      {viewMode === 'grid' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((v) => (
            <div
              key={v.id}
              onClick={() => onSelectVehicle(v)}
              className="rounded-2xl glass-card border border-white/10 hover:border-[#d4af37]/50 overflow-hidden transition-all duration-300 cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="relative h-48 overflow-hidden">
                  <img src={v.image} alt={v.model} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <span className={`absolute top-3 right-3 text-[10px] font-bold px-2.5 py-0.5 rounded-full border backdrop-blur-md ${getStatusBadgeStyle(v.status)}`}>
                    {v.status}
                  </span>
                  <div className="absolute bottom-3 left-3 bg-black/70 backdrop-blur-md px-2.5 py-0.5 rounded-lg text-[10px] text-white font-mono border border-white/10">
                    {v.registration}
                  </div>
                </div>

                <div className="p-5 space-y-3">
                  <div>
                    <h3 className="font-extrabold text-white text-base group-hover:text-[#d4af37] transition-colors">
                      {v.brand} {v.model}
                    </h3>
                    <p className="text-xs text-gray-400">{v.variant} • {v.year}</p>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center text-[11px] pt-1">
                    <div className="p-2 rounded-xl bg-white/5">
                      <span className="text-[9px] text-gray-400 block">KM</span>
                      <span className="font-bold text-white">{v.kmDriven.toLocaleString()}</span>
                    </div>
                    <div className="p-2 rounded-xl bg-white/5">
                      <span className="text-[9px] text-gray-400 block">Fuel</span>
                      <span className="font-bold text-white">{v.fuel}</span>
                    </div>
                    <div className="p-2 rounded-xl bg-white/5">
                      <span className="text-[9px] text-gray-400 block">Owner</span>
                      <span className="font-bold text-white">{v.owner}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-5 pt-0 flex items-center justify-between border-t border-white/10 mt-3">
                <div>
                  <span className="text-[10px] text-gray-400 block">Listed Price</span>
                  <span className="text-lg font-extrabold text-emerald-400 font-mono">{formatINR(v.sellingPrice)}</span>
                </div>
                <button className="p-2 rounded-xl bg-[#d4af37]/10 text-[#d4af37] border border-[#d4af37]/30 group-hover:bg-[#d4af37] group-hover:text-black transition-all">
                  <Eye className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Table View */}
      {viewMode === 'table' && (
        <div className="rounded-2xl glass-panel border border-white/10 overflow-hidden shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-black/50 border-b border-white/10 text-gray-400 uppercase font-mono text-[10px]">
                <tr>
                  <th className="py-3 px-4">Vehicle</th>
                  <th className="py-3 px-4">Year</th>
                  <th className="py-3 px-4">Registration</th>
                  <th className="py-3 px-4">KM Driven</th>
                  <th className="py-3 px-4">Purchase Cost</th>
                  <th className="py-3 px-4">Selling Price</th>
                  <th className="py-3 px-4">Profit Margin</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-medium">
                {filtered.map((v) => (
                  <tr key={v.id} onClick={() => onSelectVehicle(v)} className="hover:bg-[#d4af37]/5 transition-colors cursor-pointer">
                    <td className="py-3 px-4 flex items-center gap-3">
                      <img src={v.image} alt={v.model} className="w-10 h-10 rounded-lg object-cover" />
                      <div>
                        <p className="font-bold text-white">{v.brand} {v.model}</p>
                        <p className="text-[10px] text-gray-400">{v.variant}</p>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-gray-300">{v.year}</td>
                    <td className="py-3 px-4 font-mono text-gray-300">{v.registration}</td>
                    <td className="py-3 px-4 font-mono text-gray-300">{v.kmDriven.toLocaleString()} km</td>
                    <td className="py-3 px-4 font-mono text-gray-400">{formatINR(v.purchasePrice)}</td>
                    <td className="py-3 px-4 font-mono font-bold text-emerald-400">{formatINR(v.sellingPrice)}</td>
                    <td className="py-3 px-4 font-mono font-bold text-emerald-300">+{v.profitMargin}%</td>
                    <td className="py-3 px-4">
                      <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${getStatusBadgeStyle(v.status)}`}>
                        {v.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button className="p-1.5 rounded-lg bg-[#d4af37]/10 text-[#d4af37]">
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
