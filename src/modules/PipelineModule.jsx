import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Kanban, Plus, ChevronRight, User, DollarSign, Calendar, Sparkles } from 'lucide-react';
import { leadsData as initialLeads } from '../data/leadsData';
import { formatINR } from '../utils/formatters';

export const PipelineModule = ({ onSelectLead, onToast }) => {
  const [leads, setLeads] = useState(initialLeads);

  const stages = [
    { id: 'New Lead', title: 'New Lead' },
    { id: 'Qualified', title: 'Qualified' },
    { id: 'Test Drive', title: 'Test Drive' },
    { id: 'Negotiation', title: 'Negotiation' },
    { id: 'Finance', title: 'Finance' },
    { id: 'Booking', title: 'Booking' },
    { id: 'Delivery', title: 'Delivery' },
    { id: 'Sold', title: 'Sold' }
  ];

  const moveLeadStage = (leadId, currentStage) => {
    const stageIds = stages.map((s) => s.id);
    const currentIndex = stageIds.indexOf(currentStage);
    const nextStage = stageIds[(currentIndex + 1) % stageIds.length];

    setLeads((prev) =>
      prev.map((l) => {
        if (l.id === leadId) {
          if (nextStage === 'Sold') {
            confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
            onToast(`🎉 CONGRATULATIONS! Deal for ${l.name} closed as SOLD!`, 'success');
          } else {
            onToast(`Moved ${l.name} to ${nextStage} stage`, 'info');
          }
          return { ...l, stage: nextStage, status: nextStage };
        }
        return l;
      })
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-white tracking-wide flex items-center gap-2">
            Sales Pipeline Kanban <Sparkles className="w-5 h-5 text-[#d4af37]" />
          </h2>
          <p className="text-xs text-gray-400">Click arrow on cards to progress deal stage • Real-time pipeline volume</p>
        </div>
      </div>

      {/* Kanban Board Horizontal Scroll Container */}
      <div className="overflow-x-auto pb-6">
        <div className="flex gap-4 min-w-[1400px]">
          {stages.map((stg) => {
            const stageLeads = leads.filter((l) => l.stage === stg.id || l.status === stg.id);
            const totalStageValue = stageLeads.reduce((acc, curr) => acc + (curr.budget || 0), 0);

            return (
              <div key={stg.id} className="w-72 flex-shrink-0 rounded-2xl glass-card border border-white/10 p-3 flex flex-col max-h-[75vh]">
                {/* Column Header */}
                <div className="p-2 border-b border-white/10 flex items-center justify-between mb-3">
                  <div>
                    <h3 className="font-bold text-white text-xs uppercase tracking-wider">{stg.title}</h3>
                    <span className="text-[10px] text-emerald-400 font-mono font-bold">{formatINR(totalStageValue)}</span>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-[#d4af37]/20 text-[#d4af37] font-bold text-xs">
                    {stageLeads.length}
                  </span>
                </div>

                {/* Cards Column */}
                <div className="flex-1 overflow-y-auto space-y-3 pr-1">
                  {stageLeads.length === 0 ? (
                    <div className="p-4 text-center text-gray-500 text-xs rounded-xl border border-dashed border-white/10">
                      No active deals
                    </div>
                  ) : (
                    stageLeads.map((l) => (
                      <div
                        key={l.id}
                        onClick={() => onSelectLead(l)}
                        className="p-3.5 rounded-xl bg-[#0c1017] border border-white/10 hover:border-[#d4af37]/50 transition-all cursor-pointer shadow-md group relative space-y-2"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white/5 text-gray-300">
                            {l.priority}
                          </span>
                          <span className="text-[10px] text-gray-400">{l.assignedTo}</span>
                        </div>

                        <div>
                          <h4 className="font-bold text-white text-xs group-hover:text-[#d4af37] transition-colors">{l.name}</h4>
                          <p className="text-[11px] text-gray-400 truncate">{l.interestedCar}</p>
                        </div>

                        <div className="flex items-center justify-between text-xs pt-1 border-t border-white/5">
                          <span className="font-mono font-bold text-emerald-400">{formatINR(l.budget)}</span>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              moveLeadStage(l.id, l.stage);
                            }}
                            className="p-1 rounded-lg bg-[#d4af37]/10 hover:bg-[#d4af37] text-[#d4af37] hover:text-black transition-colors"
                            title="Move to Next Stage"
                          >
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
