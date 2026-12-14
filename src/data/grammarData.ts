import type { GrammarTopic } from '../types/curriculum';

export const GRAMMAR_TOPICS: GrammarTopic[] = [
  {
    id: 'conditionals',
    title: 'Conditional Sentences',
    subtitle: 'Zero, First, Second, Third & Inverted "If" Clauses',
    fbiseWeightage: 'Section A MCQs + Section B/C Error Correction (4–6 Marks)',
    zeroToFluentIntro:
      'A conditional sentence always has two halves: the CONDITION ("If..." — what must happen first) and the RESULT (what follows). Mastering conditionals is purely about matching the tense of the Condition half with the exact matching tense in the Result half—like two interlocking gears.',
    mentalModel:
      'Think of a "Probability Dial": 100% Universal Fact (Zero) → Likely Future (First) → Imaginary Dream Now (Second) → Impossible Past Regret (Third).',
    rules: [
      {
        id: 'cond-0',
        title: 'Zero Conditional (Scientific & Universal Facts)',
        formula: 'If + Present Simple (V1 / V1+s), ... Present Simple (V1 / V1+s)',
        intuition: 'Used whenever the result happens 100% of the time automatically (laws of nature, habits, general truths). You can replace "if" with "whenever".',
        annotatedExamples: [
          {
            correct: 'If you heat ice, it melts into water.',
            incorrect: 'If you heat ice, it melted.',
            why: 'Always true scientific law—both halves stay in Present Simple.'
          },
          {
            correct: 'If students neglect discipline, classroom focus suffers.',
            why: 'General cause-and-effect rule.'
          }
        ]
      },
      {
        id: 'cond-1',
        title: 'First Conditional (Real & Likely Future)',
        formula: 'If + Present Simple, ... will / can / may + Base Verb (V1)',
        intuition: 'Used for realistic plans or warnings in the future. Notice the #1 trap: NEVER put "will" inside the "If" clause!',
        annotatedExamples: [
          {
            correct: 'If the City Nazim approves the budget, work will begin next month.',
            incorrect: 'If the City Nazim will approve the budget, work will begin.',
            why: 'Future time after "if" uses Present Simple ("approves"), NOT "will approve".'
          },
          {
            correct: 'Unless you work hard, you cannot succeed.',
            why: '"Unless" means "If... not"—never put another "not" inside the unless-clause.'
          }
        ]
      },
      {
        id: 'cond-2',
        title: 'Second Conditional (Imaginary / Hypothetical Present)',
        formula: 'If + Past Simple (V2 / "were"), ... would / could / might + Base Verb (V1)',
        intuition: 'Used to imagine a different present or unlikely future. Even though it uses Past tense (V2 / "were"), the meaning is NOW or FUTURE! For all subjects (I, he, she, it), formal English uses "were", never "was".',
        annotatedExamples: [
          {
            correct: 'If I were the Principal, I would expand the library.',
            incorrect: 'If I was the Principal, I will expand the library.',
            why: 'Hypothetical wish uses "were" + "would + V1".'
          },
          {
            correct: 'If he studied regularly, he would pass easily.',
            why: 'Imagining a change in present habit ("studied" -> "would pass").'
          }
        ]
      },
      {
        id: 'cond-3',
        title: 'Third Conditional (Unreal Past — Looking Back at History)',
        formula: 'If + Past Perfect (had + V3), ... would have / could have + V3',
        intuition: 'Time travel! The moment already happened in the past and cannot be changed. Both halves go one step deeper into the past: "had + V3" paired with "would have + V3".',
        annotatedExamples: [
          {
            correct: 'If the soldiers had arrived late, the children would have been in danger.',
            incorrect: 'If the soldiers had arrived late, the children would be in danger.',
            why: 'Past unreal condition ("had arrived") must pair with "would have been", NOT "would be".'
          },
          {
            correct: 'Had she stayed in Yang-cheng, the orphans would not have survived.',
            why: 'Formal Inversion: dropping "If" and putting "Had" first means the exact same thing ("If she had stayed...").'
          }
        ]
      }
    ],
    examTraps: [
      {
        trap: 'Putting "will" or "would" inside the If-clause',
        wrong: 'If it will rain, I will stay home.',
        right: 'If it rains, I will stay home.',
        reason: 'Standard conditional if-clauses never take "will/would".'
      },
      {
        trap: 'Using "would have" inside the If-clause of Type 3',
        wrong: 'If you would have worked hard, you would have passed.',
        right: 'If you had worked hard, you would have passed.',
        reason: 'The condition clause takes "had + V3", while "would have + V3" belongs ONLY in the result clause.'
      },
      {
        trap: 'Double negative with "Unless"',
        wrong: 'Unless you do not obey rules, you will fail.',
        right: 'Unless you obey rules, you will fail.',
        reason: '"Unless" already means "if not", so adding "do not" reverses the meaning.'
      }
    ],
    quizzes: [
      {
        id: 'cq-1',
        topicId: 'conditionals',
        question: 'If the officer ________ the three whistles, the boatmen would not have rowed across.',
        options: ['did not give', 'had not given', 'would not give', 'does not give'],
        correctIndex: 1,
        explanation: 'The result clause has "would not have rowed" (Type 3), so the if-clause requires Past Perfect: "had not given".'
      },
      {
        id: 'cq-2',
        topicId: 'conditionals',
        question: 'If I ________ a millionaire, I would establish free rehabilitation centers in every district.',
        options: ['am', 'was', 'were', 'had been'],
        correctIndex: 2,
        explanation: 'Type 2 hypothetical condition ("would establish") uses subjunctive "were" for all singular subjects.'
      },
      {
        id: 'cq-3',
        topicId: 'conditionals',
        question: 'If the government enforces strict laws, street crime ________ gradually.',
        options: ['will decline', 'would decline', 'would have declined', 'declined'],
        correctIndex: 0,
        explanation: 'If-clause is Present Simple ("enforces") expressing a real future outcome -> First Conditional ("will decline").'
      }
    ]
  },
  {
    id: 'confusing-subjects',
    title: 'Verb Forms with Confusing Subjects',
    subtitle: 'Subject–Verb Agreement Traps Tested in FBISE Exams',
    fbiseWeightage: 'Section A MCQs + Section B Sentence Correction (4–5 Marks)',
    zeroToFluentIntro:
      'Every finite verb must agree in number with its TRUE subject—not with the nearest noun sitting beside it! Exam writers deliberately hide the real subject behind phrases like "along with", "of the", or "either...or" to trick students.',
    mentalModel:
      'Use the "Preposition Slicer": Whenever you see "of / in / with / along with / as well as", mentally slice off that extra phrase to find the ONE core subject controlling the verb!',
    rules: [
      {
        id: 'sva-1',
        title: 'Each, Every, Someone, Everyone, Neither, Either (Always Singular)',
        formula: 'Each / Every / Either of / Neither of + Plural Noun → SINGULAR Verb (is/was/has/V1+s)',
        intuition: 'Even if "of the students" looks plural, the core word is "Each ONE" or "Neither ONE"—always singular!',
        annotatedExamples: [
          {
            correct: 'Each of the orphans was given a seat in the boat.',
            incorrect: 'Each of the orphans were given a seat.',
            why: 'Core subject is "Each" (singular), NOT "orphans".'
          },
          {
            correct: 'Every boy and every girl needs safe parks.',
            why: 'Whenever "each" or "every" precedes joined nouns, the verb stays singular.'
          }
        ]
      },
      {
        id: 'sva-2',
        title: 'Additive Connectors: "As well as", "Along with", "Together with"',
        formula: 'Subject 1 + (as well as / along with / besides) + Subject 2 → Verb agrees with SUBJECT 1 ONLY',
        intuition: 'Unlike "and", phrases like "as well as" or "along with" are parenthetical extras—ignore Subject 2 when picking the verb!',
        annotatedExamples: [
          {
            correct: 'Gladys Aylward, along with a hundred children, was waiting by the river.',
            incorrect: 'Gladys Aylward, along with a hundred children, were waiting.',
            why: 'Subject 1 is "Gladys Aylward" (singular), so the verb is "was".'
          },
          {
            correct: 'The soldiers, as well as their officer, are alert.',
            why: 'Subject 1 is "The soldiers" (plural), so the verb is "are".'
          }
        ]
      },
      {
        id: 'sva-3',
        title: 'Correlative Pairs: "Either...or", "Neither...nor", "Not only...but also"',
        formula: 'Neither A nor B → Verb agrees with the NEAREST subject (B)',
        intuition: 'Here the verb looks right next door to its left! If B is plural, verb is plural; if B is singular, verb is singular.',
        annotatedExamples: [
          {
            correct: 'Neither the officer nor the soldiers were afraid.',
            incorrect: 'Neither the officer nor the soldiers was afraid.',
            why: 'Nearest subject to the verb is "the soldiers" (plural) -> "were".'
          },
          {
            correct: 'Neither the soldiers nor the officer was careless.',
            why: 'Nearest subject is "the officer" (singular) -> "was".'
          }
        ]
      },
      {
        id: 'sva-4',
        title: '"A number of" vs. "The number of" & Plural-Looking Singular Nouns',
        formula: 'A number of + Plural Noun → PLURAL Verb  |  The number of + Plural Noun → SINGULAR Verb',
        intuition: '"A number of" simply means "many" (plural). "The number of" means one exact statistical figure/count (singular). Also: News, Mathematics, Physics, Politics, Measles look plural (-s) but take SINGULAR verbs!',
        annotatedExamples: [
          {
            correct: 'A number of graduates are unemployed today.',
            why: '"A number of" = many graduates -> plural verb "are".'
          },
          {
            correct: 'The number of drug addicts is increasing.',
            why: '"The number" (one count) -> singular verb "is".'
          },
          {
            correct: 'The news about the ceasefire is encouraging.',
            incorrect: 'The news are encouraging.',
            why: '"News" is uncountable singular.'
          }
        ]
      }
    ],
    examTraps: [
      {
        trap: 'Confusing "One of the + plural noun"',
        wrong: 'One of my friends live in Islamabad.',
        right: 'One of my friends lives in Islamabad.',
        reason: 'You are talking about ONE friend out of the group -> singular "lives".'
      },
      {
        trap: 'Relative pronoun after "One of the + plural noun + who/that"',
        wrong: 'He is one of those leaders who speaks honestly.',
        right: 'He is one of those leaders who speak honestly.',
        reason: 'Here "who" refers directly to "those leaders" (plural!), so "speak" is plural.'
      },
      {
        trap: 'Gerund / Infinitive as subject',
        wrong: 'Reading good books and playing outdoor games keep you sharp (2 items = plural) vs. Playing outdoor games keep you fit.',
        right: 'Playing outdoor games keeps you fit.',
        reason: 'A single gerund phrase ("Playing outdoor games") acts as ONE singular activity -> "keeps".'
      }
    ],
    quizzes: [
      {
        id: 'svq-1',
        topicId: 'confusing-subjects',
        question: 'The Principal, together with all senior teachers, ________ inspecting the discipline.',
        options: ['are', 'were', 'is', 'have been'],
        correctIndex: 2,
        explanation: 'With "together with", the verb agrees with the first subject ("The Principal" = singular -> "is").'
      },
      {
        id: 'svq-2',
        topicId: 'confusing-subjects',
        question: 'Neither the mayor nor the municipal officials ________ visited our street yet.',
        options: ['has', 'have', 'was', 'is'],
        correctIndex: 1,
        explanation: 'With "Neither...nor", the verb agrees with the nearer subject ("the municipal officials" = plural -> "have").'
      },
      {
        id: 'svq-3',
        topicId: 'confusing-subjects',
        question: 'The number of students participating in sports ________ risen this semester.',
        options: ['have', 'are', 'has', 'were'],
        correctIndex: 2,
        explanation: '"The number of..." refers to a single numerical total, so it takes singular "has".'
      }
    ]
  },
  {
    id: 'verb',
    title: 'Verb (Types, Finite vs. Non-Finite & Modals)',
    subtitle: 'Action, Linking, Auxiliary, Transitive & Verbals',
    fbiseWeightage: 'Section A MCQs + Section B Identification (4–5 Marks)',
    zeroToFluentIntro:
      'The verb is the engine of every English sentence—without a finite verb, a group of words is only a fragment, never a sentence. To master verbs for FBISE exams, learn three key distinctions: Action vs. Linking, Transitive vs. Intransitive, and Finite vs. Non-Finite (Infinitive, Gerund, Participle).',
    mentalModel:
      'Finite Verb = Changes with tense & subject ("She walks / They walked"). Non-Finite Verbal = Looks like a verb, acts like a noun/adjective/adverb, NEVER changes with tense ("to walk", "walking").',
    rules: [
      {
        id: 'v-trans',
        title: 'Transitive vs. Intransitive vs. Linking Verbs',
        formula: 'Transitive: Verb + Direct Object (What/Whom?)  |  Intransitive: No Object  |  Linking: Subject = Complement',
        intuition: 'Only TRANSITIVE verbs can be turned into Passive Voice! Ask "What?" or "Whom?" after the verb: if there is an answer receiving the action, it is transitive.',
        annotatedExamples: [
          {
            correct: 'The soldiers ferried the children. (Transitive: ferried WHOM? -> the children)',
            why: 'Has a direct object -> can become passive ("The children were ferried").'
          },
          {
            correct: 'The children arrived safely. (Intransitive: no object)',
            why: '"Safely" answers HOW, not WHAT/WHOM—so "arrived" is intransitive.'
          },
          {
            correct: 'She looked exhausted. (Linking Verb)',
            why: '"Looked" here connects "She" to the adjective "exhausted" (just like "was exhausted").'
          }
        ]
      },
      {
        id: 'v-nonfinite',
        title: 'Non-Finite Verbs: Infinitive, Gerund & Participle',
        formula: 'Infinitive = to + V1  |  Gerund = V-ing (used as Noun)  |  Participle = V-ing / V3 (used as Adjective)',
        intuition: 'Look at how the word BEHAVES, not just how it looks! If "Swimming" is the name of an activity ("Swimming is healthy"), it’s a Gerund (noun). If it describes a noun ("a swimming duck"), it’s a Present Participle (adjective).',
        annotatedExamples: [
          {
            correct: 'Swimming builds stamina. (Gerund — acts as Noun subject)',
            why: 'Ask "WHAT builds stamina?" -> Swimming.'
          },
          {
            correct: 'The singing children cheered the soldiers. (Present Participle — acts as Adjective)',
            why: '"Singing" describes the noun "children".'
          },
          {
            correct: 'She refused to leave the orphans behind. (Infinitive)',
            why: '"to leave" is an infinitive object of "refused".'
          }
        ]
      },
      {
        id: 'v-bare',
        title: 'Bare Infinitive & Causative Verbs (Make, Let, Help, Modals)',
        formula: 'Modal (can/must/should) / Let / Make (active) / Help + Object + V1 (NO "to")',
        intuition: 'After modal verbs and "let/make", never insert "to" in active voice!',
        annotatedExamples: [
          {
            correct: 'The teacher made the class rewrite the essay.',
            incorrect: 'The teacher made the class to rewrite the essay.',
            why: '"Make" in active voice takes a bare infinitive ("rewrite", not "to rewrite").'
          },
          {
            correct: 'Let him face the music.',
            why: '"Let" is always followed by V1 without "to".'
          }
        ]
      }
    ],
    examTraps: [
      {
        trap: 'Using an adverb instead of an adjective after Linking Verbs',
        wrong: 'Her face looked unhealthily.',
        right: 'Her face looked unhealthy.',
        reason: 'Sense linking verbs (look, feel, seem, taste, smell) describe the subject and take an ADJECTIVE, not an -ly adverb.'
      },
      {
        trap: 'Confusing Gerund after prepositions / certain verbs',
        wrong: 'I look forward to meet you. / Avoid to waste time.',
        right: 'I look forward to meeting you. / Avoid wasting time.',
        reason: 'Here "to" in "look forward to" is a preposition, and verbs like avoid/enjoy/mind require a Gerund (V-ing).'
      }
    ],
    quizzes: [
      {
        id: 'vq-1',
        topicId: 'verb',
        question: 'Identify the grammatical role of "Wandering" in: "Wandering across a battlefield with children was extraordinary."',
        options: ['Finite main verb', 'Gerund (verbal noun)', 'Past participle', 'Modal auxiliary'],
        correctIndex: 1,
        explanation: '"Wandering across a battlefield..." acts as the noun subject of "was", making "Wandering" a Gerund.'
      },
      {
        id: 'vq-2',
        topicId: 'verb',
        question: 'Which sentence contains a TRANSITIVE verb?',
        options: [
          'The refugees slept peacefully.',
          'The officer blew three piercing whistles.',
          'Japanese planes flew high above the river.'
        ],
        correctIndex: 1,
        explanation: '"Blew" has a direct object ("three piercing whistles" — blew WHAT?).'
      }
    ]
  },
  {
    id: 'adjective',
    title: 'Adjective (Types, Order, Degrees & Latin Traps)',
    subtitle: 'Modifiers, OSASCOMP Order, Comparisons & Quantifiers',
    fbiseWeightage: 'Section A MCQs + Section B Identification (3–4 Marks)',
    zeroToFluentIntro:
      'An adjective modifies (describes or limits) a noun or pronoun. Beyond simple words like "small" or "heroic," FBISE tests four subtle areas: Adjective Order, Latin "-ior" comparatives, "little vs. a little vs. the little", and "-ed vs. -ing" participle adjectives.',
    mentalModel:
      'Remember OSASCOMP for stacking adjectives before a noun: Opinion → Size → Age → Shape → Color → Origin → Material → Purpose.',
    rules: [
      {
        id: 'adj-order',
        title: 'Order of Multiple Adjectives (OSASCOMP)',
        formula: 'Opinion → Size → Age → Shape → Color → Origin → Material → Purpose + NOUN',
        intuition: 'We naturally say "a heroic young Chinese soldier" (Opinion + Age + Origin), never "a Chinese young heroic soldier."',
        annotatedExamples: [
          {
            correct: 'She carried a small old wooden boat.',
            incorrect: 'She carried a wooden old small boat.',
            why: 'Size ("small") -> Age ("old") -> Material ("wooden").'
          },
          {
            correct: 'An honest young Pakistani reporter wrote the survey.',
            why: 'Opinion ("honest") -> Age ("young") -> Origin ("Pakistani").'
          }
        ]
      },
      {
        id: 'adj-latin',
        title: 'Latin Comparatives & "Prefer" (Use "TO", never "THAN")',
        formula: 'Senior / Junior / Superior / Inferior / Prior / Prefer + TO (NOT "than", NO "more")',
        intuition: 'Words ending in "-ior" borrowed from Latin already carry comparative meaning inside them—so never add "more" or "than"!',
        annotatedExamples: [
          {
            correct: 'He is senior to me in service.',
            incorrect: 'He is more senior than me in service.',
            why: 'Use "senior to" (never "more senior" and never "than").'
          },
          {
            correct: 'I prefer outdoor sports to mobile games.',
            incorrect: 'I prefer outdoor sports than mobile games.',
            why: '"Prefer" always pairs with "to" (or "rather than" with infinitives).'
          }
        ]
      },
      {
        id: 'adj-quant',
        title: 'Little / A Little / The Little  &  Few / A Few / The Few',
        formula: 'Little (Uncountable) vs. Few (Countable)  |  No "a" = Almost none (Negative)  |  "a" = Some (Positive)  |  "the" = All that exists',
        intuition: '"If a Japanese plane comes over, there will be LITTLE hope" (from Unit 10!) — "little" without "a" means almost zero hope!',
        annotatedExamples: [
          {
            correct: 'There is little hope of survival under air attack. (= almost no hope)',
            why: 'No "a" gives a negative meaning.'
          },
          {
            correct: 'A little discipline can solve half the problem. (= some, helpful amount)',
            why: '"A little" means a small positive amount.'
          },
          {
            correct: 'A few students attended the morning seminar. (= some countable students)',
            why: 'Use "few" for plural countable nouns ("students"), "little" for uncountable nouns ("hope, water, time").'
          }
        ]
      }
    ],
    examTraps: [
      {
        trap: 'Double Comparatives / Double Superlatives',
        wrong: 'This report is more clearer than yours.',
        right: 'This report is clearer than yours.',
        reason: 'Never combine "more/most" with "-er/-est".'
      },
      {
        trap: 'Confusing "-ing" vs. "-ed" adjectives',
        wrong: 'The officer was astonishing by the sight.',
        right: 'The officer was astonished by the astonishing sight.',
        reason: '"-ed" describes how a person FEELS ("astonished"); "-ing" describes the thing that CAUSES the feeling ("astonishing sight").'
      },
      {
        trap: 'Comparing apples to oranges (Missing "that of / those of")',
        wrong: 'The discipline of our college is better than other colleges.',
        right: 'The discipline of our college is better than that of other colleges.',
        reason: 'Compare discipline WITH discipline ("that of"), not discipline with buildings!'
      }
    ],
    quizzes: [
      {
        id: 'aq-1',
        topicId: 'adjective',
        question: 'Hard work is far superior ________ shortcuts when preparing for board exams.',
        options: ['than', 'from', 'to', 'over'],
        correctIndex: 2,
        explanation: 'Latin comparatives ending in -ior (superior, inferior, senior, junior, prior) always take "to".'
      },
      {
        id: 'aq-2',
        topicId: 'adjective',
        question: 'In "If a Japanese plane comes, there will be ________ hope," the author uses which quantifier to show near-zero chance?',
        options: ['a few', 'little', 'a little', 'many'],
        correctIndex: 1,
        explanation: '"Little" (without "a") means almost none; "hope" is uncountable.'
      }
    ]
  },
  {
    id: 'preposition',
    title: 'Preposition (Time, Space & FBISE Fixed Prepositions)',
    subtitle: 'Exact Spatial Logic & High-Yield Collocations',
    fbiseWeightage: 'Section A MCQs (3–5 Marks)',
    zeroToFluentIntro:
      'A preposition shows the relationship (time, place, direction, or logical link) between a noun/pronoun and the rest of the sentence. Half of preposition mastery is visual geometry (at/on/in/into); the other half is memorizing fixed verb/adjective pairings tested every year in FBISE.',
    mentalModel:
      'Time & Place Pyramid: AT (exact point: at 7 AM, at the gate) → ON (surface/day: on Monday, on the bank) → IN (enclosed space/month/year: in 1938, in the room).',
    rules: [
      {
        id: 'prep-motion',
        title: 'Position vs. Motion: "In vs. Into", "On vs. Upon", "Between vs. Among"',
        formula: 'In/On = Static location  |  Into/Upon = Movement from outside to inside/top  |  Between = 2 items  |  Among = 3+ items',
        intuition: 'Notice Unit 10: "pushed a boat INTO the water" (movement into) vs. "splashing IN the shallows" (already inside the water).',
        annotatedExamples: [
          {
            correct: 'Two figures pushed a boat into the water.',
            why: 'Movement from the dry bank into the water -> "into".'
          },
          {
            correct: 'Draw a clear line between right and wrong. / Distribute sweets among all the children.',
            why: '"Between" for two distinct items; "among" for a group of three or more.'
          }
        ]
      },
      {
        id: 'prep-time',
        title: '"Since" vs. "For" & "By" vs. "With"',
        formula: 'Since = Starting Point (since 1938, since Monday)  |  For = Duration (for three weeks)  |  By = Doer/Agent  |  With = Tool/Instrument',
        intuition: 'If you can count hours/days/years ("for 2 hours"), use FOR. If you name the exact clock/calendar start ("since 2 PM"), use SINCE.',
        annotatedExamples: [
          {
            correct: 'Japanese planes had patrolled the river for a week. / She worked there since 1958.',
            why: 'Duration = for; specific start year = since.'
          },
          {
            correct: 'The boat was rowed by two men with wooden oars.',
            why: 'Person doing it = "by"; physical instrument = "with".'
          }
        ]
      },
      {
        id: 'prep-fixed',
        title: 'Top 16 High-Yield FBISE Fixed Prepositions',
        formula: 'Verb / Adjective + Exact Required Preposition',
        intuition: 'Do not translate prepositions word-for-word from Urdu! Memorize these exact English pairings:',
        annotatedExamples: [
          {
            correct: 'abide BY (rules) · accuse OF (theft) · afraid OF · aim AT · angry WITH (person) / AT (thing)',
            why: 'Frequent Section A MCQ targets.'
          },
          {
            correct: 'blind TO (faults) / blind IN (one eye) · boast OF · comply WITH · conducive TO · consist OF',
            why: 'Notice "conducive TO" and "consist OF" (never "consist in" for parts).'
          },
          {
            correct: 'deprived OF · different FROM · fond OF · insist ON · look forward TO · proud OF',
            why: 'Also remember: NO preposition after "discuss, enter (a room), await, resemble, order, attack" (e.g., "We discussed the problem", NOT "discussed about").'
          }
        ]
      }
    ],
    examTraps: [
      {
        trap: 'Adding unnecessary prepositions after transitive verbs',
        wrong: 'We discussed about the rising unemployment. / He entered into the hall.',
        right: 'We discussed the rising unemployment. / He entered the hall.',
        reason: '"Discuss", "enter" (physical room), "attack", and "resemble" take direct objects with zero preposition.'
      },
      {
        trap: 'Using "comprise of" in active voice',
        wrong: 'The platoon comprises of thirty soldiers.',
        right: 'The platoon comprises thirty soldiers. (OR: consists of thirty soldiers)',
        reason: '"Comprise" already means "consist of"—do not add "of" after active "comprise".'
      }
    ],
    quizzes: [
      {
        id: 'pq-1',
        topicId: 'preposition',
        question: 'A peaceful campus atmosphere is highly conducive ________ serious academic work.',
        options: ['for', 'with', 'to', 'in'],
        correctIndex: 2,
        explanation: '"Conducive" is ALWAYS followed by the preposition "to".'
      },
      {
        id: 'pq-2',
        topicId: 'preposition',
        question: 'All citizens must abide ________ the traffic and municipal laws of the city.',
        options: ['with', 'to', 'by', 'on'],
        correctIndex: 2,
        explanation: 'The fixed collocation is "abide by" (obey a rule or law).'
      },
      {
        id: 'pq-3',
        topicId: 'preposition',
        question: 'Deprived ________ safe playgrounds, children play on crowded streets.',
        options: ['from', 'of', 'with', 'by'],
        correctIndex: 1,
        explanation: 'The correct fixed preposition is "deprived of".'
      }
    ]
  },
  {
    id: 'passive-present',
    title: 'Present Tense (Passive Voice)',
    subtitle: 'Present Indefinite, Present Continuous & Present Perfect',
    fbiseWeightage: 'Section A MCQs + Section B/C Voice Conversion (4–5 Marks)',
    zeroToFluentIntro:
      'Active Voice highlights WHO performs the action ("The officer helps the children"). Passive Voice flips the spotlight onto WHAT receives the action ("The children are helped by the officer")—essential in formal reports and newspapers! Every Passive Voice verb in English ALWAYS ends with V3 (Past Participle).',
    mentalModel:
      'The 4-Step Passive Flip: (1) Object becomes New Subject → (2) Insert the matching Present "BE" helper (is/am/are · is/am/are being · has/have been) → (3) Convert main verb to V3 → (4) Add "by + Old Subject" (convert I→me, he→him, she→her, they→them, we→us). Note: Present Perfect Continuous has NO standard passive voice!',
    rules: [
      {
        id: 'pv-1',
        title: '1. Present Indefinite Passive (Simple Present)',
        formula: 'Object + is / am / are (+ not) + V3 + by + Subject',
        intuition: 'When changing Active Present Simple ("writes / write" or "do/does not"), drop "do/does" completely and use "is/am/are" + V3.',
        annotatedExamples: [
          {
            correct: 'Active: Gladys guides the orphans. → Passive: The orphans are guided by Gladys.',
            why: '"The orphans" is plural, so use "are" + V3 ("guided").'
          },
          {
            correct: 'Active: Does he obey the rules? → Passive: Are the rules obeyed by him?',
            why: 'Replace "Does" with "Are" at the start to match plural "rules".'
          }
        ]
      },
      {
        id: 'pv-2',
        title: '2. Present Continuous Passive (Progressive)',
        formula: 'Object + is / am / are (+ not) + BEING + V3 + by + Subject',
        intuition: 'Because V3 has no "-ing" ending, English inserts the special bridge word "BEING" to preserve the continuous "happening right now" meaning!',
        annotatedExamples: [
          {
            correct: 'Active: Soldiers are ferrying the children. → Passive: The children are being ferried by soldiers.',
            why: 'Keep "are", add "being", convert "ferrying" to V3 "ferried".'
          },
          {
            correct: 'Active: Is the committee reviewing the report? → Passive: Is the report being reviewed by the committee?',
            why: 'Question word "Is" stays first; "being" sits right after the new subject.'
          }
        ]
      },
      {
        id: 'pv-3',
        title: '3. Present Perfect Passive (Completed Action)',
        formula: 'Object + has / have (+ not) + BEEN + V3 + by + Subject',
        intuition: 'Insert "BEEN" between "has/have" and V3. Always re-check whether the NEW subject needs "has" (singular) or "have" (plural)!',
        annotatedExamples: [
          {
            correct: 'Active: The authorities have built a park. → Passive: A park has been built by the authorities.',
            why: 'Active had "have" (authorities), but new subject "A park" is singular so Passive MUST switch to "has been".'
          },
          {
            correct: 'Active: Someone has stolen my bicycle. → Passive: My bicycle has been stolen.',
            why: 'When the doer is unknown/vague ("someone, people, police"), "by someone" is usually omitted.'
          }
        ]
      }
    ],
    examTraps: [
      {
        trap: 'Forgetting to adjust is/are or has/have to match the NEW subject',
        wrong: 'Active: They have praised her. → Passive: She have been praised by them.',
        right: 'Passive: She has been praised by them.',
        reason: 'Always pick is/am/are or has/have for the NEW front subject ("She" -> "has"), not the old one!'
      },
      {
        trap: 'Confusing "being" (Continuous) with "been" (Perfect)',
        wrong: 'The road is been repaired now.',
        right: 'The road is being repaired now.',
        reason: 'is/am/are + BEING (Continuous); has/have + BEEN (Perfect).'
      },
      {
        trap: 'Trying to passivize Intransitive Verbs or Present Perfect Continuous',
        wrong: 'He has been sleeping for two hours. → (Cannot be made passive)',
        right: 'Only transitive verbs with objects in Indefinite, Continuous, and Perfect passivize.',
        reason: '"Sleep" has no object, and Present Perfect Continuous has no standard passive.'
      }
    ],
    quizzes: [
      {
        id: 'pvq-1',
        topicId: 'passive-present',
        question: 'Change to Passive Voice: "The Municipal Corporation is developing a new park."',
        options: [
          'A new park is developed by the Municipal Corporation.',
          'A new park is being developed by the Municipal Corporation.',
          'A new park has been developed by the Municipal Corporation.'
        ],
        correctIndex: 1,
        explanation: 'Present Continuous ("is developing") converts to "is being + V3" -> "is being developed".'
      },
      {
        id: 'pvq-2',
        topicId: 'passive-present',
        question: 'Change to Passive Voice: "Do the students follow college rules?"',
        options: [
          'Are college rules followed by the students?',
          'Is college rules followed by the students?',
          'Have college rules been followed by the students?'
        ],
        correctIndex: 0,
        explanation: 'Present Indefinite question ("Do... follow") with plural "college rules" becomes "Are college rules followed...".'
      },
      {
        id: 'pvq-3',
        topicId: 'passive-present',
        question: 'Change to Passive Voice: "The reporter has exposed the drug network."',
        options: [
          'The drug network is being exposed by the reporter.',
          'The drug network has been exposed by the reporter.',
          'The drug network have been exposed by the reporter.'
        ],
        correctIndex: 1,
        explanation: 'Present Perfect ("has exposed") with singular "drug network" becomes "has been exposed".'
      }
    ]
  }
];
