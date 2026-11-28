import React from 'react';
import { Zap, Cloud, ShieldCheck, Clock, Cpu } from 'lucide-react';

export default function SourceBadge({ source, durationMs, modelName, mode }) {
  if (!source) return null;

  const isOnDevice = source === 'ON_DEVICE';

  return (
    <div className={`inline-flex flex-wrap items-center gap-2.5 px-3.5 py-1.5 rounded-full border transition-all duration-300 ${
      isOnDevice
        ? 'bg-emerald-950/70 border-emerald-500/50 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.25)]'
        : 'bg-sky-950/70 border-sky-500/50 text-sky-300 shadow-[0_0_15px_rgba(2,132,199,0.25)]'
    }`}>
      {/* Icon and Main Source Indicator */}
      <div className="flex items-center gap-1.5 font-semibold text-xs tracking-wide uppercase">
        {isOnDevice ? (
          <>
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <Zap className="w-3.5 h-3.5 text-emerald-400 fill-emerald-400" />
            <span>On-Device AI (Gemini Nano)</span>
          </>
        ) : (
          <>
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-sky-500"></span>
            </span>
            <Cloud className="w-3.5 h-3.5 text-sky-400" />
            <span>Cloud AI Fallback (Google AI Backend)</span>
          </>
        )}
      </div>

      <span className="text-slate-600">|</span>

      {/* Latency Metric */}
      {durationMs !== undefined && (
        <div className="flex items-center gap-1 text-xs font-mono text-slate-300">
          <Clock className="w-3 h-3 text-slate-400" />
          <span>{durationMs}ms</span>
        </div>
      )}

      {/* Privacy / Delivery Guarantee */}
      <span className="text-slate-600">|</span>
      <div className="flex items-center gap-1 text-[11px] font-medium text-slate-400">
        {isOnDevice ? (
          <span className="text-emerald-400 font-semibold">100% Local / Zero Data Egress</span>
        ) : (
          <span className="text-sky-300">Google Cloud AI Logic</span>
        )}
      </div>
    </div>
  );
}
