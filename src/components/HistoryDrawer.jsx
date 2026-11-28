import React from 'react';
import { X, Trash2, Clock, Zap, Cloud, Database } from 'lucide-react';

export default function HistoryDrawer({
  isOpen,
  onClose,
  items,
  onSelectItem,
  onDeleteItem,
  loading
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm transition-all">
      <div className="w-full max-w-md bg-slate-950 border-l border-slate-800 h-full flex flex-col p-6 shadow-2xl">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Database className="w-5 h-5 text-emerald-400" />
            <div>
              <h3 className="text-base font-bold text-white">Firestore Audit History</h3>
              <p className="text-xs text-slate-400">Synced to Cloud Firestore collection</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* List of saved documents */}
        <div className="flex-1 overflow-y-auto py-4 space-y-3">
          {loading ? (
            <div className="text-center py-10 text-xs text-slate-400">Loading history from Firestore...</div>
          ) : items.length === 0 ? (
            <div className="text-center py-12 text-slate-500">
              <Database className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p className="text-sm font-semibold text-slate-400">No saved analyses yet</p>
              <p className="text-xs mt-1">Run an analysis and click "Save to Firestore" to build your audit log.</p>
            </div>
          ) : (
            items.map((item) => {
              const isOnDevice = item.inferenceSource === 'ON_DEVICE';
              const dateStr = item.createdAt?.toDate 
                ? item.createdAt.toDate().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
                : 'Just now';

              return (
                <div
                  key={item.id}
                  className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800/80 hover:border-slate-700 transition-all flex flex-col gap-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white uppercase tracking-wider">
                      {item.taskName || 'Analysis'}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteItem(item.id);
                      }}
                      className="text-slate-500 hover:text-red-400 transition-colors p-1"
                      title="Delete record"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <p className="text-xs text-slate-400 line-clamp-2 font-mono">
                    {item.summarySnippet || item.rawText?.substring(0, 90) + '...'}
                  </p>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-800/50 text-[11px]">
                    <div className="flex items-center gap-1.5">
                      {isOnDevice ? (
                        <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-500/30 font-semibold text-[10px]">
                          <Zap className="w-2.5 h-2.5 fill-emerald-400" />
                          ON_DEVICE ({item.durationMs || 180}ms)
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-sky-950 text-sky-400 border border-sky-500/30 font-semibold text-[10px]">
                          <Cloud className="w-2.5 h-2.5" />
                          IN_CLOUD ({item.durationMs || 920}ms)
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1 text-slate-500 font-mono">
                      <Clock className="w-3 h-3" />
                      <span>{dateStr}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      onSelectItem(item);
                      onClose();
                    }}
                    className="w-full mt-1 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 text-[11px] font-semibold text-emerald-400 border border-slate-800 text-center transition-colors"
                  >
                    Load into Viewer
                  </button>
                </div>
              );
            })
          )}
        </div>

        {/* Footer info */}
        <div className="pt-4 border-t border-slate-800 text-xs text-slate-500 text-center">
          Persisted securely in Cloud Firestore with App Check
        </div>
      </div>
    </div>
  );
}
