import React from 'react';
import { X, CheckCircle2, ShieldCheck, Fuel, Calendar, Gauge, Key, MapPin, Sparkles } from 'lucide-react';
import { formatINR, getStatusBadgeStyle } from '../../utils/formatters';

export const VehicleDetailModal = ({ vehicle, onClose, onToast }) => {
  if (!vehicle) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="w-full max-w-4xl rounded-2xl glass-panel border border-[#d4af37]/30 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-black/40">
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-extrabold text-white">
              {vehicle.brand} {vehicle.model}
            </h2>
            <span className="text-xs text-gray-400 font-mono">({vehicle.variant})</span>
            <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${getStatusBadgeStyle(vehicle.status)}`}>
              {vehicle.status}
            </span>
          </div>

          <button onClick={onClose} className="p-1.5 rounded-xl hover:bg-white/10 text-gray-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="overflow-y-auto p-6 space-y-6 text-xs">
          {/* Main Visual & Financials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Vehicle Image & Quick Stats */}
            <div className="space-y-3">
              <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-xl group">
                <img src={vehicle.image} alt={vehicle.model} className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-md px-3 py-1 rounded-xl text-[#d4af37] font-bold text-xs flex items-center gap-1 border border-[#d4af37]/30">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" /> 150-Pt Inspected ({vehicle.inspectionScore}/100)
                </div>
                <div className="absolute bottom-3 right-3 bg-black/80 backdrop-blur-md px-3 py-1 rounded-xl text-white font-mono text-xs border border-white/10">
                  {vehicle.registration}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/5">
                  <span className="text-[10px] text-gray-400 block">Year</span>
                  <span className="font-bold text-white text-xs">{vehicle.year}</span>
                </div>
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/5">
                  <span className="text-[10px] text-gray-400 block">KM Driven</span>
                  <span className="font-bold text-white text-xs">{vehicle.kmDriven.toLocaleString()} km</span>
                </div>
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/5">
                  <span className="text-[10px] text-gray-400 block">Owner</span>
                  <span className="font-bold text-white text-xs">{vehicle.owner}</span>
                </div>
              </div>
            </div>

            {/* Financial Breakdown & Location */}
            <div className="space-y-4 flex flex-col justify-between">
              <div className="p-5 rounded-2xl bg-gradient-to-br from-[#d4af37]/10 via-black/40 to-transparent border border-[#d4af37]/30 space-y-3">
                <span className="text-[10px] font-bold text-[#d4af37] uppercase tracking-wider block">Commercial Valuation & Margin</span>

                <div className="flex items-baseline justify-between border-b border-white/10 pb-2">
                  <span className="text-gray-400">Listed Selling Price</span>
                  <span className="text-2xl font-extrabold text-emerald-400 font-mono">{formatINR(vehicle.sellingPrice)}</span>
                </div>

                <div className="flex items-center justify-between text-gray-400">
                  <span>Purchase / Procurement Cost</span>
                  <span className="font-mono text-white">{formatINR(vehicle.purchasePrice)}</span>
                </div>

                <div className="flex items-center justify-between text-gray-400">
                  <span>Expected Gross Profit</span>
                  <span className="font-bold text-emerald-400 font-mono">{formatINR(vehicle.sellingPrice - vehicle.purchasePrice)}</span>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-white/10">
                  <span className="font-semibold text-gray-300">Profit Margin %</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold font-mono">
                    +{vehicle.profitMargin}%
                  </span>
                </div>
              </div>

              {/* Specs Grid */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center gap-2">
                  <Fuel className="w-4 h-4 text-[#d4af37]" />
                  <div>
                    <span className="text-[10px] text-gray-400 block">Fuel Type</span>
                    <span className="font-bold text-white">{vehicle.fuel}</span>
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center gap-2">
                  <Gauge className="w-4 h-4 text-[#d4af37]" />
                  <div>
                    <span className="text-[10px] text-gray-400 block">Transmission</span>
                    <span className="font-bold text-white">{vehicle.transmission}</span>
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#d4af37]" />
                  <div>
                    <span className="text-[10px] text-gray-400 block">Showroom Location</span>
                    <span className="font-bold text-white truncate">{vehicle.location}</span>
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center gap-2">
                  <Key className="w-4 h-4 text-[#d4af37]" />
                  <div>
                    <span className="text-[10px] text-gray-400 block">VIN Chassis #</span>
                    <span className="font-bold text-white font-mono text-[10px] truncate">{vehicle.vin}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 150-Point Digital Inspection Breakdown */}
          <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-3">
            <h4 className="font-bold text-white uppercase text-xs tracking-wider flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" /> SUPREET MOTORS 150-Point Inspection Report
            </h4>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-center">
              <div className="p-2.5 rounded-xl bg-black/40 border border-emerald-500/20">
                <span className="text-[10px] text-gray-400 block mb-1">Engine & Gearbox</span>
                <span className="font-bold text-emerald-400">{vehicle.inspection.engine}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-black/40 border border-emerald-500/20">
                <span className="text-[10px] text-gray-400 block mb-1">Body Paint & Dent</span>
                <span className="font-bold text-emerald-400">{vehicle.inspection.body}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-black/40 border border-emerald-500/20">
                <span className="text-[10px] text-gray-400 block mb-1">Interior Leather</span>
                <span className="font-bold text-emerald-400">{vehicle.inspection.interior}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-black/40 border border-emerald-500/20">
                <span className="text-[10px] text-gray-400 block mb-1">Tyre Life</span>
                <span className="font-bold text-emerald-400">{vehicle.inspection.tyres}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-black/40 border border-emerald-500/20">
                <span className="text-[10px] text-gray-400 block mb-1">OBD Electricals</span>
                <span className="font-bold text-emerald-400">{vehicle.inspection.electricals}</span>
              </div>
            </div>
          </div>

          {/* Key Features Pill Badges */}
          <div>
            <h4 className="font-bold text-gray-300 uppercase text-[11px] mb-2">Key Luxury Features & Packages</h4>
            <div className="flex flex-wrap gap-2">
              {vehicle.features.map((feat, i) => (
                <span key={i} className="px-3 py-1 rounded-xl bg-[#d4af37]/10 text-[#d4af37] border border-[#d4af37]/20 font-semibold flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3" /> {feat}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-black/60 border-t border-white/10 flex items-center justify-between text-xs">
          <span className="text-gray-400">Total Inquiries: <strong className="text-white">{vehicle.leadCount} Active Leads</strong></span>
          <div className="flex gap-2">
            <button onClick={onClose} className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold">
              Close
            </button>
            <button
              onClick={() => {
                onToast(`Quotation generated for ${vehicle.brand} ${vehicle.model}`, 'success');
                onClose();
              }}
              className="px-5 py-2 rounded-xl gold-gradient-bg text-black font-bold shadow-lg"
            >
              Generate Customer Quote PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
