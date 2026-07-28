import React, { useState } from 'react';
import { FileText, Download, Eye, Upload, ShieldCheck, CheckCircle2, Search } from 'lucide-react';
import { documentsData } from '../data/documentsData';

export const DocumentsModule = ({ onToast }) => {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [previewDoc, setPreviewDoc] = useState(null);

  const categories = ['All', 'RC Document', 'PAN Card', 'Aadhaar Card', 'Loan Document', 'Insurance Policy', 'Tax Invoice'];

  const filtered = documentsData.filter((d) => {
    const matchesSearch =
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.customerName.toLowerCase().includes(search.toLowerCase()) ||
      d.vehicleReg.toLowerCase().includes(search.toLowerCase());
    const matchesCat = categoryFilter === 'All' || d.category === categoryFilter;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-white tracking-wide flex items-center gap-2">
            Document Center & Vault <span className="text-xs font-normal text-gray-400 font-mono">({filtered.length} Archived Files)</span>
          </h2>
          <p className="text-xs text-gray-400">RC Transfers, Customer Aadhaar/PAN, Bank Loan NOCs, & Tax Invoices.</p>
        </div>

        <button
          onClick={() => onToast('Upload simulator: Select local RC/PAN document file', 'info')}
          className="px-5 py-2.5 rounded-xl gold-gradient-bg text-black font-extrabold text-xs shadow-lg flex items-center gap-2"
        >
          <Upload className="w-4 h-4" /> Upload Document
        </button>
      </div>

      <div className="p-4 rounded-2xl glass-card border border-white/10 space-y-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search document name, customer, registration..."
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-4 py-2 text-xs text-white focus:outline-none focus:border-[#d4af37]"
            />
          </div>

          <div className="flex gap-1.5 overflow-x-auto w-full sm:w-auto text-xs">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1.5 rounded-xl font-bold transition-all whitespace-nowrap ${
                  categoryFilter === cat ? 'bg-[#d4af37] text-black' : 'bg-white/5 text-gray-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((doc) => (
          <div key={doc.id} className="p-5 rounded-2xl glass-card border border-white/10 space-y-3 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#d4af37]/20 text-[#d4af37]">
                  {doc.category}
                </span>
                <span className="text-[10px] text-emerald-400 font-semibold flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" /> Verified
                </span>
              </div>

              <h3 className="font-bold text-white text-xs leading-snug line-clamp-2">{doc.name}</h3>
              <p className="text-[11px] text-gray-400">Client: {doc.customerName}</p>
              <p className="text-[10px] text-gray-500 font-mono">Reg: {doc.vehicleReg} • Size: {doc.fileSize}</p>
            </div>

            <div className="flex gap-2 pt-2 border-t border-white/10">
              <button
                onClick={() => setPreviewDoc(doc)}
                className="flex-1 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white font-bold text-xs flex items-center justify-center gap-1.5 border border-white/10"
              >
                <Eye className="w-3.5 h-3.5" /> Preview
              </button>
              <button
                onClick={() => onToast(`Downloading "${doc.name}"...`, 'success')}
                className="py-2 px-3 rounded-xl bg-[#d4af37]/10 hover:bg-[#d4af37] text-[#d4af37] hover:text-black font-bold text-xs border border-[#d4af37]/30"
                title="Download Document"
              >
                <Download className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Preview Modal */}
      {previewDoc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-xl p-6 rounded-2xl glass-panel border border-[#d4af37]/40 space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="font-bold text-white text-sm">{previewDoc.name}</h3>
              <button onClick={() => setPreviewDoc(null)} className="text-gray-400 hover:text-white">✕</button>
            </div>

            <div className="p-8 rounded-xl bg-black/80 border border-dashed border-[#d4af37]/30 text-center space-y-3">
              <FileText className="w-12 h-12 text-[#d4af37] mx-auto animate-pulse" />
              <p className="text-xs text-white font-bold">{previewDoc.name}</p>
              <p className="text-[11px] text-gray-400">Digital Archive ID: {previewDoc.id} • {previewDoc.fileSize}</p>
              <span className="inline-block px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 font-bold text-xs">
                Official SUPREET MOTORS Certified Document
              </span>
            </div>

            <div className="flex justify-end gap-2">
              <button onClick={() => setPreviewDoc(null)} className="px-4 py-2 rounded-xl bg-white/10 text-white font-bold text-xs">
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
