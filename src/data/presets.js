export const DEMO_PRESETS = [
  {
    id: 'clinical-intake',
    title: 'Clinical Patient Intake & Treatment Note',
    category: 'Healthcare & HIPAA',
    icon: 'Stethoscope',
    description: 'Patient consultation containing sensitive PII, medical history, diagnosis, and prescription plan.',
    sampleText: `Patient Name: Eleanor Vance
DOB: 04/12/1982 (Age 42)
SSN: 489-02-XXXX
Address: 742 Evergreen Terrace, Springfield, OR 97477
Contact: (503) 555-0198 | eleanor.vance@examplemail.com

Chief Complaint:
Patient presents with 3 weeks of progressive right wrist pain, radiating up the forearm, aggravated by prolonged typing and mouse usage. Reports intermittent numbness in index and middle fingers, especially noticeable during nocturnal hours.

Clinical Assessment:
- Positive Phalen's maneuver (right side after 35 seconds).
- Positive Tinel's sign at the volar carpal tunnel.
- No muscular atrophy in thenar eminence currently observed.
- Blood pressure: 128/82 mmHg, HR: 74 bpm.
- Primary Diagnostic: Moderate Right Carpal Tunnel Syndrome (ICD-10: G56.01).
- Secondary: Tension cephalalgia secondary to ergonomic posture.

Treatment & Management Plan:
1. Immobilization: Fitted wrist cock-up splint for nocturnal wear for 4 weeks.
2. Pharmacotherapy: Meloxicam 7.5mg PO QD with food for 14 days. Discontinue if gastrointestinal distress occurs.
3. Occupational Therapy: Referral to St. Jude Physical Rehab for nerve gliding exercises and workplace ergonomic assessment.
4. Follow-up: Re-evaluate in clinic in 30 days. If symptoms fail conservative management, schedule electromyography (EMG) and consider corticosteroid injection.`,
  },
  {
    id: 'ma-brief',
    title: 'M&A Due Diligence & Confidential Brief',
    category: 'Corporate Finance',
    icon: 'Briefcase',
    description: 'Highly confidential corporate acquisition notes, revenue multiples, and deal breakers.',
    sampleText: `PROJECT TITAN // STRICTLY CONFIDENTIAL // ACQUISITION MEMORANDUM
Date: November 24, 2026
Lead Partner: Marcus Sterling, Apex Capital Partners
Target Entity: CloudPulse Networks Inc. (CEO: Arthur Pendelton)
Contact Email: arthur@cloudpulse-sec.internal

Financial Highlights & Valuation:
- LTM ARR: $42.8M (up 38% YoY).
- Gross Margin: 79.4%, Net Revenue Retention (NRR): 124%.
- Proposed Purchase Enterprise Value: $265,000,000 (~6.2x ARR multiple).
- Deal Structure: 70% cash at close ($185.5M), 30% rollover equity into NewCo.

Key Sensitive Findings & Red Flags:
1. Customer Concentration: Top 3 enterprise customers (Acme Telecom, FinSecure Global, Apex Bank) contribute 34% of total ARR. Renewal with Acme Telecom is due Q2 2027 and is currently contested by Datadog.
2. IP Ownership Dispute: Former co-founder Elena Rostova filed an informal arbitration inquiry in Delaware Chancery Court regarding ownership of US Patent 11,842,910 (Zero-trust packet routing algorithm). Legal counsel advises placing $15M in escrow for 18 months.
3. Key Executive Retention: Arthur Pendelton and CTO Dr. Kenji Sato must commit to a minimum 36-month earnout vesting schedule.

Upcoming Milestones & Action Items:
- Nov 30: Finalize definitive Asset Purchase Agreement (APA) draft with Sullivan & Cromwell.
- Dec 08: Quality of Earnings (QoE) report delivery by KPMG.
- Dec 15: HSR antitrust filing with DOJ/FTC. Target close: January 31, 2027.`,
  },
  {
    id: 'incident-postmortem',
    title: 'Cybersecurity Incident & Breach Post-Mortem',
    category: 'Infra & Security',
    icon: 'ShieldAlert',
    description: 'Post-incident analysis containing compromised servers, CVE vulnerabilities, and internal IPs.',
    sampleText: `INCIDENT ID: SEC-2026-1108
SEVERITY: P1 - CRITICAL
Incident Commander: Sarah Chen (DevSecOps Lead)
Internal IP Affected: 10.142.33.12 (prod-auth-gateway-04.us-east1.internal)
Affected Users: 14,200 active authenticated sessions

Incident Summary:
On November 26, 2026 at 03:14 UTC, our automated intrusion detection sensor flagged anomalous outbound egress traffic (4.2 GB) from prod-auth-gateway-04 towards an unauthorized external IP (198.51.100.87, ASN registered to Bulletproof Hosting Services).

Root Cause Analysis:
- Vulnerability: Unpatched remote code execution vulnerability in legacy session cache proxy (CVE-2026-44910).
- Attack Vector: Threat actors crafted an unauthorized serialized header payload bypassing the perimeter WAF rule #4039.
- Impact: In-memory access tokens and rotated OAuth refresh tokens were temporarily exfiltrated. No plain-text passwords or credit card vaults were compromised.

Immediate Containment Executed:
1. 03:25 UTC: Network isolation of prod-auth-gateway-04 host completed.
2. 03:40 UTC: Emergency global revocation of all 14,200 active user bearer tokens.
3. 04:10 UTC: Upgraded session cache microservice across cluster to patched version v4.18.2.

Mandatory Preventive Action Items:
- [P0] Sarah Chen: Complete verification of zero lingering persistence keys in Redis cluster by 18:00 UTC today.
- [P0] Alex Rivera: Rotate all service account private keys and database master credentials in Google Cloud Secret Manager.
- [P1] Legal & Compliance Team: Prepare notification to impacted European enterprise tenants within the 72-hour GDPR breach window.`,
  }
];

export const ANALYSIS_MODES = [
  {
    id: 'redact-pii',
    name: 'PII Sanitization & Redaction',
    badge: 'Privacy Shield',
    description: 'Locally redacts sensitive names, addresses, emails, SSNs, financial figures, and IPs before any sharing.',
    promptTemplate: `You are an expert privacy compliance and data protection officer.
Analyze the following text and produce a sanitized version where all Personally Identifiable Information (PII), confidential financial sums, proprietary credentials, and sensitive personal details are securely redacted with tags like [REDACTED_NAME], [REDACTED_EMAIL], [REDACTED_SSN], [REDACTED_AMOUNT], [REDACTED_PHONE], [REDACTED_IP].

Provide your response in this clean structured format:
### 1. Sanitized Document
(Insert the fully redacted version of the text here)

### 2. Detected Sensitive Entities Summary
- List every category of sensitive data detected and count of redactions made.

### 3. Compliance & Risk Status
- Risk Level: [LOW / MEDIUM / HIGH / CRITICAL]
- Applicable Standards: (e.g. HIPAA, GDPR Art 9, SOC-2, PCI-DSS)`
  },
  {
    id: 'executive-summary',
    name: 'Executive Decision Brief',
    badge: 'Executive Brief',
    description: 'Synthesizes dense confidential text into high-level strategic takeaways and risk factors.',
    promptTemplate: `You are a chief executive briefing advisor.
Analyze the confidential document provided below and write an executive briefing for C-suite decision makers.

Structure your response clearly:
### 1. Executive TL;DR
(2-3 high impact sentences summarizing the core situation)

### 2. Key Findings & Strategic Takeaways
- Bullet points detailing the most critical factual takeaways.

### 3. Immediate Risks & Financial/Legal Exposure
- Key vulnerabilities, red flags, or liabilities that require management intervention.

### 4. Recommended Strategic Next Steps
- Actionable advice prioritized by urgency.`
  },
  {
    id: 'action-items',
    name: 'Action Items & Risk Audit',
    badge: 'Operations & Audit',
    description: 'Extracts assigned owners, deadlines, priority levels, and accountability checkpoints.',
    promptTemplate: `You are a project audit and operations director.
Review the text below and extract all explicit and implied action items, tasks, deadlines, and accountable stakeholders.

Format your output in clean Markdown:
### 1. Action Items Matrix
| Priority | Action / Task | Owner / Stakeholder | Target Deadline | Risk Level |
|---|---|---|---|---|
(Populate table with all identified items)

### 2. Critical Blockers & Dependencies
- Detail any blockers that could derail progress.

### 3. Accountability Checkpoint
- When and how progress should be validated.`
  }
];
