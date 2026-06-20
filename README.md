# 🤖 AI Policy Generator

> **Built by [AverIQ](https://averiq.ai) — The consultant's fastest path from client conversation to signed AI policy.**

A web app that turns a structured interview into two ready-to-sign legal documents — an **AI Acceptable Use Policy (AUP)** and a **Data Processing Agreement (DPA)** — in under 30 minutes.

---

## What does it do?

Most companies know they need an AI policy. Almost none have one, because writing one from scratch is slow, inconsistent, and easy to get wrong. This tool fixes that.

A consultant walks through **6 chapters of guided questions** with a client, the app builds the document live in a side panel, and at the end you export a fully formatted Word or PDF document — branded, clause-accurate, and ready to send.

---

## How it works

```
┌─────────────────────────────────────────────────────────────┐
│                        3-STEP FLOW                          │
│                                                             │
│   1. BRIEF          2. INTERVIEW          3. EXPORT         │
│   ─────────         ───────────          ────────           │
│   Enter client  →   Answer 6 chapters →  Download          │
│   details           of questions         AUP + DPA          │
│                                          as Word or PDF      │
└─────────────────────────────────────────────────────────────┘
```

### Step 1 — Consultant Brief
Enter the client's name, industry, jurisdiction (UK, EU, US, etc.), and contact details before the session starts.

### Step 2 — 6-Chapter Interview Wizard
Walk through structured questions across these topics:

| Chapter | Topic | What it covers |
|---------|-------|----------------|
| 1 | AI Vision | Which platforms, what purposes, effective date |
| 2 | Data & Security | Data classification, sensitive data types, auth methods |
| 3 | Use Cases & Risk | High-risk scenarios, autonomous decisions, human approvals |
| 4 | AI Agents | Whether agents are deployed and what controls apply |
| 5 | Training & Compliance | Mandatory training, pass marks, recertification schedule |
| 6 | Governance | Incident reporting, violation consequences, sign-off requirements |

A **live document preview** updates on the right side of the screen as each question is answered — the client can see the exact clause being written in real time.

### Step 3 — Export
Download the completed documents as:
- 📄 **Word (.docx)** — editable, ready for legal review
- 🖨️ **PDF** — clean, ready to send or print

---

## Who is this for?

| Person | How they use it |
|--------|----------------|
| **AverIQ consultant** | Runs the tool during a client discovery session; exports finished docs at the end |
| **Client stakeholder** | Answers questions in plain language; no legal knowledge required |
| **Legal / compliance team** | Receives the Word export for final review and signature |

---

## Documents it generates

### Acceptable Use Policy (AUP)
Defines what employees **can and cannot do** with AI tools — covering approved platforms, restricted data, human oversight rules, and disciplinary consequences.

### Data Processing Agreement (DPA)
A legal contract between the client and their AI provider(s) — covering data residency, retention, processor obligations, and jurisdiction-specific compliance (GDPR, UK GDPR, etc.).

Both documents auto-populate the client name, jurisdiction-specific clauses, and every policy detail gathered during the interview.

---

## Tech stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite |
| Styling | Tailwind CSS |
| Word export | `docx` library |
| PDF export | `jsPDF` |
| UI components | Headless UI |

Runs entirely in the browser — no server, no database, no data leaves the machine.

---

## Running locally

**Prerequisites:** Node.js 18+

```bash
# Clone the repo
git clone <repo-url>
cd ai-policy-generator

# Install dependencies
npm install

# Start the dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

```bash
# Build for production
npm run build
```

---

## Project structure

```
src/
├── components/
│   ├── ConsultantBrief/   # Step 1 — client intake form
│   ├── Wizard/            # Step 2 — question flow + chapter nav
│   ├── QuestionTypes/     # Reusable input types (chips, toggles, dropdowns)
│   ├── Preview/           # Live document preview panel
│   └── Export/            # Word + PDF export logic
├── engine/
│   ├── questionMap.js     # All 6 chapters of questions + conditional logic
│   ├── clauseLibrary.js   # Policy clause templates
│   ├── aupGenerator.js    # Builds the AUP from answers
│   └── dpaGenerator.js    # Builds the DPA from answers
└── data/
    └── extractedVariables.js
```

---

## Key design decisions

- **No AI involved in generation** — every clause comes from a human-curated library, so output is deterministic, auditable, and legally reviewable.
- **Jurisdiction-aware** — clauses automatically adapt based on whether the client is under UK GDPR, EU GDPR, US law, or other regimes.
- **Conditional questions** — follow-up questions only appear when relevant (e.g. agent controls only show if the client deploys AI agents).
- **Runs offline** — the entire app is client-side; sensitive client data never leaves the browser.

---

## Made by AverIQ

[averiq.ai](https://averiq.ai) · [akshay.dixit@averiq.ai](mailto:akshay.dixit@averiq.ai)
