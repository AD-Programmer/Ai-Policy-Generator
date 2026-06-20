import { useState } from 'react';
import { CHAPTERS, getChapterQuestions, chapterProgress } from '../../engine/questionMap.js';
import QuestionRenderer from './QuestionRenderer.jsx';

export default function WizardShell({ answers, onChange, onFinish, onBack, brief }) {
  return <WizardShellInner answers={answers} onChange={onChange} onFinish={onFinish} onBack={onBack} brief={brief} />;
}

function WizardShellInner({ answers, onChange, onFinish, onBack, brief }) {
  const [chapter, setChapter] = useState(1);

  const totalChapters = CHAPTERS.length;
  const currentChapterData = CHAPTERS[chapter - 1];
  const questions = getChapterQuestions(chapter, answers);
  const { answered, total } = chapterProgress(chapter, answers);

  const allProgress = CHAPTERS.map(ch => {
    const p = chapterProgress(ch.number, answers);
    return { ...ch, ...p };
  });

  const totalAnswered = allProgress.reduce((s, c) => s + c.answered, 0);
  const totalQuestions = allProgress.reduce((s, c) => s + c.total, 0);
  const overallPct = totalQuestions > 0 ? Math.round((totalAnswered / totalQuestions) * 100) : 0;

  const goNext = () => {
    if (chapter < totalChapters) setChapter(c => c + 1);
    else onFinish();
  };

  const goPrev = () => {
    if (chapter > 1) setChapter(c => c - 1);
    else onBack();
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col">
      {/* Top bar */}
      <header className="bg-[#1a1a2e] text-white px-6 py-4 flex items-center justify-between sticky top-0 z-10 shadow-md">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="text-slate-400 hover:text-white transition-colors"
            title="Back to brief"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div>
            <p className="text-xs text-slate-400 uppercase tracking-widest font-medium">AI Policy Generator</p>
            <p className="text-sm font-semibold text-white">{brief.clientName || 'Client Session'}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2">
            <div className="w-32 h-1.5 bg-slate-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-indigo-500 rounded-full transition-all duration-500"
                style={{ width: `${overallPct}%` }}
              />
            </div>
            <span className="text-xs text-slate-400 font-medium">{overallPct}%</span>
          </div>
          <span className="text-xs text-slate-400 border border-slate-700 px-2 py-1 rounded">
            {brief.clientJurisdiction || 'Jurisdiction TBD'}
          </span>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Chapter sidebar */}
        <aside className="hidden lg:flex flex-col w-56 bg-white border-r border-slate-100 py-6 px-4 gap-1 sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto">
          {CHAPTERS.map(ch => {
            const p = chapterProgress(ch.number, answers);
            const isComplete = p.answered === p.total && p.total > 0;
            const isCurrent = ch.number === chapter;
            return (
              <button
                key={ch.number}
                onClick={() => setChapter(ch.number)}
                className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-left transition-all ${
                  isCurrent
                    ? 'bg-indigo-50 text-indigo-700 font-medium'
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'
                }`}
              >
                <span className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                  isComplete
                    ? 'bg-emerald-500 text-white'
                    : isCurrent
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 text-slate-400'
                }`}>
                  {isComplete ? '✓' : ch.number}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-medium truncate">{ch.title}</p>
                  <p className={`text-xs ${isCurrent ? 'text-indigo-500' : 'text-slate-400'}`}>
                    {p.answered}/{p.total} answered
                  </p>
                </div>
              </button>
            );
          })}
        </aside>

        {/* Main content */}
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-2xl mx-auto px-6 py-8">
            {/* Chapter header */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-2">
                <span className="flex items-center justify-center w-10 h-10 bg-indigo-100 rounded-xl text-lg">
                  {currentChapterData.icon}
                </span>
                <div>
                  <p className="text-xs font-semibold text-indigo-600 uppercase tracking-widest">
                    Chapter {chapter} of {totalChapters}
                  </p>
                  <h2 className="text-2xl font-bold text-slate-800">{currentChapterData.title}</h2>
                </div>
              </div>
              <p className="text-slate-500 text-sm ml-[52px]">{currentChapterData.subtitle}</p>
            </div>

            {/* Chapter progress bar */}
            <div className="mb-6 bg-white border border-slate-100 rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-slate-500 font-medium">Chapter progress</span>
                <span className="text-xs text-indigo-600 font-semibold">{answered} / {total}</span>
              </div>
              <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-indigo-500 rounded-full transition-all duration-500"
                  style={{ width: total > 0 ? `${Math.round((answered / total) * 100)}%` : '0%' }}
                />
              </div>
            </div>

            {/* Questions */}
            <div className="space-y-6">
              {questions.map((q, idx) => (
                <div key={q.id} className="bg-white border border-slate-100 rounded-xl p-6 shadow-sm">
                  <div className="flex items-start gap-3 mb-4">
                    <span className="flex-shrink-0 w-6 h-6 bg-slate-100 text-slate-400 text-xs font-bold rounded-full flex items-center justify-center mt-0.5">
                      {idx + 1}
                    </span>
                    <div className="flex-1">
                      <QuestionRenderer
                        question={q}
                        answers={answers}
                        onChange={onChange}
                      />
                    </div>
                  </div>
                </div>
              ))}
              {questions.length === 0 && (
                <div className="bg-white border border-slate-100 rounded-xl p-10 text-center text-slate-400">
                  <p className="text-sm">No questions for this chapter based on your current answers.</p>
                </div>
              )}
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-10 pt-6 border-t border-slate-100">
              <button
                onClick={goPrev}
                className="flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                {chapter === 1 ? 'Back to Brief' : 'Previous'}
              </button>

              <div className="flex gap-1">
                {CHAPTERS.map(ch => (
                  <button
                    key={ch.number}
                    onClick={() => setChapter(ch.number)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      ch.number === chapter ? 'bg-indigo-600 w-5' : 'bg-slate-300 hover:bg-slate-400'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={goNext}
                className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-indigo-600 rounded-xl hover:bg-indigo-700 shadow-sm hover:shadow-md transition-all"
              >
                {chapter === totalChapters ? 'Generate Documents' : 'Next'}
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
