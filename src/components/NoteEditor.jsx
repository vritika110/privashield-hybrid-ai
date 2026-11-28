import React from 'react';
import { ANALYSIS_MODES } from '../data/presets';
import { ShieldCheck, FileSpreadsheet, CheckSquare, RotateCcw, Play, Loader2 } from 'lucide-react';

const MODE_ICONS = {
  'redact-pii': ShieldCheck,
  'executive-summary': FileSpreadsheet,
  'action-items': CheckSquare,
};

export default function NoteEditor({
  text,
  onChangeText,
  selectedTask,
  onSelectTask,
  onRunAnalysis,
  onReset,
  loading,
}) {
  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;
  const charCount = text.length;

  return (
    <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col h-full">
      {/* Editor Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-200">
            Source Document / Meeting Transcript
          </h2>
        </div>
        <div className="flex items-center gap-3 text-xs text-slate-400 font-mono">
          <span>{wordCount} words</span>
          <span>•</span>
          <span>{charCount} chars</span>
          {text.length > 0 && (
            <button
              onClick={onReset}
              disabled={loading}
              className="text-slate-400 hover:text-slate-200 flex items-center gap-1 transition-colors ml-2"
              title="Clear editor"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Clear</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Textarea */}
      <div className="relative flex-1 min-h-[280px]">
        <textarea
          value={text}
          onChange={(e) => onChangeText(e.target.value)}
          placeholder="Paste or write confidential notes, patient intakes, legal memos, or incident post-mortems here..."
          className="w-full h-full min-h-[280px] p-4 rounded-xl bg-slate-950/90 border border-slate-800/80 focus:border-emerald-500/60 focus:ring-1 focus:ring-emerald-500/40 text-slate-200 text-sm font-mono placeholder:text-slate-600 resize-none outline-none leading-relaxed"
          disabled={loading}
        />
      </div>

      {/* Task Buttons & Action Trigger */}
      <div className="mt-4 pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {/* Task Selector */}
        <div className="flex items-center gap-1.5 flex-wrap">
          {ANALYSIS_MODES.map((task) => {
            const Icon = MODE_ICONS[task.id] || ShieldCheck;
            const isSelected = selectedTask.id === task.id;
            return (
              <button
                key={task.id}
                onClick={() => onSelectTask(task)}
                disabled={loading}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/50'
                    : 'bg-slate-950 text-slate-400 border border-slate-800 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{task.name}</span>
              </button>
            );
          })}
        </div>

        {/* Execute Button */}
        <button
          onClick={onRunAnalysis}
          disabled={loading || !text.trim()}
          className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-slate-950 font-bold text-sm shadow-lg shadow-emerald-500/20 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin text-slate-950" />
              <span>Analyzing with Hybrid AI...</span>
            </>
          ) : (
            <>
              <Play className="w-4 h-4 fill-slate-950 text-slate-950" />
              <span>Run Hybrid AI</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
