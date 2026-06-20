import { AUP_CLAUSES } from './clauseLibrary.js';
import { DATA_TIERS } from '../data/extractedVariables.js';
import { format } from 'date-fns';

// ─── HELPERS ──────────────────────────────────────────────────────────────────

function fillPlaceholders(text, vars) {
  return text.replace(/\{\{([A-Z0-9_]+)\}\}/g, (_, key) => {
    return vars[key] !== undefined ? vars[key] : `[${key}]`;
  });
}

function buildVars(answers, brief) {
  const effectiveDate = answers.effectiveDate
    ? format(new Date(answers.effectiveDate), 'dd MMMM yyyy')
    : '[EFFECTIVE DATE]';

  const approvedPlatforms = answers.approvedPlatforms || [];
  const isAnthropic = approvedPlatforms.includes('Claude by Anthropic');
  const otherPlatforms = approvedPlatforms.filter(p => p !== 'Claude by Anthropic');
  const otherPlatformsSuffix = otherPlatforms.length > 0
    ? ` (alongside ${otherPlatforms.join(', ')})`
    : '';

  const platformClause = isAnthropic
    ? `. It has been updated to reflect the deployment of Claude by Anthropic as ${brief.clientName || '{{CLIENT_NAME}}'}'s primary approved enterprise AI platform`
    : '';

  const approvedPlatformsList = approvedPlatforms
    .map(p => `- ${p}`)
    .join('\n');

  const governanceOwner = answers.governanceOwner || 'IT Security Team';
  const securityTeam = ['CISO', 'CTO'].includes(governanceOwner) ? governanceOwner : 'IT Security';

  const logRetention = answers.logRetentionMonths || '12 months';
  const keyRotationDays = (answers.keyRotationDays || '90 days').replace(' days', '');
  const vaultSolution = answers.requiresVault
    ? (answers.vaultSolution || 'approved secrets vault')
    : 'approved secrets vault';

  const authMethod = answers.authMethod || 'SSO + MFA';

  const incidentContacts = (answers.incidentReportingTo || []).join(', ');
  const incidentEmail = answers.incidentEmail || '[INCIDENT EMAIL]';
  const incidentContact = incidentContacts
    ? `${incidentContacts} (${incidentEmail})`
    : incidentEmail;

  const violationConsequences = (answers.violationConsequences || [])
    .map(v => `- ${v}`)
    .join('\n');

  const departments = answers.departments || [];
  const departmentsList = departments.join(', ');

  const highRiskList = (answers.highRiskUseCases || [])
    .map(h => `- ${h}`)
    .join('\n');

  const agentControlsList = (answers.agentControls || [
    'Human approval checkpoints at all decision gates',
    'Defined and documented scope of authority',
    'Complete activity logging and action traceability',
    'Emergency shutdown capability accessible to IT Security',
    'Security monitoring active throughout agent operation',
  ]).map(c => `- ${c}`).join('\n');

  const restrictedDataApprovers = (answers.restrictedDataApprovers || []).join(', ') || 'Legal, Compliance, Security, and Data Protection';

  const trainingDuration = (answers.trainingDuration || '30 minutes').replace(' minutes', '');
  const trainingPassMark = (answers.trainingPassMark || '80%').replace('%', '');

  const gdprType = brief.clientJurisdiction === 'UK' ? 'UK' : 'UK/EU';

  return {
    CLIENT_NAME: brief.clientName || '[CLIENT NAME]',
    CLIENT_NAME_UPPER: (brief.clientName || '[CLIENT NAME]').toUpperCase(),
    CLIENT_ADDRESS: brief.clientAddress || '[CLIENT ADDRESS]',
    CLIENT_CONTACT_NAME: brief.clientContactName || '[CONTACT NAME]',
    CLIENT_CONTACT_EMAIL: brief.clientContactEmail || '[CONTACT EMAIL]',
    EFFECTIVE_DATE: effectiveDate,
    POLICY_VERSION: brief.policyVersion || '1.0',
    SECURITY_TEAM: securityTeam,
    PLATFORM_CLAUSE: platformClause,
    APPROVED_PLATFORMS_LIST: approvedPlatformsList,
    OTHER_PLATFORMS_SUFFIX: otherPlatformsSuffix,
    LOG_RETENTION: logRetention,
    KEY_ROTATION_DAYS: keyRotationDays,
    VAULT_SOLUTION: vaultSolution,
    AUTH_METHOD: authMethod,
    IDENTITY_PLATFORM: answers.identityPlatform || 'enterprise identity provider',
    INCIDENT_CONTACT: incidentContact,
    VIOLATION_CONSEQUENCES: violationConsequences || '- Formal disciplinary action\n- Contract termination\n- Legal action where applicable',
    DEPARTMENTS_LIST: departmentsList,
    HIGH_RISK_LIST: highRiskList || '- Legal advice generation\n- Financial investment decisions\n- HR employment decisions',
    AGENT_CONTROLS_LIST: agentControlsList,
    RESTRICTED_DATA_APPROVERS: restrictedDataApprovers,
    TRAINING_DURATION: trainingDuration,
    TRAINING_PASS_MARK: trainingPassMark,
    GDPR_TYPE: gdprType,
  };
}

// ─── DATA CLASSIFICATION TABLE ───────────────────────────────────────────────

function buildDataClassificationTable(answers, vars) {
  const tierCount = parseInt(answers.dataClassificationTiers || '4');
  const tiers = DATA_TIERS[tierCount] || DATA_TIERS[4];

  const header = `| Classification Tier | Examples | AI Access | Additional Controls |\n|---|---|---|---|`;
  const rows = tiers.map(t =>
    `| **${t.tier}** | ${t.examples} | ${t.access} | ${t.controls} |`
  );
  return [header, ...rows].join('\n');
}

// ─── DEPARTMENT TABLE ─────────────────────────────────────────────────────────

function buildDepartmentTable(answers) {
  const departments = answers.departments || [];
  const deptUseCases = answers.deptUseCases || {};

  const defaultUseCases = {
    'HR & People Ops': 'Policy Q&A, job description drafting, onboarding documents, performance review templates',
    'Sales': 'Proposal/RFP automation, client intelligence briefs, CRM summarisation, email drafting',
    'IT / Operations': 'Runbook assistant, code review, incident triage, vendor contract analysis',
    'Finance & Accounting': 'Budget narrative drafting, variance analysis commentary, invoice query resolution, financial report summaries',
    'Legal': 'Legal research assistance (advisory only), contract review (first draft), policy Q&A',
    'Marketing': 'Content drafting, campaign research, social media assistance, market analysis',
    'Leadership / Executive': 'Executive briefings, board deck drafting, market intelligence, AI programme reports',
    'Customer Support': 'Response drafting, knowledge base Q&A, ticket summarisation, escalation notes',
    'Engineering': 'Code review assistance, documentation drafting, technical specification review',
    'Operations & Dispatch': 'Job scheduling summaries, supplier communication drafting, process documentation, SOP updates',
    'Executive & Strategy': 'Strategic memo drafting, competitive landscape summaries, meeting briefing preparation',
  };

  const header = `| Department | Approved Use Cases |\n|---|---|`;
  const rows = departments.map(dept => {
    const useCases = deptUseCases[dept] || defaultUseCases[dept] || 'General AI assistance within approved data tiers';
    return `| **${dept}** | ${useCases} |`;
  });
  return [header, ...rows].join('\n');
}

// ─── SECTION NUMBER TRACKER ───────────────────────────────────────────────────

let sectionNum = 0;
function nextSection() {
  sectionNum++;
  return sectionNum;
}

// ─── MAIN AUP GENERATOR ──────────────────────────────────────────────────────

export function generateAUP(answers, brief) {
  sectionNum = 0;
  const vars = buildVars(answers, brief);

  const restrictedDataClause = answers.restrictedDataAccess === false
    ? fillPlaceholders(AUP_CLAUSES.restrictedDataProhibited.text, vars)
    : fillPlaceholders(AUP_CLAUSES.restrictedDataGovernance.text, vars);

  const dataClassTable = buildDataClassificationTable(answers, vars);
  const deptTable = buildDepartmentTable(answers);

  const allVars = {
    ...vars,
    RESTRICTED_DATA_CLAUSE: restrictedDataClause,
    DATA_CLASSIFICATION_TABLE: dataClassTable,
    DEPARTMENT_TABLE: deptTable,
  };

  const sections = [];

  // 1. Policy Statement
  sections.push({
    title: 'Policy Statement',
    content: fillPlaceholders(AUP_CLAUSES.policyStatement.text, allVars),
  });

  // 2. Purpose
  sections.push({
    title: 'Purpose',
    content: fillPlaceholders(AUP_CLAUSES.purpose.text, allVars),
  });

  // 3. Guiding Principles
  sections.push({
    title: 'Guiding Principles',
    content: fillPlaceholders(AUP_CLAUSES.guidingPrinciples.text, allVars),
  });

  // 4. Core AI Operating Rules
  sections.push({
    title: 'Core AI Operating Rules',
    content: fillPlaceholders(AUP_CLAUSES.coreOperatingRules.text, allVars),
  });

  // 5. Approved Platform(s)
  const isAnthropic = (answers.approvedPlatforms || []).includes('Claude by Anthropic');
  if (isAnthropic) {
    sections.push({
      title: 'Approved AI Platform — Claude by Anthropic',
      content: fillPlaceholders(AUP_CLAUSES.approvedPlatformAnthropic.text, allVars),
    });
    sections.push({
      title: '5.1 Anthropic Vendor Assurance',
      content: null,
      table: AUP_CLAUSES.anthropicVendorAssurance.tableRows.map(([k, v]) => [k, fillPlaceholders(v, allVars)]),
    });
    sections.push({
      title: '5.2 API Key & Credential Management',
      content: fillPlaceholders(AUP_CLAUSES.apiKeyManagement.text, allVars),
    });
  } else {
    sections.push({
      title: 'Approved AI Platform(s)',
      content: fillPlaceholders(AUP_CLAUSES.approvedPlatformGeneric.text, allVars),
    });
  }

  // 6. Department Access
  if (answers.deptDifferentiation === true) {
    sections.push({
      title: 'Department-Level Access & Approved Use Cases',
      content: fillPlaceholders(AUP_CLAUSES.departmentAccess.text, allVars),
    });
  } else {
    sections.push({
      title: 'Access & Approved Use Cases',
      content: fillPlaceholders(AUP_CLAUSES.noDepartmentDifferentiation.text, allVars),
    });
  }

  // 6.1 Third-party clause
  if (answers.thirdPartyAccess === true) {
    sections.push({
      title: 'Third-Party & Contractor Access',
      content: fillPlaceholders(AUP_CLAUSES.thirdPartyClause.text, allVars),
    });
  }

  // 7. Enterprise AI Dos
  sections.push({
    title: 'Enterprise AI Dos',
    content: fillPlaceholders(AUP_CLAUSES.enterpriseDos.text, allVars),
  });

  // 8. Enterprise AI Don'ts
  sections.push({
    title: "Enterprise AI Don'ts",
    content: fillPlaceholders(AUP_CLAUSES.enterpriseDonts.text, allVars),
  });

  // 9. Data Classification
  sections.push({
    title: 'Data Classification Requirements',
    content: fillPlaceholders(AUP_CLAUSES.dataClassification.text, allVars),
  });

  // 10. Security Guardrails
  sections.push({
    title: 'Security Guardrails',
    content: fillPlaceholders(AUP_CLAUSES.securityGuardrails.text, allVars),
  });

  // 11. Autonomous Agent Controls
  if (answers.deployAgents === true) {
    sections.push({
      title: 'Autonomous Agent Controls',
      content: fillPlaceholders(AUP_CLAUSES.autonomousAgentControls.text, allVars),
    });
  } else {
    sections.push({
      title: 'Autonomous Agent Controls',
      content: fillPlaceholders(AUP_CLAUSES.noAutonomousAgents.text, allVars),
    });
  }

  // 12. High-Risk Use Cases
  sections.push({
    title: 'High-Risk Use Cases',
    content: fillPlaceholders(AUP_CLAUSES.highRiskUseCases.text, allVars),
  });

  // 13. Communication Standards
  sections.push({
    title: 'Communication Standards for AI Systems',
    content: fillPlaceholders(AUP_CLAUSES.communicationStandards.text, allVars),
  });

  // 14. Training Requirements
  if (answers.mandatoryTraining === true) {
    sections.push({
      title: 'Training Requirements',
      content: fillPlaceholders(AUP_CLAUSES.trainingRequirements.text, allVars),
    });
  } else {
    sections.push({
      title: 'Training Requirements',
      content: fillPlaceholders(AUP_CLAUSES.noTrainingRequirements.text, allVars),
    });
  }

  // 15. Incident Reporting
  sections.push({
    title: 'Incident Reporting',
    content: fillPlaceholders(AUP_CLAUSES.incidentReporting.text, allVars),
  });

  // 16. Monitoring & Enforcement
  sections.push({
    title: 'Monitoring and Enforcement',
    content: fillPlaceholders(AUP_CLAUSES.monitoringEnforcement.text, allVars),
  });

  // GDPR clause (if applicable)
  if (['EU', 'UK', 'EU & UK'].includes(brief.clientJurisdiction)) {
    sections.push({
      title: 'Data Protection (GDPR)',
      content: fillPlaceholders(AUP_CLAUSES.gdprDataProtection.text, allVars),
    });
  }

  // 17. Employee Sign-Off
  if (answers.requiresSignOff === true) {
    sections.push({
      title: 'Employee Acknowledgment & Sign-Off',
      content: fillPlaceholders(AUP_CLAUSES.employeeSignOff.text, allVars),
    });
  }

  return {
    title: `${brief.clientName || 'Enterprise'} AI Acceptable Use Policy`,
    subtitle: `Version ${brief.policyVersion || '1.0'} | Effective: ${allVars.EFFECTIVE_DATE} | Prepared by ${brief.consultantName || 'AverIQ'}`,
    sections,
    vars: allVars,
    brief,
    answers,
  };
}

// ─── PLAIN TEXT PREVIEW ───────────────────────────────────────────────────────

export function generateAUPPreview(answers, brief) {
  const doc = generateAUP(answers, brief);
  const lines = [
    doc.title.toUpperCase(),
    doc.subtitle,
    '',
    '─'.repeat(60),
    '',
  ];

  doc.sections.forEach((section, i) => {
    lines.push(`${i + 1}. ${section.title}`);
    lines.push('─'.repeat(40));
    if (section.content) {
      lines.push(section.content.replace(/\*\*/g, ''));
    }
    if (section.table) {
      section.table.forEach(([k, v]) => lines.push(`  ${k}: ${v}`));
    }
    lines.push('');
  });

  return lines.join('\n');
}
