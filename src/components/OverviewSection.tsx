import React from 'react';
import { ArrowRight, BookOpen, FileText, Layers, Sparkles, CheckCircle2, GraduationCap } from 'lucide-react';
import type { AppSection } from '../types/curriculum';
import { FBISE_THEORY_BLUEPRINT } from '../data/fbisePaperData';
import { validatePaperBlueprintTotal } from '../utils/studyEngine';

interface OverviewSectionProps {
  onSelectSection: (section: AppSection) => void;
  onOpenPdfModal: () => void;
}

const SYLLABUS_MODULES: {
  id: AppSection;
  index: string;
  title: string;
  meta: string;
  summary: string;
  actionLabel: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: 'unit10',
    index: '01',
    title: 'Unit 10: The Small Woman',
    meta: 'Pages 115–117 · Alan Burgess · Hover Glossary',
    summary:
      'Complete textbook passage of Gladys Aylward’s heroic rescue of 100+ orphans across the Yellow River, with hover-over explanations for every tough phrase plus solved Pre/While/Post-Reading and Section B questions.',
    actionLabel: 'Read Unit 10',
    icon: BookOpen
  },
  {
    id: 'idioms',
    index: '02',
    title: 'Idioms 131 – 150 Mastery',
    meta: '20 Idioms · Origins · Solved Sentences · Quiz',
    summary:
      'Every idiom from To Cry Wolf (131) to Fair Weather Friend (150) explained from its real historical origin, paired with FBISE-standard sentences, common pitfalls, and an interactive quiz.',
    actionLabel: 'Study Idioms',
    icon: Sparkles
  },
  {
    id: 'composition',
    index: '03',
    title: 'Letters, Reports & Paragraphs',
    meta: '3 Formal Letters · 2 Reports · 4 Paragraphs',
    summary:
      'Solved model answers for City Nazim & Editor Letters, Drug Addiction & College Discipline Reports, and Democracy, Examinations, Corruption, and Sports paragraphs with marks-anatomy toggles.',
    actionLabel: 'Open Writing Studio',
    icon: FileText
  },
  {
    id: 'grammar',
    index: '04',
    title: '6 Core Grammar Modules',
    meta: 'Conditionals · Subject-Verb · Passive · More',
    summary:
      'Beginner-friendly mental models, interactive Present Tense Passive Voice transformer, Conditional Tense builder, Adjective order, Prepositions, and Verb traps with instant self-check quizzes.',
    actionLabel: 'Launch Grammar Lab',
    icon: Layers
  },
  {
    id: 'paper',
    index: '05',
    title: '100-Mark FBISE Solved Paper',
    meta: 'Section A (20) · Section B (40) · Section C (40)',
    summary:
      'Complete theory-only examination paper built strictly from your syllabus with interactive Section A MCQs, solved Section B comprehension & grammar, and Section C marking rubrics.',
    actionLabel: 'Take Model Paper',
    icon: GraduationCap
  }
];

export const OverviewSection: React.FC<OverviewSectionProps> = ({
  onSelectSection,
  onOpenPdfModal
}) => {
  const blueprintCheck = validatePaperBlueprintTotal(FBISE_THEORY_BLUEPRINT);

  return (
    <div className="space-y-12">
      {/* Hero Banner */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 dark:border-slate-800 dark:bg-slate-900">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="font-mono text-xs font-medium tracking-wide text-blue-700 dark:text-blue-400">
              FBISE HSSC THEORY SYLLABUS · 100 MARKS · ZERO FORMATIVE / PBA
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 text-balance leading-[1.12]">
              Master every theory topic from first principles to full board marks.
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Built for complete clarity—even if you are seeing these lessons for the very first time. Hover or tap any highlighted word for instant deep definitions, transform sentences inside interactive grammar labs, inspect exact FBISE marks breakdowns, and export everything as a clean PDF.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onSelectSection('unit10')}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                <span>Start with Unit 10</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onSelectSection('paper')}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-blue-600"
              >
                <span>View 100-Mark Model Paper</span>
              </button>
              <button
                type="button"
                onClick={onOpenPdfModal}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium text-blue-700 transition-colors hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-950/50"
              >
                <span>Download Complete PDF</span>
              </button>
            </div>
          </div>

          {/* Right Summary Matrix */}
          <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-950/60 space-y-4">
            <div className="flex items-baseline justify-between border-b border-slate-200 pb-3 dark:border-slate-800">
              <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
                Theory Paper Marks Split
              </h2>
              <span className="font-mono text-sm font-semibold tabular-nums text-blue-700 dark:text-blue-400">
                {blueprintCheck.totalMarks} / 100 Marks
              </span>
            </div>

            <div className="space-y-3">
              {FBISE_THEORY_BLUEPRINT.map((sec) => (
                <div
                  key={sec.section}
                  className="flex items-start justify-between gap-4 border-b border-slate-200/70 pb-3 last:border-b-0 last:pb-0 dark:border-slate-800"
                >
                  <div>
                    <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {sec.section} · {sec.title}
                    </div>
                    <div className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                      {sec.timeRecommended} · {sec.focus}
                    </div>
                  </div>
                  <div className="font-mono text-base font-semibold tabular-nums text-slate-900 dark:text-slate-100 shrink-0">
                    {sec.marks}m
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-2 pt-1 text-xs text-emerald-700 dark:text-emerald-400">
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Strictly theory-focused: Formative & PBA components excluded.</span>
            </div>
          </div>
        </div>
      </section>

      {/* Syllabus Modules Grid */}
      <section aria-labelledby="modules-heading" className="space-y-5">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="modules-heading" className="font-display text-2xl font-semibold text-slate-900 dark:text-slate-100">
              Complete Syllabus Roadmap
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Select any module below to explore deep explanations, hover definitions, and solved board-pattern examples.
            </p>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SYLLABUS_MODULES.map((mod) => {
            const Icon = mod.icon;
            return (
              <article
                key={mod.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-shadow duration-200 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-mono font-medium text-blue-700 dark:text-blue-400">
                      Module {mod.index}
                    </span>
                    <Icon className="h-4 w-4 text-slate-400 dark:text-slate-500" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
                    {mod.title}
                  </h3>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{mod.meta}</p>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{mod.summary}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => onSelectSection(mod.id)}
                    className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-blue-700 transition-colors hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
                  >
                    <span>{mod.actionLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Full FBISE Paper Blueprint Table */}
      <section aria-labelledby="blueprint-table-heading" className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900 space-y-6">
        <div className="space-y-1">
          <h2 id="blueprint-table-heading" className="font-display text-2xl font-semibold text-slate-900 dark:text-slate-100">
            Exact FBISE Theory Paper Structure (100 Marks · 3 Hours)
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Question-by-question alignment showing where every single topic in your syllabus appears on exam day.
          </p>
        </div>

        <div className="space-y-6">
          {FBISE_THEORY_BLUEPRINT.map((sec) => (
            <div key={sec.section} className="space-y-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-2 dark:border-slate-800">
                <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
                  {sec.section}: {sec.title}
                </h3>
                <span className="font-mono text-sm font-semibold tabular-nums text-blue-700 dark:text-blue-400">
                  {sec.marks} Marks · {sec.timeRecommended}
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[540px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                      <th className="py-2 pr-4 font-medium">Question</th>
                      <th className="py-2 pr-4 font-medium">Task Description</th>
                      <th className="py-2 pr-4 font-medium">Syllabus Coverage</th>
                      <th className="py-2 text-right font-medium">Marks</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {sec.breakdown.map((row) => (
                      <tr key={row.questionNo} className="text-slate-700 dark:text-slate-300">
                        <td className="py-3 pr-4 font-mono text-xs font-semibold text-slate-900 dark:text-slate-100 whitespace-nowrap">
                          {row.questionNo}
                        </td>
                        <td className="py-3 pr-4">{row.description}</td>
                        <td className="py-3 pr-4 text-xs text-slate-500 dark:text-slate-400">{row.syllabusAlignment}</td>
                        <td className="py-3 text-right font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                          {row.marks}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
