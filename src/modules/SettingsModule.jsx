import React, { useState } from 'react';
import { Settings, Building, Key, Shield, Percent, Save, CheckCircle2 } from 'lucide-react';

export const SettingsModule = ({ onToast }) => {
  const [dealershipName, setDealershipName] = useState('SUPREET MOTORS');
  const [branch, setBranch] = useState('Delhi NCR Flagship (Vasant Vihar & Gurgaon)');
  const [gstin, setGstin] = useState('07AAAAA0000A1Z5');
  const [taxRate, setTaxRate] = useState('18');
  const [waApiKey, setWaApiKey] = useState('waba_live_9832749817293847');

  const handleSave = (e) => {
    e.preventDefault();
    onToast('Dealership settings saved successfully!', 'success');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-white tracking-wide flex items-center gap-2">
            DealerOS Settings & Configuration <Settings className="w-5 h-5 text-[#d4af37]" />
          </h2>
          <p className="text-xs text-gray-400">Manage franchise profiles, tax rates, role permissions, & WhatsApp API integrations.</p>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        <div className="p-6 rounded-2xl glass-panel border border-[#d4af37]/30 space-y-4">
          <h3 className="font-bold text-white text-sm uppercase tracking-wider flex items-center gap-2">
            <Building className="w-4 h-4 text-[#d4af37]" /> Dealership Franchise Profile
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block text-gray-400 font-semibold mb-1">Dealership Business Name</label>
              <input
                type="text"
                value={dealershipName}
                onChange={(e) => setDealershipName(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white"
              />
            </div>
            <div>
              <label className="block text-gray-400 font-semibold mb-1">Franchise Branch Location</label>
              <input
                type="text"
                value={branch}
                onChange={(e) => setBranch(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white"
              />
            </div>
            <div>
              <label className="block text-gray-400 font-semibold mb-1">GSTIN Tax Registration</label>
              <input
                type="text"
                value={gstin}
                onChange={(e) => setGstin(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white font-mono"
              />
            </div>
            <div>
              <label className="block text-gray-400 font-semibold mb-1">Applicable GST Tax Rate (%)</label>
              <input
                type="number"
                value={taxRate}
                onChange={(e) => setTaxRate(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white font-mono"
              />
            </div>
          </div>
        </div>

        <div className="p-6 rounded-2xl glass-panel border border-white/10 space-y-4">
          <h3 className="font-bold text-white text-sm uppercase tracking-wider flex items-center gap-2">
            <Key className="w-4 h-4 text-[#d4af37]" /> API Gateway & Integrations
          </h3>

          <div className="space-y-3 text-xs">
            <div>
              <label className="block text-gray-400 font-semibold mb-1">WhatsApp Business Cloud API Key</label>
              <input
                type="password"
                value={waApiKey}
                onChange={(e) => setWaApiKey(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white font-mono"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button type="submit" className="px-6 py-2.5 rounded-xl gold-gradient-bg text-black font-extrabold text-xs flex items-center gap-2 shadow-lg">
            <Save className="w-4 h-4" /> Save Configuration
          </button>
        </div>
      </form>
    </div>
  );
};
