import React from 'react';
import { DEMO_PRESETS } from '../data/presets';
import { Stethoscope, Briefcase, ShieldAlert, FileText } from 'lucide-react';

const ICON_MAP = {
  Stethoscope,
  Briefcase,
  ShieldAlert,
};

export default function PresetSelector({ activePresetId, onSelectPreset }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
          Demo Presets (Confidential Scenarios)
        </label>
        <span className="text-[11px] text-slate-500">Click to auto-load sample note</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {DEMO_PRESETS.map((preset) => {
          const IconComponent = ICON_MAP[preset.icon] || FileText;
          const isSelected = activePresetId === preset.id;

          return (
            <button
              key={preset.id}
              onClick={() => onSelectPreset(preset)}
              className={`text-left p-3 rounded-xl border transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                isSelected
                  ? 'bg-slate-900 border-emerald-500/60 ring-1 ring-emerald-500/40 shadow-sm'
                  : 'bg-slate-950/70 border-slate-800 hover:border-slate-700 hover:bg-slate-900/40'
              }`}
            >
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <div className={`p-1.5 rounded-lg ${isSelected ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-800 text-slate-400'}`}>
                    <IconComponent className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    {preset.category}
                  </span>
                </div>
                <h4 className={`text-xs font-bold line-clamp-1 ${isSelected ? 'text-white' : 'text-slate-300'}`}>
                  {preset.title}
                </h4>
              </div>
              <p className="text-[11px] text-slate-400 line-clamp-2 mt-1">
                {preset.description}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
