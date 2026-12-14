import type { ModelPaperMcq, PaperSectionBlueprint } from '../types/curriculum';

export const FBISE_THEORY_BLUEPRINT: PaperSectionBlueprint[] = [
  {
    section: 'Section A',
    title: 'Objective Type (MCQs)',
    marks: 20,
    timeRecommended: '25 Minutes',
    focus: 'Textual vocabulary, reading inference, idioms & contextual grammar accuracy',
    breakdown: [
      {
        questionNo: 'Q.1 (1–6)',
        description: 'Unit Comprehension & Contextual Vocabulary / Synonyms',
        marks: 6,
        syllabusAlignment: 'Unit 10 (Gladys Aylward text & author biography)'
      },
      {
        questionNo: 'Q.1 (7–10)',
        description: 'Idioms & Phrasal Verbs Usage in Context',
        marks: 4,
        syllabusAlignment: 'Idioms 131 – 150'
      },
      {
        questionNo: 'Q.1 (11–20)',
        description: 'Applied Grammar (Conditionals, Confusing Subjects, Verbs, Adjectives, Prepositions, Present Passive)',
        marks: 10,
        syllabusAlignment: 'All 6 Core Grammar Modules'
      }
    ]
  },
  {
    section: 'Section B',
    title: 'Reading Comprehension, Short Q&A & Applied Grammar',
    marks: 40,
    timeRecommended: '75 Minutes',
    focus: 'Passage comprehension, Unit 10 short answers, textual analysis & sentence-level grammar',
    breakdown: [
      {
        questionNo: 'Q.2',
        description: 'Reading Comprehension of Passage (5 Short Questions × 3 Marks + Vocabulary/Central Idea = 20 Marks)',
        marks: 20,
        syllabusAlignment: 'Unit 10 Passage (Pages 115–117) & SLO Inference'
      },
      {
        questionNo: 'Q.3',
        description: 'Short Answer Questions (Attempt 4 out of 6 × 3 Marks: Pre/While/Post-Reading, Theme & Character)',
        marks: 12,
        syllabusAlignment: 'Unit 10 Analytical Questions'
      },
      {
        questionNo: 'Q.4',
        description: 'Applied Grammar Transformation & Error Correction (Conditionals, Subject-Verb Agreement, Present Passive)',
        marks: 8,
        syllabusAlignment: 'Grammar Modules (4 sentences × 2 Marks)'
      }
    ]
  },
  {
    section: 'Section C',
    title: 'Extended Composition & Idiomatic Expression',
    marks: 40,
    timeRecommended: '80 Minutes',
    focus: 'Formal Letters, Reports, Paragraph Writing & Idioms in Original Sentences',
    breakdown: [
      {
        questionNo: 'Q.5',
        description: 'Formal Letter Writing (Choice between Official Letter to City Nazim / Letter to Editor)',
        marks: 10,
        syllabusAlignment: 'Children’s Park / Unemployment / Law & Order'
      },
      {
        questionNo: 'Q.6',
        description: 'Report Writing (Newspaper Survey Report OR Formal Report to Principal)',
        marks: 10,
        syllabusAlignment: 'Drug Addiction Survey / College Discipline Report'
      },
      {
        questionNo: 'Q.7',
        description: 'Paragraph Writing (2 Topics × 6 Marks OR 1 Extended Cohesive Paragraph + Outline)',
        marks: 12,
        syllabusAlignment: 'Democracy, Examinations, Corruption, Sports & Games (Write 2 paragraphs × 6 Marks each = 12 Marks)'
      },
      {
        questionNo: 'Q.8',
        description: 'Use of Idioms in Meaningful Sentences (Attempt 8 out of 12 × 1 Mark)',
        marks: 8,
        syllabusAlignment: 'Idioms 131 – 150'
      }
    ]
  }
];

export const MODEL_PAPER_SECTION_A_MCQS: ModelPaperMcq[] = [
  {
    id: 1,
    sourceTag: 'Unit 10 · Vocabulary',
    question: 'The Chinese Nationalist officer saw his men "straggling" along behind him. The underlined word means:',
    options: ['Marching briskly in straight lines', 'Lagging behind unevenly from tiredness', 'Singing loudly together', 'Climbing a steep mountain'],
    correctIndex: 1,
    explanation: 'Straggling means walking slowly and unevenly behind the main group due to exhaustion.'
  },
  {
    id: 2,
    sourceTag: 'Unit 10 · Vocabulary',
    question: 'Her face had a "sallow" (printed swallow), unhealthy look. "Sallow" means:',
    options: ['Bright and glowing', 'Pale yellow-brown from fatigue/illness', 'Sunburnt red', 'Smiling cheerfully'],
    correctIndex: 1,
    explanation: 'Sallow describes a pale, sickly yellowish complexion caused by exhaustion or illness.'
  },
  {
    id: 3,
    sourceTag: 'Unit 10 · Textual Comprehension',
    question: 'Why did the officer look through his binoculars after hearing the high, wavering sound?',
    options: ['To spot lost horses', 'To locate what he and his men thought might be a Japanese plane', 'To signal the boatmen across the bank', 'To look for food in Yang-cheng'],
    correctIndex: 1,
    explanation: 'Japanese aircraft had been patrolling the Yellow River all week, so his men suspected a plane.'
  },
  {
    id: 4,
    sourceTag: 'Unit 10 · Textual Comprehension',
    question: 'Why did the officer initially tell his men "Wait here. It may be a trick"?',
    options: ['He recognized Gladys as a spy', 'The Japanese had previously driven refugees ahead of them as decoys', 'The children refused to speak Chinese', 'His platoon had lost all weapons'],
    correctIndex: 1,
    explanation: 'Page 115 explicitly states the Japanese had driven refugees before them on many earlier occasions.'
  },
  {
    id: 5,
    sourceTag: 'Unit 10 · Biography',
    question: 'Where did Gladys Aylward finally settle in 1958 and establish her orphanage?',
    options: ['Yang-cheng', 'Sian', 'Taiwan', 'London'],
    correctIndex: 2,
    explanation: 'According to Alan Burgess’s biography box on Page 117, she settled in Taiwan in 1958.'
  },
  {
    id: 6,
    sourceTag: 'Unit 10 · Inference',
    question: 'When the officer called "Good luck, foreigner!" and ordered a salute, his tone showed:',
    options: ['Suspicion and anger', 'Deep admiration and respect', 'Disappointment', 'Mockery'],
    correctIndex: 1,
    explanation: 'He recognized the heroic courage of Gladys and the ragged children crossing a battlefield.'
  },
  {
    id: 7,
    sourceTag: 'Idioms (131–150)',
    question: 'Because he raised false alarms repeatedly, nobody believed him when real danger came; he had ________ too often.',
    options: ['faced the music', 'cried wolf', 'ended in smoke', 'eaten humble pie'],
    correctIndex: 1,
    explanation: 'Idiom 131: "To cry wolf" means raising false alarms until people stop trusting you.'
  },
  {
    id: 8,
    sourceTag: 'Idioms (131–150)',
    question: 'All the elaborate promises of the corrupt contractor ________ when not a single road was repaired.',
    options: ['delivered the goods', 'eked out', 'ended in smoke', 'dawned on'],
    correctIndex: 2,
    explanation: 'Idiom 144: "End in smoke" means failing completely without practical results.'
  },
  {
    id: 9,
    sourceTag: 'Idioms (131–150)',
    question: 'A ________ disappears the moment you face financial hardship.',
    options: ['down to earth colleague', 'fair weather friend', 'fair play umpire', 'die in harness worker'],
    correctIndex: 1,
    explanation: 'Idiom 150: A "fair weather friend" stays only during comfortable times.'
  },
  {
    id: 10,
    sourceTag: 'Idioms (131–150)',
    question: 'After being proved wrong by clear evidence, the boastful critic had to ________.',
    options: ['eat humble pie', 'egg everyone on', 'cry wolf', 'eat his cake and have it too'],
    correctIndex: 0,
    explanation: 'Idiom 143: "Eat humble pie" means admitting error and swallowing pride.'
  },
  {
    id: 11,
    sourceTag: 'Grammar · Conditionals',
    question: 'If the municipal authorities had acted earlier, the neighborhood ________ suffered from congestion.',
    options: ['will not have', 'would not have', 'would not', 'had not'],
    correctIndex: 1,
    explanation: 'Type 3 Conditional ("had acted") requires "would (not) have + V3" in the result clause.'
  },
  {
    id: 12,
    sourceTag: 'Grammar · Conditionals',
    question: 'If I ________ the editor of this newspaper, I would dedicate a weekly column to youth employment.',
    options: ['am', 'was', 'were', 'will be'],
    correctIndex: 2,
    explanation: 'Type 2 hypothetical condition takes subjunctive "were".'
  },
  {
    id: 13,
    sourceTag: 'Grammar · Confusing Subjects',
    question: 'Each of the hundred orphans ________ safely ferried across the Yellow River.',
    options: ['were', 'was', 'have been', 'are'],
    correctIndex: 1,
    explanation: 'Core subject is singular "Each", not plural "orphans".'
  },
  {
    id: 14,
    sourceTag: 'Grammar · Confusing Subjects',
    question: 'Neither the drug peddlers nor their ringleader ________ escaped accountability.',
    options: ['have', 'has', 'are', 'were'],
    correctIndex: 1,
    explanation: 'With "Neither...nor", the verb agrees with the nearest subject ("their ringleader" = singular -> "has").'
  },
  {
    id: 15,
    sourceTag: 'Grammar · Verb',
    question: 'Identify the underlined verbal: "Escorting ragged children across a battlefield was an extraordinary act." ("Escorting")',
    options: ['Finite verb', 'Gerund', 'Past participle', 'Bare infinitive'],
    correctIndex: 1,
    explanation: '"Escorting..." acts as the noun subject of "was", so it is a Gerund.'
  },
  {
    id: 16,
    sourceTag: 'Grammar · Adjective',
    question: 'Choose the correct sentence:',
    options: [
      'A disciplined college is more superior than an undisciplined one.',
      'A disciplined college is superior to an undisciplined one.',
      'A disciplined college is superior than an undisciplined one.',
      'A disciplined college is most superior to an undisciplined one.'
    ],
    correctIndex: 1,
    explanation: 'Latin comparatives (-ior: superior, inferior, senior, junior) take "to" without "more".'
  },
  {
    id: 17,
    sourceTag: 'Grammar · Adjective',
    question: 'Which phrase correctly follows English adjective order (OSASCOMP)?',
    options: [
      'A wooden small old boat',
      'An old wooden small boat',
      'A small old wooden boat',
      'A boat small old wooden'
    ],
    correctIndex: 2,
    explanation: 'Size ("small") -> Age ("old") -> Material ("wooden").'
  },
  {
    id: 18,
    sourceTag: 'Grammar · Preposition',
    question: 'Strict punctuality and silence inside classrooms are conducive ________ better grades.',
    options: ['for', 'with', 'to', 'of'],
    correctIndex: 2,
    explanation: '"Conducive" always takes the fixed preposition "to".'
  },
  {
    id: 19,
    sourceTag: 'Grammar · Preposition',
    question: 'Two boatmen pushed a wooden boat ________ the river and began rowing.',
    options: ['in', 'into', 'among', 'between'],
    correctIndex: 1,
    explanation: '"Into" expresses movement from outside (the bank) to inside (the water).'
  },
  {
    id: 20,
    sourceTag: 'Grammar · Present Passive',
    question: 'Passive voice of "Citizens are demanding strict law and order":',
    options: [
      'Strict law and order is demanded by citizens.',
      'Strict law and order is being demanded by citizens.',
      'Strict law and order has been demanded by citizens.',
      'Strict law and order are being demanded by citizens.'
    ],
    correctIndex: 1,
    explanation: 'Present Continuous Passive uses singular "is" + "being" + V3 ("demanded").'
  }
];

export const MODEL_PAPER_SECTION_B_SOLVED = {
  q2PassageTitle: 'Q.2 — Reading Comprehension Passage (20 Marks)',
  passageExcerpt:
    'The young officer noticed her sway a little as one of the children pushed against her. He looked at her cautiously. "You are ill," he said. "You should find a doctor. The Nationalist troops on the other side of the river will have a doctor." "I am alright," she said. "When we get to Sian, I shall be alright." The soldiers ferried them rapidly to the other side. They returned and more of the children piled in. On the third journey the soldier helped the small woman into the boat with the last group of children. His platoon had gathered round to help. As the boat moved away from the bank, he called his men to attend and salute the children. He called, "Good luck, foreigner!"',
  questions: [
    {
      no: 'i',
      marks: 3,
      q: 'How did the young officer realize that Gladys Aylward was physically unwell?',
      a: 'He saw her sway slightly when one of the children accidentally bumped against her, confirming earlier signs of dark circles and her sallow, exhausted face.'
    },
    {
      no: 'ii',
      marks: 3,
      q: 'What advice did the officer give her, and how did she respond?',
      a: 'He advised her to consult a doctor among the Nationalist troops on the opposite bank, but she calmly refused to delay and replied that she would be alright once they reached Sian.'
    },
    {
      no: 'iii',
      marks: 3,
      q: 'What does boarding the boat on the "third journey with the last group of children" reveal about her character?',
      a: 'It reveals her selfless leadership and maternal devotion: like a true captain, she ensured every single orphan crossed safely before stepping into the boat herself.'
    },
    {
      no: 'iv',
      marks: 3,
      q: 'Why did the platoon gather round and salute the children as the boat left?',
      a: 'They were deeply moved by the extraordinary courage of the ragged children and the frail woman marching across a war zone, so they offered a military salute as the highest mark of honor.'
    },
    {
      no: 'v',
      marks: 4,
      q: 'Give the contextual meanings of any FOUR words: (a) cautiously (b) ferried (c) attend (d) sway (e) troops',
      a: '(a) cautiously = carefully/gently with concern; (b) ferried = carried across water in a boat; (c) attend = stand straight at military attention; (d) sway = lean unsteadily from weakness; (e) troops = armed soldiers.'
    },
    {
      no: 'vi',
      marks: 4,
      q: 'Suggest a suitable title and write the central idea of the passage in 2–3 sentences.',
      a: 'Title: "Selfless Courage Across the Yellow River." Central Idea: True heroism shines brightest in moments of crisis when ordinary, physically frail people risk everything to protect the helpless. Gladys Aylward’s unwavering determination inspires even hardened soldiers to act with compassion and honor.'
    }
  ],
  q3ShortQuestions: [
    {
      no: 'i',
      marks: 3,
      q: 'Why did the men in the platoon mistake the children’s singing for a Japanese airplane?',
      a: 'Japanese aircraft had been actively patrolling the Yellow River all week and firing at anything that moved, so the high-pitched, wavering distant sound triggered immediate fear of an air patrol.'
    },
    {
      no: 'ii',
      marks: 3,
      q: 'Why was the officer shocked to realize Gladys Aylward was a foreigner?',
      a: 'She was small in stature with dark hair and spoke fluent Chinese, yet her Western features stood out in a closed combat zone where no foreigners were expected.'
    },
    {
      no: 'iii',
      marks: 3,
      q: 'How did the officer communicate with the opposite riverbank to arrange a boat?',
      a: 'He walked to the water’s edge and blew three loud, peculiar, piercing whistles; two boatmen across the mile-wide river answered with three whistles and rowed across.'
    },
    {
      no: 'iv',
      marks: 3,
      q: 'What does the unit teach us about participatory citizenship? (Pre-Reading theme)',
      a: 'It shows that ordinary individuals—whether a missionary rescuing orphans or soldiers helping refugees—can save lives during crises by taking active, compassionate responsibility instead of remaining passive.'
    }
  ],
  q4AppliedGrammar: [
    {
      no: 'i',
      marks: 2,
      prompt: 'Correct the Subject-Verb Agreement: "The officer, along with thirty soldiers, were scouting the bank."',
      answer: 'The officer, along with thirty soldiers, WAS scouting the bank. (Rule: "along with" agrees with Subject 1, "The officer".)'
    },
    {
      no: 'ii',
      marks: 2,
      prompt: 'Complete with Type 3 Conditional: "If the Japanese plane (appear) mid-river, there (be) little hope."',
      answer: 'If the Japanese plane HAD APPEARED mid-river, there WOULD HAVE BEEN little hope.'
    },
    {
      no: 'iii',
      marks: 2,
      prompt: 'Convert to Present Perfect Passive: "The discipline committee has improved morning punctuality."',
      answer: 'Morning punctuality HAS BEEN IMPROVED by the discipline committee.'
    },
    {
      no: 'iv',
      marks: 2,
      prompt: 'Correct the Adjective & Preposition errors: "Sports are more conducive for health than idle screen time."',
      answer: 'Sports are MORE conducive TO health than idle screen time. (Note: "conducive" always takes "to".)'
    }
  ]
};

export const MODEL_PAPER_SECTION_C_GUIDE = {
  q5: {
    title: 'Q.5 — Formal Letter Writing (10 Marks)',
    instruction:
      'Write a letter to the City Nazim requesting the construction of a Children’s Park in your locality. (OR: Write a letter to the Editor about rising unemployment / present law and order situation.)',
    rubric: 'Format & Addresses: 2.5 Marks · Subject & Salutation: 1 Mark · Content, Coherence & Tone: 4.5 Marks · Grammar & Vocabulary: 2 Marks.'
  },
  q6: {
    title: 'Q.6 — Report Writing (10 Marks)',
    instruction:
      'As a news reporter, write a survey report for your newspaper on "Drug Addiction". (OR: Write a formal report to the Principal stating the outcome of recent steps taken for the improvement of college discipline.)',
    rubric: 'Headline/Memo Header & Byline/Date: 2 Marks · Scope & Findings: 4 Marks · Recommendations & Conclusion: 2 Marks · Objective Style & Accuracy: 2 Marks.'
  },
  q7: {
    title: 'Q.7 — Paragraph Writing (Attempt any TWO: 2 × 6 = 12 Marks)',
    instruction:
      'Write well-structured single paragraphs (130–160 words each) on any TWO of the following: (a) Democracy (b) Examinations (c) Corruption (d) Sports and Games.',
    rubric: 'Topic Sentence: 1.5 Marks · Supporting Ideas & Cohesive Linkers: 3 Marks · Concluding Sentence & Grammar: 1.5 Marks (per paragraph).'
  },
  q8: {
    title: 'Q.8 — Use any EIGHT of the following Idioms in meaningful sentences (8 × 1 = 8 Marks)',
    sampleIdioms: [
      { idiom: '131. To cry wolf', sentence: 'He cried wolf so often about fake emergencies that nobody helped him when real danger struck.' },
      { idiom: '132. Deliver the goods', sentence: 'The newly formed committee delivered the goods by restoring discipline within two months.' },
      { idiom: '133. Die in harness', sentence: 'Dedicated scholars who love teaching often prefer to die in harness rather than retire.' },
      { idiom: '134. Dawn on (someone)', sentence: 'It finally dawned on the careless student that rote learning cannot replace deep understanding.' },
      { idiom: '136. Down to earth', sentence: 'Despite her heroic reputation, Gladys Aylward remained a down-to-earth servant of humanity.' },
      { idiom: '143. Eat humble pie', sentence: 'When the official audit exposed his false claims, he had to eat humble pie.' },
      { idiom: '144. End in smoke', sentence: 'Without strict accountability, anti-corruption promises always end in smoke.' },
      { idiom: '147. Face the music', sentence: 'Those who break college rules must be ready to face the music.' },
      { idiom: '148. Fair play', sentence: 'Team sports cultivate respect for rules, teamwork, and fair play.' },
      { idiom: '150. Fair weather friend', sentence: 'True hardship quickly separates loyal companions from fair-weather friends.' }
    ]
  }
};
