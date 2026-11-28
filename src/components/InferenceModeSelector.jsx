import React from 'react';
import { INFERENCE_MODES } from '../services/hybridAiService';
import { Zap, Cloud, ShieldAlert, Sparkles } from 'lucide-react';

export default function InferenceModeSelector({ currentMode, onModeChange, disabled }) {
  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 shadow-xl backdrop-blur-sm">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-emerald-400" />
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-200">
            Firebase AI Logic Hybrid Router
          </h3>
        </div>
        <span className="text-xs text-slate-400 font-mono">
          SDK: <span className="text-emerald-400">firebase/ai</span>
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {Object.values(INFERENCE_MODES).map((mode) => {
          const isSelected = currentMode === mode.key;
          const isPrefer = mode.key === 'PREFER_ON_DEVICE';
          const isOnlyDevice = mode.key === 'ONLY_ON_DEVICE';
          const isOnlyCloud = mode.key === 'ONLY_IN_CLOUD';

          return (
            <button
              key={mode.key}
              onClick={() => onModeChange(mode.key)}
              disabled={disabled}
              className={`relative text-left p-3.5 rounded-xl border transition-all duration-200 cursor-pointer ${
                isSelected
                  ? isOnlyCloud
                    ? 'bg-sky-950/60 border-sky-500 shadow-md shadow-sky-500/10'
                    : 'bg-emerald-950/60 border-emerald-500 shadow-md shadow-emerald-500/10'
                  : 'bg-slate-950/60 border-slate-800/80 hover:border-slate-700 hover:bg-slate-900/50'
              } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {mode.recommended && (
                <span className="absolute -top-2.5 right-3 bg-emerald-500 text-slate-950 text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full shadow-sm">
                  Recommended
                </span>
              )}

              <div className="flex items-center gap-2 mb-1">
                {isOnlyCloud ? (
                  <Cloud className={`w-4 h-4 ${isSelected ? 'text-sky-400' : 'text-slate-400'}`} />
                ) : (
                  <Zap className={`w-4 h-4 ${isSelected ? 'text-emerald-400' : 'text-slate-400'}`} />
                )}
                <span className={`text-sm font-bold ${isSelected ? (isOnlyCloud ? 'text-sky-300' : 'text-emerald-300') : 'text-slate-300'}`}>
                  {mode.label}
                </span>
              </div>

              <p className="text-xs text-slate-400 leading-snug line-clamp-2">
                {mode.description}
              </p>

              <div className="mt-2.5 pt-2 border-t border-slate-800/60 flex items-center justify-between text-[11px] font-mono">
                <span className="text-slate-400">InferenceMode.{mode.key}</span>
                <span className={`font-semibold ${isSelected ? (isOnlyCloud ? 'text-sky-400' : 'text-emerald-400') : 'text-slate-400'}`}>
                  {isSelected ? 'ACTIVE' : 'SELECT'}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
