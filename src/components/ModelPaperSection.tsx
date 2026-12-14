import React, { useState } from 'react';
import { CheckCircle2, XCircle, Eye, EyeOff } from 'lucide-react';
import {
  MODEL_PAPER_SECTION_A_MCQS,
  MODEL_PAPER_SECTION_B_SOLVED,
  MODEL_PAPER_SECTION_C_GUIDE
} from '../data/fbisePaperData';
import { scoreQuizAnswers } from '../utils/studyEngine';
import type { AppSection } from '../types/curriculum';

interface ModelPaperSectionProps {
  onJumpToSection: (section: AppSection) => void;
}

export const ModelPaperSection: React.FC<ModelPaperSectionProps> = ({ onJumpToSection }) => {
  const [activePart, setActivePart] = useState<'A' | 'B' | 'C'>('A');
  const [mcqSelections, setMcqSelections] = useState<Record<number, number>>({});
  const [showSectionBAnswers, setShowSectionBAnswers] = useState(true);

  const mcqScore = scoreQuizAnswers(
    MODEL_PAPER_SECTION_A_MCQS.map((m) => m.correctIndex),
    mcqSelections
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-blue-700 dark:text-blue-400">
          <span>FBISE HSSC THEORY MODEL PAPER · EXACT 100 MARKS</span>
          <span className="tabular-nums">TIME ALLOWED: 3 HOURS · NO FORMATIVE / PBA</span>
        </div>

        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-slate-100">
          Full 100-Mark Solved FBISE Theory Examination Paper
        </h1>
        <p className="max-w-3xl text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
          Every single question in this 100-mark model paper is crafted strictly from your target syllabus: Unit 10 (Gladys Aylward), Idioms 131–150, Letters, Reports, Paragraphs, and all 6 Grammar modules.
        </p>

        <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
          <button
            type="button"
            onClick={() => setActivePart('A')}
            className={`min-h-10 rounded-lg px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-medium transition-colors ${
              activePart === 'A'
                ? 'bg-blue-700 text-white dark:bg-blue-600'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            Section A: MCQs (20m)
          </button>
          <button
            type="button"
            onClick={() => setActivePart('B')}
            className={`min-h-10 rounded-lg px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-medium transition-colors ${
              activePart === 'B'
                ? 'bg-blue-700 text-white dark:bg-blue-600'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            Section B: Short Q&A & Grammar (40m)
          </button>
          <button
            type="button"
            onClick={() => setActivePart('C')}
            className={`min-h-10 rounded-lg px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-medium transition-colors ${
              activePart === 'C'
                ? 'bg-blue-700 text-white dark:bg-blue-600'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            Section C: Writing & Idioms (40m)
          </button>
        </div>
      </section>

      {/* SECTION A */}
      {activePart === 'A' && (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
            <div>
              <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
                Section A — Objective (20 × 1 = 20 Marks)
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Current Score:{' '}
                <span className="font-mono font-semibold tabular-nums text-blue-700 dark:text-blue-400">
                  {mcqScore.correct} / {mcqScore.total}
                </span>{' '}
                ({mcqScore.answered} attempted)
              </p>
            </div>
            <button
              type="button"
              onClick={() => setMcqSelections({})}
              className="min-h-10 rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Reset Section A
            </button>
          </div>

          <div className="space-y-6">
            {MODEL_PAPER_SECTION_A_MCQS.map((mcq, qIdx) => {
              const chosen = mcqSelections[qIdx];
              const hasAnswered = typeof chosen === 'number';
              return (
                <div key={mcq.id} className="space-y-3 border-b border-slate-100 pb-6 last:border-b-0 last:pb-0 dark:border-slate-800">
                  <div className="text-xs font-mono text-slate-500 dark:text-slate-400">{mcq.sourceTag}</div>
                  <p className="font-medium text-slate-900 dark:text-slate-100">
                    {mcq.id}. {mcq.question}
                  </p>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {mcq.options.map((opt, oIdx) => {
                      const isSelected = chosen === oIdx;
                      const isRight = oIdx === mcq.correctIndex;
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
                          onClick={() => setMcqSelections((prev) => ({ ...prev, [qIdx]: oIdx }))}
                          className={`flex min-h-11 items-center justify-between gap-2 rounded-lg border px-4 py-2.5 text-left text-sm transition-colors ${cls}`}
                        >
                          <span>
                            <span className="font-mono text-xs mr-2">{String.fromCharCode(65 + oIdx)}.</span>
                            {opt}
                          </span>
                          {hasAnswered && isRight && <CheckCircle2 className="h-4 w-4 text-emerald-700 dark:text-emerald-400 shrink-0" />}
                          {hasAnswered && isSelected && !isRight && <XCircle className="h-4 w-4 text-red-600 dark:text-red-400 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                  {hasAnswered && (
                    <p className="rounded-lg bg-slate-50 px-3.5 py-2 text-xs text-slate-700 dark:bg-slate-800/60 dark:text-slate-300">
                      {mcq.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* SECTION B */}
      {activePart === 'B' && (
        <section className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="text-sm font-medium text-slate-700 dark:text-slate-300">
              Section B Total: <span className="font-mono font-semibold text-blue-700 dark:text-blue-400">40 Marks</span> (Q.2: 20m · Q.3: 12m · Q.4: 8m)
            </div>
            <button
              type="button"
              onClick={() => setShowSectionBAnswers((prev) => !prev)}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
            >
              {showSectionBAnswers ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              <span>{showSectionBAnswers ? 'Hide Solved Key' : 'Show Solved Key'}</span>
            </button>
          </div>

          {/* Q2 */}
          <article className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900 space-y-5">
            <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
              {MODEL_PAPER_SECTION_B_SOLVED.q2PassageTitle}
            </h2>
            <blockquote className="rounded-xl border border-slate-200 bg-slate-50 p-5 text-sm sm:text-base italic leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300">
              {MODEL_PAPER_SECTION_B_SOLVED.passageExcerpt}
            </blockquote>
            <div className="space-y-4">
              {MODEL_PAPER_SECTION_B_SOLVED.questions.map((item) => (
                <div key={item.no} className="border-b border-slate-100 pb-4 last:border-b-0 last:pb-0 dark:border-slate-800 space-y-1.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="font-medium text-slate-900 dark:text-slate-100">
                      ({item.no}) {item.q}
                    </p>
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400 shrink-0 tabular-nums">
                      {item.marks} Marks
                    </span>
                  </div>
                  {showSectionBAnswers && (
                    <p className="text-sm leading-relaxed text-slate-700 bg-blue-50/40 rounded-lg p-3 dark:bg-blue-950/40 dark:text-slate-200">
                      {item.a}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </article>

          {/* Q3 */}
          <article className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900 space-y-4">
            <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
              Q.3 — Short Answer Questions (4 × 3 = 12 Marks)
            </h2>
            <div className="space-y-4">
              {MODEL_PAPER_SECTION_B_SOLVED.q3ShortQuestions.map((item) => (
                <div key={item.no} className="border-b border-slate-100 pb-4 last:border-b-0 last:pb-0 dark:border-slate-800 space-y-1.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="font-medium text-slate-900 dark:text-slate-100">
                      ({item.no}) {item.q}
                    </p>
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400 shrink-0 tabular-nums">
                      {item.marks} Marks
                    </span>
                  </div>
                  {showSectionBAnswers && (
                    <p className="text-sm leading-relaxed text-slate-700 bg-blue-50/40 rounded-lg p-3 dark:bg-blue-950/40 dark:text-slate-200">
                      {item.a}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </article>

          {/* Q4 */}
          <article className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900 space-y-4">
            <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
              Q.4 — Applied Grammar (4 × 2 = 8 Marks)
            </h2>
            <div className="space-y-4">
              {MODEL_PAPER_SECTION_B_SOLVED.q4AppliedGrammar.map((item) => (
                <div key={item.no} className="border-b border-slate-100 pb-4 last:border-b-0 last:pb-0 dark:border-slate-800 space-y-1.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="font-medium text-slate-900 dark:text-slate-100">
                      ({item.no}) {item.prompt}
                    </p>
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400 shrink-0 tabular-nums">
                      {item.marks} Marks
                    </span>
                  </div>
                  {showSectionBAnswers && (
                    <p className="text-sm font-medium text-emerald-900 bg-emerald-50/60 rounded-lg p-3 dark:bg-emerald-950/50 dark:text-emerald-200">
                      {item.answer}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </article>
        </section>
      )}

      {/* SECTION C */}
      {activePart === 'C' && (
        <section className="space-y-5">
          {[MODEL_PAPER_SECTION_C_GUIDE.q5, MODEL_PAPER_SECTION_C_GUIDE.q6, MODEL_PAPER_SECTION_C_GUIDE.q7].map(
            (q, idx) => (
              <article key={idx} className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900 space-y-3">
                <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">{q.title}</h2>
                <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300">{q.instruction}</p>
                <p className="text-xs font-mono text-slate-500 dark:text-slate-400">Marking Rubric: {q.rubric}</p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => onJumpToSection('composition')}
                    className="min-h-10 rounded-lg border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-semibold text-blue-700 hover:bg-blue-100 dark:border-blue-800 dark:bg-blue-950/50 dark:text-blue-300 dark:hover:bg-blue-900/50"
                  >
                    Open Full Solved Model Answer in Writing Studio
                  </button>
                </div>
              </article>
            )
          )}

          <article className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
                {MODEL_PAPER_SECTION_C_GUIDE.q8.title}
              </h2>
              <button
                type="button"
                onClick={() => onJumpToSection('idioms')}
                className="min-h-10 rounded-lg border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-semibold text-blue-700 hover:bg-blue-100 dark:border-blue-800 dark:bg-blue-950/50 dark:text-blue-300 dark:hover:bg-blue-900/50"
              >
                Review All 20 Idioms (131–150)
              </button>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              {MODEL_PAPER_SECTION_C_GUIDE.q8.sampleIdioms.map((item, idx) => (
                <div key={idx} className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/50 space-y-1">
                  <div className="font-mono text-xs font-semibold text-blue-700 dark:text-blue-400">{item.idiom}</div>
                  <p className="text-sm text-slate-800 dark:text-slate-200">{item.sentence}</p>
                </div>
              ))}
            </div>
          </article>
        </section>
      )}
    </div>
  );
};
