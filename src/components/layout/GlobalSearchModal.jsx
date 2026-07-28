import React, { useState, useEffect } from 'react';
import { Search, Car, Users, UserCheck, FileText, BadgeCheck, X, ArrowRight } from 'lucide-react';
import { vehiclesData } from '../../data/vehiclesData';
import { leadsData } from '../../data/leadsData';
import { customersData } from '../../data/customersData';
import { documentsData } from '../../data/documentsData';
import { formatINR } from '../../utils/formatters';

export const GlobalSearchModal = ({ isOpen, onClose, onSelectResult }) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else setQuery('');
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredVehicles = query.trim()
    ? vehiclesData.filter(
        (v) =>
          v.brand.toLowerCase().includes(query.toLowerCase()) ||
          v.model.toLowerCase().includes(query.toLowerCase()) ||
          v.registration.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 4)
    : vehiclesData.slice(0, 3);

  const filteredLeads = query.trim()
    ? leadsData.filter(
        (l) =>
          l.name.toLowerCase().includes(query.toLowerCase()) ||
          l.interestedCar.toLowerCase().includes(query.toLowerCase()) ||
          l.phone.includes(query)
      ).slice(0, 4)
    : leadsData.slice(0, 3);

  const filteredCustomers = query.trim()
    ? customersData.filter(
        (c) =>
          c.name.toLowerCase().includes(query.toLowerCase()) ||
          c.phone.includes(query) ||
          c.city.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 3)
    : customersData.slice(0, 2);

  const filteredDocs = query.trim()
    ? documentsData.filter(
        (d) =>
          d.name.toLowerCase().includes(query.toLowerCase()) ||
          d.customerName.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 3)
    : documentsData.slice(0, 2);

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="w-full max-w-3xl rounded-2xl glass-panel border border-[#d4af37]/30 shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
        {/* Search Input Bar */}
        <div className="relative flex items-center px-4 py-4 border-b border-white/10 bg-black/40">
          <Search className="w-5 h-5 text-[#d4af37] mr-3" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Global Search: Type vehicle brand, lead name, phone (+91), registration..."
            className="w-full bg-transparent text-white text-base focus:outline-none placeholder-gray-500 font-medium"
            autoFocus
          />
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white transition-colors ml-2"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results List */}
        <div className="overflow-y-auto p-4 space-y-6">
          {/* Vehicles Section */}
          {filteredVehicles.length > 0 && (
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-[#d4af37] uppercase tracking-wider mb-2">
                <Car className="w-4 h-4" /> Vehicles Inventory ({filteredVehicles.length})
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {filteredVehicles.map((v) => (
                  <div
                    key={v.id}
                    onClick={() => {
                      onSelectResult('inventory', v.id);
                      onClose();
                    }}
                    className="p-2.5 rounded-xl bg-white/5 hover:bg-[#d4af37]/10 border border-white/10 hover:border-[#d4af37]/30 transition-all cursor-pointer flex items-center gap-3 group"
                  >
                    <img src={v.image} alt={v.model} className="w-12 h-12 rounded-lg object-cover flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-white group-hover:text-[#d4af37] truncate">
                        {v.brand} {v.model} ({v.year})
                      </p>
                      <p className="text-[11px] text-gray-400 font-mono">{v.registration} • {v.fuel}</p>
                      <p className="text-xs font-bold text-emerald-400 mt-0.5">{formatINR(v.sellingPrice)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Leads Section */}
          {filteredLeads.length > 0 && (
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-[#d4af37] uppercase tracking-wider mb-2">
                <Users className="w-4 h-4" /> CRM Leads ({filteredLeads.length})
              </div>
              <div className="space-y-1.5">
                {filteredLeads.map((l) => (
                  <div
                    key={l.id}
                    onClick={() => {
                      onSelectResult('leads', l.id);
                      onClose();
                    }}
                    className="p-2.5 rounded-xl bg-white/5 hover:bg-[#d4af37]/10 border border-white/10 hover:border-[#d4af37]/30 transition-all cursor-pointer flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-3">
                      <img src={l.photo} alt={l.name} className="w-8 h-8 rounded-full object-cover" />
                      <div>
                        <p className="text-xs font-bold text-white group-hover:text-[#d4af37]">{l.name}</p>
                        <p className="text-[11px] text-gray-400">{l.interestedCar} • {l.phone}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#d4af37]/20 text-[#d4af37] font-semibold">
                        {l.status}
                      </span>
                      <p className="text-[10px] text-gray-500 mt-0.5">{l.city}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Customers Section */}
          {filteredCustomers.length > 0 && (
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-[#d4af37] uppercase tracking-wider mb-2">
                <UserCheck className="w-4 h-4" /> Customer Profiles ({filteredCustomers.length})
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {filteredCustomers.map((c) => (
                  <div
                    key={c.id}
                    onClick={() => {
                      onSelectResult('customers', c.id);
                      onClose();
                    }}
                    className="p-2.5 rounded-xl bg-white/5 hover:bg-[#d4af37]/10 border border-white/10 hover:border-[#d4af37]/30 transition-all cursor-pointer flex items-center gap-3"
                  >
                    <img src={c.photo} alt={c.name} className="w-8 h-8 rounded-full object-cover" />
                    <div>
                      <p className="text-xs font-bold text-white">{c.name}</p>
                      <p className="text-[10px] text-gray-400">{c.city} • LTV: {formatINR(c.lifetimeValue)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Hint */}
        <div className="p-3 bg-black/60 border-t border-white/10 flex items-center justify-between text-[11px] text-gray-400">
          <span>Navigate with mouse or click item to open module directly</span>
          <span className="font-mono">Press ESC to exit</span>
        </div>
      </div>
    </div>
  );
};
