import React from 'react';
import { X, User, Phone, Mail, MapPin, Landmark, ShieldAlert, Car, FileText } from 'lucide-react';
import { formatINR, formatFullINR } from '../../utils/formatters';

export const CustomerDetailModal = ({ customer, onClose, onToast }) => {
  if (!customer) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="w-full max-w-3xl rounded-2xl glass-panel border border-[#d4af37]/30 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-6 border-b border-white/10 bg-black/40 flex items-start justify-between">
          <div className="flex items-center gap-4">
            <img src={customer.photo} alt={customer.name} className="w-16 h-16 rounded-2xl object-cover border-2 border-[#d4af37]" />
            <div>
              <h2 className="text-xl font-bold text-white">{customer.name}</h2>
              <p className="text-xs text-gray-400">{customer.occupation} at {customer.company}</p>
              <p className="text-xs text-[#d4af37] font-medium mt-1">{customer.city}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl hover:bg-white/10 text-gray-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-xs">
          {/* LTV & Stats */}
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
              <span className="text-[10px] uppercase text-gray-400 font-bold block mb-1">Lifetime Value (LTV)</span>
              <span className="text-lg font-extrabold text-emerald-400 font-mono">{formatINR(customer.lifetimeValue)}</span>
            </div>
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
              <span className="text-[10px] uppercase text-gray-400 font-bold block mb-1">Vehicles Purchased</span>
              <span className="text-lg font-extrabold text-white">{customer.totalPurchases} Unit(s)</span>
            </div>
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
              <span className="text-[10px] uppercase text-gray-400 font-bold block mb-1">KYC Verification</span>
              <span className="text-xs font-bold text-emerald-400 block mt-1">PAN & Aadhaar Verified</span>
            </div>
          </div>

          {/* Purchased Vehicles History */}
          <div>
            <h4 className="font-bold text-white uppercase text-xs tracking-wider mb-2 flex items-center gap-2">
              <Car className="w-4 h-4 text-[#d4af37]" /> Purchase History
            </h4>
            <div className="space-y-2">
              {customer.purchasedVehicles.map((v, i) => (
                <div key={i} className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
                  <div>
                    <p className="font-bold text-white text-xs">{v.brand} {v.model} ({v.year})</p>
                    <p className="text-[10px] text-gray-400">Purchased on: {v.date}</p>
                  </div>
                  <span className="font-mono font-bold text-emerald-400 text-xs">{formatINR(v.price)}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Active Finance & Insurance Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
              <h5 className="font-bold text-white flex items-center gap-1.5 text-xs">
                <Landmark className="w-4 h-4 text-cyan-400" /> Active Auto Loan
              </h5>
              <div className="flex justify-between text-gray-400">
                <span>Bank:</span> <strong className="text-white">{customer.financeHistory.bank}</strong>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Loan Amount:</span> <strong className="text-white font-mono">{formatINR(customer.financeHistory.loanAmount)}</strong>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Monthly EMI:</span> <strong className="text-emerald-400 font-mono">{formatFullINR(customer.financeHistory.emi)}/mo</strong>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
              <h5 className="font-bold text-white flex items-center gap-1.5 text-xs">
                <ShieldAlert className="w-4 h-4 text-purple-400" /> Insurance Policy
              </h5>
              <div className="flex justify-between text-gray-400">
                <span>Provider:</span> <strong className="text-white">{customer.insurance.provider}</strong>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Policy No:</span> <strong className="text-white font-mono text-[10px]">{customer.insurance.policyNo}</strong>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Expiry Date:</span> <strong className="text-amber-400">{customer.insurance.expiryDate}</strong>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-black/60 border-t border-white/10 flex justify-end">
          <button onClick={onClose} className="px-5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold">
            Close Customer Profile
          </button>
        </div>
      </div>
    </div>
  );
};
