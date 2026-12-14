import React, { useState } from 'react';
import { Eye, EyeOff, CheckCircle2, Layers } from 'lucide-react';
import { LETTERS_DATA, REPORTS_DATA, PARAGRAPHS_DATA } from '../data/compositionData';
import { InteractiveText } from './InteractiveText';

type WritingCategory = 'letters' | 'reports' | 'paragraphs';

export const CompositionSection: React.FC = () => {
  const [category, setCategory] = useState<WritingCategory>('letters');
  const [selectedLetterId, setSelectedLetterId] = useState(LETTERS_DATA[0].id);
  const [selectedReportId, setSelectedReportId] = useState(REPORTS_DATA[0].id);
  const [selectedParaId, setSelectedParaId] = useState(PARAGRAPHS_DATA[0].id);
  const [showAnatomy, setShowAnatomy] = useState(true);

  const activeLetter = LETTERS_DATA.find((l) => l.id === selectedLetterId) ?? LETTERS_DATA[0];
  const activeReport = REPORTS_DATA.find((r) => r.id === selectedReportId) ?? REPORTS_DATA[0];
  const activeParagraph = PARAGRAPHS_DATA.find((p) => p.id === selectedParaId) ?? PARAGRAPHS_DATA[0];

  const currentDoc = category === 'letters' ? activeLetter : category === 'reports' ? activeReport : null;

  return (
    <div className="space-y-8">
      {/* Header & Category Selector */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900 space-y-5">
        <div className="text-xs font-mono font-medium text-blue-700 dark:text-blue-400">
          FBISE SECTION C COMPOSITION · 32 MARKS COMBINED (LETTERS, REPORTS & PARAGRAPHS)
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-slate-100">
          Letters, Reports & Paragraph Writing Studio
        </h1>
        <p className="max-w-3xl text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
          Every model piece below is written to full FBISE board marks. Toggle Exam Anatomy to inspect exactly how examiners award marks for format, topic sentences, evidence, and conclusions—and hover or tap any blue underlined word for definitions.
        </p>

        <div className="flex flex-col gap-3 pt-2 border-t border-slate-100 dark:border-slate-800 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800 w-fit">
            <button
              type="button"
              onClick={() => setCategory('letters')}
              className={`min-h-10 rounded-md px-4 py-1.5 text-sm font-medium whitespace-nowrap transition-colors ${
                category === 'letters'
                  ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              Formal Letters (3)
            </button>
            <button
              type="button"
              onClick={() => setCategory('reports')}
              className={`min-h-10 rounded-md px-4 py-1.5 text-sm font-medium whitespace-nowrap transition-colors ${
                category === 'reports'
                  ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              Reports (2)
            </button>
            <button
              type="button"
              onClick={() => setCategory('paragraphs')}
              className={`min-h-10 rounded-md px-4 py-1.5 text-sm font-medium whitespace-nowrap transition-colors ${
                category === 'paragraphs'
                  ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              Paragraphs (4)
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowAnatomy((prev) => !prev)}
            className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 whitespace-nowrap transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
          >
            {showAnatomy ? (
              <EyeOff className="h-4 w-4 text-blue-700 dark:text-blue-400" />
            ) : (
              <Eye className="h-4 w-4 text-blue-700 dark:text-blue-400" />
            )}
            <span>{showAnatomy ? 'Hide Marks Anatomy' : 'Show Marks Anatomy'}</span>
          </button>
        </div>
      </section>

      {/* Topic Picker + Content */}
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left Topic Selector & Strategy Sidebar */}
        <aside className="lg:col-span-4 space-y-5">
          <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 space-y-2">
            <h2 className="px-2 pt-1 text-xs font-mono font-semibold text-slate-500 dark:text-slate-400">
              SELECT TOPIC
            </h2>
            {category === 'letters' &&
              LETTERS_DATA.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedLetterId(item.id)}
                  className={`w-full min-h-11 rounded-lg px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${
                    item.id === activeLetter.id
                      ? 'bg-blue-700 text-white dark:bg-blue-600'
                      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
                  }`}
                >
                  {item.title}
                </button>
              ))}

            {category === 'reports' &&
              REPORTS_DATA.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedReportId(item.id)}
                  className={`w-full min-h-11 rounded-lg px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${
                    item.id === activeReport.id
                      ? 'bg-blue-700 text-white dark:bg-blue-600'
                      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
                  }`}
                >
                  {item.title}
                </button>
              ))}

            {category === 'paragraphs' &&
              PARAGRAPHS_DATA.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedParaId(item.id)}
                  className={`w-full min-h-11 rounded-lg px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${
                    item.id === activeParagraph.id
                      ? 'bg-blue-700 text-white dark:bg-blue-600'
                      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
                  }`}
                >
                  {item.title}
                </button>
              ))}
          </div>

          {/* Strategy & Format Checklist */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono font-semibold text-blue-700 dark:text-blue-400">
              <Layers className="h-4 w-4" aria-hidden="true" />
              <span>EXAMINER STRATEGY</span>
            </div>

            {currentDoc ? (
              <>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  <InteractiveText text={currentDoc.deepStrategy} />
                </p>
                <div className="border-t border-slate-100 pt-3 dark:border-slate-800 space-y-2">
                  <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                    Mandatory Format Checklist
                  </div>
                  <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
                    {currentDoc.formatChecklist.map((chk, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{chk}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </>
            ) : (
              <>
                <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  Target Length: {activeParagraph.wordCountTarget}
                </div>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  <InteractiveText text={activeParagraph.deepStrategy} />
                </p>
              </>
            )}
          </div>
        </aside>

        {/* Right Solved Model Paper Sheet */}
        <div className="lg:col-span-8">
          {currentDoc ? (
            <article className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900 space-y-6">
              <div className="border-b border-slate-200 pb-4 dark:border-slate-800 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-mono text-blue-700 dark:text-blue-400">
                    {currentDoc.kind === 'letter' ? 'FORMAL LETTER' : 'OFFICIAL / SURVEY REPORT'} · {currentDoc.audience}
                  </span>
                  <span className="font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                    {currentDoc.totalMarks} Marks
                  </span>
                </div>
                <h2 className="font-display text-2xl font-semibold text-slate-900 dark:text-slate-100">
                  {currentDoc.title}
                </h2>
                <p className="text-sm italic text-slate-600 dark:text-slate-300">
                  Exam Question: "{currentDoc.examPrompt}"
                </p>
              </div>

              <div className="space-y-5">
                {currentDoc.segments.map((seg) => (
                  <div
                    key={seg.id}
                    className={`rounded-xl transition-colors ${
                      showAnatomy
                        ? 'border border-slate-200 bg-slate-50/60 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-950/50 space-y-2.5'
                        : 'py-1'
                    }`}
                  >
                    {showAnatomy && (
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-blue-700 dark:text-blue-400">{seg.role}</span>
                        <span className="font-mono font-medium tabular-nums text-slate-600 dark:text-slate-400">
                          {seg.marksNote}
                        </span>
                      </div>
                    )}

                    <div className="whitespace-pre-line text-sm sm:text-base leading-[1.8] text-slate-800 dark:text-slate-200">
                      <InteractiveText text={seg.annotatedText} />
                    </div>

                    {showAnatomy && (
                      <p className="text-xs text-slate-500 border-t border-slate-200/80 pt-2 dark:border-slate-800 dark:text-slate-400">
                        Rule: {seg.ruleTip}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </article>
          ) : (
            <article className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900 space-y-6">
              <div className="border-b border-slate-200 pb-4 dark:border-slate-800 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-mono text-blue-700 dark:text-blue-400">
                    SINGLE-PARAGRAPH WRITING · {activeParagraph.wordCountTarget}
                  </span>
                  <span className="font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                    {activeParagraph.totalMarks} Marks
                  </span>
                </div>
                <h2 className="font-display text-2xl font-semibold text-slate-900 dark:text-slate-100">
                  {activeParagraph.title}
                </h2>
                <p className="text-sm italic text-slate-600 dark:text-slate-300">
                  Exam Question: "{activeParagraph.examPrompt}"
                </p>
              </div>

              {/* Unified Single Paragraph View */}
              <div className="rounded-xl border border-slate-200 bg-slate-50/40 p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-950/50">
                <p className="text-base leading-[1.9] text-slate-800 dark:text-slate-200">
                  {activeParagraph.segments.map((seg) => {
                    const tint =
                      showAnatomy && seg.highlightType === 'topic'
                        ? 'bg-blue-50/80 dark:bg-blue-950/60 rounded px-1'
                        : showAnatomy && seg.highlightType === 'linker'
                        ? 'bg-amber-50/80 dark:bg-amber-950/50 rounded px-1'
                        : showAnatomy && seg.highlightType === 'conclusion'
                        ? 'bg-emerald-50/80 dark:bg-emerald-950/50 rounded px-1'
                        : '';
                    return (
                      <span key={seg.id} className={tint}>
                        <InteractiveText text={seg.annotatedText} />
                      </span>
                    );
                  })}
                </p>
              </div>

              {showAnatomy && (
                <div className="space-y-3">
                  <h3 className="text-xs font-mono font-semibold text-slate-500 dark:text-slate-400">
                    PARAGRAPH ANATOMY BREAKDOWN (WRITE AS ONE CONNECTED PARAGRAPH IN EXAM)
                  </h3>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {activeParagraph.segments.map((seg) => (
                      <div
                        key={seg.id}
                        className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950/60 space-y-1.5"
                      >
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-blue-700 dark:text-blue-400">{seg.role}</span>
                          <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400">{seg.marksNote}</span>
                        </div>
                        <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">{seg.ruleTip}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </article>
          )}
        </div>
      </div>
    </div>
  );
};
