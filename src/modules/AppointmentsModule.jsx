import React, { useState } from 'react';
import { CalendarCheck, Clock, MapPin, User, Car, Plus, ShieldCheck } from 'lucide-react';
import { testDrivesData } from '../data/testDrivesData';

export const AppointmentsModule = ({ onOpenQuickAction, onToast }) => {
  const [filter, setFilter] = useState('All');

  const filtered = testDrivesData.filter((t) => (filter === 'All' ? true : t.status === filter));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-white tracking-wide flex items-center gap-2">
            Test Drives & Appointments <span className="text-xs font-normal text-gray-400 font-mono">({filtered.length} Bookings)</span>
          </h2>
          <p className="text-xs text-gray-400">Showroom visits & Home Delivery test drives scheduled in Delhi NCR.</p>
        </div>

        <button
          onClick={onOpenQuickAction}
          className="px-5 py-2.5 rounded-xl gold-gradient-bg text-black font-extrabold text-xs shadow-lg flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> Book New Test Drive
        </button>
      </div>

      <div className="flex gap-2 border-b border-white/10 pb-2 text-xs">
        {['All', 'Scheduled', 'Completed', 'Pending Confirmation', 'Cancelled'].map((st) => (
          <button
            key={st}
            onClick={() => setFilter(st)}
            className={`px-3 py-1.5 rounded-xl font-bold transition-all ${
              filter === st ? 'bg-[#d4af37] text-black' : 'bg-white/5 text-gray-400 hover:text-white'
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((t) => (
          <div key={t.id} className="p-5 rounded-2xl glass-card border border-white/10 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#d4af37] font-mono">{t.id}</span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white/10 text-gray-300">
                {t.status}
              </span>
            </div>

            <div>
              <h3 className="font-bold text-white text-sm">{t.customerName}</h3>
              <p className="text-xs text-gray-400">{t.customerPhone}</p>
            </div>

            <div className="p-3 rounded-xl bg-white/5 space-y-1 text-xs">
              <p className="font-bold text-white flex items-center gap-1.5">
                <Car className="w-3.5 h-3.5 text-[#d4af37]" /> {t.vehicleName}
              </p>
              <p className="text-gray-400 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-gray-400" /> {t.date} • {t.timeSlot}
              </p>
              <p className="text-gray-400 flex items-center gap-1.5 truncate">
                <MapPin className="w-3.5 h-3.5 text-gray-400" /> {t.locationType}
              </p>
            </div>

            <div className="flex items-center justify-between text-xs pt-1">
              <span className="text-gray-400">Assigned: <strong className="text-white">{t.salesperson}</strong></span>
              {t.licenseVerified && (
                <span className="text-[10px] text-emerald-400 font-semibold flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" /> License Verified
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
