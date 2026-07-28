import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export const Toast = ({ toast, onClose }) => {
  if (!toast) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-fade-in">
      <div className="flex items-center gap-3 px-4 py-3 rounded-2xl glass-panel border border-[#d4af37]/40 shadow-2xl bg-[#0c1017]/90 max-w-md">
        {toast.type === 'success' && <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />}
        {toast.type === 'error' && <AlertCircle className="w-5 h-5 text-rose-400 flex-shrink-0" />}
        {toast.type === 'info' && <Info className="w-5 h-5 text-[#d4af37] flex-shrink-0" />}

        <p className="text-xs font-semibold text-white flex-1">{toast.message}</p>

        <button onClick={onClose} className="p-1 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white">
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
