import React, { useState } from 'react';
import {
  X,
  Phone,
  MessageSquare,
  Mail,
  Calendar,
  Clock,
  Car,
  DollarSign,
  User,
  Plus,
  Send,
  CheckCircle2,
  FileText,
  AlertCircle
} from 'lucide-react';
import { formatINR, getStatusBadgeStyle } from '../../utils/formatters';

export const LeadDetailDrawer = ({ lead, onClose, onToast }) => {
  const [activeTab, setActiveTab] = useState('timeline'); // 'timeline', 'notes', 'tasks', 'docs'
  const [newNote, setNewNote] = useState('');
  const [timeline, setTimeline] = useState(lead?.timeline || []);
  const [notes, setNotes] = useState([
    { date: '2026-07-27 16:30', author: 'Rajesh Oberoi', text: 'Customer requested non-binding offer for ₹1.52 Cr. Verified pre-approved HDFC loan.' }
  ]);

  if (!lead) return null;

  const handleAddNote = (e) => {
    e.preventDefault();
    if (!newNote.trim()) return;
    const noteObj = {
      date: new Date().toLocaleString(),
      author: 'Current User',
      text: newNote
    };
    setNotes([noteObj, ...notes]);
    setNewNote('');
    onToast('Internal note saved!', 'success');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/70 backdrop-blur-sm animate-fade-in flex justify-end">
      <div className="w-full max-w-2xl bg-[#0c1017] border-l border-[#d4af37]/30 h-full shadow-2xl flex flex-col animate-slide-right overflow-hidden">
        {/* Drawer Header */}
        <div className="p-6 border-b border-white/10 bg-black/40 flex items-start justify-between">
          <div className="flex items-center gap-4">
            <img
              src={lead.photo || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&q=80'}
              alt={lead.name}
              className="w-14 h-14 rounded-2xl object-cover border-2 border-[#d4af37]/50 shadow-lg"
            />
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-white">{lead.name}</h2>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getStatusBadgeStyle(lead.status)}`}>
                  {lead.status}
                </span>
              </div>
              <p className="text-xs text-gray-400 font-mono mt-0.5">{lead.phone} • {lead.email}</p>
              <p className="text-[11px] text-[#d4af37] font-medium mt-1">{lead.city}</p>
            </div>
          </div>

          <button onClick={onClose} className="p-2 rounded-xl hover:bg-white/10 text-gray-400 hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Action Bar (Call, WhatsApp, Email, Schedule) */}
        <div className="p-4 bg-white/5 border-b border-white/10 grid grid-cols-4 gap-2 text-xs">
          <a
            href={`tel:${lead.phone}`}
            className="p-2.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center gap-1.5 font-bold transition-all"
          >
            <Phone className="w-4 h-4" /> Call
          </a>
          <a
            href={`https://wa.me/${lead.phone.replace(/[^0-9]/g, '')}`}
            target="_blank"
            rel="noreferrer"
            className="p-2.5 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/30 flex items-center justify-center gap-1.5 font-bold transition-all"
          >
            <MessageSquare className="w-4 h-4" /> WhatsApp
          </a>
          <a
            href={`mailto:${lead.email}`}
            className="p-2.5 rounded-xl bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 border border-blue-500/30 flex items-center justify-center gap-1.5 font-bold transition-all"
          >
            <Mail className="w-4 h-4" /> Email
          </a>
          <button
            onClick={() => onToast('Test Drive booking triggered for this lead!', 'info')}
            className="p-2.5 rounded-xl gold-gradient-bg text-black flex items-center justify-center gap-1.5 font-bold transition-all shadow-md"
          >
            <Calendar className="w-4 h-4" /> Book Drive
          </button>
        </div>

        {/* Lead Key Overview Cards */}
        <div className="p-6 grid grid-cols-2 sm:grid-cols-4 gap-3 bg-black/20 text-xs border-b border-white/10">
          <div className="p-3 rounded-xl bg-white/5 border border-white/5">
            <span className="text-[10px] uppercase font-bold text-gray-400 block mb-1">Interested Vehicle</span>
            <span className="font-bold text-white block truncate">{lead.interestedCar}</span>
          </div>
          <div className="p-3 rounded-xl bg-white/5 border border-white/5">
            <span className="text-[10px] uppercase font-bold text-gray-400 block mb-1">Budget</span>
            <span className="font-bold text-emerald-400 block">{formatINR(lead.budget)}</span>
          </div>
          <div className="p-3 rounded-xl bg-white/5 border border-white/5">
            <span className="text-[10px] uppercase font-bold text-gray-400 block mb-1">Lead Source</span>
            <span className="font-bold text-[#d4af37] block">{lead.source}</span>
          </div>
          <div className="p-3 rounded-xl bg-white/5 border border-white/5">
            <span className="text-[10px] uppercase font-bold text-gray-400 block mb-1">Assigned Executive</span>
            <span className="font-bold text-white block">{lead.assignedTo}</span>
          </div>
        </div>

        {/* Tab Header Navigation */}
        <div className="flex border-b border-white/10 bg-black/40 text-xs font-bold">
          {[
            { id: 'timeline', label: 'Timeline History' },
            { id: 'notes', label: 'Internal Notes' },
            { id: 'tasks', label: 'Tasks & Checklist' }
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`flex-1 py-3 text-center transition-colors border-b-2 ${
                activeTab === t.id
                  ? 'border-[#d4af37] text-[#d4af37] bg-[#d4af37]/5'
                  : 'border-transparent text-gray-400 hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Tab Contents */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 text-xs">
          {activeTab === 'timeline' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-gray-300 uppercase tracking-wider text-[11px]">Activity & Communication Log</h4>
                <span className="text-[10px] text-gray-500">{timeline.length} Recorded Events</span>
              </div>
              <div className="relative pl-6 space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-white/10">
                {timeline.map((item, idx) => (
                  <div key={idx} className="relative">
                    <span className="absolute -left-[21px] top-0 w-3 h-3 rounded-full bg-[#d4af37] border-2 border-[#0c1017]" />
                    <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                      <div className="flex items-center justify-between text-[11px] text-gray-400 mb-1">
                        <span className="font-semibold text-[#d4af37] uppercase">{item.type}</span>
                        <span>{item.date}</span>
                      </div>
                      <p className="text-gray-200 text-xs">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'notes' && (
            <div className="space-y-4">
              <form onSubmit={handleAddNote} className="flex gap-2">
                <input
                  type="text"
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  placeholder="Type internal note for team..."
                  className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#d4af37]"
                />
                <button type="submit" className="px-4 py-2 rounded-xl gold-gradient-bg text-black font-bold flex items-center gap-1">
                  <Send className="w-3.5 h-3.5" /> Save
                </button>
              </form>

              <div className="space-y-3">
                {notes.map((n, i) => (
                  <div key={i} className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                    <div className="flex items-center justify-between text-[11px] text-gray-400 mb-1">
                      <span className="font-bold text-[#d4af37]">{n.author}</span>
                      <span>{n.date}</span>
                    </div>
                    <p className="text-gray-200 leading-relaxed">{n.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'tasks' && (
            <div className="space-y-3">
              <h4 className="font-bold text-gray-300 uppercase tracking-wider text-[11px]">Required Verification Items</h4>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center gap-3">
                <input type="checkbox" defaultChecked className="rounded accent-[#d4af37]" />
                <span className="text-gray-200">Verify Driver License for Test Drive</span>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center gap-3">
                <input type="checkbox" defaultChecked className="rounded accent-[#d4af37]" />
                <span className="text-gray-200">Collect Bank Loan Sanction NOC</span>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center gap-3">
                <input type="checkbox" className="rounded accent-[#d4af37]" />
                <span className="text-gray-200">Confirm 1-Year Extended Warranty Certificate</span>
              </div>
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        <div className="p-4 bg-black/60 border-t border-white/10 flex items-center justify-between text-xs">
          <span className="text-gray-400">Next Follow-up: <strong className="text-white">{lead.nextFollowUp}</strong></span>
          <button
            onClick={() => {
              onToast(`Lead ${lead.name} updated!`, 'success');
              onClose();
            }}
            className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold"
          >
            Close Drawer
          </button>
        </div>
      </div>
    </div>
  );
};
