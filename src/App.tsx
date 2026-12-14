/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import type { AppSection } from './types/curriculum';
import { TopNav } from './components/TopNav';
import { OverviewSection } from './components/OverviewSection';
import { Unit10Section } from './components/Unit10Section';
import { IdiomsSection } from './components/IdiomsSection';
import { CompositionSection } from './components/CompositionSection';
import { GrammarSection } from './components/GrammarSection';
import { ModelPaperSection } from './components/ModelPaperSection';
import { PdfExportModal } from './components/PdfExportModal';

export default function App() {
  const [activeSection, setActiveSection] = useState<AppSection>('overview');
  const [pdfModalOpen, setPdfModalOpen] = useState(false);
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark');
    }
    return false;
  });

  const handleToggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle('dark', next);
      try {
        localStorage.setItem('fbise-theme', next ? 'dark' : 'light');
      } catch {
        // ignore storage restrictions
      }
      return next;
    });
  };

  const handleSelectSection = (section: AppSection) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requested = params.get('section') as AppSection | null;
    if (
      requested &&
      ['overview', 'unit10', 'idioms', 'composition', 'grammar', 'paper'].includes(requested)
    ) {
      setActiveSection(requested);
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors">
      <TopNav
        activeSection={activeSection}
        onSelectSection={handleSelectSection}
        onOpenPdfModal={() => setPdfModalOpen(true)}
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        {activeSection === 'overview' && (
          <OverviewSection
            onSelectSection={handleSelectSection}
            onOpenPdfModal={() => setPdfModalOpen(true)}
          />
        )}
        {activeSection === 'unit10' && <Unit10Section />}
        {activeSection === 'idioms' && <IdiomsSection />}
        {activeSection === 'composition' && <CompositionSection />}
        {activeSection === 'grammar' && <GrammarSection />}
        {activeSection === 'paper' && (
          <ModelPaperSection onJumpToSection={handleSelectSection} />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 text-xs text-slate-500 dark:text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <span>
            FBISE HSSC English Theory Mastery · Unit 10 · Idioms 131–150 · Composition · Grammar · 100-Mark Pattern
          </span>
          <button
            type="button"
            onClick={() => setPdfModalOpen(true)}
            className="w-fit font-medium text-blue-700 hover:underline dark:text-blue-400"
          >
            Export Complete PDF Guide
          </button>
        </div>
      </footer>

      <PdfExportModal open={pdfModalOpen} onClose={() => setPdfModalOpen(false)} />
    </div>
  );
}
