import React, { useState } from 'react';
import { Search, CheckCircle2, XCircle, ChevronDown, ChevronUp, AlertTriangle } from 'lucide-react';
import { IDIOMS_DATA } from '../data/idiomsData';
import { filterIdioms, scoreQuizAnswers } from '../utils/studyEngine';
import { InteractiveText } from './InteractiveText';

export const IdiomsSection: React.FC = () => {
  const [mode, setMode] = useState<'study' | 'practice'>('study');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedIds, setExpandedIds] = useState<Record<number, boolean>>({ 131: true, 132: true });
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});

  const visibleIdioms = filterIdioms(IDIOMS_DATA, searchQuery);

  const toggleExpand = (num: number) => {
    setExpandedIds((prev) => ({ ...prev, [num]: !prev[num] }));
  };

  const expandAll = (open: boolean) => {
    const next: Record<number, boolean> = {};
    IDIOMS_DATA.forEach((item) => {
      next[item.number] = open;
    });
    setExpandedIds(next);
  };

  const practiceStats = scoreQuizAnswers(
    IDIOMS_DATA.map((item) => item.practiceQuestion.correctIndex),
    quizAnswers
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900 space-y-4">
        <div className="text-xs font-mono font-medium text-blue-700 dark:text-blue-400">
          IDIOMS 131 – 150 · FBISE SECTION A & SECTION C (Q.8 — 8 MARKS)
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-slate-100">
          Idioms 131 – 150: Deep Origins & Solved Exam Sentences
        </h1>
        <p className="max-w-3xl text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
          Memorizing idioms blindly fails when an exam asks you to use them in fresh sentences. Here, every idiom from 131 to 150 includes the story behind why it means what it does, two exam-ready sentences, and common grammar traps to avoid.
        </p>

        {/* Mode & Search Controls */}
        <div className="flex flex-col gap-3 pt-2 border-t border-slate-100 dark:border-slate-800 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800 w-fit">
            <button
              type="button"
              onClick={() => setMode('study')}
              className={`min-h-10 rounded-md px-4 py-1.5 text-sm font-medium whitespace-nowrap transition-colors ${
                mode === 'study'
                  ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              Study Deck (20 Idioms)
            </button>
            <button
              type="button"
              onClick={() => setMode('practice')}
              className={`min-h-10 rounded-md px-4 py-1.5 text-sm font-medium whitespace-nowrap transition-colors ${
                mode === 'practice'
                  ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              Interactive Practice Quiz
            </button>
          </div>

          {mode === 'study' && (
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative flex-1 sm:w-64">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
                <label htmlFor="idiom-search" className="sr-only">
                  Search idioms 131 to 150
                </label>
                <input
                  id="idiom-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search number or phrase..."
                  className="min-h-10 w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-400"
                />
              </div>
              <button
                type="button"
                onClick={() => expandAll(true)}
                className="min-h-10 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Expand All
              </button>
              <button
                type="button"
                onClick={() => expandAll(false)}
                className="min-h-10 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Collapse All
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Study Deck Mode */}
      {mode === 'study' && (
        <div className="space-y-4">
          {visibleIdioms.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
              No idioms match "{searchQuery}". Try searching a number from 131 to 150 or clear the search box.
            </div>
          ) : (
            visibleIdioms.map((item) => {
              const isExpanded = !!expandedIds[item.number];
              return (
                <article
                  key={item.number}
                  className="rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => toggleExpand(item.number)}
                    aria-expanded={isExpanded}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/60"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-baseline gap-2.5">
                        <span className="font-mono text-sm font-semibold tabular-nums text-blue-700 dark:text-blue-400">
                          #{item.number}
                        </span>
                        <h2 className="font-display text-lg sm:text-xl font-semibold text-slate-900 dark:text-slate-100">
                          {item.idiom}
                        </h2>
                      </div>
                      <p className="text-sm text-slate-600 dark:text-slate-300">{item.meaning}</p>
                    </div>
                    <span className="shrink-0 text-slate-500 dark:text-slate-400">
                      {isExpanded ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                    </span>
                  </button>

                  {isExpanded && (
                    <div className="border-t border-slate-100 bg-slate-50/50 p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-950/50 space-y-5">
                      <div className="grid gap-4 md:grid-cols-2">
                        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 space-y-1.5">
                          <div className="text-xs font-semibold text-blue-700 dark:text-blue-400">
                            Why It Means This (Origin & Intuition)
                          </div>
                          <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">{item.deepOrigin}</p>
                        </div>

                        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 space-y-2">
                          <div className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                            Quick Meaning & Common Exam Trap
                          </div>
                          <p className="text-sm text-slate-800 dark:text-slate-200" dir="rtl" lang="ur">
                            {item.urduHint}
                          </p>
                          <div className="flex items-start gap-2 rounded-lg bg-amber-50 p-2.5 text-xs text-amber-900 dark:bg-amber-950/50 dark:text-amber-200">
                            <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{item.commonMistake}</span>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2.5">
                        <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                          Solved FBISE Exam Sentences
                        </div>
                        <div className="grid gap-3 md:grid-cols-2">
                          {item.sentences.map((sent, idx) => (
                            <div
                              key={idx}
                              className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 space-y-1"
                            >
                              <div className="font-mono text-xs text-slate-500 dark:text-slate-400">{sent.contextLabel}</div>
                              <p className="text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                                <InteractiveText text={sent.annotated} />
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </article>
              );
            })
          )}
        </div>
      )}

      {/* Practice Quiz Mode */}
      {mode === 'practice' && (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4 dark:border-slate-800">
            <div>
              <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
                Idioms 131 – 150 Interactive Drill
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Score:{' '}
                <span className="font-mono font-semibold tabular-nums text-blue-700 dark:text-blue-400">
                  {practiceStats.correct} / {practiceStats.total}
                </span>{' '}
                ({practiceStats.answered} answered)
              </p>
            </div>
            <button
              type="button"
              onClick={() => setQuizAnswers({})}
              className="min-h-10 rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Reset Drill
            </button>
          </div>

          <div className="space-y-6">
            {IDIOMS_DATA.map((item, qIdx) => {
              const chosen = quizAnswers[qIdx];
              const hasAnswered = typeof chosen === 'number';
              const q = item.practiceQuestion;
              return (
                <div key={item.number} className="space-y-3 border-b border-slate-100 pb-6 last:border-b-0 last:pb-0 dark:border-slate-800">
                  <div className="text-xs font-mono text-blue-700 dark:text-blue-400">
                    Idiom #{item.number} · {item.idiom}
                  </div>
                  <p className="font-medium text-slate-900 dark:text-slate-100">{q.prompt}</p>
                  <div className="grid gap-2 sm:grid-cols-3">
                    {q.options.map((opt, oIdx) => {
                      const isSelected = chosen === oIdx;
                      const isRight = oIdx === q.correctIndex;
                      let cls =
                        'border-slate-200 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:bg-slate-800';
                      if (hasAnswered) {
                        if (isRight) {
                          cls =
                            'border-emerald-600 bg-emerald-50 text-emerald-900 font-medium dark:border-emerald-500 dark:bg-emerald-950/60 dark:text-emerald-200';
                        } else if (isSelected) {
                          cls =
                            'border-red-500 bg-red-50 text-red-900 dark:border-red-500 dark:bg-red-950/60 dark:text-red-200';
                        }
                      }
                      return (
                        <button
                          key={oIdx}
                          type="button"
                          onClick={() => setQuizAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))}
                          className={`flex min-h-11 items-center justify-between gap-2 rounded-lg border px-3.5 py-2.5 text-left text-sm transition-colors ${cls}`}
                        >
                          <span>{opt}</span>
                          {hasAnswered && isRight && <CheckCircle2 className="h-4 w-4 text-emerald-700 dark:text-emerald-400 shrink-0" />}
                          {hasAnswered && isSelected && !isRight && <XCircle className="h-4 w-4 text-red-600 dark:text-red-400 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                  {hasAnswered && (
                    <p className="text-xs text-slate-600 bg-slate-50 rounded-lg px-3 py-2 dark:bg-slate-800/60 dark:text-slate-300">
                      {q.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};
