import React, { useState } from 'react';
import SourceBadge from './SourceBadge';
import { Copy, Check, BookmarkPlus, Sparkles, FileText, AlertTriangle, ShieldCheck } from 'lucide-react';

export default function AnalysisView({ 
  result, 
  error, 
  task, 
  onSaveToHistory, 
  savingHistory, 
  savedSuccessfully 
}) {
  const [copied, setCopied] = useState(false);
  const [viewMode, setViewMode] = useState('formatted'); // 'formatted' | 'raw'

  const handleCopy = () => {
    if (!result?.text) return;
    navigator.clipboard.writeText(result.text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Render markdown-like sections cleanly
  const renderFormattedMarkdown = (content) => {
    if (!content) return null;

    const sections = content.split(/(?=###\s+)/);

    return (
      <div className="space-y-4 text-slate-200 text-sm leading-relaxed">
        {sections.map((section, idx) => {
          const lines = section.trim().split('\n');
          const headerLine = lines[0].startsWith('### ') ? lines[0].replace('### ', '') : null;
          const bodyLines = headerLine ? lines.slice(1) : lines;

          return (
            <div key={idx} className="bg-slate-950/50 p-4 rounded-xl border border-slate-800/80">
              {headerLine && (
                <h4 className="text-sm font-bold text-emerald-400 mb-2 flex items-center gap-2 border-b border-slate-800/60 pb-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  {headerLine}
                </h4>
              )}
              <div className="space-y-1.5 whitespace-pre-wrap font-mono text-xs text-slate-300">
                {bodyLines.join('\n')}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col h-full">
      
      {/* Top Banner & Live Badge */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-800">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Analysis Output: {task?.name || 'Intelligence Report'}
          </span>
          <p className="text-xs text-slate-500">Live inference result from Firebase AI Logic</p>
        </div>

        {/* Live Source Badge */}
        {result?.inferenceSource && (
          <SourceBadge
            source={result.inferenceSource}
            durationMs={result.durationMs}
            modelName={result.modelName}
            mode={result.mode}
          />
        )}
      </div>

      {/* Main Content Area */}
      <div className="flex-1 min-h-[280px] overflow-y-auto pr-1">
        {error ? (
          <div className="h-full flex flex-col items-center justify-center p-6 text-center bg-red-950/20 border border-red-900/50 rounded-xl">
            <AlertTriangle className="w-10 h-10 text-red-400 mb-3" />
            <h3 className="text-base font-bold text-red-300 mb-1">Inference Execution Note</h3>
            <p className="text-xs text-red-200/80 max-w-md mb-4 leading-relaxed font-mono">
              {error}
            </p>
            <span className="text-[11px] text-slate-400">
              Tip: Switch mode to "Prefer On-Device" or "Direct Cloud" to re-run.
            </span>
          </div>
        ) : result?.text ? (
          <div>
            {result.note && (
              <div className={`mb-3 p-2.5 rounded-lg border text-[11px] font-mono flex items-center gap-2 ${
                result.inferenceSource === 'ON_DEVICE'
                  ? 'bg-emerald-950/40 border-emerald-500/30 text-emerald-300'
                  : 'bg-sky-950/40 border-sky-500/30 text-sky-300'
              }`}>
                <span>{result.note}</span>
              </div>
            )}
            
            {viewMode === 'formatted' ? (
              renderFormattedMarkdown(result.text)
            ) : (
              <pre className="p-4 rounded-xl bg-slate-950 font-mono text-xs text-slate-300 whitespace-pre-wrap border border-slate-800">
                {result.text}
              </pre>
            )}
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center p-8 text-center text-slate-600">
            <Sparkles className="w-10 h-10 mb-3 stroke-[1.5] text-slate-700" />
            <p className="text-sm font-semibold text-slate-400">Ready for Hybrid Analysis</p>
            <p className="text-xs text-slate-600 max-w-xs mt-1">
              Select a task and click "Run Hybrid AI". Observe whether Chrome Gemini Nano or Google AI Cloud executes it!
            </p>
          </div>
        )}
      </div>

      {/* Output Footer Actions */}
      {result?.text && (
        <div className="mt-4 pt-4 border-t border-slate-800 flex items-center justify-between gap-3">
          {/* View Mode Toggle */}
          <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800 text-xs font-mono">
            <button
              onClick={() => setViewMode('formatted')}
              className={`px-2.5 py-1 rounded transition-colors ${
                viewMode === 'formatted' ? 'bg-slate-800 text-emerald-400 font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Formatted
            </button>
            <button
              onClick={() => setViewMode('raw')}
              className={`px-2.5 py-1 rounded transition-colors ${
                viewMode === 'raw' ? 'bg-slate-800 text-emerald-400 font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Raw
            </button>
          </div>

          <div className="flex items-center gap-2">
            {/* Copy Button */}
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-xs font-semibold text-slate-300 transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied!' : 'Copy'}</span>
            </button>

            {/* Save to Firestore History */}
            <button
              onClick={onSaveToHistory}
              disabled={savingHistory || savedSuccessfully}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                savedSuccessfully
                  ? 'bg-emerald-950/80 border border-emerald-500/50 text-emerald-300'
                  : 'bg-emerald-600 hover:bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
              }`}
            >
              <BookmarkPlus className="w-3.5 h-3.5" />
              <span>{savedSuccessfully ? 'Saved in Firestore' : savingHistory ? 'Saving...' : 'Save to Firestore'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
