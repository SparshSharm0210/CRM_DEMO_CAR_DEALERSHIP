import React from 'react';
import { Repeat, ShieldCheck, CheckCircle2, DollarSign, Car, FileText } from 'lucide-react';
import { exchangeData } from '../data/exchangeData';
import { formatINR } from '../utils/formatters';

export const ExchangeModule = ({ onToast }) => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-white tracking-wide flex items-center gap-2">
            Vehicle Trade-in & Exchange <span className="text-xs font-normal text-gray-400 font-mono">({exchangeData.length} Trade-ins)</span>
          </h2>
          <p className="text-xs text-gray-400">150-Point Digital Valuation, Inspection Score, Market Value vs Exchange Credit.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {exchangeData.map((ex) => (
          <div key={ex.id} className="p-6 rounded-2xl glass-panel border border-[#d4af37]/30 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-mono font-bold text-[#d4af37]">{ex.id}</span>
                <h3 className="font-bold text-white text-base mt-0.5">{ex.existingCarBrand} {ex.existingCarModel}</h3>
                <p className="text-xs text-gray-400">{ex.year} • {ex.kmDriven.toLocaleString()} km • {ex.registration}</p>
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-bold">
                {ex.status}
              </span>
            </div>

            <div className="p-4 rounded-xl bg-black/50 border border-white/10 grid grid-cols-3 gap-2 text-center text-xs">
              <div>
                <span className="text-[10px] text-gray-400 block">Est. Market Value</span>
                <span className="font-bold text-white font-mono">{formatINR(ex.estimatedMarketValue)}</span>
              </div>
              <div>
                <span className="text-[10px] text-gray-400 block">Offered Trade-in</span>
                <span className="font-bold text-emerald-400 font-mono">{formatINR(ex.offeredPrice)}</span>
              </div>
              <div>
                <span className="text-[10px] text-gray-400 block">Exchange Bonus</span>
                <span className="font-bold text-[#d4af37] font-mono">+{formatINR(ex.exchangeBonus)}</span>
              </div>
            </div>

            {/* 150-Point Inspection Radar Scores */}
            <div className="space-y-2 text-xs">
              <span className="text-gray-400 font-semibold uppercase text-[10px]">150-Point Inspection Health</span>
              <div className="grid grid-cols-3 gap-2">
                <div className="p-2 rounded-lg bg-white/5 flex items-center justify-between">
                  <span>Engine:</span> <strong className="text-emerald-400 font-mono">{ex.inspectionChecklist.engineTransmission}%</strong>
                </div>
                <div className="p-2 rounded-lg bg-white/5 flex items-center justify-between">
                  <span>Chassis:</span> <strong className="text-emerald-400 font-mono">{ex.inspectionChecklist.chassisStructure}%</strong>
                </div>
                <div className="p-2 rounded-lg bg-white/5 flex items-center justify-between">
                  <span>Paint:</span> <strong className="text-emerald-400 font-mono">{ex.inspectionChecklist.exteriorPaint}%</strong>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-white/10 text-xs">
              <span className="text-gray-400">Customer: <strong className="text-white">{ex.customerName}</strong></span>
              <button
                onClick={() => onToast(`Trade-in valuation report exported for ${ex.existingCarModel}`, 'success')}
                className="px-4 py-2 rounded-xl gold-gradient-bg text-black font-bold"
              >
                Export Valuation Certificate
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
