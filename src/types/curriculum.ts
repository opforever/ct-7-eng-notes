export type AppSection =
  | 'overview'
  | 'unit10'
  | 'idioms'
  | 'composition'
  | 'grammar'
  | 'paper';

export interface GlossaryTerm {
  id: string;
  word: string;
  pronunciation: string;
  partOfSpeech: string;
  simpleMeaning: string;
  deepExplanation: string;
  example: string;
  memoryTip?: string;
}

export interface TextbookParagraph {
  id: string;
  pageNumber: 115 | 116 | 117;
  speakerOrContext?: string;
  annotatedText: string;
  plainText: string;
  whileReadingPrompt?: {
    label: 'Pre-Reading' | 'While-Reading' | 'Post-Reading';
    question: string;
    modelAnswer: string;
    keyPoints: string[];
  };
}

export interface ExamQuestionAnswer {
  id: string;
  category: 'Pre-Reading' | 'While-Reading' | 'Post-Reading' | 'Section B (Short Q&A)' | 'Character & Theme';
  marks: number;
  question: string;
  annotatedAnswer: string;
  plainAnswer: string;
  examinerTip: string;
}

export interface IdiomEntry {
  number: number;
  idiom: string;
  meaning: string;
  deepOrigin: string;
  urduHint: string;
  sentences: {
    annotated: string;
    plain: string;
    contextLabel: string;
  }[];
  commonMistake: string;
  practiceQuestion: {
    prompt: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

export interface CompositionSegment {
  id: string;
  role: string;
  marksNote: string;
  ruleTip: string;
  annotatedText: string;
  plainText: string;
  highlightType?: 'format' | 'topic' | 'evidence' | 'linker' | 'conclusion';
}

export interface LetterOrReportEntry {
  id: string;
  kind: 'letter' | 'report';
  title: string;
  examPrompt: string;
  totalMarks: number;
  audience: string;
  formatChecklist: string[];
  deepStrategy: string;
  segments: CompositionSegment[];
}

export interface ParagraphEntry {
  id: string;
  title: string;
  examPrompt: string;
  totalMarks: number;
  wordCountTarget: string;
  deepStrategy: string;
  segments: CompositionSegment[];
}

export interface GrammarRuleCard {
  id: string;
  title: string;
  formula: string;
  intuition: string;
  annotatedExamples: {
    correct: string;
    incorrect?: string;
    why: string;
  }[];
}

export interface GrammarQuizItem {
  id: string;
  topicId: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface GrammarTopic {
  id: 'conditionals' | 'confusing-subjects' | 'verb' | 'adjective' | 'preposition' | 'passive-present';
  title: string;
  subtitle: string;
  fbiseWeightage: string;
  zeroToFluentIntro: string;
  mentalModel: string;
  rules: GrammarRuleCard[];
  examTraps: {
    trap: string;
    wrong: string;
    right: string;
    reason: string;
  }[];
  quizzes: GrammarQuizItem[];
}

export interface PaperSectionBlueprint {
  section: 'Section A' | 'Section B' | 'Section C';
  title: string;
  marks: number;
  timeRecommended: string;
  focus: string;
  breakdown: {
    questionNo: string;
    description: string;
    marks: number;
    syllabusAlignment: string;
  }[];
}

export interface ModelPaperMcq {
  id: number;
  sourceTag: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}
