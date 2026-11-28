import React from 'react';
import { Shield, Sparkles, ShieldCheck, UserCheck, HelpCircle, History } from 'lucide-react';

export default function Header({ 
  user, 
  appCheckActive, 
  nanoStatus, 
  onOpenNanoGuide, 
  onToggleHistory, 
  historyCount 
}) {
  return (
    <header className="border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="flex items-center justify-between gap-4">
          
          {/* Logo & Hackathon Tag */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center shadow-lg shadow-emerald-500/20 border border-emerald-400/30">
              <Shield className="w-5 h-5 text-slate-950 fill-slate-950 stroke-[2.5]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-black tracking-tight text-white">
                  PrivaShield<span className="text-emerald-400">AI</span>
                </h1>
                <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                  #BuildHybridAI
                </span>
              </div>
              <p className="text-xs text-slate-400 hidden sm:block">
                Zero-Leakage Document & Note Intelligence with Firebase AI Logic
              </p>
            </div>
          </div>

          {/* Status Badges & Controls */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            
            {/* App Check Badge */}
            <div 
              title="Firebase App Check debug token active for secure client verification"
              className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-[11px] text-slate-300 font-mono"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>App Check: <strong className="text-emerald-400 font-semibold">{appCheckActive ? 'Active' : 'Debug'}</strong></span>
            </div>

            {/* Chrome Gemini Nano Readiness Badge */}
            <button
              onClick={onOpenNanoGuide}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800/80 border border-slate-800 hover:border-slate-700 text-[11px] text-slate-300 transition-colors"
              title="Click to see how to enable Gemini Nano in Chrome"
            >
              <span className={`w-2 h-2 rounded-full ${
                nanoStatus?.supported ? 'bg-emerald-500' : 'bg-amber-500'
              }`} />
              <span className="hidden sm:inline">Chrome Nano:</span>
              <span className={`font-semibold ${
                nanoStatus?.supported ? 'text-emerald-400' : 'text-amber-400'
              }`}>
                {nanoStatus?.supported ? 'Detected' : 'Guide'}
              </span>
              <HelpCircle className="w-3 h-3 text-slate-400 ml-0.5" />
            </button>

            {/* History Drawer Button */}
            <button
              onClick={onToggleHistory}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-850 border border-slate-800 text-xs font-semibold text-slate-200 transition-all hover:border-slate-700"
              title="View Firestore-synced audit history"
            >
              <History className="w-3.5 h-3.5 text-emerald-400" />
              <span>History</span>
              {historyCount > 0 && (
                <span className="ml-1 px-1.5 py-0.2 bg-emerald-500/20 text-emerald-400 rounded-full text-[10px] font-bold">
                  {historyCount}
                </span>
              )}
            </button>

            {/* Auth Session Indicator */}
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-[11px] text-slate-400">
              <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span className="font-mono text-[10px] hidden sm:inline">
                {user?.uid ? user.uid.substring(0, 8) + '...' : 'Authenticating...'}
              </span>
            </div>

          </div>

        </div>
      </div>
    </header>
  );
}
