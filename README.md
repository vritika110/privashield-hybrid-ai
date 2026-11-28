# PrivaShield AI 🛡️
### Confidential Document & Note Intelligence with Firebase AI Logic Hybrid Inference
Built for the **#BuildHybridAI** Hackathon.

[![Live Demo](https://img.shields.io/badge/Live_Demo-privashield--hybrid--ai.vercel.app-10b981?style=for-the-badge&logo=vercel&logoColor=white)](https://privashield-hybrid-ai.vercel.app/)

🔗 **Live Production Deployment**: [https://privashield-hybrid-ai.vercel.app/](https://privashield-hybrid-ai.vercel.app/)

---

## 🌟 Value Proposition

Enterprise teams, healthcare providers, and legal practitioners handle sensitive data daily: patient clinical intakes, M&A audit memos, and vulnerability post-mortems. Sending these raw transcripts to cloud endpoints introduces data leakage risks and compliance violations (HIPAA, GDPR, SOC-2).

**PrivaShield AI** resolves this dilemma with **Hybrid AI**:
1. **On-Device (Chrome Gemini Nano)**: Ultra-fast, zero-latency PII scrubbing, redaction, and sensitive summary processing directly on the client machine. Zero bytes leave your browser, completely offline-capable, with zero cloud inference cost.
2. **Cloud Fallback (Google AI Backend / Gemini 1.5 Flash)**: When the browser environment or hardware does not support local Gemini Nano, or when deep cross-document reasoning is required, Firebase AI Logic seamlessly routes execution to Google AI Cloud.

---

## 🚀 Key Features

- **Firebase AI Logic (`firebase/ai`)**: Actively routes queries via `getGenerativeModel(ai, { mode })` and `GoogleAIBackend()`.
- **Live Inference Source Badge**: Automatically inspects `result.response.inferenceSource` (`ON_DEVICE` vs `IN_CLOUD`) and displays execution latency in milliseconds (`⚡ 180ms` vs `☁️ 950ms`).
- **3-Way Hybrid Mode Toggle**:
  - `PREFER_ON_DEVICE`: Default hybrid mode. Runs locally on Chrome Gemini Nano; seamlessly falls back to cloud if unavailable.
  - `ONLY_ON_DEVICE`: Strict privacy mode. Guaranteed 0 bytes leave your machine.
  - `ONLY_IN_CLOUD`: Direct cloud routing to Gemini Flash models via Google AI Backend.
- **Firebase App Check**: Client verification with `self.FIREBASE_APPCHECK_DEBUG_TOKEN = true` support for local testing.
- **Cloud Firestore & Firebase Auth**: Anonymous 1-click authentication and persistent audit logging of redaction reports and source badges.

---

## 📂 Project Architecture

```
privashield-hybrid-ai/
├── .env.example                  # Environment key templates
├── LICENSE                       # Apache 2.0 License
├── README.md                     # Documentation and setup guide
├── index.html                    # Single-page application entry point
├── package.json                  # Dependencies (firebase 11+, react, tailwindcss)
├── vite.config.js                # Vite build config
├── src/
│   ├── main.jsx                  # React root mount
│   ├── App.jsx                   # Main hybrid dashboard layout
│   ├── index.css                 # Tailwind directives and styling
│   ├── config/
│   │   └── firebase.js           # Firebase app, App Check, Auth, Firestore & AI init
│   ├── services/
│   │   └── hybridAiService.js    # Firebase AI Logic inference service & Nano checks
│   ├── data/
│   │   └── presets.js            # Clinical, M&A, and Security incident presets
│   └── components/
│       ├── Header.jsx            # App header, App Check status, Auth status
│       ├── InferenceModeSelector.jsx # Mode switcher (Prefer / Device / Cloud)
│       ├── SourceBadge.jsx       # Glowing ON_DEVICE vs IN_CLOUD badge + ms timer
│       ├── PresetSelector.jsx    # One-click confidential demo scenarios
│       ├── NoteEditor.jsx        # Document input & task selection
│       ├── AnalysisView.jsx      # Markdown report viewer & export controls
│       ├── HistoryDrawer.jsx     # Firestore persistent audit trail
│       └── NanoGuideModal.jsx    # Chrome Gemini Nano setup helper
```

---

## 🛠️ Step-by-Step Local Setup

### 1. Prerequisites
- Node.js (v18 or newer)
- Google Chrome (v128+ recommended for on-device Gemini Nano testing)

### 2. Installation
```bash
# Clone the repository and navigate into the folder
cd privashield-hybrid-ai

# Install dependencies
npm install
```

### 3. Configure Firebase Credentials
Create a `.env.local` file from the provided `.env.example`:
```bash
cp .env.example .env.local
```
Open `.env.local` and paste your Firebase credentials obtained from the **Firebase Console** (*Project Settings > General > Your apps > Web app*):
```env
VITE_FIREBASE_API_KEY=AIzaSy...
VITE_FIREBASE_AUTH_DOMAIN=your-app.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project
VITE_FIREBASE_STORAGE_BUCKET=your-app.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789012
VITE_FIREBASE_APP_ID=1:123456789012:web:abcdef123456
VITE_FIREBASE_APPCHECK_DEBUG_TOKEN=true
```

> **Note for Hackathon Judges**: You can immediately test the live production app at [https://privashield-hybrid-ai.vercel.app/](https://privashield-hybrid-ai.vercel.app/) without any manual setup! Even locally without a Firebase project, PrivaShield includes an integrated resilient demo engine allowing you to explore all UI controls, presets, and source badge toggles out of the box.

### 4. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🧪 Testing Chrome Gemini Nano (On-Device Inference)

To see the **⚡ ON_DEVICE** badge trigger directly from your local hardware:
1. Open Google Chrome.
2. Navigate to `chrome://flags/#prompt-api-for-gemini-nano` and set it to **Enabled**.
3. Navigate to `chrome://flags/#optimization-guide-on-device-model` and set it to **Enabled BypassPerfRequirement**.
4. Relaunch Chrome.
5. In PrivaShield AI (either on the [Live Demo](https://privashield-hybrid-ai.vercel.app/) or locally), select **Prefer On-Device** or **Strict On-Device Only** and click **Run Hybrid AI**. The live badge will light up with `⚡ ON-DEVICE AI (Gemini Nano)`.

---

## 📜 License
Licensed under the [Apache License, Version 2.0](LICENSE).
