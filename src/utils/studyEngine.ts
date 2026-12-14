import type { PaperSectionBlueprint } from '../types/curriculum';

export interface PassiveTransformPreset {
  id: string;
  tense: 'Present Indefinite' | 'Present Continuous' | 'Present Perfect';
  polarity: 'Affirmative' | 'Negative' | 'Interrogative';
  active: string;
  subject: string;
  verbPhrase: string;
  object: string;
  passive: string;
  beHelper: string;
  pastParticiple: string;
  agent: string;
  stepNotes: string[];
}

export interface ConditionalBuildResult {
  type: 'Zero' | 'First' | 'Second' | 'Third';
  conditionClause: string;
  resultClause: string;
  fullSentence: string;
  formula: string;
  meaning: string;
  probabilityLabel: string;
}

export const PASSIVE_PRESETS: PassiveTransformPreset[] = [
  {
    id: 'indef-aff',
    tense: 'Present Indefinite',
    polarity: 'Affirmative',
    active: 'Gladys Aylward leads the orphans.',
    subject: 'Gladys Aylward',
    verbPhrase: 'leads',
    object: 'the orphans',
    passive: 'The orphans are led by Gladys Aylward.',
    beHelper: 'are',
    pastParticiple: 'led',
    agent: 'by Gladys Aylward',
    stepNotes: [
      'Move object "the orphans" to the subject position.',
      'Choose plural present helper "are" (since "orphans" is plural).',
      'Convert main verb "leads" to V3 (Past Participle): "led".',
      'Add agent "by Gladys Aylward" at the end.'
    ]
  },
  {
    id: 'indef-neg',
    tense: 'Present Indefinite',
    polarity: 'Negative',
    active: 'The soldiers do not ignore the children.',
    subject: 'The soldiers',
    verbPhrase: 'do not ignore',
    object: 'the children',
    passive: 'The children are not ignored by the soldiers.',
    beHelper: 'are not',
    pastParticiple: 'ignored',
    agent: 'by the soldiers',
    stepNotes: [
      'Drop "do/does" because Passive Voice uses "is/am/are" directly.',
      'Move "the children" to the front.',
      'Insert "are not" + V3 "ignored".',
      'Add agent "by the soldiers".'
    ]
  },
  {
    id: 'indef-int',
    tense: 'Present Indefinite',
    polarity: 'Interrogative',
    active: 'Does the officer salute the children?',
    subject: 'the officer',
    verbPhrase: 'Does ... salute',
    object: 'the children',
    passive: 'Are the children saluted by the officer?',
    beHelper: 'Are',
    pastParticiple: 'saluted',
    agent: 'by the officer',
    stepNotes: [
      'Replace "Does" with "Is/Am/Are" matching the new subject ("the children" -> "Are").',
      'Place "Are" at the very beginning to keep question order.',
      'Convert "salute" to V3 "saluted".',
      'End with "by the officer?".'
    ]
  },
  {
    id: 'cont-aff',
    tense: 'Present Continuous',
    polarity: 'Affirmative',
    active: 'The soldiers are ferrying the refugees.',
    subject: 'The soldiers',
    verbPhrase: 'are ferrying',
    object: 'the refugees',
    passive: 'The refugees are being ferried by the soldiers.',
    beHelper: 'are being',
    pastParticiple: 'ferried',
    agent: 'by the soldiers',
    stepNotes: [
      'Keep "-ing" meaning alive using the mandatory bridge word "being".',
      'Move "the refugees" to the front and pair with "are being".',
      'Convert "ferrying" to V3 "ferried".',
      'Add "by the soldiers".'
    ]
  },
  {
    id: 'cont-neg',
    tense: 'Present Continuous',
    polarity: 'Negative',
    active: 'The reporter is not concealing the facts.',
    subject: 'The reporter',
    verbPhrase: 'is not concealing',
    object: 'the facts',
    passive: 'The facts are not being concealed by the reporter.',
    beHelper: 'are not being',
    pastParticiple: 'concealed',
    agent: 'by the reporter',
    stepNotes: [
      'New subject "the facts" is plural, so "is" becomes "are".',
      'Place "not" strictly between "are" and "being" ("are not being").',
      'Use V3 "concealed" + "by the reporter".'
    ]
  },
  {
    id: 'cont-int',
    tense: 'Present Continuous',
    polarity: 'Interrogative',
    active: 'Is the principal improving discipline?',
    subject: 'the principal',
    verbPhrase: 'Is ... improving',
    object: 'discipline',
    passive: 'Is discipline being improved by the principal?',
    beHelper: 'Is ... being',
    pastParticiple: 'improved',
    agent: 'by the principal',
    stepNotes: [
      'Singular subject "discipline" keeps "Is" at the start.',
      'Place "being" right after the new subject: "Is discipline being...".',
      'Use V3 "improved" + "by the principal?".'
    ]
  },
  {
    id: 'perf-aff',
    tense: 'Present Perfect',
    polarity: 'Affirmative',
    active: 'The officer has arranged a boat.',
    subject: 'The officer',
    verbPhrase: 'has arranged',
    object: 'a boat',
    passive: 'A boat has been arranged by the officer.',
    beHelper: 'has been',
    pastParticiple: 'arranged',
    agent: 'by the officer',
    stepNotes: [
      'Present Perfect Passive ALWAYS inserts "been" between has/have and V3.',
      'Move "a boat" (singular) -> "has been".',
      'Keep V3 "arranged" + "by the officer".'
    ]
  },
  {
    id: 'perf-neg',
    tense: 'Present Perfect',
    polarity: 'Negative',
    active: 'The authorities have not built a children park.',
    subject: 'The authorities',
    verbPhrase: 'have not built',
    object: 'a children park',
    passive: 'A children park has not been built by the authorities.',
    beHelper: 'has not been',
    pastParticiple: 'built',
    agent: 'by the authorities',
    stepNotes: [
      'Object "A children park" is singular -> change "have" to "has".',
      'Put "not" between "has" and "been": "has not been".',
      'Use V3 "built" + "by the authorities".'
    ]
  },
  {
    id: 'perf-int',
    tense: 'Present Perfect',
    polarity: 'Interrogative',
    active: 'Have they obeyed the rules?',
    subject: 'they',
    verbPhrase: 'Have ... obeyed',
    object: 'the rules',
    passive: 'Have the rules been obeyed by them?',
    beHelper: 'Have ... been',
    pastParticiple: 'obeyed',
    agent: 'by them',
    stepNotes: [
      'Plural object "the rules" keeps "Have" at the front.',
      'Place "been" after the new subject: "Have the rules been...".',
      'Pronoun "they" changes to object form "them" after "by".'
    ]
  }
];

export function findPassivePreset(
  tense: PassiveTransformPreset['tense'],
  polarity: PassiveTransformPreset['polarity']
): PassiveTransformPreset {
  const found = PASSIVE_PRESETS.find((p) => p.tense === tense && p.polarity === polarity);
  return found ?? PASSIVE_PRESETS[0];
}

export const CONDITIONAL_SCENARIOS: Record<
  ConditionalBuildResult['type'],
  ConditionalBuildResult
> = {
  Zero: {
    type: 'Zero',
    conditionClause: 'If students follow strict discipline',
    resultClause: 'college results improve automatically.',
    fullSentence: 'If students follow strict discipline, college results improve automatically.',
    formula: 'If + Present Simple, Present Simple',
    meaning: 'Always true scientific fact, general truth, or natural law.',
    probabilityLabel: '100% Universal Fact'
  },
  First: {
    type: 'First',
    conditionClause: 'If the City Nazim approves the park',
    resultClause: 'children will have a safe playground.',
    fullSentence: 'If the City Nazim approves the park, children will have a safe playground.',
    formula: 'If + Present Simple, will + Base Verb (V1)',
    meaning: 'Real, realistic, and likely future outcome.',
    probabilityLabel: 'Real Future Possibility'
  },
  Second: {
    type: 'Second',
    conditionClause: 'If I were the City Nazim',
    resultClause: 'I would build parks in every sector.',
    fullSentence: 'If I were the City Nazim, I would build parks in every sector.',
    formula: 'If + Past Simple (were/V2), would + Base Verb (V1)',
    meaning: 'Imaginary, hypothetical, or unlikely present/future scenario.',
    probabilityLabel: 'Imaginary Present / Unlikely'
  },
  Third: {
    type: 'Third',
    conditionClause: 'If Gladys Aylward had stayed behind',
    resultClause: 'the orphans would not have reached Sian safely.',
    fullSentence: 'If Gladys Aylward had stayed behind, the orphans would not have reached Sian safely.',
    formula: 'If + Past Perfect (had + V3), would have + V3',
    meaning: 'Unreal past condition — looking back at history that cannot be changed.',
    probabilityLabel: '0% Unreal Past Regret / History'
  }
};

export function getConditionalScenario(
  type: ConditionalBuildResult['type']
): ConditionalBuildResult {
  return CONDITIONAL_SCENARIOS[type];
}

export function validatePaperBlueprintTotal(sections: PaperSectionBlueprint[]): {
  totalMarks: number;
  isValid100: boolean;
  sectionTotals: { section: string; expected: number; actualItemsSum: number; matches: boolean }[];
} {
  const sectionTotals = sections.map((sec) => {
    const actualItemsSum = sec.breakdown.reduce((sum, item) => sum + item.marks, 0);
    return {
      section: sec.section,
      expected: sec.marks,
      actualItemsSum,
      matches: sec.marks === actualItemsSum
    };
  });
  const totalMarks = sections.reduce((sum, sec) => sum + sec.marks, 0);
  return {
    totalMarks,
    isValid100: totalMarks === 100 && sectionTotals.every((s) => s.matches),
    sectionTotals
  };
}

export function scoreQuizAnswers(
  correctIndices: number[],
  userAnswers: Record<number, number>
): { answered: number; correct: number; total: number; percentage: number } {
  const total = correctIndices.length;
  let answered = 0;
  let correct = 0;
  correctIndices.forEach((rightIdx, idx) => {
    if (typeof userAnswers[idx] === 'number') {
      answered += 1;
      if (userAnswers[idx] === rightIdx) {
        correct += 1;
      }
    }
  });
  const percentage = total === 0 ? 0 : Math.round((correct / total) * 100);
  return { answered, correct, total, percentage };
}

export function filterIdioms<T extends { number: number; idiom: string; meaning: string }>(
  items: T[],
  query: string
): T[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return items;
  return items.filter(
    (item) =>
      String(item.number).includes(normalized) ||
      item.idiom.toLowerCase().includes(normalized) ||
      item.meaning.toLowerCase().includes(normalized)
  );
}
