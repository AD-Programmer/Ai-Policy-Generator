import { DPA_CLAUSES } from './clauseLibrary.js';
import { format } from 'date-fns';

// ─── VENDOR ADDRESSES ─────────────────────────────────────────────────────────

const VENDOR_INFO = {
  'Claude by Anthropic': {
    name: 'Anthropic PBC',
    address: '548 Market St, PMB 90375, San Francisco, CA 94104',
    email: 'privacy@anthropic.com',
  },
  'ChatGPT (OpenAI)': {
    name: 'OpenAI, LLC',
    address: '3180 18th Street, San Francisco, CA 94110',
    email: 'privacy@openai.com',
  },
  'Microsoft Copilot': {
    name: 'Microsoft Corporation',
    address: 'One Microsoft Way, Redmond, WA 98052',
    email: 'privacyms@microsoft.com',
  },
  'Google Gemini': {
    name: 'Google LLC',
    address: '1600 Amphitheatre Parkway, Mountain View, CA 94043',
    email: 'privacy@google.com',
  },
};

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
  const primaryPlatform = approvedPlatforms[0] || 'Claude by Anthropic';
  const vendorInfo = VENDOR_INFO[primaryPlatform] || {
    name: primaryPlatform,
    address: '[VENDOR ADDRESS]',
    email: '[VENDOR EMAIL]',
  };

  const isEU = ['EU', 'UK', 'EU & UK'].includes(brief.clientJurisdiction);
  const gdprType = brief.clientJurisdiction === 'UK' ? 'UK' : 'UK/EU';
  const gdprArticle = isEU
    ? ` pursuant to Article 28 of the ${gdprType} General Data Protection Regulation (GDPR)`
    : '';

  const applicableLaw = isEU
    ? `${gdprType} GDPR, and any other applicable data protection legislation in ${brief.clientJurisdiction || 'the applicable jurisdiction'}`
    : 'all applicable data protection laws including CCPA and other applicable US state or federal privacy regulations';

  const governingLaw = (() => {
    const j = brief.clientJurisdiction;
    if (j === 'UK') return 'the laws of England and Wales';
    if (j === 'EU') return 'the laws of the applicable EU Member State';
    if (j === 'EU & UK') return 'the laws of England and Wales';
    if (j === 'US') return 'the laws of the State of California';
    if (j === 'India') return 'the laws of India';
    if (j === 'Australia') return 'the laws of New South Wales, Australia';
    return 'the laws of the applicable jurisdiction';
  })();

  const breachWindow = isEU ? '72 hours' : 'without undue delay';

  const logRetention = answers.logRetentionMonths || '12 months';

  const sensitiveDataTypes = answers.sensitiveDataTypes || [];
  const personalDataCategories = [
    '- Employee names, job titles, and work contact information',
    '- Internal operational and business data containing incidental personal references',
  ];
  if (sensitiveDataTypes.includes('Customer PII')) {
    personalDataCategories.push('- Customer names, contact details, and business information');
  }
  if (sensitiveDataTypes.includes('Health / Medical Data')) {
    personalDataCategories.push('- Health or medical information (subject to strictest controls)');
  }
  if (sensitiveDataTypes.includes('Financial Records') || sensitiveDataTypes.includes('Payment Card Data')) {
    personalDataCategories.push('- Financial and payment data (subject to restricted data tier controls)');
  }
  if (sensitiveDataTypes.includes('Employee Data')) {
    personalDataCategories.push('- HR and employee records');
  }

  const authMethod = answers.authMethod || 'SSO + MFA';
  const identityPlatform = answers.identityPlatform || 'enterprise identity provider';
  const vaultSolution = answers.requiresVault
    ? (answers.vaultSolution || 'approved secrets vault')
    : 'N/A';
  const keyRotationDays = answers.keyRotationDays || '90 days';

  return {
    CLIENT_NAME: brief.clientName || '[CLIENT NAME]',
    CLIENT_NAME_UPPER: (brief.clientName || '[CLIENT NAME]').toUpperCase(),
    CLIENT_ADDRESS: brief.clientAddress || '[CLIENT ADDRESS]',
    CLIENT_CONTACT_NAME: brief.clientContactName || '[CONTACT NAME]',
    CLIENT_CONTACT_EMAIL: brief.clientContactEmail || '[CONTACT EMAIL]',
    VENDOR_NAME: vendorInfo.name,
    VENDOR_NAME_UPPER: vendorInfo.name.toUpperCase(),
    VENDOR_ADDRESS: vendorInfo.address,
    VENDOR_EMAIL: vendorInfo.email,
    EFFECTIVE_DATE: effectiveDate,
    POLICY_VERSION: brief.policyVersion || '1.0',
    GDPR_TYPE: gdprType,
    GDPR_ARTICLE: gdprArticle,
    APPLICABLE_LAW: applicableLaw,
    GOVERNING_LAW: governingLaw,
    BREACH_NOTIFICATION_WINDOW: breachWindow,
    LOG_RETENTION: logRetention,
    PERSONAL_DATA_CATEGORIES: personalDataCategories.join('\n'),
    AUTH_METHOD: authMethod,
    IDENTITY_PLATFORM: identityPlatform,
    VAULT_SOLUTION: vaultSolution,
    KEY_ROTATION_DAYS: keyRotationDays,
  };
}

// ─── MAIN DPA GENERATOR ───────────────────────────────────────────────────────

export function generateDPA(answers, brief) {
  const vars = buildVars(answers, brief);
  const isEU = ['EU', 'UK', 'EU & UK'].includes(brief.clientJurisdiction);

  const sections = [];

  // GDPR Article 28 preamble (if EU/UK)
  if (isEU) {
    sections.push({
      title: 'GDPR Article 28 Compliance',
      content: fillPlaceholders(DPA_CLAUSES.gdprArticle28.text, vars),
    });
  }

  // 1. Parties
  sections.push({
    title: 'Parties',
    content: fillPlaceholders(DPA_CLAUSES.parties.text, vars),
  });

  // 2. Definitions
  sections.push({
    title: 'Definitions',
    content: fillPlaceholders(DPA_CLAUSES.definitions.text, vars),
  });

  // 3. Scope and Purpose
  sections.push({
    title: 'Scope and Purpose of Data Processing',
    content: fillPlaceholders(DPA_CLAUSES.scopeOfProcessing.text, vars),
  });

  // 4. Processor Obligations
  sections.push({
    title: 'Obligations of the Processor',
    content: fillPlaceholders(DPA_CLAUSES.processorObligations.text, vars),
  });

  // 5. Sub-processors (if third parties)
  if (answers.thirdPartyAccess === true) {
    sections.push({
      title: 'Sub-processors',
      content: fillPlaceholders(DPA_CLAUSES.subProcessors.text, vars),
    });
  }

  // 6. Data Subject Rights and Deletion
  sections.push({
    title: 'Data Subject Rights and Data Deletion',
    content: fillPlaceholders(DPA_CLAUSES.dataSubjectRights.text, vars),
  });

  // 7. Security Measures (Controller's obligations)
  sections.push({
    title: 'Security Measures',
    content: fillPlaceholders(DPA_CLAUSES.securityMeasures.text, vars),
  });

  // 8. Security Incident Notification
  sections.push({
    title: 'Security Incident Notification',
    content: fillPlaceholders(DPA_CLAUSES.securityIncidentNotification.text, vars),
  });

  // 9. Data Retention
  sections.push({
    title: 'Data Retention and Deletion',
    content: fillPlaceholders(DPA_CLAUSES.dataRetention.text, vars),
  });

  // 10. International Data Transfers (EU/UK only)
  if (isEU) {
    sections.push({
      title: 'International Data Transfers',
      content: fillPlaceholders(DPA_CLAUSES.dataTransfers.text, vars),
    });
  }

  // 11. Breach Notification
  sections.push({
    title: 'Breach Notification',
    content: fillPlaceholders(DPA_CLAUSES.breachNotification.text, vars),
  });

  // 12. Audit Rights
  sections.push({
    title: 'Audit Rights',
    content: fillPlaceholders(DPA_CLAUSES.auditRights.text, vars),
  });

  // 13. Term and Termination
  sections.push({
    title: 'Term and Termination',
    content: fillPlaceholders(DPA_CLAUSES.termAndTermination.text, vars),
  });

  // 14. Governing Law
  sections.push({
    title: 'Governing Law',
    content: fillPlaceholders(DPA_CLAUSES.governingLaw.text, vars),
  });

  // 15. Signatures
  sections.push({
    title: 'Signatures',
    content: fillPlaceholders(DPA_CLAUSES.dpaSignatures.text, vars),
  });

  return {
    title: `${brief.clientName || 'Enterprise'} — Data Processing Agreement`,
    subtitle: `Between ${brief.clientName || '[CLIENT]'} and ${vars.VENDOR_NAME} | Version ${brief.policyVersion || '1.0'} | Effective: ${vars.EFFECTIVE_DATE}`,
    sections,
    vars,
    brief,
    answers,
  };
}

// ─── PLAIN TEXT PREVIEW ───────────────────────────────────────────────────────

export function generateDPAPreview(answers, brief) {
  const doc = generateDPA(answers, brief);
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
    lines.push('');
  });

  return lines.join('\n');
}
