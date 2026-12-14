import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, XCircle, AlertTriangle, Sparkles } from 'lucide-react';
import { GRAMMAR_TOPICS } from '../data/grammarData';
import {
  findPassivePreset,
  getConditionalScenario,
  type PassiveTransformPreset,
  type ConditionalBuildResult
} from '../utils/studyEngine';

export const GrammarSection: React.FC = () => {
  const [selectedTopicId, setSelectedTopicId] = useState(GRAMMAR_TOPICS[0].id);
  const [passiveTense, setPassiveTense] =
    useState<PassiveTransformPreset['tense']>('Present Indefinite');
  const [passivePolarity, setPassivePolarity] =
    useState<PassiveTransformPreset['polarity']>('Affirmative');
  const [conditionalType, setConditionalType] =
    useState<ConditionalBuildResult['type']>('First');
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const topic = GRAMMAR_TOPICS.find((t) => t.id === selectedTopicId) ?? GRAMMAR_TOPICS[0];
  const passivePreset = findPassivePreset(passiveTense, passivePolarity);
  const conditionalResult = getConditionalScenario(conditionalType);

  return (
    <div className="space-y-8">
      {/* Header & Topic Tabs */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900 space-y-5">
        <div className="text-xs font-mono font-medium text-blue-700 dark:text-blue-400">
          DEEP GRAMMAR MASTERY · SECTION A MCQS & SECTION B TRANSFORMATION
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-slate-100">
          Interactive Grammar Studio
        </h1>
        <p className="max-w-3xl text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
          Every grammar topic is built from scratch with a simple mental model, clear formulas, side-by-side wrong vs. right comparisons, and interactive labs so you understand the logic effortlessly.
        </p>

        <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100 dark:border-slate-800" role="tablist" aria-label="Grammar topics">
          {GRAMMAR_TOPICS.map((t) => {
            const isActive = t.id === topic.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedTopicId(t.id)}
                className={`min-h-10 rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? 'bg-blue-700 text-white dark:bg-blue-600'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {t.title}
              </button>
            );
          })}
        </div>
      </section>

      {/* Active Topic Intro & Mental Model */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900 space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-2xl font-semibold text-slate-900 dark:text-slate-100">{topic.title}</h2>
          <span className="font-mono text-xs font-medium text-blue-700 dark:text-blue-400">{topic.fbiseWeightage}</span>
        </div>
        <p className="text-sm text-slate-500 dark:text-slate-400">{topic.subtitle}</p>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-950/60 space-y-2">
            <div className="text-xs font-mono font-semibold text-slate-700 dark:text-slate-300">
              ZERO-TO-FLUENT INTUITION
            </div>
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">{topic.zeroToFluentIntro}</p>
          </div>
          <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-5 dark:border-blue-900 dark:bg-blue-950/40 space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-mono font-semibold text-blue-800 dark:text-blue-300">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>MENTAL SHORTCUT</span>
            </div>
            <p className="text-sm leading-relaxed text-blue-950 dark:text-blue-100">{topic.mentalModel}</p>
          </div>
        </div>
      </section>

      {/* Interactive Lab for Present Passive Voice */}
      {topic.id === 'passive-present' && (
        <section
          aria-labelledby="passive-lab-heading"
          className="rounded-2xl border border-blue-200 bg-white p-6 sm:p-8 dark:border-blue-900 dark:bg-slate-900 space-y-6"
        >
          <div className="space-y-1">
            <div className="text-xs font-mono font-semibold text-blue-700 dark:text-blue-400">
              INTERACTIVE PASSIVE VOICE TRANSFORMER
            </div>
            <h3 id="passive-lab-heading" className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
              Watch How Active Flips into Passive Step by Step
            </h3>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
              {(['Present Indefinite', 'Present Continuous', 'Present Perfect'] as const).map((tense) => (
                <button
                  key={tense}
                  type="button"
                  onClick={() => setPassiveTense(tense)}
                  className={`min-h-9 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    passiveTense === tense
                      ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {tense}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
              {(['Affirmative', 'Negative', 'Interrogative'] as const).map((pol) => (
                <button
                  key={pol}
                  type="button"
                  onClick={() => setPassivePolarity(pol)}
                  className={`min-h-9 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    passivePolarity === pol
                      ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {pol}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-11 lg:items-center">
            <div className="lg:col-span-5 rounded-xl bg-slate-50 p-5 dark:bg-slate-950/60 space-y-2">
              <div className="font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">ACTIVE VOICE</div>
              <p className="text-base font-semibold text-slate-900 dark:text-slate-100">{passivePreset.active}</p>
              <div className="pt-2 text-xs text-slate-600 dark:text-slate-400 space-y-1 font-mono">
                <div>Subject: {passivePreset.subject}</div>
                <div>Verb: {passivePreset.verbPhrase}</div>
                <div>Object: {passivePreset.object}</div>
              </div>
            </div>

            <div className="lg:col-span-1 flex justify-center">
              <ArrowRight className="h-6 w-6 text-blue-700 dark:text-blue-400 rotate-90 lg:rotate-0" aria-hidden="true" />
            </div>

            <div className="lg:col-span-5 rounded-xl bg-blue-50/70 p-5 dark:bg-blue-950/50 space-y-2">
              <div className="font-mono text-xs font-semibold text-blue-700 dark:text-blue-400">PASSIVE VOICE</div>
              <p className="text-base font-semibold text-slate-900 dark:text-slate-100">{passivePreset.passive}</p>
              <div className="pt-2 text-xs text-blue-950 dark:text-blue-200 space-y-1 font-mono">
                <div>BE Helper: {passivePreset.beHelper}</div>
                <div>V3 (Past Participle): {passivePreset.pastParticiple}</div>
                <div>Agent: {passivePreset.agent}</div>
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-950/60 space-y-2">
            <div className="text-xs font-semibold text-slate-800 dark:text-slate-200">How this conversion worked:</div>
            <ol className="list-decimal pl-5 space-y-1 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
              {passivePreset.stepNotes.map((note, idx) => (
                <li key={idx}>{note}</li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* Interactive Lab for Conditional Sentences */}
      {topic.id === 'conditionals' && (
        <section
          aria-labelledby="conditional-lab-heading"
          className="rounded-2xl border border-blue-200 bg-white p-6 sm:p-8 dark:border-blue-900 dark:bg-slate-900 space-y-5"
        >
          <div className="space-y-1">
            <div className="text-xs font-mono font-semibold text-blue-700 dark:text-blue-400">
              INTERACTIVE CONDITIONAL DIAL
            </div>
            <h3 id="conditional-lab-heading" className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
              Compare How Condition & Result Tenses Lock Together
            </h3>
          </div>

          <div className="flex flex-wrap gap-2">
            {(['Zero', 'First', 'Second', 'Third'] as const).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setConditionalType(type)}
                className={`min-h-10 rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors ${
                  conditionalType === type
                    ? 'bg-blue-700 text-white dark:bg-blue-600'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {type} Conditional
              </button>
            ))}
          </div>

          <div className="rounded-xl bg-slate-50 p-5 dark:bg-slate-950/60 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-mono font-semibold text-blue-700 dark:text-blue-400">{conditionalResult.formula}</span>
              <span className="font-mono text-slate-600 dark:text-slate-400">{conditionalResult.probabilityLabel}</span>
            </div>

            <div className="grid gap-3 md:grid-cols-2">
              <div className="rounded-lg bg-white p-4 dark:bg-slate-900">
                <div className="font-mono text-xs text-slate-500 dark:text-slate-400">CONDITION CLAUSE (IF...)</div>
                <p className="mt-1 text-base font-semibold text-slate-900 dark:text-slate-100">
                  {conditionalResult.conditionClause},
                </p>
              </div>
              <div className="rounded-lg bg-blue-50/70 p-4 dark:bg-blue-950/50">
                <div className="font-mono text-xs text-blue-700 dark:text-blue-400">RESULT CLAUSE</div>
                <p className="mt-1 text-base font-semibold text-slate-900 dark:text-slate-100">
                  {conditionalResult.resultClause}
                </p>
              </div>
            </div>

            <p className="text-sm text-slate-700 dark:text-slate-300">
              <span className="font-semibold">Meaning:</span> {conditionalResult.meaning}
            </p>
          </div>
        </section>
      )}

      {/* Rules Breakdown */}
      <section className="space-y-4">
        <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
          Complete Rules & Solved Examples
        </h3>
        <div className="space-y-4">
          {topic.rules.map((rule) => (
            <article key={rule.id} className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 space-y-4">
              <div className="space-y-2">
                <h4 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">{rule.title}</h4>
                <div className="rounded-lg bg-slate-900 px-3.5 py-2.5 font-mono text-xs sm:text-sm text-blue-200 dark:bg-slate-950 overflow-x-auto">
                  {rule.formula}
                </div>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{rule.intuition}</p>
              </div>

              <div className="space-y-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                {rule.annotatedExamples.map((ex, idx) => (
                  <div key={idx} className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/50 space-y-1.5">
                    <div className="flex items-start gap-2 text-sm font-medium text-emerald-900 dark:text-emerald-300">
                      <CheckCircle2 className="h-4 w-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{ex.correct}</span>
                    </div>
                    {ex.incorrect && (
                      <div className="flex items-start gap-2 text-xs text-red-700 dark:text-red-400">
                        <XCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>Common Error: {ex.incorrect}</span>
                      </div>
                    )}
                    <p className="pl-6 text-xs text-slate-600 dark:text-slate-400">Why: {ex.why}</p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Common Exam Traps */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900 space-y-4">
        <div className="flex items-center gap-2 text-xs font-mono font-semibold text-amber-800 dark:text-amber-300">
          <AlertTriangle className="h-4 w-4" aria-hidden="true" />
          <span>HIGH-FREQUENCY FBISE EXAM TRAPS</span>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {topic.examTraps.map((trap, idx) => (
            <div key={idx} className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 dark:border-slate-800 dark:bg-slate-950/50 space-y-2">
              <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">{trap.trap}</h4>
              <p className="text-xs text-red-700 dark:text-red-400">✗ Wrong: {trap.wrong}</p>
              <p className="text-xs font-medium text-emerald-800 dark:text-emerald-300">✓ Right: {trap.right}</p>
              <p className="text-xs text-slate-600 dark:text-slate-400">{trap.reason}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Topic Quick Quiz */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900 space-y-5">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
          <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
            Quick Check: {topic.title}
          </h3>
          <button
            type="button"
            onClick={() => setQuizAnswers({})}
            className="min-h-9 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Reset
          </button>
        </div>

        <div className="space-y-5">
          {topic.quizzes.map((q) => {
            const chosen = quizAnswers[q.id];
            const hasAnswered = typeof chosen === 'number';
            return (
              <div key={q.id} className="space-y-2.5 border-b border-slate-100 pb-5 last:border-b-0 last:pb-0 dark:border-slate-800">
                <p className="font-medium text-slate-900 dark:text-slate-100">{q.question}</p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {q.options.map((opt, idx) => {
                    const isSelected = chosen === idx;
                    const isRight = idx === q.correctIndex;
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
                        key={idx}
                        type="button"
                        onClick={() => setQuizAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                        className={`flex min-h-11 items-center justify-between gap-2 rounded-lg border px-4 py-2 text-left text-sm transition-colors ${cls}`}
                      >
                        <span>{opt}</span>
                        {hasAnswered && isRight && <CheckCircle2 className="h-4 w-4 text-emerald-700 dark:text-emerald-400 shrink-0" />}
                        {hasAnswered && isSelected && !isRight && <XCircle className="h-4 w-4 text-red-600 dark:text-red-400 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
                {hasAnswered && (
                  <p className="rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-700 dark:bg-slate-800/60 dark:text-slate-300">
                    {q.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
