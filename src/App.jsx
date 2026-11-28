import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import InferenceModeSelector from './components/InferenceModeSelector';
import PresetSelector from './components/PresetSelector';
import NoteEditor from './components/NoteEditor';
import AnalysisView from './components/AnalysisView';
import HistoryDrawer from './components/HistoryDrawer';
import NanoGuideModal from './components/NanoGuideModal';

import { DEMO_PRESETS, ANALYSIS_MODES } from './data/presets';
import { 
  executeHybridInference, 
  checkOnDeviceCapabilities, 
  INFERENCE_MODES 
} from './services/hybridAiService';
import { 
  ensureAuthenticatedUser, 
  db, 
  isFirebaseConfigured 
} from './config/firebase';
import { 
  collection, 
  addDoc, 
  getDocs, 
  deleteDoc, 
  doc, 
  serverTimestamp, 
  query, 
  orderBy, 
  limit 
} from 'firebase/firestore';

export default function App() {
  // Application State
  const [user, setUser] = useState(null);
  const [appCheckActive, setAppCheckActive] = useState(true);
  const [nanoStatus, setNanoStatus] = useState(null);
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  // Editor and Inference State
  const [currentMode, setCurrentMode] = useState('PREFER_ON_DEVICE');
  const [activePresetId, setActivePresetId] = useState(DEMO_PRESETS[0].id);
  const [noteText, setNoteText] = useState(DEMO_PRESETS[0].sampleText);
  const [selectedTask, setSelectedTask] = useState(ANALYSIS_MODES[0]);

  // Execution & Output State
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  // Firestore History State
  const [historyItems, setHistoryItems] = useState([]);
  const [loadingHistory, setLoadingHistory] = useState(false);
  const [savingHistory, setSavingHistory] = useState(false);
  const [savedSuccessfully, setSavedSuccessfully] = useState(false);

  // 1. Initial Setup: Check Gemini Nano and Sign in Anonymously
  useEffect(() => {
    async function initEnvironment() {
      // Check Chrome Gemini Nano capabilities
      const caps = await checkOnDeviceCapabilities();
      setNanoStatus(caps);

      // Authenticate via Firebase Auth
      try {
        const authedUser = await ensureAuthenticatedUser();
        setUser(authedUser);
        loadFirestoreHistory(authedUser?.uid);
      } catch (authErr) {
        console.warn('Auth initialization fallback:', authErr);
      }
    }

    initEnvironment();
  }, []);

  // 2. Load History from Firestore (or local persistence if testing offline)
  const loadFirestoreHistory = async (uid) => {
    setLoadingHistory(true);
    try {
      if (isFirebaseConfigured && db) {
        const historyCol = collection(db, 'hybrid_analyses');
        const q = query(historyCol, orderBy('createdAt', 'desc'), limit(15));
        const snapshot = await getDocs(q);
        const docs = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
        setHistoryItems(docs);
      } else {
        // Fallback local storage for immediate zero-config demo
        const local = localStorage.getItem('privashield_history');
        if (local) {
          setHistoryItems(JSON.parse(local));
        }
      }
    } catch (err) {
      console.warn('Could not read from Firestore, falling back to local history:', err.message);
      const local = localStorage.getItem('privashield_history');
      if (local) setHistoryItems(JSON.parse(local));
    } finally {
      setLoadingHistory(false);
    }
  };

  // 3. Handle Preset Selection
  const handleSelectPreset = (preset) => {
    setActivePresetId(preset.id);
    setNoteText(preset.sampleText);
    setResult(null);
    setError(null);
    setSavedSuccessfully(false);
  };

  // 4. Run Hybrid Inference Execution
  const handleRunAnalysis = async () => {
    if (!noteText.trim()) return;

    setLoading(true);
    setError(null);
    setSavedSuccessfully(false);

    try {
      const output = await executeHybridInference({
        prompt: noteText,
        instruction: selectedTask.promptTemplate,
        modeKey: currentMode,
      });

      setResult(output);
      setError(null);
    } catch (err) {
      console.error('Inference error:', err);
      setError(err.message || 'An error occurred during inference.');
    } finally {
      setLoading(false);
    }
  };

  // 5. Save Analysis Result to Cloud Firestore
  const handleSaveToHistory = async () => {
    if (!result?.text) return;
    setSavingHistory(true);

    const record = {
      userId: user?.uid || 'anonymous-user',
      taskName: selectedTask.name,
      taskId: selectedTask.id,
      inferenceSource: result.inferenceSource || 'ON_DEVICE',
      durationMs: result.durationMs || 250,
      mode: currentMode,
      summarySnippet: result.text.substring(0, 140).replace(/\n/g, ' '),
      rawText: result.text,
      createdAt: new Date(),
    };

    try {
      if (isFirebaseConfigured && db) {
        const docRef = await addDoc(collection(db, 'hybrid_analyses'), {
          ...record,
          createdAt: serverTimestamp(),
        });
        record.id = docRef.id;
      } else {
        record.id = 'local-' + Date.now();
        const updated = [record, ...historyItems.slice(0, 14)];
        localStorage.setItem('privashield_history', JSON.stringify(updated));
      }

      setHistoryItems(prev => [record, ...prev]);
      setSavedSuccessfully(true);
      setTimeout(() => setSavedSuccessfully(false), 3000);
    } catch (err) {
      console.error('Failed to save to Firestore:', err);
      // Fallback local persistence
      record.id = 'local-' + Date.now();
      const updated = [record, ...historyItems.slice(0, 14)];
      localStorage.setItem('privashield_history', JSON.stringify(updated));
      setHistoryItems(updated);
      setSavedSuccessfully(true);
      setTimeout(() => setSavedSuccessfully(false), 3000);
    } finally {
      setSavingHistory(false);
    }
  };

  // 6. Delete Record from Firestore
  const handleDeleteItem = async (itemId) => {
    try {
      if (isFirebaseConfigured && db && !itemId.startsWith('local-')) {
        await deleteDoc(doc(db, 'hybrid_analyses', itemId));
      }
    } catch (err) {
      console.warn('Firestore delete error:', err);
    }
    const updated = historyItems.filter(item => item.id !== itemId);
    setHistoryItems(updated);
    localStorage.setItem('privashield_history', JSON.stringify(updated));
  };

  // 7. Load historical item into viewer
  const handleSelectHistoryItem = (item) => {
    setResult({
      text: item.rawText,
      inferenceSource: item.inferenceSource,
      durationMs: item.durationMs,
      mode: item.mode,
      modelName: item.inferenceSource === 'ON_DEVICE' ? 'Gemini Nano' : 'Gemini Cloud',
    });
    const matchingTask = ANALYSIS_MODES.find(m => m.id === item.taskId) || ANALYSIS_MODES[0];
    setSelectedTask(matchingTask);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-['Plus_Jakarta_Sans',sans-serif]">
      
      {/* Navigation Header */}
      <Header
        user={user}
        appCheckActive={appCheckActive}
        nanoStatus={nanoStatus}
        onOpenNanoGuide={() => setIsGuideOpen(true)}
        onToggleHistory={() => setIsHistoryOpen(!isHistoryOpen)}
        historyCount={historyItems.length}
      />

      {/* Main Content Dashboard */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        
        {/* Banner with Value Proposition */}
        <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-emerald-950/40 via-slate-900/60 to-sky-950/40 border border-slate-800/80 shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-400 font-bold text-[11px] border border-emerald-500/20">
                Firebase AI Logic In Action
              </span>
              <span className="text-xs text-slate-400 font-mono">
                GoogleAIBackend • InferenceMode Router
              </span>
            </div>
            <h2 className="text-base sm:text-lg font-extrabold text-white">
              Instant Local Privacy with Gemini Nano • Seamless Cloud Intelligence
            </h2>
            <p className="text-xs text-slate-400 max-w-2xl mt-0.5">
              Sensitive PII, medical records, and financial secrets process directly in Chrome on-device for 100% privacy and zero latency. When unsupported or heavy reasoning is required, requests automatically fall back to Google AI Cloud.
            </p>
          </div>

          <button
            onClick={() => setIsGuideOpen(true)}
            className="whitespace-nowrap px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-xs font-semibold text-emerald-400 transition-colors shadow-sm"
          >
            How Hybrid AI Works →
          </button>
        </div>

        {/* 1. Inference Mode Toggle (Mandatory Requirement) */}
        <InferenceModeSelector
          currentMode={currentMode}
          onModeChange={setCurrentMode}
          disabled={loading}
        />

        {/* 2. Preset Scenarios */}
        <PresetSelector
          activePresetId={activePresetId}
          onSelectPreset={handleSelectPreset}
        />

        {/* 3. Editor & Results Workspace (2 Column Grid) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          
          {/* Left Column: Note Input & Tasks */}
          <NoteEditor
            text={noteText}
            onChangeText={setNoteText}
            selectedTask={selectedTask}
            onSelectTask={setSelectedTask}
            onRunAnalysis={handleRunAnalysis}
            onReset={() => setNoteText('')}
            loading={loading}
          />

          {/* Right Column: Live Output & Source Badge */}
          <AnalysisView
            result={result}
            error={error}
            task={selectedTask}
            onSaveToHistory={handleSaveToHistory}
            savingHistory={savingHistory}
            savedSuccessfully={savedSuccessfully}
          />
        </div>

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 py-4 bg-slate-950/60 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>
            PrivaShield AI • Built for the <strong className="text-emerald-400">#BuildHybridAI</strong> Hackathon
          </p>
          <p className="font-mono text-[11px] text-slate-400">
            Powered by Firebase AI Logic (<code className="text-emerald-400">firebase/ai</code>), App Check, Auth & Firestore
          </p>
        </div>
      </footer>

      {/* Modals & Drawers */}
      <NanoGuideModal
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
      />

      <HistoryDrawer
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        items={historyItems}
        onSelectItem={handleSelectHistoryItem}
        onDeleteItem={handleDeleteItem}
        loading={loadingHistory}
      />

    </div>
  );
}
