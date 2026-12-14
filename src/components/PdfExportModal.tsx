import React, { useEffect, useState } from 'react';
import { Download, FileCheck2, X } from 'lucide-react';
import { exportStudyPdf, type PdfExportScope } from '../utils/pdfExporter';

interface PdfExportModalProps {
  open: boolean;
  onClose: () => void;
}

const EXPORT_OPTIONS: {
  scope: PdfExportScope;
  title: string;
  description: string;
  recommended?: boolean;
}[] = [
  {
    scope: 'all',
    title: 'Complete Study Pack + 100-Mark Model Paper',
    description: 'Includes Unit 10, Idioms 131–150, all Letters, Reports, Paragraphs, 6 Grammar topics, and the full solved FBISE theory paper.',
    recommended: true
  },
  {
    scope: 'unit10',
    title: 'Unit 10 Complete (The Small Woman)',
    description: 'Full textbook passage (Pages 115–117), Pre/While/Post-Reading, Alan Burgess biography, solved Q&A, and vocabulary glossary.'
  },
  {
    scope: 'idioms',
    title: 'Idioms 131 – 150 Study Pack',
    description: 'All 20 idioms with meanings, origins, solved sentences, and common exam mistakes.'
  },
  {
    scope: 'composition',
    title: 'Letters, Reports & Paragraph Writing',
    description: '3 Formal Letters, 2 Reports (Drug Addiction & College Discipline), and 4 Paragraphs with FBISE marks breakdown.'
  },
  {
    scope: 'grammar',
    title: 'Grammar Deep Guide (All 6 Topics)',
    description: 'Conditionals, Confusing Subjects, Verbs, Adjectives, Prepositions, and Present Tense Passive Voice.'
  },
  {
    scope: 'paper',
    title: 'FBISE 100-Mark Solved Model Theory Paper',
    description: 'Exact theory paper pattern (Section A 20m, Section B 40m, Section C 40m) with solved answers.'
  }
];

export const PdfExportModal: React.FC<PdfExportModalProps> = ({ open, onClose }) => {
  const [downloadedScope, setDownloadedScope] = useState<PdfExportScope | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleDownload = (scope: PdfExportScope) => {
    exportStudyPdf(scope);
    setDownloadedScope(scope);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 dark:bg-black/70 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdf-modal-title"
    >
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900 space-y-5">
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4 dark:border-slate-800">
          <div>
            <h2 id="pdf-modal-title" className="font-display text-2xl font-semibold text-slate-900 dark:text-slate-100">
              Download Study Material as PDF
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Choose the complete all-in-one PDF or download an individual section for offline revision.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close PDF download dialog"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white shrink-0"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-3">
          {EXPORT_OPTIONS.map((opt) => {
            const isDone = downloadedScope === opt.scope;
            return (
              <div
                key={opt.scope}
                className={`flex flex-col gap-3 rounded-xl border p-4 sm:flex-row sm:items-center sm:justify-between ${
                  opt.recommended
                    ? 'border-blue-300 bg-blue-50/50 dark:border-blue-800 dark:bg-blue-950/40'
                    : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
                }`}
              >
                <div className="space-y-1">
                  <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">{opt.title}</div>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">{opt.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDownload(opt.scope)}
                  className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    opt.recommended
                      ? 'bg-blue-700 text-white hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500'
                      : 'border border-slate-300 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700'
                  }`}
                >
                  {isDone ? (
                    <>
                      <FileCheck2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                      <span>Downloaded PDF</span>
                    </>
                  ) : (
                    <>
                      <Download className="h-4 w-4" aria-hidden="true" />
                      <span>Download PDF</span>
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
