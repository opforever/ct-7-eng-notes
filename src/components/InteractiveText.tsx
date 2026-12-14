import React, { useState, useRef, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Volume2, X } from 'lucide-react';
import { GLOSSARY_TERMS } from '../data/glossaryData';

interface InteractiveWordProps {
  termId: string;
  label: string;
}

const InteractiveWord: React.FC<InteractiveWordProps> = ({ termId, label }) => {
  const term = GLOSSARY_TERMS[termId];
  const [open, setOpen] = useState(false);
  const [alignRight, setAlignRight] = useState(false);
  const containerRef = useRef<HTMLSpanElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const justOpenedByFocusRef = useRef(false);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent | TouchEvent) => {
      if (containerRef.current && e.target instanceof Node && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [open]);

  if (!term) {
    return <span>{label}</span>;
  }

  const updateAlignment = () => {
    if (!triggerRef.current) return;
    const rect = triggerRef.current.getBoundingClientRect();
    setAlignRight(rect.left > window.innerWidth * 0.55);
  };

  const handleOpen = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    updateAlignment();
    setOpen(true);
  };

  const handleScheduleClose = () => {
    closeTimerRef.current = window.setTimeout(() => {
      setOpen(false);
    }, 160);
  };

  const speakWord = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(term.word);
      utterance.lang = 'en-US';
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <span
      ref={containerRef}
      className="relative inline-block"
      onMouseEnter={handleOpen}
      onMouseLeave={handleScheduleClose}
    >
      <button
        ref={triggerRef}
        type="button"
        onFocus={() => {
          if (!open) {
            justOpenedByFocusRef.current = true;
            window.setTimeout(() => {
              justOpenedByFocusRef.current = false;
            }, 250);
          }
          handleOpen();
        }}
        onClick={() => {
          if (justOpenedByFocusRef.current) {
            justOpenedByFocusRef.current = false;
            handleOpen();
            return;
          }
          if (open) {
            setOpen(false);
          } else {
            handleOpen();
          }
        }}
        onBlur={(e) => {
          const parent = e.currentTarget.parentElement;
          if (parent && e.relatedTarget instanceof Node && parent.contains(e.relatedTarget)) {
            return;
          }
          handleScheduleClose();
        }}
        aria-expanded={open}
        aria-label={`Explain word: ${label}`}
        className="inline cursor-help rounded-sm border-b-2 border-dotted border-blue-600/70 bg-blue-50/70 px-1 py-0.5 font-medium text-blue-900 transition-all duration-150 hover:bg-blue-100 hover:border-blue-700 dark:border-blue-400/70 dark:bg-blue-950/60 dark:text-blue-200 dark:hover:bg-blue-900/60 dark:hover:border-blue-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
      >
        {label}
      </button>

      <AnimatePresence>
        {open && (
          <motion.span
            initial={{ opacity: 0, y: 6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.98 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            role="region"
            aria-label={`Definition of ${term.word}`}
            onMouseEnter={handleOpen}
            onMouseLeave={handleScheduleClose}
            className={`fixed bottom-4 left-4 right-4 z-50 block rounded-xl border border-slate-200 bg-white p-4 text-left shadow-xl dark:border-slate-700 dark:bg-slate-900 sm:absolute sm:bottom-full sm:mb-2 sm:w-80 sm:left-auto sm:right-auto ${
              alignRight ? 'sm:right-0' : 'sm:left-0'
            }`}
          >
            <span className="flex items-start justify-between gap-2">
              <span>
                <span className="block font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                  {term.word}
                </span>
                <span className="mt-0.5 block font-mono text-xs text-slate-500 dark:text-slate-400">
                  {term.partOfSpeech} · {term.pronunciation}
                </span>
              </span>
              <span className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={speakWord}
                  aria-label={`Listen to pronunciation of ${term.word}`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label={`Close explanation for ${term.word}`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white sm:hidden"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </span>
            </span>

            <span className="mt-2.5 block text-sm font-medium text-slate-900 dark:text-slate-100">
              {term.simpleMeaning}
            </span>
            <span className="mt-1.5 block text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {term.deepExplanation}
            </span>
            {term.memoryTip && (
              <span className="mt-2 block rounded-lg bg-amber-50 px-2.5 py-1.5 text-xs text-amber-900 dark:bg-amber-950/60 dark:text-amber-200">
                Memory hook: {term.memoryTip}
              </span>
            )}
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
};

interface InteractiveTextProps {
  text: string;
  className?: string;
}

export const InteractiveText: React.FC<InteractiveTextProps> = ({ text, className = '' }) => {
  const tokenRegex = /\[\[([a-zA-Z0-9_-]+)\|([^\]]+)\]\]/g;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const [, termId, displayLabel] = match;
    parts.push(<InteractiveWord key={`${termId}-${match.index}`} termId={termId} label={displayLabel} />);
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return <span className={className}>{parts}</span>;
};
