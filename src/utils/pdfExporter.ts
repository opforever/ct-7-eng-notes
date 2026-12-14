import { jsPDF } from 'jspdf';
import { UNIT10_METADATA, UNIT10_PARAGRAPHS, AUTHOR_BIOGRAPHY_BOX, UNIT10_EXAM_QA } from '../data/unit10Data';
import { IDIOMS_DATA } from '../data/idiomsData';
import { LETTERS_DATA, REPORTS_DATA, PARAGRAPHS_DATA } from '../data/compositionData';
import { GRAMMAR_TOPICS } from '../data/grammarData';
import {
  FBISE_THEORY_BLUEPRINT,
  MODEL_PAPER_SECTION_A_MCQS,
  MODEL_PAPER_SECTION_B_SOLVED,
  MODEL_PAPER_SECTION_C_GUIDE
} from '../data/fbisePaperData';
import { GLOSSARY_TERMS } from '../data/glossaryData';

export type PdfExportScope = 'all' | 'unit10' | 'idioms' | 'composition' | 'grammar' | 'paper';

class PdfWriter {
  private doc: jsPDF;
  private y = 20;
  private readonly margin = 16;
  private readonly pageWidth = 210;
  private readonly contentWidth = 210 - 32;
  private readonly pageBottom = 278;

  constructor(private docTitle: string) {
    this.doc = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait' });
    this.drawHeaderBanner(docTitle);
  }

  private drawHeaderBanner(title: string) {
    this.doc.setFillColor(15, 23, 42);
    this.doc.rect(0, 0, this.pageWidth, 22, 'F');
    this.doc.setTextColor(255, 255, 255);
    this.doc.setFont('helvetica', 'bold');
    this.doc.setFontSize(13);
    this.doc.text('FBISE ENGLISH THEORY MASTERY', this.margin, 10);
    this.doc.setFont('helvetica', 'normal');
    this.doc.setFontSize(9.5);
    this.doc.setTextColor(191, 219, 254);
    this.doc.text(title, this.margin, 16.5);
    this.y = 30;
  }

  private ensureSpace(neededMm: number) {
    if (this.y + neededMm > this.pageBottom) {
      this.doc.addPage();
      this.y = 18;
    }
  }

  public addSectionTitle(text: string) {
    this.ensureSpace(14);
    this.y += 3;
    this.doc.setFillColor(239, 246, 255);
    this.doc.rect(this.margin, this.y - 5, this.contentWidth, 8.5, 'F');
    this.doc.setFont('helvetica', 'bold');
    this.doc.setFontSize(11.5);
    this.doc.setTextColor(29, 78, 216);
    this.doc.text(text, this.margin + 2.5, this.y + 0.8);
    this.y += 8;
  }

  public addSubheading(text: string) {
    this.ensureSpace(9);
    this.y += 1.5;
    this.doc.setFont('helvetica', 'bold');
    this.doc.setFontSize(10.5);
    this.doc.setTextColor(15, 23, 42);
    const lines = this.doc.splitTextToSize(text, this.contentWidth);
    for (const line of lines) {
      this.ensureSpace(5.5);
      this.doc.text(line, this.margin, this.y);
      this.y += 5;
    }
  }

  public addBody(text: string, opts?: { bold?: boolean; italic?: boolean; indent?: number; color?: [number, number, number] }) {
    const indent = opts?.indent ?? 0;
    const style = opts?.bold ? 'bold' : opts?.italic ? 'italic' : 'normal';
    this.doc.setFont('helvetica', style);
    this.doc.setFontSize(9.5);
    const [r, g, b] = opts?.color ?? [51, 65, 85];
    this.doc.setTextColor(r, g, b);

    const paragraphs = text.split('\n');
    for (const para of paragraphs) {
      if (!para.trim()) {
        this.y += 2.5;
        continue;
      }
      const lines = this.doc.splitTextToSize(para, this.contentWidth - indent);
      for (const line of lines) {
        this.ensureSpace(5);
        this.doc.text(line, this.margin + indent, this.y);
        this.y += 4.6;
      }
    }
    this.y += 1.5;
  }

  public addDivider() {
    this.ensureSpace(6);
    this.doc.setDrawColor(226, 232, 240);
    this.doc.line(this.margin, this.y, this.pageWidth - this.margin, this.y);
    this.y += 4;
  }

  public save(filename: string) {
    const totalPages = this.doc.getNumberOfPages();
    for (let i = 1; i <= totalPages; i++) {
      this.doc.setPage(i);
      this.doc.setFont('helvetica', 'normal');
      this.doc.setFontSize(8);
      this.doc.setTextColor(100, 116, 139);
      this.doc.text(
        `FBISE HSSC English Theory Guide · ${this.docTitle}`,
        this.margin,
        288
      );
      this.doc.text(`Page ${i} of ${totalPages}`, this.pageWidth - this.margin - 20, 288);
    }
    this.doc.save(filename);
  }
}

function appendUnit10(pdf: PdfWriter) {
  pdf.addSectionTitle(`${UNIT10_METADATA.unitNumber}: ${UNIT10_METADATA.title}`);
  pdf.addBody(`${UNIT10_METADATA.author} | ${UNIT10_METADATA.textbookPages}`, { italic: true, color: [71, 85, 105] });
  pdf.addBody(`Overview: ${UNIT10_METADATA.overview}`);

  pdf.addSubheading('Complete Textbook Text (Pages 115–117)');
  UNIT10_PARAGRAPHS.forEach((p) => {
    pdf.addBody(`[Page ${p.pageNumber}] ${p.plainText}`);
    if (p.whileReadingPrompt) {
      pdf.addBody(`${p.whileReadingPrompt.label}: ${p.whileReadingPrompt.question}`, { bold: true, indent: 4, color: [29, 78, 216] });
      pdf.addBody(`Model Answer: ${p.whileReadingPrompt.modelAnswer}`, { indent: 4 });
    }
  });

  pdf.addSubheading(`About the Author & Subject: ${AUTHOR_BIOGRAPHY_BOX.authorName}`);
  pdf.addBody(AUTHOR_BIOGRAPHY_BOX.authorSummary);
  AUTHOR_BIOGRAPHY_BOX.gladysFacts.forEach((fact) => pdf.addBody(`• ${fact}`, { indent: 3 }));

  pdf.addSubheading('FBISE Exam Solved Q&A and Character/Theme');
  UNIT10_EXAM_QA.forEach((qa) => {
    pdf.addBody(`[${qa.category} · ${qa.marks} Marks] ${qa.question}`, { bold: true });
    pdf.addBody(`Answer: ${qa.plainAnswer}`, { indent: 3 });
    pdf.addBody(`Examiner Tip: ${qa.examinerTip}`, { italic: true, indent: 3, color: [100, 116, 139] });
  });

  pdf.addSubheading('Unit 10 Key Vocabulary Glossary');
  Object.values(GLOSSARY_TERMS)
    .slice(0, 22)
    .forEach((term) => {
      pdf.addBody(`${term.word} (${term.partOfSpeech}, ${term.pronunciation}): ${term.simpleMeaning} — ${term.deepExplanation}`, { indent: 2 });
    });
}

function appendIdioms(pdf: PdfWriter) {
  pdf.addSectionTitle('Idioms 131 – 150: Meanings, Origins & Solved Sentences');
  IDIOMS_DATA.forEach((item) => {
    pdf.addSubheading(`${item.number}. ${item.idiom}`);
    pdf.addBody(`Meaning: ${item.meaning}`, { bold: true });
    pdf.addBody(`Why it means this: ${item.deepOrigin}`, { indent: 3 });
    item.sentences.forEach((s, idx) => {
      pdf.addBody(`Example ${idx + 1} (${s.contextLabel}): ${s.plain}`, { indent: 3 });
    });
    pdf.addBody(`Common Trap: ${item.commonMistake}`, { italic: true, indent: 3, color: [180, 83, 9] });
  });
}

function appendComposition(pdf: PdfWriter) {
  pdf.addSectionTitle('Formal Letters (FBISE Section C — 10 Marks Each)');
  LETTERS_DATA.forEach((letter) => {
    pdf.addSubheading(`${letter.title}`);
    pdf.addBody(`Prompt: ${letter.examPrompt}`, { italic: true });
    letter.segments.forEach((seg) => {
      pdf.addBody(`[${seg.role} — ${seg.marksNote}]`, { bold: true, color: [29, 78, 216] });
      pdf.addBody(seg.plainText, { indent: 3 });
    });
    pdf.addDivider();
  });

  pdf.addSectionTitle('Report Writing (FBISE Section C — 10 Marks Each)');
  REPORTS_DATA.forEach((rep) => {
    pdf.addSubheading(`${rep.title}`);
    pdf.addBody(`Prompt: ${rep.examPrompt}`, { italic: true });
    rep.segments.forEach((seg) => {
      pdf.addBody(`[${seg.role} — ${seg.marksNote}]`, { bold: true, color: [29, 78, 216] });
      pdf.addBody(seg.plainText, { indent: 3 });
    });
    pdf.addDivider();
  });

  pdf.addSectionTitle('Paragraph Writing (FBISE Section C — Single Cohesive Paragraph)');
  PARAGRAPHS_DATA.forEach((para) => {
    pdf.addSubheading(`${para.title} (${para.wordCountTarget})`);
    const full = para.segments.map((s) => s.plainText).join('');
    pdf.addBody(full);
    pdf.addDivider();
  });
}

function appendGrammar(pdf: PdfWriter) {
  pdf.addSectionTitle('Grammar Deep Mastery (All 6 Core FBISE Topics)');
  GRAMMAR_TOPICS.forEach((topic) => {
    pdf.addSubheading(`${topic.title} — ${topic.fbiseWeightage}`);
    pdf.addBody(topic.zeroToFluentIntro);
    pdf.addBody(`Mental Model: ${topic.mentalModel}`, { italic: true, color: [29, 78, 216] });
    topic.rules.forEach((rule) => {
      pdf.addBody(`${rule.title}`, { bold: true, indent: 2 });
      pdf.addBody(`Formula: ${rule.formula}`, { indent: 4, color: [15, 23, 42] });
      pdf.addBody(rule.intuition, { indent: 4 });
      rule.annotatedExamples.forEach((ex) => {
        pdf.addBody(`✓ ${ex.correct}`, { indent: 5 });
        if (ex.incorrect) pdf.addBody(`✗ Wrong: ${ex.incorrect}`, { indent: 5, color: [185, 28, 28] });
        pdf.addBody(`Why: ${ex.why}`, { indent: 5, italic: true });
      });
    });
    pdf.addDivider();
  });
}

function appendModelPaper(pdf: PdfWriter) {
  pdf.addSectionTitle('FBISE HSSC-I English Theory Paper Pattern (100 Marks — No Formative/PBA)');
  FBISE_THEORY_BLUEPRINT.forEach((sec) => {
    pdf.addSubheading(`${sec.section}: ${sec.title} (${sec.marks} Marks · ${sec.timeRecommended})`);
    sec.breakdown.forEach((row) => {
      pdf.addBody(`${row.questionNo} (${row.marks} Marks): ${row.description} [${row.syllabusAlignment}]`, { indent: 3 });
    });
  });

  pdf.addSectionTitle('Solved Model Paper — Section A (20 MCQs × 1 = 20 Marks)');
  MODEL_PAPER_SECTION_A_MCQS.forEach((mcq) => {
    pdf.addBody(`${mcq.id}. [${mcq.sourceTag}] ${mcq.question}`, { bold: true });
    mcq.options.forEach((opt, idx) => {
      const prefix = String.fromCharCode(65 + idx);
      const isRight = idx === mcq.correctIndex;
      pdf.addBody(`${prefix}) ${opt}${isRight ? '  [CORRECT]' : ''}`, {
        indent: 4,
        bold: isRight,
        color: isRight ? [5, 150, 105] : [51, 65, 85]
      });
    });
    pdf.addBody(`Explanation: ${mcq.explanation}`, { indent: 4, italic: true });
  });

  pdf.addSectionTitle('Solved Model Paper — Section B (40 Marks)');
  pdf.addSubheading(MODEL_PAPER_SECTION_B_SOLVED.q2PassageTitle);
  pdf.addBody(MODEL_PAPER_SECTION_B_SOLVED.passageExcerpt, { italic: true });
  MODEL_PAPER_SECTION_B_SOLVED.questions.forEach((item) => {
    pdf.addBody(`(${item.no}) [${item.marks} Marks] ${item.q}`, { bold: true });
    pdf.addBody(`Ans: ${item.a}`, { indent: 3 });
  });

  pdf.addSubheading('Q.3 — Short Answer Questions (12 Marks)');
  MODEL_PAPER_SECTION_B_SOLVED.q3ShortQuestions.forEach((item) => {
    pdf.addBody(`(${item.no}) [${item.marks} Marks] ${item.q}`, { bold: true });
    pdf.addBody(`Ans: ${item.a}`, { indent: 3 });
  });

  pdf.addSubheading('Q.4 — Applied Grammar (8 Marks)');
  MODEL_PAPER_SECTION_B_SOLVED.q4AppliedGrammar.forEach((item) => {
    pdf.addBody(`(${item.no}) [${item.marks} Marks] ${item.prompt}`, { bold: true });
    pdf.addBody(`Ans: ${item.answer}`, { indent: 3 });
  });

  pdf.addSectionTitle('Solved Model Paper — Section C (40 Marks)');
  pdf.addBody(`${MODEL_PAPER_SECTION_C_GUIDE.q5.title}: ${MODEL_PAPER_SECTION_C_GUIDE.q5.instruction}`);
  pdf.addBody(`Rubric: ${MODEL_PAPER_SECTION_C_GUIDE.q5.rubric}`, { italic: true, indent: 3 });
  pdf.addBody(`${MODEL_PAPER_SECTION_C_GUIDE.q6.title}: ${MODEL_PAPER_SECTION_C_GUIDE.q6.instruction}`);
  pdf.addBody(`Rubric: ${MODEL_PAPER_SECTION_C_GUIDE.q6.rubric}`, { italic: true, indent: 3 });
  pdf.addBody(`${MODEL_PAPER_SECTION_C_GUIDE.q7.title}: ${MODEL_PAPER_SECTION_C_GUIDE.q7.instruction}`);
  pdf.addBody(`Rubric: ${MODEL_PAPER_SECTION_C_GUIDE.q7.rubric}`, { italic: true, indent: 3 });
  pdf.addSubheading(MODEL_PAPER_SECTION_C_GUIDE.q8.title);
  MODEL_PAPER_SECTION_C_GUIDE.q8.sampleIdioms.forEach((ex) => {
    pdf.addBody(`• ${ex.idiom}: ${ex.sentence}`, { indent: 3 });
  });
}

export function exportStudyPdf(scope: PdfExportScope): void {
  const titleMap: Record<PdfExportScope, { title: string; file: string }> = {
    all: {
      title: 'Complete Syllabus Guide + 100-Mark FBISE Model Theory Paper',
      file: 'FBISE-English-Complete-Theory-Guide.pdf'
    },
    unit10: {
      title: 'Unit 10 Complete — The Small Woman (Gladys Aylward)',
      file: 'FBISE-Unit-10-Gladys-Aylward.pdf'
    },
    idioms: {
      title: 'Idioms 131 – 150 Complete Study Pack',
      file: 'FBISE-Idioms-131-150.pdf'
    },
    composition: {
      title: 'Letters, Reports & Paragraph Writing Complete Pack',
      file: 'FBISE-Letters-Reports-Paragraphs.pdf'
    },
    grammar: {
      title: 'Grammar Mastery — 6 Core Topics & Passive Voice',
      file: 'FBISE-Grammar-Mastery.pdf'
    },
    paper: {
      title: 'FBISE 100-Mark Solved Model Theory Paper',
      file: 'FBISE-100-Mark-Solved-Model-Paper.pdf'
    }
  };

  const meta = titleMap[scope];
  const pdf = new PdfWriter(meta.title);

  if (scope === 'all') {
    appendModelPaper(pdf);
    appendUnit10(pdf);
    appendIdioms(pdf);
    appendComposition(pdf);
    appendGrammar(pdf);
  } else if (scope === 'unit10') {
    appendUnit10(pdf);
  } else if (scope === 'idioms') {
    appendIdioms(pdf);
  } else if (scope === 'composition') {
    appendComposition(pdf);
  } else if (scope === 'grammar') {
    appendGrammar(pdf);
  } else if (scope === 'paper') {
    appendModelPaper(pdf);
  }

  pdf.save(meta.file);
}
