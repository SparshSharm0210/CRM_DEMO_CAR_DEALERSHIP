import React, { useState } from 'react';
import { X, Users, CalendarCheck, Car, Landmark, Plus, CheckCircle } from 'lucide-react';
import { formatINR } from '../../utils/formatters';

export const QuickActionModal = ({ isOpen, onClose, onAddLead, onAddTestDrive, onAddVehicle, onToast }) => {
  const [tab, setTab] = useState('lead'); // 'lead', 'testdrive', 'vehicle', 'finance'

  // Lead state
  const [leadName, setLeadName] = useState('');
  const [leadPhone, setLeadPhone] = useState('');
  const [leadCar, setLeadCar] = useState('Mercedes-Benz S-Class');
  const [leadBudget, setLeadBudget] = useState('15000000');
  const [leadSource, setLeadSource] = useState('Instagram');

  // Test Drive state
  const [tdName, setTdName] = useState('');
  const [tdPhone, setTdPhone] = useState('');
  const [tdCar, setTdCar] = useState('BMW 7 Series');
  const [tdDate, setTdDate] = useState('2026-07-29');
  const [tdSlot, setTdSlot] = useState('11:00 AM - 12:00 PM');
  const [tdLoc, setTdLoc] = useState('Showroom Visit');

  // Vehicle state
  const [vBrand, setVBrand] = useState('Mercedes-Benz');
  const [vModel, setVModel] = useState('G-Class');
  const [vYear, setVYear] = useState('2023');
  const [vPrice, setVPrice] = useState('28000000');

  if (!isOpen) return null;

  const handleLeadSubmit = (e) => {
    e.preventDefault();
    if (!leadName || !leadPhone) return;
    const newLead = {
      id: `LEAD-${Date.now().toString().slice(-4)}`,
      name: leadName,
      phone: leadPhone,
      email: `${leadName.toLowerCase().replace(/\s+/g, '.')}@gmail.com`,
      photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=80',
      interestedCar: leadCar,
      vehicleId: 'VEH-001',
      budget: Number(leadBudget),
      source: leadSource,
      status: 'New',
      assignedTo: 'Rajesh Oberoi',
      priority: 'High',
      city: 'Delhi NCR',
      lastFollowUp: 'Just now',
      nextFollowUp: '2026-07-29 10:00 AM',
      createdAt: new Date().toISOString().split('T')[0],
      stage: 'New Lead',
      expectedClosingDate: '2026-08-15',
      timeline: [{ date: 'Just now', type: 'system', text: 'Lead manually created in DealerOS' }]
    };
    onAddLead(newLead);
    onToast(`New Lead "${leadName}" created successfully!`, 'success');
    onClose();
  };

  const handleTdSubmit = (e) => {
    e.preventDefault();
    if (!tdName || !tdPhone) return;
    const newTd = {
      id: `TD-${Date.now().toString().slice(-4)}`,
      customerName: tdName,
      customerPhone: tdPhone,
      vehicleName: tdCar,
      registration: 'DL 01 NEW 2026',
      date: tdDate,
      timeSlot: tdSlot,
      locationType: tdLoc,
      address: 'SUPREET MOTORS Flagship Showroom',
      salesperson: 'Rajesh Oberoi',
      status: 'Scheduled',
      licenseVerified: true,
      notes: 'Quick booked via DealerOS Quick Action.'
    };
    onAddTestDrive(newTd);
    onToast(`Test Drive for ${tdName} booked for ${tdDate}!`, 'success');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="w-full max-w-xl rounded-2xl glass-panel border border-[#d4af37]/30 shadow-2xl overflow-hidden flex flex-col">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-black/40">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Plus className="w-5 h-5 text-[#d4af37]" /> Dealership Quick Action
          </h2>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Action Tabs */}
        <div className="flex border-b border-white/10 bg-black/20 p-2 gap-2">
          {[
            { id: 'lead', label: 'New Lead', icon: Users },
            { id: 'testdrive', label: 'Book Test Drive', icon: CalendarCheck },
            { id: 'vehicle', label: 'Add Vehicle', icon: Car }
          ].map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setTab(item.id)}
                className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                  active
                    ? 'bg-[#d4af37] text-black shadow-md shadow-[#d4af37]/20'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className="w-4 h-4" /> {item.label}
              </button>
            );
          })}
        </div>

        {/* Tab 1: New Lead */}
        {tab === 'lead' && (
          <form onSubmit={handleLeadSubmit} className="p-6 space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-400 font-semibold mb-1">Customer Full Name *</label>
                <input
                  type="text"
                  required
                  value={leadName}
                  onChange={(e) => setLeadName(e.target.value)}
                  placeholder="e.g. Vikramaditya Singhania"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#d4af37]"
                />
              </div>
              <div>
                <label className="block text-gray-400 font-semibold mb-1">Phone Number (+91) *</label>
                <input
                  type="text"
                  required
                  value={leadPhone}
                  onChange={(e) => setLeadPhone(e.target.value)}
                  placeholder="+91 98100 XXXXX"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#d4af37]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-400 font-semibold mb-1">Interested Vehicle</label>
                <select
                  value={leadCar}
                  onChange={(e) => setLeadCar(e.target.value)}
                  className="w-full bg-[#121722] border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#d4af37]"
                >
                  <option value="Mercedes-Benz S-Class">Mercedes-Benz S-Class</option>
                  <option value="BMW 7 Series">BMW 7 Series</option>
                  <option value="Audi Q8">Audi Q8</option>
                  <option value="Land Rover Defender">Land Rover Defender</option>
                  <option value="Porsche Cayenne">Porsche Cayenne</option>
                  <option value="Toyota Fortuner Legender">Toyota Fortuner Legender</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-400 font-semibold mb-1">Estimated Budget (INR)</label>
                <input
                  type="number"
                  value={leadBudget}
                  onChange={(e) => setLeadBudget(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#d4af37]"
                />
                <span className="text-[10px] text-[#d4af37] mt-0.5 block">{formatINR(Number(leadBudget))}</span>
              </div>
            </div>

            <div>
              <label className="block text-gray-400 font-semibold mb-1">Lead Source</label>
              <select
                value={leadSource}
                onChange={(e) => setLeadSource(e.target.value)}
                className="w-full bg-[#121722] border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#d4af37]"
              >
                <option value="Instagram">Instagram Ads</option>
                <option value="Facebook Ads">Facebook Ads</option>
                <option value="Google Ads">Google Ads Search</option>
                <option value="CarWale">CarWale Lead Portal</option>
                <option value="Direct Walk-in">Direct Showroom Walk-in</option>
                <option value="WhatsApp">WhatsApp Inbound</option>
              </select>
            </div>

            <div className="pt-2 flex items-center justify-end gap-3">
              <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 font-medium">
                Cancel
              </button>
              <button type="submit" className="px-5 py-2 rounded-xl gold-gradient-bg text-black font-bold flex items-center gap-1.5 shadow-lg">
                <CheckCircle className="w-4 h-4" /> Create Lead
              </button>
            </div>
          </form>
        )}

        {/* Tab 2: Book Test Drive */}
        {tab === 'testdrive' && (
          <form onSubmit={handleTdSubmit} className="p-6 space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-400 font-semibold mb-1">Customer Name *</label>
                <input
                  type="text"
                  required
                  value={tdName}
                  onChange={(e) => setTdName(e.target.value)}
                  placeholder="e.g. Rohan Kapoor"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#d4af37]"
                />
              </div>
              <div>
                <label className="block text-gray-400 font-semibold mb-1">Phone (+91) *</label>
                <input
                  type="text"
                  required
                  value={tdPhone}
                  onChange={(e) => setTdPhone(e.target.value)}
                  placeholder="+91 98111 XXXXX"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#d4af37]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-400 font-semibold mb-1">Select Vehicle</label>
                <select
                  value={tdCar}
                  onChange={(e) => setTdCar(e.target.value)}
                  className="w-full bg-[#121722] border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#d4af37]"
                >
                  <option value="BMW 7 Series">BMW 7 Series (HR 26 DQ 1008)</option>
                  <option value="Mercedes-Benz S-Class">Mercedes S-Class (DL 01 CS 7789)</option>
                  <option value="Audi Q8">Audi Q8 (UP 16 CZ 9999)</option>
                  <option value="Land Rover Defender">Land Rover Defender (DL 03 CA 0001)</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-400 font-semibold mb-1">Date</label>
                <input
                  type="date"
                  value={tdDate}
                  onChange={(e) => setTdDate(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#d4af37]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-400 font-semibold mb-1">Time Slot</label>
                <select
                  value={tdSlot}
                  onChange={(e) => setTdSlot(e.target.value)}
                  className="w-full bg-[#121722] border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#d4af37]"
                >
                  <option value="11:00 AM - 12:00 PM">11:00 AM - 12:00 PM</option>
                  <option value="02:00 PM - 03:00 PM">02:00 PM - 03:00 PM</option>
                  <option value="04:30 PM - 05:30 PM">04:30 PM - 05:30 PM</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-400 font-semibold mb-1">Location Type</label>
                <select
                  value={tdLoc}
                  onChange={(e) => setTdLoc(e.target.value)}
                  className="w-full bg-[#121722] border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#d4af37]"
                >
                  <option value="Showroom Visit">Showroom Visit (Vasant Vihar)</option>
                  <option value="Home Delivery Test Drive">Home Delivery Test Drive (Gurgaon/Delhi)</option>
                </select>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-end gap-3">
              <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 font-medium">
                Cancel
              </button>
              <button type="submit" className="px-5 py-2 rounded-xl gold-gradient-bg text-black font-bold flex items-center gap-1.5 shadow-lg">
                <CheckCircle className="w-4 h-4" /> Schedule Slot
              </button>
            </div>
          </form>
        )}

        {/* Tab 3: Add Vehicle */}
        {tab === 'vehicle' && (
          <div className="p-6 space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-400 font-semibold mb-1">Brand</label>
                <input
                  type="text"
                  value={vBrand}
                  onChange={(e) => setVBrand(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white"
                />
              </div>
              <div>
                <label className="block text-gray-400 font-semibold mb-1">Model & Variant</label>
                <input
                  type="text"
                  value={vModel}
                  onChange={(e) => setVModel(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white"
                />
              </div>
            </div>
            <div>
              <label className="block text-gray-400 font-semibold mb-1">Selling Price (INR)</label>
              <input
                type="number"
                value={vPrice}
                onChange={(e) => setVPrice(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white"
              />
              <span className="text-[10px] text-[#d4af37] mt-0.5 block">{formatINR(Number(vPrice))}</span>
            </div>
            <div className="pt-2 flex items-center justify-end gap-3">
              <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 font-medium">
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  onToast(`Vehicle "${vBrand} ${vModel}" added to inventory!`, 'success');
                  onClose();
                }}
                className="px-5 py-2 rounded-xl gold-gradient-bg text-black font-bold flex items-center gap-1.5 shadow-lg"
              >
                <CheckCircle className="w-4 h-4" /> Add Vehicle
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
