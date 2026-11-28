import React from 'react';
import { X, Sparkles, Terminal, CheckCircle2, ExternalLink } from 'lucide-react';

export default function NanoGuideModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
      <div className="w-full max-w-xl bg-slate-950 border border-slate-800 rounded-2xl p-6 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg bg-slate-900 text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">How Chrome Gemini Nano Hybrid AI Works</h3>
            <p className="text-xs text-slate-400">Step-by-step verification guide for hackathon judges</p>
          </div>
        </div>

        <div className="space-y-3.5 text-xs text-slate-300 leading-relaxed">
          <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
            <h4 className="font-bold text-emerald-400 mb-1 flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-[10px]">1</span>
              Enable Prompt API in Chrome (Version 128+)
            </h4>
            <p className="text-slate-400 mb-2">Paste this URL in Chrome's address bar:</p>
            <div className="flex items-center gap-2 bg-slate-950 p-2 rounded-lg font-mono text-[11px] text-emerald-300 border border-slate-800">
              <Terminal className="w-3.5 h-3.5 text-slate-500" />
              <span>chrome://flags/#prompt-api-for-gemini-nano</span>
            </div>
            <p className="mt-1.5 text-slate-400">Set the dropdown to <strong className="text-white">"Enabled"</strong>.</p>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
            <h4 className="font-bold text-emerald-400 mb-1 flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-[10px]">2</span>
              Enable On-Device Model Component
            </h4>
            <div className="flex items-center gap-2 bg-slate-950 p-2 rounded-lg font-mono text-[11px] text-emerald-300 border border-slate-800 mb-1.5">
              <Terminal className="w-3.5 h-3.5 text-slate-500" />
              <span>chrome://flags/#optimization-guide-on-device-model</span>
            </div>
            <p className="text-slate-400">Set dropdown to <strong className="text-white">"Enabled BypassPerfRequirement"</strong> and relaunch Chrome.</p>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
            <h4 className="font-bold text-emerald-400 mb-1 flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-[10px]">3</span>
              Firebase AI Logic Automatic Fallback
            </h4>
            <p className="text-slate-400">
              When Gemini Nano is not active, Firebase AI Logic automatically switches to Google AI Cloud (Gemini 1.5 Flash).
              You can toggle <strong className="text-white">"Prefer On-Device"</strong> vs <strong className="text-white">"Direct Cloud Only"</strong> anytime to see the live badge change from <strong className="text-emerald-400">⚡ ON_DEVICE</strong> to <strong className="text-sky-400">☁️ IN_CLOUD</strong>!
            </p>
          </div>
        </div>

        <div className="mt-5 pt-4 border-t border-slate-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-xs transition-colors"
          >
            Got it, Let's Test!
          </button>
        </div>
      </div>
    </div>
  );
}
