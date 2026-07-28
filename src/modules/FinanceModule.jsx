import React, { useState } from 'react';
import { Landmark, DollarSign, Calculator, CheckCircle2, ShieldCheck, Percent, Clock } from 'lucide-react';
import { financeData } from '../data/financeData';
import { formatINR, calculateEMI, formatFullINR } from '../utils/formatters';

export const FinanceModule = ({ onToast }) => {
  // Calculator state
  const [calcPrincipal, setCalcPrincipal] = useState(7500000);
  const [calcRate, setCalcRate] = useState(8.75);
  const [calcTenure, setCalcTenure] = useState(60);

  const calculatedEmi = calculateEMI(calcPrincipal, calcRate, calcTenure);
  const totalPayable = calculatedEmi * calcTenure;
  const totalInterest = totalPayable - calcPrincipal;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-white tracking-wide flex items-center gap-2">
            Auto Finance & Loan Desk <span className="text-xs font-normal text-gray-400 font-mono">({financeData.length} Active Loans)</span>
          </h2>
          <p className="text-xs text-gray-400">Partner Banks: HDFC Bank, ICICI Bank, SBI Auto Loan, Axis Bank.</p>
        </div>
      </div>

      {/* EMI & Eligibility Calculator Widget */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 p-6 rounded-2xl glass-panel border border-[#d4af37]/30 space-y-5 bg-gradient-to-r from-black/80 via-[#121722] to-black/60">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h3 className="font-bold text-white text-sm uppercase tracking-wider flex items-center gap-2">
              <Calculator className="w-4 h-4 text-[#d4af37]" /> Interactive Luxury Auto Loan EMI Calculator
            </h3>
            <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full">Live Amortization</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
            {/* Sliders */}
            <div className="space-y-4 md:col-span-2">
              <div>
                <div className="flex justify-between text-gray-300 font-semibold mb-1">
                  <span>Required Loan Amount</span>
                  <span className="text-[#d4af37] font-mono font-bold">{formatINR(calcPrincipal)}</span>
                </div>
                <input
                  type="range"
                  min="1000000"
                  max="30000000"
                  step="500000"
                  value={calcPrincipal}
                  onChange={(e) => setCalcPrincipal(Number(e.target.value))}
                  className="w-full accent-[#d4af37]"
                />
              </div>

              <div>
                <div className="flex justify-between text-gray-300 font-semibold mb-1">
                  <span>Interest Rate (% per annum)</span>
                  <span className="text-[#d4af37] font-mono font-bold">{calcRate}%</span>
                </div>
                <input
                  type="range"
                  min="7.5"
                  max="14.0"
                  step="0.25"
                  value={calcRate}
                  onChange={(e) => setCalcRate(Number(e.target.value))}
                  className="w-full accent-[#d4af37]"
                />
              </div>

              <div>
                <div className="flex justify-between text-gray-300 font-semibold mb-1">
                  <span>Tenure (Months)</span>
                  <span className="text-[#d4af37] font-mono font-bold">{calcTenure} Months ({calcTenure / 12} Yrs)</span>
                </div>
                <input
                  type="range"
                  min="12"
                  max="84"
                  step="12"
                  value={calcTenure}
                  onChange={(e) => setCalcTenure(Number(e.target.value))}
                  className="w-full accent-[#d4af37]"
                />
              </div>
            </div>

            {/* Calculated Output Box */}
            <div className="p-4 rounded-xl bg-black/60 border border-[#d4af37]/30 flex flex-col justify-between space-y-3">
              <div>
                <span className="text-[10px] text-gray-400 font-bold uppercase block">Monthly EMI</span>
                <span className="text-2xl font-extrabold text-emerald-400 font-mono">{formatFullINR(calculatedEmi)}</span>
              </div>

              <div className="space-y-1 text-[11px] border-t border-white/10 pt-2">
                <div className="flex justify-between text-gray-400">
                  <span>Total Interest:</span>
                  <span className="font-mono text-white">{formatINR(totalInterest)}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Total Payable:</span>
                  <span className="font-mono text-white">{formatINR(totalPayable)}</span>
                </div>
              </div>

              <button
                onClick={() => onToast(`EMI calculation saved: ${formatFullINR(calculatedEmi)}/mo`, 'success')}
                className="w-full py-2 rounded-xl gold-gradient-bg text-black font-bold text-xs"
              >
                Apply for Loan Sanction
              </button>
            </div>
          </div>
        </div>

        {/* Bank Sanction Ratios (4 Cols) */}
        <div className="lg:col-span-4 p-6 rounded-2xl glass-card border border-white/10 space-y-4 flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-white text-sm uppercase tracking-wider mb-2">Partner Bank Rates</h3>
            <div className="space-y-2 text-xs">
              <div className="p-2.5 rounded-xl bg-white/5 flex justify-between">
                <span>HDFC Bank Auto Loan</span>
                <strong className="text-[#d4af37]">8.75% • Fast Approval</strong>
              </div>
              <div className="p-2.5 rounded-xl bg-white/5 flex justify-between">
                <span>ICICI Bank Prime</span>
                <strong className="text-[#d4af37]">8.90% • 100% On-Road</strong>
              </div>
              <div className="p-2.5 rounded-xl bg-white/5 flex justify-between">
                <span>SBI Auto Loan Scheme</span>
                <strong className="text-[#d4af37]">8.50% • Zero Foreclosure</strong>
              </div>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium">
            ✔ 84% Sanction Rate for CIBIL &gt; 780 in Delhi NCR.
          </div>
        </div>
      </div>

      {/* Loan Applications Table */}
      <div className="rounded-2xl glass-panel border border-white/10 overflow-hidden shadow-2xl">
        <div className="p-4 border-b border-white/10 bg-black/40 flex items-center justify-between">
          <h3 className="font-bold text-white text-sm">Loan Applications Directory</h3>
          <span className="text-xs text-gray-400">Sorted by Application Date</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-black/50 border-b border-white/10 text-gray-400 uppercase font-mono text-[10px]">
              <tr>
                <th className="py-3 px-4">Customer Name</th>
                <th className="py-3 px-4">Vehicle</th>
                <th className="py-3 px-4">Bank</th>
                <th className="py-3 px-4">Loan Amount</th>
                <th className="py-3 px-4">Down Payment</th>
                <th className="py-3 px-4">Rate & Tenure</th>
                <th className="py-3 px-4">Monthly EMI</th>
                <th className="py-3 px-4">CIBIL</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 font-medium">
              {financeData.slice(0, 10).map((f) => (
                <tr key={f.id} className="hover:bg-white/5 transition-colors">
                  <td className="py-3 px-4">
                    <p className="font-bold text-white">{f.customerName}</p>
                    <p className="text-[10px] text-gray-400">{f.phone}</p>
                  </td>
                  <td className="py-3 px-4 text-gray-300">{f.vehicle}</td>
                  <td className="py-3 px-4 text-[#d4af37] font-semibold">{f.bank}</td>
                  <td className="py-3 px-4 font-mono font-bold text-emerald-400">{formatINR(f.loanAmount)}</td>
                  <td className="py-3 px-4 font-mono text-gray-400">{formatINR(f.downPayment)}</td>
                  <td className="py-3 px-4 text-gray-300">{f.interestRate}% for {f.tenureMonths}m</td>
                  <td className="py-3 px-4 font-mono font-bold text-white">{formatFullINR(f.emi)}</td>
                  <td className="py-3 px-4 font-mono text-emerald-400">{f.cibilScore}</td>
                  <td className="py-3 px-4">
                    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${
                      f.status === 'Approved' || f.status === 'Disbursed'
                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                        : 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                    }`}>
                      {f.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
