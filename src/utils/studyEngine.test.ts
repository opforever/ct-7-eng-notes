import test from 'node:test';
import assert from 'node:assert/strict';
import {
  findPassivePreset,
  getConditionalScenario,
  validatePaperBlueprintTotal,
  scoreQuizAnswers,
  filterIdioms
} from './studyEngine';
import type { PaperSectionBlueprint } from '../types/curriculum';

test('findPassivePreset returns accurate passive transformations for all Present tenses', () => {
  const ind = findPassivePreset('Present Indefinite', 'Affirmative');
  assert.equal(ind.beHelper, 'are');
  assert.match(ind.passive, /are led by/);

  const cont = findPassivePreset('Present Continuous', 'Negative');
  assert.equal(cont.beHelper, 'are not being');
  assert.match(cont.passive, /are not being concealed/);

  const perf = findPassivePreset('Present Perfect', 'Interrogative');
  assert.equal(perf.beHelper, 'Have ... been');
  assert.match(perf.passive, /^Have the rules been obeyed/);
});

test('getConditionalScenario matches exact tense formulas', () => {
  const second = getConditionalScenario('Second');
  assert.match(second.formula, /were\/V2/);
  assert.match(second.fullSentence, /If I were/);

  const third = getConditionalScenario('Third');
  assert.match(third.formula, /had \+ V3/);
  assert.match(third.fullSentence, /would not have reached/);
});

test('validatePaperBlueprintTotal confirms 100 theory marks exact alignment', () => {
  const sample: PaperSectionBlueprint[] = [
    {
      section: 'Section A',
      title: 'Objective',
      marks: 20,
      timeRecommended: '25 mins',
      focus: 'MCQs',
      breakdown: [{ questionNo: 'Q1', description: '20 MCQs', marks: 20, syllabusAlignment: 'All' }]
    },
    {
      section: 'Section B',
      title: 'Short Qs',
      marks: 40,
      timeRecommended: '75 mins',
      focus: 'Comprehension',
      breakdown: [{ questionNo: 'Q2', description: 'Comprehension', marks: 40, syllabusAlignment: 'Unit 10' }]
    },
    {
      section: 'Section C',
      title: 'Composition',
      marks: 40,
      timeRecommended: '80 mins',
      focus: 'Letters/Reports/Paragraphs/Grammar',
      breakdown: [{ questionNo: 'Q3-6', description: 'Writing', marks: 40, syllabusAlignment: 'Writing' }]
    }
  ];
  const result = validatePaperBlueprintTotal(sample);
  assert.equal(result.totalMarks, 100);
  assert.equal(result.isValid100, true);
});

test('scoreQuizAnswers calculates answered, correct, and percentage accurately', () => {
  const res = scoreQuizAnswers([0, 2, 1, 3], { 0: 0, 1: 1, 2: 1 });
  assert.equal(res.answered, 3);
  assert.equal(res.correct, 2);
  assert.equal(res.total, 4);
  assert.equal(res.percentage, 50);
});

import { FBISE_THEORY_BLUEPRINT } from '../data/fbisePaperData';
import { IDIOMS_DATA } from '../data/idiomsData';
import { UNIT10_PARAGRAPHS, UNIT10_EXAM_QA } from '../data/unit10Data';
import { LETTERS_DATA, REPORTS_DATA, PARAGRAPHS_DATA } from '../data/compositionData';
import { GLOSSARY_TERMS } from '../data/glossaryData';

test('filterIdioms matches by number, phrase, or meaning', () => {
  const items = [
    { number: 131, idiom: 'To cry wolf', meaning: 'To raise a false alarm' },
    { number: 147, idiom: 'Face the music', meaning: 'Accept unpleasant consequences' }
  ];
  assert.equal(filterIdioms(items, '131').length, 1);
  assert.equal(filterIdioms(items, 'music').length, 1);
  assert.equal(filterIdioms(items, 'alarm').length, 1);
  assert.equal(filterIdioms(items, '').length, 2);
});

test('FBISE_THEORY_BLUEPRINT equals exact 100 theory marks', () => {
  const check = validatePaperBlueprintTotal(FBISE_THEORY_BLUEPRINT);
  assert.equal(check.totalMarks, 100);
  assert.equal(check.isValid100, true);
});

test('IDIOMS_DATA contains every number sequentially from 131 to 150', () => {
  assert.equal(IDIOMS_DATA.length, 20);
  IDIOMS_DATA.forEach((item, idx) => {
    assert.equal(item.number, 131 + idx);
  });
});

test('all [[termId|label]] glossary tokens resolve in GLOSSARY_TERMS', () => {
  const texts: string[] = [
    ...UNIT10_PARAGRAPHS.map((p) => p.annotatedText),
    ...UNIT10_EXAM_QA.map((q) => q.annotatedAnswer),
    ...IDIOMS_DATA.flatMap((i) => i.sentences.map((s) => s.annotated)),
    ...LETTERS_DATA.flatMap((l) => [l.deepStrategy, ...l.segments.map((s) => s.annotatedText)]),
    ...REPORTS_DATA.flatMap((r) => [r.deepStrategy, ...r.segments.map((s) => s.annotatedText)]),
    ...PARAGRAPHS_DATA.flatMap((p) => [p.deepStrategy, ...p.segments.map((s) => s.annotatedText)])
  ];

  const regex = /\[\[([a-zA-Z0-9_-]+)\|([^\]]+)\]\]/g;
  const missing: string[] = [];
  for (const t of texts) {
    let m: RegExpExecArray | null;
    while ((m = regex.exec(t)) !== null) {
      if (!GLOSSARY_TERMS[m[1]]) {
        missing.push(m[1]);
      }
    }
  }
  assert.deepEqual(missing, []);
});

