// All 6 chapters of questions with conditional logic.
// Each question has: id, chapter, label, hint, type, options, condition, required.

export const QUESTIONS = [

  // ─── CHAPTER 1: AI VISION ────────────────────────────────────────────────

  {
    id: 'aiPurposes',
    chapter: 1,
    label: 'What is the primary purpose of deploying AI in your organization?',
    hint: 'Select all that apply.',
    type: 'chipSelect',
    multi: true,
    options: [
      'Productivity & Automation',
      'Customer Support',
      'Data Analysis',
      'Content Generation',
      'Code Assistance',
      'Research',
      'HR Operations',
      'Sales & Marketing',
      'Financial Analysis',
      'Legal & Compliance',
    ],
    condition: null,
    required: true,
  },
  {
    id: 'approvedPlatforms',
    chapter: 1,
    label: 'Which AI platform(s) are you approving for enterprise use?',
    hint: 'Select all that your organization will officially approve.',
    type: 'chipSelect',
    multi: true,
    options: [
      'Claude by Anthropic',
      'ChatGPT (OpenAI)',
      'Microsoft Copilot',
      'Google Gemini',
      'Custom / Internal Model',
    ],
    allowCustom: true,
    condition: null,
    required: true,
  },
  {
    id: 'primaryPlatform',
    chapter: 1,
    label: 'Is there a single primary approved AI platform?',
    hint: 'If yes, the policy will designate it as the primary platform.',
    type: 'toggle',
    condition: (a) => a.approvedPlatforms && a.approvedPlatforms.length > 1,
    required: false,
  },
  {
    id: 'effectiveDate',
    chapter: 1,
    label: 'What is the effective date for this policy?',
    hint: 'The date the policy becomes active.',
    type: 'date',
    condition: null,
    required: true,
  },

  // ─── CHAPTER 2: PEOPLE & TEAMS ──────────────────────────────────────────

  {
    id: 'departments',
    chapter: 2,
    label: 'Which departments will have access to AI tools?',
    hint: 'Select all departments that will use approved AI platforms.',
    type: 'chipSelect',
    multi: true,
    options: [
      'HR & People Ops',
      'Sales',
      'IT / Operations',
      'Finance & Accounting',
      'Legal',
      'Marketing',
      'Leadership / Executive',
      'Customer Support',
      'Engineering',
      'Operations & Dispatch',
      'Executive & Strategy',
    ],
    allowCustom: true,
    condition: null,
    required: true,
  },
  {
    id: 'deptDifferentiation',
    chapter: 2,
    label: 'Do different departments need different levels of access?',
    hint: 'If yes, you can define approved use cases per department. This creates a role-based access table in the policy.',
    type: 'toggle',
    condition: null,
    required: true,
  },
  {
    id: 'deptUseCases',
    chapter: 2,
    label: 'For each department — what are their approved use cases?',
    hint: 'Define permitted AI activities per department.',
    type: 'deptUseCases',
    condition: (a) => a.deptDifferentiation === true,
    required: false,
  },
  {
    id: 'governanceOwner',
    chapter: 2,
    label: 'Who is responsible for AI governance in your organization?',
    hint: 'This person or team will be referenced in security and incident sections.',
    type: 'dropdown',
    options: [
      'CISO',
      'CTO',
      'DPO (Data Protection Officer)',
      'IT Security Team',
      'Dedicated AI Committee',
      'AI Centre of Excellence (AI COE)',
      'Not yet defined',
    ],
    condition: null,
    required: true,
  },
  {
    id: 'thirdPartyAccess',
    chapter: 2,
    label: 'Will contractors and third parties also use the AI platform?',
    hint: 'If yes, the policy will include third-party access obligations.',
    type: 'toggle',
    condition: null,
    required: true,
  },

  // ─── CHAPTER 3: DATA ─────────────────────────────────────────────────────

  {
    id: 'dataClassificationTiers',
    chapter: 3,
    label: 'How many data classification tiers does your organization use?',
    hint: '4-tier is most common for enterprise. 2-tier is simpler (Public / Restricted).',
    type: 'dropdown',
    options: ['2', '3', '4'],
    condition: null,
    required: true,
  },
  {
    id: 'sensitiveDataTypes',
    chapter: 3,
    label: 'What types of sensitive data does your organization handle?',
    hint: 'Select all categories that exist in your business.',
    type: 'chipSelect',
    multi: true,
    options: [
      'Customer PII',
      'Employee Data',
      'Financial Records',
      'Health / Medical Data',
      'Intellectual Property',
      'Trade Secrets',
      'Payment Card Data',
      'Legal Documents',
      'Government / Regulated Data',
      'Biometric Data',
    ],
    condition: null,
    required: true,
  },
  {
    id: 'customerPII',
    chapter: 3,
    label: 'Is customer PII processed or stored in your systems?',
    hint: 'This triggers specific prohibitions around PII in AI prompts.',
    type: 'toggle',
    condition: null,
    required: true,
  },
  {
    id: 'specialCategoryData',
    chapter: 3,
    label: 'Do you handle health data, financial data, or government-regulated data?',
    hint: 'These categories require the most restrictive controls.',
    type: 'chipSelect',
    multi: true,
    options: [
      'Health / Medical Data',
      'Financial / Payment Data',
      'Government / Regulated Data',
      'None of the above',
    ],
    condition: null,
    required: true,
  },
  {
    id: 'restrictedDataAccess',
    chapter: 3,
    label: 'Should AI have access to Restricted / Highly Sensitive data at all?',
    hint: 'Selecting "No" adds a blanket prohibition. "Yes" adds a governance approval process.',
    type: 'toggle',
    condition: null,
    required: true,
  },
  {
    id: 'restrictedDataApprovers',
    chapter: 3,
    label: 'Who must approve access to restricted data?',
    hint: 'These roles will be named in the policy as required approvers.',
    type: 'chipSelect',
    multi: true,
    options: [
      'CISO',
      'DPO',
      'Legal Team',
      'Compliance Officer',
      'Board Approval',
      'Case-by-case Manager Approval',
    ],
    condition: (a) => a.restrictedDataAccess === true,
    required: false,
  },

  // ─── CHAPTER 4: SECURITY ─────────────────────────────────────────────────

  {
    id: 'authMethod',
    chapter: 4,
    label: 'What authentication method does your organization use?',
    hint: 'This will be specified in the security guardrails section.',
    type: 'dropdown',
    options: [
      'SSO + MFA',
      'MFA only',
      'Enterprise SSO (SAML/OIDC)',
      'Username + Password',
      'Not yet defined',
    ],
    condition: null,
    required: true,
  },
  {
    id: 'identityPlatform',
    chapter: 4,
    label: 'Do you use a cloud platform for identity management?',
    hint: 'Referenced in access control and vendor assurance sections.',
    type: 'dropdown',
    options: [
      'Microsoft Azure AD / Entra ID',
      'Google Workspace',
      'Okta',
      'AWS IAM',
      'Other',
      'None',
    ],
    condition: null,
    required: true,
  },
  {
    id: 'logRetentionMonths',
    chapter: 4,
    label: 'How long should AI interaction logs be retained?',
    hint: 'Standard is 12 months. Financial/regulated industries often require 24–36 months.',
    type: 'dropdown',
    options: ['6 months', '12 months', '24 months', '36 months'],
    condition: null,
    required: true,
  },
  {
    id: 'keyRotationDays',
    chapter: 4,
    label: 'How frequently should API keys / credentials be rotated?',
    hint: 'AverIQ standard is 90 days. High-security environments use 30–60 days.',
    type: 'dropdown',
    options: ['30 days', '60 days', '90 days', '180 days'],
    condition: null,
    required: true,
  },
  {
    id: 'requiresVault',
    chapter: 4,
    label: 'Do you require a secrets vault for credential storage?',
    hint: 'Best practice is yes. Vaults prevent API keys from being hardcoded.',
    type: 'toggle',
    condition: null,
    required: true,
  },
  {
    id: 'vaultSolution',
    chapter: 4,
    label: 'Which vault solution do you use?',
    hint: 'This will be referenced in the API key management section.',
    type: 'dropdown',
    options: [
      'Azure Key Vault',
      'AWS Secrets Manager',
      'HashiCorp Vault',
      'Google Cloud Secret Manager',
      'Other',
    ],
    condition: (a) => a.requiresVault === true,
    required: false,
  },

  // ─── CHAPTER 5: RULES & BOUNDARIES ──────────────────────────────────────

  {
    id: 'highRiskUseCases',
    chapter: 5,
    label: 'Which of these are HIGH-RISK use cases for your organization?',
    hint: 'These will require manager approval + IT Security sign-off before AI can be used.',
    type: 'chipSelect',
    multi: true,
    options: [
      'Legal advice generation',
      'HR employment decisions (hiring, performance, termination)',
      'Financial investment decisions',
      'Medical recommendations',
      'Cybersecurity response automation',
      'Regulatory compliance determinations',
      'Production infrastructure changes',
      'Customer eligibility determinations',
      'Any use of Tier 4 / Restricted data',
    ],
    condition: null,
    required: true,
  },
  {
    id: 'aiAutonomousDecisions',
    chapter: 5,
    label: 'Should AI ever make final autonomous decisions without human review?',
    hint: 'Best practice and all source documents say No. This will be locked in the policy.',
    type: 'toggle',
    condition: null,
    required: true,
  },
  {
    id: 'humanApprovalRequired',
    chapter: 5,
    label: 'Which actions require explicit human approval before AI executes them?',
    hint: 'These will be listed as mandatory human-in-the-loop checkpoints.',
    type: 'chipSelect',
    multi: true,
    options: [
      'Deleting data',
      'Sending external communications',
      'Executing payments',
      'Signing agreements',
      'Publishing information',
      'Modifying production systems',
      'Terminating accounts',
      'Sharing sensitive data',
      'Changing security settings',
    ],
    condition: null,
    required: true,
  },
  {
    id: 'deployAgents',
    chapter: 5,
    label: 'Will you deploy autonomous AI agents (not just chat)?',
    hint: 'Agents can take multi-step actions on your behalf. This triggers an Agent Controls section.',
    type: 'toggle',
    condition: null,
    required: true,
  },
  {
    id: 'agentControls',
    chapter: 5,
    label: 'What governance controls are required for agents?',
    hint: 'Select all controls that must apply to any AI agent deployment.',
    type: 'chipSelect',
    multi: true,
    options: [
      'Human approval checkpoints at all decision gates',
      'Defined and documented scope of authority',
      'Complete activity logging and action traceability',
      'Emergency shutdown capability accessible to IT Security',
      'Security monitoring active throughout agent operation',
      'Scope limitation per session',
    ],
    condition: (a) => a.deployAgents === true,
    required: false,
  },

  // ─── CHAPTER 6: GOVERNANCE ───────────────────────────────────────────────

  {
    id: 'mandatoryTraining',
    chapter: 6,
    label: 'Is mandatory AI training required before first access?',
    hint: 'Recommended. All source documents require training before platform access.',
    type: 'toggle',
    condition: null,
    required: true,
  },
  {
    id: 'trainingDuration',
    chapter: 6,
    label: 'How long is the initial training?',
    hint: 'AverIQ standard is 30 minutes.',
    type: 'dropdown',
    options: ['15 minutes', '30 minutes', '45 minutes', '60 minutes'],
    condition: (a) => a.mandatoryTraining === true,
    required: false,
  },
  {
    id: 'trainingPassMark',
    chapter: 6,
    label: 'What is the minimum pass mark for training?',
    hint: 'AverIQ standard is 80%. Higher marks = stronger governance.',
    type: 'dropdown',
    options: ['70%', '80%', '85%', '90%'],
    condition: (a) => a.mandatoryTraining === true,
    required: false,
  },
  {
    id: 'annualRecertification',
    chapter: 6,
    label: 'Is annual re-certification required?',
    hint: 'Required to maintain platform access. Aligned with AverIQ standard.',
    type: 'toggle',
    condition: (a) => a.mandatoryTraining === true,
    required: false,
  },
  {
    id: 'incidentReportingTo',
    chapter: 6,
    label: 'Who should AI security incidents be reported to?',
    hint: 'Select all roles that should receive incident notifications.',
    type: 'chipSelect',
    multi: true,
    options: [
      'IT Security Team',
      'CISO',
      'DPO (Data Protection Officer)',
      'Legal',
      'Compliance Officer',
      'Line Manager',
    ],
    condition: null,
    required: true,
  },
  {
    id: 'incidentEmail',
    chapter: 6,
    label: 'What is the escalation email / contact for AI incidents?',
    hint: 'e.g. it-security@yourcompany.com — will appear in the policy.',
    type: 'text',
    placeholder: 'it-security@yourcompany.com',
    condition: null,
    required: true,
  },
  {
    id: 'violationConsequences',
    chapter: 6,
    label: 'What are the consequences for policy violations?',
    hint: 'Select all consequences that may apply.',
    type: 'chipSelect',
    multi: true,
    options: [
      'Formal warning',
      'Suspension of AI access',
      'Mandatory retraining',
      'Disciplinary action',
      'Contract termination',
      'Legal action',
      'Regulatory reporting',
    ],
    condition: null,
    required: true,
  },
  {
    id: 'requiresSignOff',
    chapter: 6,
    label: 'Does this policy require employee sign-off?',
    hint: 'If yes, a sign-off page is added at the end of the AUP.',
    type: 'toggle',
    condition: null,
    required: true,
  },
];

// ─── CHAPTER METADATA ─────────────────────────────────────────────────────────

export const CHAPTERS = [
  {
    number: 1,
    title: 'AI Vision',
    subtitle: 'Why and how you use AI',
    icon: '🎯',
  },
  {
    number: 2,
    title: 'People & Teams',
    subtitle: 'Who uses AI and what they can do',
    icon: '👥',
  },
  {
    number: 3,
    title: 'Data',
    subtitle: 'How data is classified and protected',
    icon: '🗄️',
  },
  {
    number: 4,
    title: 'Security',
    subtitle: 'Technical security requirements',
    icon: '🔒',
  },
  {
    number: 5,
    title: 'Rules & Boundaries',
    subtitle: 'What AI can and cannot do',
    icon: '⚖️',
  },
  {
    number: 6,
    title: 'Governance',
    subtitle: 'Training, incidents, and enforcement',
    icon: '🏛️',
  },
];

// Get questions for a chapter, filtered by conditions against current answers
export function getChapterQuestions(chapterNum, answers) {
  return QUESTIONS.filter(q => {
    if (q.chapter !== chapterNum) return false;
    if (q.condition && !q.condition(answers)) return false;
    return true;
  });
}

// Get all visible questions across all chapters
export function getAllVisibleQuestions(answers) {
  return QUESTIONS.filter(q => {
    if (q.condition && !q.condition(answers)) return false;
    return true;
  });
}

// Count visible questions in a chapter
export function chapterProgress(chapterNum, answers) {
  const qs = getChapterQuestions(chapterNum, answers);
  const answered = qs.filter(q => {
    const val = answers[q.id];
    if (val === undefined || val === null || val === '') return false;
    if (Array.isArray(val) && val.length === 0) return false;
    return true;
  });
  return { total: qs.length, answered: answered.length };
}
