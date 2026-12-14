import React, { useState } from 'react';
import { BookOpen, Eye, EyeOff, HelpCircle, CheckCircle2, XCircle, Sparkles } from 'lucide-react';
import {
  UNIT10_METADATA,
  UNIT10_PARAGRAPHS,
  AUTHOR_BIOGRAPHY_BOX,
  UNIT10_EXAM_QA,
  UNIT10_MCQS
} from '../data/unit10Data';
import { InteractiveText } from './InteractiveText';

type Unit10Tab = 'reader' | 'qa' | 'quiz';
type PageFilter = 'all' | 115 | 116 | 117;

export const Unit10Section: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Unit10Tab>('reader');
  const [pageFilter, setPageFilter] = useState<PageFilter>('all');
  const [openPrompts, setOpenPrompts] = useState<Record<string, boolean>>({});
  const [revealedAnswers, setRevealedAnswers] = useState<Record<string, boolean>>({ q1: true });
  const [mcqAnswers, setMcqAnswers] = useState<Record<number, number>>({});

  const visibleParagraphs =
    pageFilter === 'all'
      ? UNIT10_PARAGRAPHS
      : UNIT10_PARAGRAPHS.filter((p) => p.pageNumber === pageFilter);

  const togglePrompt = (id: string) => {
    setOpenPrompts((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleExamAnswer = (id: string) => {
    setRevealedAnswers((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const revealAllExamAnswers = (show: boolean) => {
    const next: Record<string, boolean> = {};
    UNIT10_EXAM_QA.forEach((item) => {
      next[item.id] = show;
    });
    setRevealedAnswers(next);
  };

  return (
    <div className="space-y-8">
      {/* Header Card */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900 space-y-4">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
          <span className="font-mono text-blue-700 dark:text-blue-400">{UNIT10_METADATA.unitNumber}</span>
          <span aria-hidden="true">·</span>
          <span>{UNIT10_METADATA.textbookPages}</span>
          <span aria-hidden="true">·</span>
          <span>{UNIT10_METADATA.author}</span>
        </div>

        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-slate-100">
          {UNIT10_METADATA.title}
        </h1>

        <p className="max-w-3xl text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
          {UNIT10_METADATA.overview}
        </p>

        <div className="text-xs text-slate-500 dark:text-slate-400">
          Setting: <span className="font-medium text-slate-700 dark:text-slate-200">{UNIT10_METADATA.setting}</span>
        </div>

        {/* Sub-navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100 dark:border-slate-800" role="tablist" aria-label="Unit 10 study modes">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'reader'}
            onClick={() => setActiveTab('reader')}
            className={`min-h-10 rounded-lg px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
              activeTab === 'reader'
                ? 'bg-blue-700 text-white dark:bg-blue-600'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            Interactive Textbook Reader
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'qa'}
            onClick={() => setActiveTab('qa')}
            className={`min-h-10 rounded-lg px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
              activeTab === 'qa'
                ? 'bg-blue-700 text-white dark:bg-blue-600'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            Solved FBISE Q&A & Character Sketch
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'quiz'}
            onClick={() => setActiveTab('quiz')}
            className={`min-h-10 rounded-lg px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
              activeTab === 'quiz'
                ? 'bg-blue-700 text-white dark:bg-blue-600'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            Unit 10 Passage MCQs
          </button>
        </div>
      </section>

      {/* TAB 1: Interactive Reader */}
      {activeTab === 'reader' && (
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8 space-y-6">
            {/* Page Filter & Hover Tip */}
            <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                <Sparkles className="h-4 w-4 text-blue-700 dark:text-blue-400 shrink-0" aria-hidden="true" />
                <span>Hover (or tap on mobile) any underlined blue word for full meaning & pronunciation.</span>
              </div>

              <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800 shrink-0">
                {(['all', 115, 116, 117] as PageFilter[]).map((pg) => (
                  <button
                    key={String(pg)}
                    type="button"
                    onClick={() => setPageFilter(pg)}
                    className={`min-h-9 rounded-md px-3 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                      pageFilter === pg
                        ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-white'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    {pg === 'all' ? 'All Pages' : `Page ${pg}`}
                  </button>
                ))}
              </div>
            </div>

            {/* Paragraphs */}
            <div className="space-y-5">
              {visibleParagraphs.map((para) => {
                const isPromptOpen = !!openPrompts[para.id];
                return (
                  <article
                    key={para.id}
                    className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 space-y-4"
                  >
                    <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-mono font-medium text-slate-700 dark:text-slate-300">
                        Page {para.pageNumber}
                      </span>
                      {para.speakerOrContext && (
                        <span className="font-medium text-blue-700 dark:text-blue-400">{para.speakerOrContext}</span>
                      )}
                    </div>

                    <p className="whitespace-pre-line text-base leading-[1.8] text-slate-800 dark:text-slate-200">
                      <InteractiveText text={para.annotatedText} />
                    </p>

                    {para.whileReadingPrompt && (
                      <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4 dark:border-blue-900 dark:bg-blue-950/40 space-y-3">
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                          <div className="space-y-1">
                            <div className="font-mono text-xs font-semibold text-blue-700 dark:text-blue-400">
                              Textbook Box · {para.whileReadingPrompt.label}
                            </div>
                            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                              {para.whileReadingPrompt.question}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => togglePrompt(para.id)}
                            aria-expanded={isPromptOpen}
                            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-blue-300 bg-white px-3 py-1.5 text-xs font-semibold text-blue-700 whitespace-nowrap shrink-0 transition-colors hover:bg-blue-50 dark:border-blue-800 dark:bg-slate-900 dark:text-blue-300 dark:hover:bg-slate-800"
                          >
                            {isPromptOpen ? (
                              <>
                                <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Hide Answer</span>
                              </>
                            ) : (
                              <>
                                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Show Solved Answer</span>
                              </>
                            )}
                          </button>
                        </div>

                        {isPromptOpen && (
                          <div className="space-y-2 border-t border-blue-200 pt-3 text-sm text-slate-700 dark:border-blue-900 dark:text-slate-300">
                            <p className="leading-relaxed">{para.whileReadingPrompt.modelAnswer}</p>
                            <ul className="list-disc pl-5 space-y-1 text-xs text-slate-600 dark:text-slate-400">
                              {para.whileReadingPrompt.keyPoints.map((pt, idx) => (
                                <li key={idx}>{pt}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>

          {/* Right Sidebar: Biography & Historical Context */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-blue-700 dark:text-blue-400">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>BIOGRAPHY NOTE · PAGE 117</span>
              </div>
              <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
                {AUTHOR_BIOGRAPHY_BOX.authorName}
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {AUTHOR_BIOGRAPHY_BOX.authorSummary}
              </p>

              <div className="border-t border-slate-100 pt-4 dark:border-slate-800 space-y-2.5">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Key Facts About Gladys Aylward
                </h3>
                <ul className="space-y-2.5 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {AUTHOR_BIOGRAPHY_BOX.gladysFacts.map((fact, idx) => (
                    <li key={idx} className="flex gap-2.5">
                      <span className="font-mono text-xs font-semibold text-blue-700 dark:text-blue-400 shrink-0">
                        0{idx + 1}.
                      </span>
                      <span>{fact}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* TAB 2: Solved FBISE Q&A */}
      {activeTab === 'qa' && (
        <section className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Practice answering each question mentally first, then click to verify the solved board-standard response.
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => revealAllExamAnswers(true)}
                className="min-h-10 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Reveal All Answers
              </button>
              <button
                type="button"
                onClick={() => revealAllExamAnswers(false)}
                className="min-h-10 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Hide All (Self-Test)
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {UNIT10_EXAM_QA.map((item) => {
              const isShown = !!revealedAnswers[item.id];
              return (
                <article
                  key={item.id}
                  className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 space-y-4"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="space-y-1.5">
                      <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        <span className="font-mono text-blue-700 dark:text-blue-400">{item.category}</span>
                        <span aria-hidden="true"> · </span>
                        <span className="font-mono tabular-nums">{item.marks} Marks</span>
                      </div>
                      <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
                        {item.question}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleExamAnswer(item.id)}
                      aria-expanded={isShown}
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-800 whitespace-nowrap shrink-0 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
                    >
                      {isShown ? (
                        <>
                          <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Hide Model Answer</span>
                        </>
                      ) : (
                        <>
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Show Model Answer</span>
                        </>
                      )}
                    </button>
                  </div>

                  {isShown && (
                    <div className="space-y-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                      <p className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
                        <InteractiveText text={item.annotatedAnswer} />
                      </p>
                      <div className="rounded-lg bg-amber-50 px-3.5 py-2.5 text-xs text-amber-900 dark:bg-amber-950/50 dark:text-amber-200">
                        <span className="font-semibold">Examiner Tip:</span> {item.examinerTip}
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* TAB 3: Quick Passage MCQs */}
      {activeTab === 'quiz' && (
        <section className="space-y-5">
          <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-800">
              <div>
                <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
                  Unit 10 Objective Self-Check
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  Test your grasp of Unit 10 vocabulary, plot details, and biography facts.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setMcqAnswers({})}
                className="min-h-10 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Reset Quiz
              </button>
            </div>

            <div className="space-y-6">
              {UNIT10_MCQS.map((mcq) => {
                const chosen = mcqAnswers[mcq.id];
                const hasAnswered = typeof chosen === 'number';
                return (
                  <div key={mcq.id} className="space-y-3 border-b border-slate-100 pb-6 last:border-b-0 last:pb-0 dark:border-slate-800">
                    <div className="text-xs font-mono text-slate-500 dark:text-slate-400">{mcq.sourceTag}</div>
                    <p className="font-medium text-slate-900 dark:text-slate-100">
                      {mcq.id}. {mcq.question}
                    </p>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {mcq.options.map((opt, idx) => {
                        const isSelected = chosen === idx;
                        const isCorrect = idx === mcq.correctIndex;
                        let btnStyle =
                          'border-slate-200 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:bg-slate-800';
                        if (hasAnswered) {
                          if (isCorrect) {
                            btnStyle =
                              'border-emerald-600 bg-emerald-50 text-emerald-900 font-medium dark:border-emerald-500 dark:bg-emerald-950/60 dark:text-emerald-200';
                          } else if (isSelected) {
                            btnStyle =
                              'border-red-500 bg-red-50 text-red-900 dark:border-red-500 dark:bg-red-950/60 dark:text-red-200';
                          }
                        }
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setMcqAnswers((prev) => ({ ...prev, [mcq.id]: idx }))}
                            className={`flex min-h-11 items-center justify-between gap-2 rounded-lg border px-4 py-2.5 text-left text-sm transition-colors ${btnStyle}`}
                          >
                            <span>
                              <span className="font-mono text-xs mr-2">{String.fromCharCode(65 + idx)}.</span>
                              {opt}
                            </span>
                            {hasAnswered && isCorrect && (
                              <CheckCircle2 className="h-4 w-4 text-emerald-700 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                            )}
                            {hasAnswered && isSelected && !isCorrect && (
                              <XCircle className="h-4 w-4 text-red-600 dark:text-red-400 shrink-0" aria-hidden="true" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {hasAnswered && (
                      <div className="flex items-start gap-2 rounded-lg bg-slate-50 p-3 text-xs text-slate-700 dark:bg-slate-800/60 dark:text-slate-300">
                        <HelpCircle className="h-4 w-4 text-blue-700 dark:text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{mcq.explanation}</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
