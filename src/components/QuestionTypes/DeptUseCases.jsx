import { useState } from 'react';

const DEFAULT_USE_CASES = {
  'HR & People Ops': 'Policy Q&A, job description drafting, onboarding documents, performance review templates',
  'Sales': 'Proposal/RFP automation, client intelligence briefs, CRM summarisation, email drafting',
  'IT / Operations': 'Runbook assistant, code review, incident triage, vendor contract analysis',
  'Finance & Accounting': 'Budget narrative drafting, variance analysis, invoice query resolution, financial report summaries',
  'Legal': 'Legal research assistance (advisory only), contract review (first draft), policy Q&A',
  'Marketing': 'Content drafting, campaign research, social media assistance, market analysis',
  'Leadership / Executive': 'Executive briefings, board deck drafting, market intelligence, AI programme reports',
  'Customer Support': 'Response drafting, knowledge base Q&A, ticket summarisation, escalation notes',
  'Engineering': 'Code review assistance, documentation drafting, technical specification review',
  'Operations & Dispatch': 'Job scheduling summaries, supplier communication drafting, process documentation',
  'Executive & Strategy': 'Strategic memo drafting, competitive landscape summaries, meeting briefing preparation',
};

export default function DeptUseCases({ departments = [], value = {}, onChange }) {
  const [editing, setEditing] = useState(null);

  const handleChange = (dept, text) => {
    onChange({ ...value, [dept]: text });
  };

  const getVal = (dept) => value[dept] || DEFAULT_USE_CASES[dept] || '';

  return (
    <div className="space-y-3">
      <div>
        <p className="text-sm font-medium text-slate-700">Department use cases</p>
        <p className="text-xs text-slate-400 mt-1">Click a department to edit its approved use cases. Defaults are pre-filled.</p>
      </div>
      <div className="space-y-2">
        {departments.map(dept => (
          <div key={dept} className="border border-slate-200 rounded-lg overflow-hidden">
            <button
              type="button"
              onClick={() => setEditing(editing === dept ? null : dept)}
              className="w-full flex items-center justify-between px-4 py-3 bg-white hover:bg-slate-50 transition-colors text-left"
            >
              <span className="text-sm font-medium text-slate-700">{dept}</span>
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400 hidden sm:block truncate max-w-48">
                  {getVal(dept).substring(0, 50)}{getVal(dept).length > 50 ? '...' : ''}
                </span>
                <svg
                  className={`w-4 h-4 text-slate-400 transition-transform ${editing === dept ? 'rotate-180' : ''}`}
                  fill="none" stroke="currentColor" viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </button>
            {editing === dept && (
              <div className="border-t border-slate-100 px-4 py-3 bg-slate-50">
                <textarea
                  rows={3}
                  value={getVal(dept)}
                  onChange={e => handleChange(dept, e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                  placeholder="Describe approved use cases for this department..."
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
