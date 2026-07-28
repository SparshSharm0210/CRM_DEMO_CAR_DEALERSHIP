import React, { useState } from 'react';
import { Crown, Sparkles, Lock, Mail, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';

export const LoginModule = ({ onLogin }) => {
  const [email, setEmail] = useState('supreet@supreetmotors.com');
  const [password, setPassword] = useState('••••••••••••');
  const [rememberMe, setRememberMe] = useState(true);

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin('General Manager');
  };

  return (
    <div className="min-h-screen w-full bg-[#0b0e14] flex items-center justify-center p-4 relative overflow-hidden font-sans">
      {/* Background Animated Glowing Orbs */}
      <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-[#d4af37]/15 blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-[#d4af37]/10 blur-[140px] pointer-events-none" />

      <div className="w-full max-w-5xl rounded-3xl glass-panel border border-[#d4af37]/30 shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 relative z-10">
        {/* Left Side: Luxury Brand Visual Showcase */}
        <div className="lg:col-span-6 p-8 lg:p-12 bg-gradient-to-br from-black/80 via-[#121722]/90 to-[#0c1017] flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/10 relative">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#d4af37] to-[#8b6508] p-0.5 shadow-lg shadow-[#d4af37]/20 flex items-center justify-center">
                <div className="w-full h-full bg-[#0b0e14] rounded-[14px] flex items-center justify-center">
                  <Crown className="w-7 h-7 text-[#d4af37]" />
                </div>
              </div>
              <div>
                <span className="font-extrabold text-xl tracking-wider text-white flex items-center gap-1.5 font-mono">
                  SUPREET <span className="text-[#d4af37]">MOTORS</span>
                </span>
                <p className="text-xs text-gray-400 font-semibold tracking-widest uppercase">DealerOS Enterprise</p>
              </div>
            </div>

            <div className="pt-6 space-y-3">
              <h2 className="text-3xl font-extrabold text-white leading-tight">
                Enterprise Dealership Operating System
              </h2>
              <p className="text-sm text-gray-400 leading-relaxed">
                Commercial SaaS suite powering used car sales, trade-in appraisals, auto finance, insurance, and WhatsApp marketing across Delhi NCR.
              </p>
            </div>
          </div>

          {/* Luxury Feature Pills */}
          <div className="space-y-3 pt-8">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10 text-xs text-gray-300">
              <CheckCircle2 className="w-4 h-4 text-[#d4af37] flex-shrink-0" />
              <span>Real-time inventory valuation & 150-point digital inspection</span>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10 text-xs text-gray-300">
              <CheckCircle2 className="w-4 h-4 text-[#d4af37] flex-shrink-0" />
              <span>Automated HDFC & ICICI Auto Loan integration gateway</span>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10 text-xs text-gray-300">
              <CheckCircle2 className="w-4 h-4 text-[#d4af37] flex-shrink-0" />
              <span>Omnichannel WhatsApp Business Lead Broadcast & Chat simulator</span>
            </div>
          </div>

          <div className="pt-6 flex items-center justify-between text-[11px] text-gray-500 border-t border-white/10 mt-6">
            <span>© 2026 SUPREET MOTORS DealerOS</span>
            <span className="text-[#d4af37] font-mono">v4.8 Enterprise Edition</span>
          </div>
        </div>

        {/* Right Side: Login Form */}
        <div className="lg:col-span-6 p-8 lg:p-12 flex flex-col justify-center bg-[#0c1017]/90">
          <div className="space-y-2 mb-8">
            <h3 className="text-2xl font-bold text-white">Sign In to DealerOS</h3>
            <p className="text-xs text-gray-400">Enter your authorized credentials or click quick demo bypass.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5 text-xs">
            <div>
              <label className="block text-gray-300 font-bold mb-1.5">Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-white focus:outline-none focus:border-[#d4af37]"
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-300 font-bold mb-1.5">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-white focus:outline-none focus:border-[#d4af37]"
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-gray-400 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded accent-[#d4af37]"
                />
                <span>Remember me on this workstation</span>
              </label>
              <a href="#forgot" onClick={(e) => e.preventDefault()} className="text-[#d4af37] hover:underline font-semibold">
                Forgot password?
              </a>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl gold-gradient-bg text-black font-extrabold text-sm shadow-lg shadow-[#d4af37]/20 hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              <span>Access Dealership Workspace</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Quick Demo Role Bypasses */}
          <div className="mt-8 pt-6 border-t border-white/10 space-y-3">
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block text-center">
              Instant Demo Access Roles
            </span>
            <div className="grid grid-cols-3 gap-2 text-[11px]">
              <button
                onClick={() => onLogin('General Manager')}
                className="p-2 rounded-xl bg-white/5 hover:bg-[#d4af37]/20 border border-white/10 hover:border-[#d4af37]/40 text-gray-200 font-semibold transition-all text-center"
              >
                General Mgr
              </button>
              <button
                onClick={() => onLogin('Sales Director')}
                className="p-2 rounded-xl bg-white/5 hover:bg-[#d4af37]/20 border border-white/10 hover:border-[#d4af37]/40 text-gray-200 font-semibold transition-all text-center"
              >
                Sales Director
              </button>
              <button
                onClick={() => onLogin('Finance Officer')}
                className="p-2 rounded-xl bg-white/5 hover:bg-[#d4af37]/20 border border-white/10 hover:border-[#d4af37]/40 text-gray-200 font-semibold transition-all text-center"
              >
                Finance Mgr
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
