import React, { useState } from 'react';
import { MessageSquare, Send, Bot, Sparkles, User, CheckCheck, Plus } from 'lucide-react';
import { whatsappChats as initialChats, whatsappTemplates } from '../data/whatsappData';

export const WhatsAppModule = ({ onToast }) => {
  const [chats, setChats] = useState(initialChats);
  const [activeChatId, setActiveChatId] = useState('CHAT-01');
  const [inputMsg, setInputMsg] = useState('');
  const [activeTab, setActiveTab] = useState('chats'); // 'chats' or 'templates'

  const activeChat = chats.find((c) => c.id === activeChatId) || chats[0];

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputMsg.trim()) return;

    const newMsg = {
      sender: 'dealer',
      text: inputMsg,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChats((prev) =>
      prev.map((c) => {
        if (c.id === activeChatId) {
          return { ...c, messages: [...c.messages, newMsg] };
        }
        return c;
      })
    );

    const userText = inputMsg;
    setInputMsg('');

    // Instant Automated AI Dealer Bot Reply Simulation!
    setTimeout(() => {
      let botReply = "Thank you for reaching SUPREET MOTORS. Our Sales Director Rajesh Oberoi has been notified!";
      if (userText.toLowerCase().includes('price') || userText.toLowerCase().includes('quote')) {
        botReply = "Sure! I have generated the official quotation with 1-Year Warranty & Ceramic Coating breakdown. Sharing link now...";
      } else if (userText.toLowerCase().includes('test drive') || userText.toLowerCase().includes('slot')) {
        botReply = "Your Test Drive request has been logged! Our executive will arrive with the vehicle at your specified time.";
      }

      setChats((prev) =>
        prev.map((c) => {
          if (c.id === activeChatId) {
            return {
              ...c,
              messages: [
                ...c.messages,
                { sender: 'customer', text: botReply, time: 'Just now' }
              ]
            };
          }
          return c;
        })
      );
    }, 1200);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-white tracking-wide flex items-center gap-2">
            WhatsApp Automation & Live Chat <MessageSquare className="w-5 h-5 text-emerald-400" />
          </h2>
          <p className="text-xs text-gray-400">Omnichannel customer chat, automated template triggers, & broadcast launcher.</p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab('chats')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'chats' ? 'bg-[#d4af37] text-black' : 'bg-white/5 text-gray-400'
            }`}
          >
            Live Chat Simulator
          </button>
          <button
            onClick={() => setActiveTab('templates')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'templates' ? 'bg-[#d4af37] text-black' : 'bg-white/5 text-gray-400'
            }`}
          >
            Templates Library
          </button>
        </div>
      </div>

      {activeTab === 'chats' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[600px]">
          {/* Chats Sidebar (4 Cols) */}
          <div className="lg:col-span-4 rounded-2xl glass-panel border border-white/10 p-3 flex flex-col space-y-2 overflow-hidden">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider px-2 py-1">Active Conversations</h3>
            <div className="flex-1 overflow-y-auto space-y-1">
              {chats.map((c) => (
                <div
                  key={c.id}
                  onClick={() => setActiveChatId(c.id)}
                  className={`p-3 rounded-xl cursor-pointer transition-all flex items-center justify-between ${
                    activeChatId === c.id
                      ? 'bg-gradient-to-r from-[#d4af37]/20 to-[#d4af37]/5 border-l-4 border-[#d4af37] text-white'
                      : 'hover:bg-white/5 text-gray-400'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <img src={c.avatar} alt={c.customerName} className="w-10 h-10 rounded-full object-cover border border-[#d4af37]" />
                    <div>
                      <p className="font-bold text-xs text-white">{c.customerName}</p>
                      <p className="text-[10px] text-gray-400 truncate max-w-[140px]">{c.messages[c.messages.length - 1]?.text}</p>
                    </div>
                  </div>
                  <span className="text-[10px] text-gray-500 font-mono">{c.lastTime}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Active Chat Window (8 Cols) */}
          <div className="lg:col-span-8 rounded-2xl glass-panel border border-white/10 flex flex-col overflow-hidden">
            {/* Active Header */}
            <div className="p-4 border-b border-white/10 bg-black/40 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img src={activeChat.avatar} alt={activeChat.customerName} className="w-9 h-9 rounded-full object-cover border border-[#d4af37]" />
                <div>
                  <h4 className="font-bold text-white text-xs">{activeChat.customerName}</h4>
                  <p className="text-[10px] text-emerald-400 font-mono">{activeChat.phone} • Online</p>
                </div>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                Official Business API Connected
              </span>
            </div>

            {/* Messages Feed */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-black/20 text-xs">
              {activeChat.messages.map((m, idx) => (
                <div key={idx} className={`flex ${m.sender === 'dealer' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[75%] p-3 rounded-2xl space-y-1 ${
                      m.sender === 'dealer'
                        ? 'bg-emerald-900/60 border border-emerald-500/30 text-white rounded-br-none'
                        : 'bg-white/10 border border-white/10 text-gray-200 rounded-bl-none'
                    }`}
                  >
                    <p className="leading-relaxed">{m.text}</p>
                    <div className="flex items-center justify-end gap-1 text-[9px] text-gray-400">
                      <span>{m.time}</span>
                      {m.sender === 'dealer' && <CheckCheck className="w-3 h-3 text-emerald-400" />}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Input Bar */}
            <form onSubmit={handleSendMessage} className="p-3 border-t border-white/10 bg-black/40 flex gap-2">
              <input
                type="text"
                value={inputMsg}
                onChange={(e) => setInputMsg(e.target.value)}
                placeholder="Type WhatsApp message or trigger auto-template..."
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-[#d4af37]"
              />
              <button type="submit" className="px-5 py-2 rounded-xl gold-gradient-bg text-black font-extrabold text-xs flex items-center gap-1.5 shadow">
                <Send className="w-4 h-4" /> Send
              </button>
            </form>
          </div>
        </div>
      )}

      {activeTab === 'templates' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {whatsappTemplates.map((tpl) => (
            <div key={tpl.id} className="p-5 rounded-2xl glass-card border border-white/10 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-[#d4af37]">{tpl.id}</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white/10 text-gray-300">
                  {tpl.category}
                </span>
              </div>
              <h3 className="font-bold text-white text-sm">{tpl.name}</h3>
              <div className="p-3 rounded-xl bg-black/50 border border-white/10 text-xs text-gray-300 font-mono leading-relaxed">
                {tpl.content}
              </div>
              <button
                onClick={() => onToast(`Broadcast trigger configured for template "${tpl.name}"!`, 'success')}
                className="w-full py-2 rounded-xl gold-gradient-bg text-black font-bold text-xs"
              >
                Send Broadcast to 55 Leads
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
