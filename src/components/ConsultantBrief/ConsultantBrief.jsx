import { format } from 'date-fns';

const JURISDICTIONS = ['UK', 'EU', 'EU & UK', 'US', 'India', 'Australia', 'Canada', 'Singapore', 'Other'];
const INDUSTRIES = [
  'Technology / SaaS',
  'Financial Services / FinTech',
  'Healthcare / MedTech',
  'Legal Services',
  'Manufacturing',
  'Retail / E-Commerce',
  'Professional Services / Consulting',
  'Government / Public Sector',
  'Education',
  'Construction / Field Services',
  'Energy / Utilities',
  'Other',
];

export default function ConsultantBrief({ brief, onChange, onStart }) {
  const update = (field, val) => onChange({ ...brief, [field]: val });

  const isReady = brief.clientName && brief.clientJurisdiction;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a1a2e] to-[#16213e] flex items-center justify-center p-6">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-600 rounded-2xl mb-4 shadow-lg">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-white tracking-tight">AI Policy Generator</h1>
          <p className="text-slate-400 mt-2 text-base">Consultant Briefing — Complete before the client session</p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 space-y-6">
          <div>
            <h2 className="text-lg font-semibold text-slate-800">Client Details</h2>
            <p className="text-sm text-slate-400 mt-0.5">This information is pre-filled into all generated documents. The client never sees this screen.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Client / Organization Name <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                value={brief.clientName || ''}
                onChange={e => update('clientName', e.target.value)}
                placeholder="e.g. S3S Inc."
                className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Registered Address</label>
              <input
                type="text"
                value={brief.clientAddress || ''}
                onChange={e => update('clientAddress', e.target.value)}
                placeholder="e.g. 123 Business Park, London, EC1A 1BB"
                className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Jurisdiction <span className="text-red-400">*</span>
              </label>
              <select
                value={brief.clientJurisdiction || ''}
                onChange={e => update('clientJurisdiction', e.target.value)}
                className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
              >
                <option value="" disabled>Select jurisdiction...</option>
                {JURISDICTIONS.map(j => <option key={j} value={j}>{j}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Industry / Sector</label>
              <select
                value={brief.clientIndustry || ''}
                onChange={e => update('clientIndustry', e.target.value)}
                className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
              >
                <option value="" disabled>Select industry...</option>
                {INDUSTRIES.map(i => <option key={i} value={i}>{i}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Primary Contact Name</label>
              <input
                type="text"
                value={brief.clientContactName || ''}
                onChange={e => update('clientContactName', e.target.value)}
                placeholder="e.g. Jane Smith"
                className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Contact Email</label>
              <input
                type="email"
                value={brief.clientContactEmail || ''}
                onChange={e => update('clientContactEmail', e.target.value)}
                placeholder="e.g. legal@client.com"
                className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
              />
            </div>
          </div>

          <div className="border-t border-slate-100 pt-5">
            <h2 className="text-base font-semibold text-slate-800 mb-4">Engagement Details</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Your Name / Firm</label>
                <input
                  type="text"
                  value={brief.consultantName || ''}
                  onChange={e => update('consultantName', e.target.value)}
                  placeholder="e.g. AverIQ LLC"
                  className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Policy Version</label>
                <input
                  type="text"
                  value={brief.policyVersion || '1.0'}
                  onChange={e => update('policyVersion', e.target.value)}
                  placeholder="1.0"
                  className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                />
              </div>
            </div>
          </div>

          {brief.clientJurisdiction && ['EU', 'UK', 'EU & UK'].includes(brief.clientJurisdiction) && (
            <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-4">
              <div className="flex items-start gap-3">
                <svg className="w-5 h-5 text-indigo-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <p className="text-sm font-medium text-indigo-800">GDPR jurisdiction detected</p>
                  <p className="text-xs text-indigo-600 mt-0.5">
                    The generated DPA will include Article 28 GDPR clauses, international data transfer provisions, and GDPR-specific breach notification requirements (72-hour window).
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="pt-2">
            <button
              onClick={onStart}
              disabled={!isReady}
              className={`w-full py-3.5 px-6 rounded-xl text-base font-semibold transition-all duration-200 ${
                isReady
                  ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg hover:shadow-indigo-200 hover:-translate-y-0.5'
                  : 'bg-slate-100 text-slate-400 cursor-not-allowed'
              }`}
            >
              Begin Client Session →
            </button>
            {!isReady && (
              <p className="text-xs text-slate-400 text-center mt-2">
                Client name and jurisdiction are required to continue.
              </p>
            )}
          </div>
        </div>

        <p className="text-center text-xs text-slate-500 mt-6">
          Prepared by {brief.consultantName || 'AverIQ'} · {format(new Date(), 'dd MMM yyyy')}
        </p>
      </div>
    </div>
  );
}
