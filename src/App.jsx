import { useState } from 'react';
import { format } from 'date-fns';
import ConsultantBrief from './components/ConsultantBrief/ConsultantBrief.jsx';
import WizardShell from './components/Wizard/WizardShell.jsx';
import ExportScreen from './components/Export/ExportScreen.jsx';
import DocumentPreview from './components/Preview/DocumentPreview.jsx';

const DEFAULT_BRIEF = {
  clientName: '',
  clientAddress: '',
  clientIndustry: '',
  clientJurisdiction: '',
  clientContactName: '',
  clientContactEmail: '',
  consultantName: 'AverIQ',
  policyVersion: '1.0',
  effectiveDate: format(new Date(), 'yyyy-MM-dd'),
};

// Flow: brief → wizard → export
export default function App() {
  const [stage, setStage] = useState('brief');
  const [brief, setBrief] = useState(DEFAULT_BRIEF);
  const [answers, setAnswers] = useState({
    // Pre-fill sensible defaults
    effectiveDate: format(new Date(), 'yyyy-MM-dd'),
    approvedPlatforms: [],
    departments: [],
    deptDifferentiation: false,
    thirdPartyAccess: false,
    dataClassificationTiers: '4',
    sensitiveDataTypes: [],
    customerPII: true,
    specialCategoryData: [],
    restrictedDataAccess: false,
    authMethod: 'SSO + MFA',
    identityPlatform: '',
    logRetentionMonths: '12 months',
    keyRotationDays: '90 days',
    requiresVault: true,
    vaultSolution: '',
    aiPurposes: [],
    highRiskUseCases: [],
    aiAutonomousDecisions: false,
    humanApprovalRequired: [],
    deployAgents: false,
    agentControls: [],
    mandatoryTraining: true,
    trainingDuration: '30 minutes',
    trainingPassMark: '80%',
    annualRecertification: true,
    incidentReportingTo: [],
    incidentEmail: '',
    violationConsequences: [],
    requiresSignOff: true,
    governanceOwner: '',
    deptUseCases: {},
    restrictedDataApprovers: [],
    primaryPlatform: false,
  });
  const [showPreview, setShowPreview] = useState(false);

  const updateAnswer = (id, val) => {
    setAnswers(prev => ({ ...prev, [id]: val }));
  };

  if (stage === 'brief') {
    return (
      <ConsultantBrief
        brief={brief}
        onChange={setBrief}
        onStart={() => setStage('wizard')}
      />
    );
  }

  if (stage === 'export') {
    return (
      <ExportScreen
        answers={answers}
        brief={brief}
        onBack={() => setStage('wizard')}
      />
    );
  }

  // Wizard stage — split view on desktop (wizard + preview)
  return (
    <div className="flex h-screen overflow-hidden">
      {/* Wizard panel */}
      <div className={`flex-1 overflow-y-auto ${showPreview ? 'hidden lg:block lg:w-3/5' : 'w-full'}`}>
        <WizardShell
          answers={answers}
          onChange={updateAnswer}
          onFinish={() => setStage('export')}
          onBack={() => setStage('brief')}
          brief={brief}
        />
      </div>

      {/* Preview toggle button (mobile) */}
      <button
        onClick={() => setShowPreview(v => !v)}
        className="lg:hidden fixed bottom-6 right-6 z-50 bg-indigo-600 text-white px-4 py-3 rounded-2xl shadow-lg flex items-center gap-2 text-sm font-semibold hover:bg-indigo-700 transition-colors"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
        {showPreview ? 'Back to Questions' : 'Preview Document'}
      </button>

      {/* Preview panel */}
      <div className={`w-2/5 border-l border-slate-200 flex-shrink-0 overflow-hidden ${showPreview ? 'block' : 'hidden lg:block'}`}>
        <div className="h-full flex flex-col">
          <div className="flex items-center justify-between px-4 py-3 bg-slate-50 border-b border-slate-200 flex-shrink-0">
            <span className="text-xs font-semibold text-slate-600 uppercase tracking-widest">Live Preview</span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs text-emerald-700 bg-emerald-100 rounded-full font-medium">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
              Auto-updates
            </span>
          </div>
          <div className="flex-1 overflow-hidden">
            <DocumentPreview answers={answers} brief={brief} />
          </div>
        </div>
      </div>
    </div>
  );
}
