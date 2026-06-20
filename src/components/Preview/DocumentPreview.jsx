import { useState, useMemo } from 'react';
import { generateAUP } from '../../engine/aupGenerator.js';
import { generateDPA as genDPA } from '../../engine/dpaGenerator.js';

function renderSection(section, index) {
  if (!section) return null;

  const lines = (section.content || '').split('\n');

  return (
    <div key={index} className="mb-6">
      <h3 className="text-sm font-bold text-slate-800 mb-2 border-b border-slate-200 pb-1">
        {index + 1}. {section.title}
      </h3>
      {section.table && (
        <div className="overflow-x-auto mb-2">
          <table className="w-full text-xs border-collapse">
            <tbody>
              {section.table.map(([k, v], i) => (
                <tr key={i} className={i % 2 === 0 ? 'bg-slate-50' : 'bg-white'}>
                  <td className="px-2 py-1.5 font-medium text-slate-600 border border-slate-200 w-36">{k}</td>
                  <td className="px-2 py-1.5 text-slate-700 border border-slate-200">{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <div className="text-xs text-slate-600 space-y-1 leading-relaxed">
        {lines.map((line, i) => {
          if (line.startsWith('- ') || line.startsWith('• ')) {
            return <p key={i} className="pl-3 text-slate-500">• {line.slice(2)}</p>;
          }
          if (line.startsWith('**') && line.endsWith('**')) {
            return <p key={i} className="font-semibold text-slate-700 mt-2">{line.slice(2, -2)}</p>;
          }
          if (line.startsWith('| ') && line.includes('|')) {
            return null; // skip raw table lines in preview
          }
          if (line === '') return <br key={i} />;
          return <p key={i}>{line.replace(/\*\*/g, '')}</p>;
        })}
      </div>
    </div>
  );
}

export default function DocumentPreview({ answers, brief }) {
  const [activeDoc, setActiveDoc] = useState('aup');

  const aupDoc = useMemo(() => {
    try { return generateAUP(answers, brief); } catch { return null; }
  }, [answers, brief]);

  const dpaDoc = useMemo(() => {
    try { return genDPA(answers, brief); } catch { return null; }
  }, [answers, brief]);

  const doc = activeDoc === 'aup' ? aupDoc : dpaDoc;

  const completedSections = doc ? doc.sections.filter(s => s.content || s.table).length : 0;

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Tab bar */}
      <div className="flex border-b border-slate-200 px-4 pt-3 gap-1 flex-shrink-0">
        {[
          { id: 'aup', label: 'AUP', subtitle: 'Acceptable Use Policy' },
          { id: 'dpa', label: 'DPA', subtitle: 'Data Processing Agreement' },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveDoc(tab.id)}
            className={`px-4 py-2 text-sm font-medium rounded-t-lg border-b-2 transition-all ${
              activeDoc === tab.id
                ? 'border-indigo-600 text-indigo-700 bg-indigo-50'
                : 'border-transparent text-slate-500 hover:text-slate-700'
            }`}
          >
            {tab.label}
          </button>
        ))}
        <div className="ml-auto flex items-center gap-2 pb-2">
          <span className="text-xs text-slate-400">{completedSections} sections</span>
          <span className="inline-flex items-center px-2 py-0.5 text-xs font-medium rounded bg-emerald-100 text-emerald-700">
            Live Preview
          </span>
        </div>
      </div>

      {/* Document preview */}
      <div className="flex-1 overflow-y-auto p-5">
        {doc ? (
          <>
            {/* Document header */}
            <div className="text-center mb-6 pb-4 border-b border-slate-200">
              <p className="text-xs text-slate-400 uppercase tracking-widest font-medium mb-1">
                {brief.clientName || '[Client Name]'}
              </p>
              <h2 className="text-base font-bold text-slate-800">{doc.title}</h2>
              <p className="text-xs text-slate-500 mt-1">{doc.subtitle}</p>
            </div>

            {/* Sections */}
            <div className="space-y-1">
              {doc.sections.map((section, i) => renderSection(section, i))}
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center h-64 text-center">
            <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center mb-3">
              <svg className="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <p className="text-sm font-medium text-slate-500">Document builds as you answer questions</p>
            <p className="text-xs text-slate-400 mt-1">Complete the wizard to see the full document</p>
          </div>
        )}
      </div>
    </div>
  );
}
