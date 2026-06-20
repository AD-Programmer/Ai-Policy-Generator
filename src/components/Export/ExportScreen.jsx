import { useState } from 'react';
import { generateAUP } from '../../engine/aupGenerator.js';
import { generateDPA } from '../../engine/dpaGenerator.js';
import { exportToDocx } from './docxExporter.js';
import { exportToPDF } from './pdfExporter.js';

function StatusBadge({ status }) {
  const styles = {
    idle: 'bg-slate-100 text-slate-500',
    generating: 'bg-yellow-100 text-yellow-700',
    done: 'bg-emerald-100 text-emerald-700',
    error: 'bg-red-100 text-red-700',
  };
  const labels = { idle: 'Ready', generating: 'Generating...', done: 'Downloaded', error: 'Error' };
  return (
    <span className={`inline-flex items-center px-2 py-0.5 text-xs font-medium rounded ${styles[status]}`}>
      {labels[status]}
    </span>
  );
}

export default function ExportScreen({ answers, brief, onBack }) {
  const [statuses, setStatuses] = useState({
    aupDocx: 'idle',
    aupPdf: 'idle',
    dpaDocx: 'idle',
    dpaPdf: 'idle',
  });

  const setStatus = (key, val) => setStatuses(s => ({ ...s, [key]: val }));

  const aupDoc = generateAUP(answers, brief);
  const dpaDoc = generateDPA(answers, brief);

  const clientName = brief.clientName || 'Client';
  const safeClientName = clientName.replace(/[^a-zA-Z0-9]/g, '_');

  const handleExport = async (docType, format) => {
    const key = `${docType}${format === 'docx' ? 'Docx' : 'Pdf'}`;
    setStatus(key, 'generating');
    try {
      const doc = docType === 'aup' ? aupDoc : dpaDoc;
      const filename = `${safeClientName}_${docType.toUpperCase()}_v${brief.policyVersion || '1.0'}`;

      if (format === 'docx') {
        await exportToDocx(doc, filename);
      } else {
        await exportToPDF(doc, filename);
      }
      setStatus(key, 'done');
    } catch (err) {
      console.error(err);
      setStatus(key, 'error');
    }
  };

  const aupSections = aupDoc.sections.length;
  const dpaSections = dpaDoc.sections.length;

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      {/* Header */}
      <header className="bg-[#1a1a2e] text-white px-6 py-4 flex items-center justify-between shadow-md">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="text-slate-400 hover:text-white transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div>
            <p className="text-xs text-slate-400 uppercase tracking-widest font-medium">AI Policy Generator</p>
            <p className="text-sm font-semibold text-white">{clientName} — Export Documents</p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-900/40 text-emerald-400 text-xs font-semibold rounded-full border border-emerald-700/40">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </svg>
          Documents Ready
        </span>
      </header>

      <div className="max-w-3xl mx-auto px-6 py-12 space-y-10">
        {/* Summary */}
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-100 rounded-2xl mb-4">
            <svg className="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-slate-800">Your Documents Are Ready</h1>
          <p className="text-slate-500 mt-2 text-sm">
            Generated for <span className="font-semibold text-slate-700">{clientName}</span> ·{' '}
            Jurisdiction: <span className="font-semibold text-slate-700">{brief.clientJurisdiction || 'N/A'}</span>
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: 'AUP Sections', value: aupSections },
            { label: 'DPA Sections', value: dpaSections },
            { label: 'Jurisdiction', value: brief.clientJurisdiction || 'N/A' },
            { label: 'Version', value: `v${brief.policyVersion || '1.0'}` },
          ].map(stat => (
            <div key={stat.label} className="bg-white border border-slate-100 rounded-xl p-4 text-center shadow-sm">
              <p className="text-2xl font-bold text-indigo-600">{stat.value}</p>
              <p className="text-xs text-slate-400 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* AUP Downloads */}
        <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
          <div className="flex items-start gap-4 mb-6">
            <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-800">Acceptable Use Policy (AUP)</h2>
              <p className="text-xs text-slate-400 mt-0.5">{aupSections} sections · Enterprise AI governance policy</p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              onClick={() => handleExport('aup', 'docx')}
              disabled={statuses.aupDocx === 'generating'}
              className="flex items-center justify-between px-5 py-4 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-all shadow-sm hover:shadow-md group disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <div className="text-left">
                <p className="text-sm font-semibold">Download AUP</p>
                <p className="text-xs text-indigo-200">Word Document (.docx)</p>
              </div>
              <div className="flex items-center gap-2">
                <StatusBadge status={statuses.aupDocx} />
                <svg className="w-5 h-5 group-hover:translate-y-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </div>
            </button>
            <button
              onClick={() => handleExport('aup', 'pdf')}
              disabled={statuses.aupPdf === 'generating'}
              className="flex items-center justify-between px-5 py-4 bg-white border-2 border-indigo-200 text-indigo-700 rounded-xl hover:bg-indigo-50 transition-all group disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <div className="text-left">
                <p className="text-sm font-semibold">Download AUP</p>
                <p className="text-xs text-indigo-400">PDF Document (.pdf)</p>
              </div>
              <div className="flex items-center gap-2">
                <StatusBadge status={statuses.aupPdf} />
                <svg className="w-5 h-5 group-hover:translate-y-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </div>
            </button>
          </div>
        </div>

        {/* DPA Downloads */}
        <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
          <div className="flex items-start gap-4 mb-6">
            <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
              </svg>
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-800">Data Processing Agreement (DPA)</h2>
              <p className="text-xs text-slate-400 mt-0.5">
                {dpaSections} sections ·{' '}
                {['EU', 'UK', 'EU & UK'].includes(brief.clientJurisdiction)
                  ? 'GDPR Article 28 compliant'
                  : 'Data protection framework'}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              onClick={() => handleExport('dpa', 'docx')}
              disabled={statuses.dpaDocx === 'generating'}
              className="flex items-center justify-between px-5 py-4 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-all shadow-sm hover:shadow-md group disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <div className="text-left">
                <p className="text-sm font-semibold">Download DPA</p>
                <p className="text-xs text-emerald-200">Word Document (.docx)</p>
              </div>
              <div className="flex items-center gap-2">
                <StatusBadge status={statuses.dpaDocx} />
                <svg className="w-5 h-5 group-hover:translate-y-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </div>
            </button>
            <button
              onClick={() => handleExport('dpa', 'pdf')}
              disabled={statuses.dpaPdf === 'generating'}
              className="flex items-center justify-between px-5 py-4 bg-white border-2 border-emerald-200 text-emerald-700 rounded-xl hover:bg-emerald-50 transition-all group disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <div className="text-left">
                <p className="text-sm font-semibold">Download DPA</p>
                <p className="text-xs text-emerald-400">PDF Document (.pdf)</p>
              </div>
              <div className="flex items-center gap-2">
                <StatusBadge status={statuses.dpaPdf} />
                <svg className="w-5 h-5 group-hover:translate-y-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </div>
            </button>
          </div>
        </div>

        {/* Footer actions */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={onBack}
            className="px-6 py-3 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors"
          >
            ← Back to Wizard
          </button>
          <button
            onClick={() => {
              const allDone = Object.values(statuses).every(s => s === 'done' || s === 'idle');
              if (window.confirm('Start a new session? This will clear all current answers.')) {
                window.location.reload();
              }
            }}
            className="px-6 py-3 text-sm font-medium text-indigo-600 bg-indigo-50 border border-indigo-200 rounded-xl hover:bg-indigo-100 transition-colors"
          >
            New Client Session
          </button>
        </div>

        <p className="text-center text-xs text-slate-400">
          Documents are generated client-side. No data is sent to any server.
          Prepared by {brief.consultantName || 'AverIQ'}.
        </p>
      </div>
    </div>
  );
}
