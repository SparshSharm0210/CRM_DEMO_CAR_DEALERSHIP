import React, { useState } from 'react';
import {
  Users,
  Search,
  Plus,
  Filter,
  Phone,
  MessageSquare,
  Eye,
  ChevronRight,
  Sparkles,
  ArrowUpDown
} from 'lucide-react';
import { leadsData as initialLeads } from '../data/leadsData';
import { formatINR, getStatusBadgeStyle } from '../utils/formatters';

export const LeadsModule = ({ onSelectLead, onOpenQuickAction }) => {
  const [leads, setLeads] = useState(initialLeads);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');

  const statuses = ['All', 'New', 'Contacted', 'Interested', 'Test Drive', 'Negotiation', 'Finance', 'Booked', 'Sold', 'Lost'];

  const filteredLeads = leads.filter((l) => {
    const matchesSearch =
      l.name.toLowerCase().includes(search.toLowerCase()) ||
      l.interestedCar.toLowerCase().includes(search.toLowerCase()) ||
      l.phone.includes(search);
    const matchesStatus = statusFilter === 'All' || l.status === statusFilter;
    const matchesPriority = priorityFilter === 'All' || l.priority === priorityFilter;
    return matchesSearch && matchesStatus && matchesPriority;
  });

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-white tracking-wide flex items-center gap-2">
            Lead Management <span className="text-xs font-normal text-gray-400 font-mono">({filteredLeads.length} Leads)</span>
          </h2>
          <p className="text-xs text-gray-400">Track and convert prospective luxury car buyers across Delhi NCR.</p>
        </div>

        <button
          onClick={onOpenQuickAction}
          className="px-5 py-2.5 rounded-xl gold-gradient-bg text-black font-extrabold text-xs shadow-lg shadow-[#d4af37]/20 flex items-center gap-2 hover:brightness-110 active:scale-95 transition-all self-start"
        >
          <Plus className="w-4 h-4" /> Add New Lead
        </button>
      </div>

      {/* Filters Bar & Search */}
      <div className="p-4 rounded-2xl glass-card border border-white/10 space-y-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          {/* Search Box */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search lead name, car model, phone..."
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-4 py-2 text-xs text-white focus:outline-none focus:border-[#d4af37]"
            />
          </div>

          {/* Priority Selector */}
          <div className="flex items-center gap-2 w-full md:w-auto">
            <Filter className="w-4 h-4 text-[#d4af37]" />
            <span className="text-xs text-gray-400 font-semibold">Priority:</span>
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="bg-[#121722] border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-[#d4af37]"
            >
              <option value="All">All Priorities</option>
              <option value="Urgent">Urgent Only</option>
              <option value="High">High Only</option>
              <option value="Normal">Normal Only</option>
            </select>
          </div>
        </div>

        {/* Horizontal Status Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
          {statuses.map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-xl font-bold transition-all whitespace-nowrap ${
                statusFilter === st
                  ? 'bg-[#d4af37] text-black shadow-md'
                  : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Leads Table */}
      <div className="rounded-2xl glass-panel border border-white/10 overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-black/50 border-b border-white/10 text-gray-400 uppercase tracking-wider font-mono text-[10px]">
              <tr>
                <th className="py-3.5 px-4">Customer</th>
                <th className="py-3.5 px-4">Interested Car</th>
                <th className="py-3.5 px-4">Budget</th>
                <th className="py-3.5 px-4">Source</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">Priority</th>
                <th className="py-3.5 px-4">Assigned Exec</th>
                <th className="py-3.5 px-4">Next Follow-up</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 font-medium">
              {filteredLeads.map((l) => (
                <tr
                  key={l.id}
                  onClick={() => onSelectLead(l)}
                  className="hover:bg-[#d4af37]/5 transition-colors cursor-pointer group"
                >
                  {/* Customer Info */}
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={l.photo || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&q=80'}
                        alt={l.name}
                        className="w-9 h-9 rounded-full object-cover border border-[#d4af37]/40"
                      />
                      <div>
                        <p className="font-bold text-white group-hover:text-[#d4af37] transition-colors">{l.name}</p>
                        <p className="text-[10px] text-gray-400 font-mono">{l.phone}</p>
                      </div>
                    </div>
                  </td>

                  {/* Interested Car */}
                  <td className="py-3 px-4 font-semibold text-gray-200">
                    {l.interestedCar}
                  </td>

                  {/* Budget */}
                  <td className="py-3 px-4 font-mono font-bold text-emerald-400">
                    {formatINR(l.budget)}
                  </td>

                  {/* Source */}
                  <td className="py-3 px-4 text-gray-400">
                    {l.source}
                  </td>

                  {/* Status */}
                  <td className="py-3 px-4">
                    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${getStatusBadgeStyle(l.status)}`}>
                      {l.status}
                    </span>
                  </td>

                  {/* Priority */}
                  <td className="py-3 px-4">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                        l.priority === 'Urgent'
                          ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                          : l.priority === 'High'
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                          : 'bg-gray-500/20 text-gray-300'
                      }`}
                    >
                      {l.priority}
                    </span>
                  </td>

                  {/* Assigned Exec */}
                  <td className="py-3 px-4 text-gray-300">
                    {l.assignedTo}
                  </td>

                  {/* Next Follow-up */}
                  <td className="py-3 px-4 text-gray-400 font-mono text-[11px]">
                    {l.nextFollowUp}
                  </td>

                  {/* Quick Action Buttons */}
                  <td className="py-3 px-4 text-right" onClick={(e) => e.stopPropagation()}>
                    <div className="flex items-center justify-end gap-1.5">
                      <a
                        href={`tel:${l.phone}`}
                        className="p-1.5 rounded-lg bg-white/5 hover:bg-emerald-500/20 text-gray-300 hover:text-emerald-400 border border-white/10 transition-colors"
                        title="Call Customer"
                      >
                        <Phone className="w-3.5 h-3.5" />
                      </a>
                      <a
                        href={`https://wa.me/${l.phone.replace(/[^0-9]/g, '')}`}
                        target="_blank"
                        rel="noreferrer"
                        className="p-1.5 rounded-lg bg-white/5 hover:bg-emerald-500/20 text-gray-300 hover:text-emerald-400 border border-white/10 transition-colors"
                        title="WhatsApp Chat"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                      </a>
                      <button
                        onClick={() => onSelectLead(l)}
                        className="p-1.5 rounded-lg bg-[#d4af37]/10 hover:bg-[#d4af37]/20 text-[#d4af37] border border-[#d4af37]/30 transition-colors"
                        title="View Full Detail"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                    </div>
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
