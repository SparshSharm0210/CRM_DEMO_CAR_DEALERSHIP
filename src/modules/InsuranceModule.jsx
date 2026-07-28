import React from 'react';
import { ShieldAlert, Send, Clock, CheckCircle, AlertTriangle, FileText } from 'lucide-react';
import { insuranceData } from '../data/insuranceData';
import { formatINR } from '../utils/formatters';

export const InsuranceModule = ({ onToast }) => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-white tracking-wide flex items-center gap-2">
            Insurance & Expiry Desk <span className="text-xs font-normal text-gray-400 font-mono">({insuranceData.length} Policies)</span>
          </h2>
          <p className="text-xs text-gray-400">Zero-Dep policy renewals, NCB transfers, & automated WhatsApp reminders.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {insuranceData.map((ins) => (
          <div key={ins.id} className="p-5 rounded-2xl glass-card border border-white/10 space-y-3 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#d4af37] font-mono">{ins.provider}</span>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                    ins.renewalStatus === 'Expiring Soon'
                      ? 'bg-rose-500/10 text-rose-400 border-rose-500/30'
                      : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                  }`}
                >
                  {ins.renewalStatus}
                </span>
              </div>

              <h3 className="font-bold text-white text-sm mt-2">{ins.vehicleName}</h3>
              <p className="text-xs text-gray-400 font-mono">{ins.registration}</p>
              <p className="text-xs text-gray-300 font-medium mt-1">Client: {ins.customerName}</p>
            </div>

            <div className="p-3 rounded-xl bg-white/5 space-y-1 text-xs">
              <div className="flex justify-between text-gray-400">
                <span>Insured Value (IDV):</span> <strong className="text-emerald-400 font-mono">{formatINR(ins.idvValue)}</strong>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Premium Amount:</span> <strong className="text-white font-mono">{formatINR(ins.premiumAmount)}</strong>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Expiry Date:</span> <strong className="text-amber-400">{ins.expiryDate}</strong>
              </div>
            </div>

            <button
              onClick={() => onToast(`1-Click WhatsApp Renewal Quote sent to ${ins.customerName}!`, 'success')}
              className="w-full py-2 rounded-xl bg-[#d4af37]/10 hover:bg-[#d4af37] text-[#d4af37] hover:text-black font-bold text-xs border border-[#d4af37]/30 flex items-center justify-center gap-2 transition-all"
            >
              <Send className="w-3.5 h-3.5" /> Send 1-Click WhatsApp Reminder
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
