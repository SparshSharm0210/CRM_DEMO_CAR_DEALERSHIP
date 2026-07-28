import React, { useState } from 'react';
import { FileSpreadsheet, Download, FileText, CheckCircle2, Filter } from 'lucide-react';

export const ReportsModule = ({ onToast }) => {
  const [reportType, setReportType] = useState('sales');

  const reportPresets = [
    { id: 'sales', name: 'Monthly Dealership Sales & GST Report', desc: 'Complete breakdown of vehicle sales, customer invoices, & tax collected.' },
    { id: 'inventory', name: 'Stock Valuation & Margin Audit Report', desc: 'Current 82 vehicles valuation, purchase price vs listed price margins.' },
    { id: 'team', name: 'Executive Team Performance & Commission', desc: 'Individual sales manager targets, closed deals, & commission payouts.' },
    { id: 'finance', name: 'HDFC & ICICI Auto Loan Disbursement Summary', desc: 'Approved loan applications, tenure breakdown, & bank payouts.' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-white tracking-wide flex items-center gap-2">
            Reports & Export Center <FileSpreadsheet className="w-5 h-5 text-[#d4af37]" />
          </h2>
          <p className="text-xs text-gray-400">Generate executive PDF & CSV reports for auditors, tax filing, & management.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reportPresets.map((r) => (
          <div key={r.id} className="p-6 rounded-2xl glass-card border border-white/10 space-y-4 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-[#d4af37]/10 text-[#d4af37] border border-[#d4af37]/30 flex items-center justify-center">
                <FileText className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-white text-base">{r.name}</h3>
              <p className="text-xs text-gray-400 leading-relaxed">{r.desc}</p>
            </div>

            <div className="flex gap-2 pt-2 border-t border-white/10">
              <button
                onClick={() => onToast(`Generating CSV for "${r.name}"...`, 'success')}
                className="flex-1 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white font-bold text-xs flex items-center justify-center gap-2 border border-white/10"
              >
                <Download className="w-4 h-4 text-emerald-400" /> Export CSV
              </button>
              <button
                onClick={() => onToast(`Generating Official PDF Report for "${r.name}"...`, 'success')}
                className="flex-1 py-2.5 rounded-xl gold-gradient-bg text-black font-bold text-xs flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" /> Download PDF
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
