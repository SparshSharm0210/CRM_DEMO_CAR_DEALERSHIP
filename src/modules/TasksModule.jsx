import React, { useState } from 'react';
import { CheckSquare, Plus, Clock, User, CheckCircle2 } from 'lucide-react';
import { tasksData as initialTasks } from '../data/tasksData';

export const TasksModule = ({ onToast }) => {
  const [tasks, setTasks] = useState(initialTasks);
  const [newTitle, setNewTitle] = useState('');

  const toggleTaskStatus = (id) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id === id) {
          const next = t.status === 'Completed' ? 'In Progress' : 'Completed';
          onToast(`Task status changed to ${next}`, 'info');
          return { ...t, status: next };
        }
        return t;
      })
    );
  };

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const newTask = {
      id: `TSK-${Date.now().toString().slice(-3)}`,
      title: newTitle,
      assignee: 'Rajesh Oberoi',
      priority: 'High',
      dueDate: 'Today 06:00 PM',
      category: 'Dealership Action',
      status: 'To Do',
      checklist: [{ text: 'Follow up required', done: false }]
    };
    setTasks([newTask, ...tasks]);
    setNewTitle('');
    onToast('Task added to action checklist!', 'success');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-white tracking-wide flex items-center gap-2">
            Task & Follow-up Checklist <span className="text-xs font-normal text-gray-400 font-mono">({tasks.length} Action Items)</span>
          </h2>
          <p className="text-xs text-gray-400">Personal & Team tasks, RTO follow-ups, loan verifications, & deliveries.</p>
        </div>
      </div>

      {/* Add Task Quick Bar */}
      <form onSubmit={handleAddTask} className="p-4 rounded-2xl glass-card border border-white/10 flex gap-3">
        <input
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="Add new dealership task or customer follow-up item..."
          className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-[#d4af37]"
        />
        <button type="submit" className="px-5 py-2 rounded-xl gold-gradient-bg text-black font-extrabold text-xs flex items-center gap-2">
          <Plus className="w-4 h-4" /> Add Task
        </button>
      </form>

      {/* Tasks List */}
      <div className="space-y-3">
        {tasks.map((t) => (
          <div
            key={t.id}
            onClick={() => toggleTaskStatus(t.id)}
            className={`p-4 rounded-2xl glass-card border transition-all cursor-pointer flex items-center justify-between gap-4 ${
              t.status === 'Completed' ? 'border-emerald-500/30 opacity-70' : 'border-white/10 hover:border-[#d4af37]/40'
            }`}
          >
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <input
                type="checkbox"
                checked={t.status === 'Completed'}
                onChange={() => {}}
                className="w-4 h-4 rounded accent-[#d4af37] flex-shrink-0 cursor-pointer"
              />
              <div className="min-w-0">
                <p className={`font-bold text-xs ${t.status === 'Completed' ? 'line-through text-gray-400' : 'text-white'}`}>
                  {t.title}
                </p>
                <p className="text-[10px] text-gray-400 mt-0.5 font-mono">
                  Assignee: <strong className="text-white">{t.assignee}</strong> • Due: {t.dueDate}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                t.priority === 'Urgent' ? 'bg-rose-500/20 text-rose-300' : 'bg-white/10 text-gray-300'
              }`}>
                {t.priority}
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#d4af37]/20 text-[#d4af37]">
                {t.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
