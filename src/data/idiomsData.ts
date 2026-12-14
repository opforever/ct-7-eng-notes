import type { IdiomEntry } from '../types/curriculum';

export const IDIOMS_DATA: IdiomEntry[] = [
  {
    number: 131,
    idiom: 'To cry wolf',
    meaning: 'To raise a false alarm or ask for help when there is no real danger, causing people not to believe you later.',
    deepOrigin:
      'Comes from Aesop’s famous fable "The Boy Who Cried Wolf." A shepherd boy shouted "Wolf!" for fun when no wolf was there; when a real wolf finally attacked, nobody trusted his cries.',
    urduHint: 'جھوٹا شور مچانا / بغیر خطرے کے مدد کے لیے پکارنا',
    sentences: [
      {
        contextLabel: 'Exam Standard',
        annotated: 'If you keep calling the fire brigade as a prank, nobody will help you in a real emergency because you [[cry|cry wolf]] too often.',
        plain: 'If you keep calling the fire brigade as a prank, nobody will help you in a real emergency because you cry wolf too often.'
      },
      {
        contextLabel: 'Everyday Life',
        annotated: 'He cried wolf so many times about resigning from his job that his manager stopped taking him seriously.',
        plain: 'He cried wolf so many times about resigning from his job that his manager stopped taking him seriously.'
      }
    ],
    commonMistake: 'Do not use "cry a wolf" — there is NO article "a" before wolf.',
    practiceQuestion: {
      prompt: 'Choose the sentence that uses "to cry wolf" correctly:',
      options: [
        'She cried wolf about a toothache every Monday until her mother stopped believing her.',
        'The hungry dog cried wolf at the moon all night.',
        'He cried a wolf when he won the first prize.'
      ],
      correctIndex: 0,
      explanation: '"To cry wolf" means raising a false alarm repeatedly until people stop trusting you.'
    }
  },
  {
    number: 132,
    idiom: 'Deliver the goods',
    meaning: 'To fulfill a promise, complete a task successfully, or perform as expected under pressure.',
    deepOrigin:
      'Originally from shipping and trade: a merchant only got paid if they actually delivered the promised cargo safely. Today it means keeping your word with real results, not empty talk.',
    urduHint: 'وعدہ پورا کرنا / توقعات پر پورا اترنا',
    sentences: [
      {
        contextLabel: 'Exam Standard',
        annotated: 'Many politicians make grand speeches before elections, but very few actually deliver the goods once in power.',
        plain: 'Many politicians make grand speeches before elections, but very few actually deliver the goods once in power.'
      },
      {
        contextLabel: 'Sports Context',
        annotated: 'Our opening batsman delivered the goods under intense pressure and scored an unbeaten century.',
        plain: 'Our opening batsman delivered the goods under intense pressure and scored an unbeaten century.'
      }
    ],
    commonMistake: 'It does NOT mean literally carrying parcels in a delivery van; in exams it means fulfilling expectations/promises.',
    practiceQuestion: {
      prompt: 'If a newly appointed principal "delivers the goods," what does she do?',
      options: [
        'Orders stationery supplies for the college office',
        'Produces the promised improvements in discipline and results',
        'Postpones the annual examination indefinitely'
      ],
      correctIndex: 1,
      explanation: 'Delivering the goods means achieving the expected results and fulfilling promises.'
    }
  },
  {
    number: 133,
    idiom: 'Die in harness',
    meaning: 'To pass away while still actively working in one’s profession or duty, rather than after retirement.',
    deepOrigin:
      'In earlier centuries, hardworking horses wore a leather harness while pulling carts or plows. A horse that collapsed while still strapped in its harness literally died on the job—giving us this noble idiom for dedicated workers.',
    urduHint: 'کام کرتے ہوئے وفات پانا / فرض کی ادائیگی کے دوران انتقال کرنا',
    sentences: [
      {
        contextLabel: 'Exam Standard',
        annotated: 'The dedicated professor refused to retire even at seventy-five and wished to die in harness.',
        plain: 'The dedicated professor refused to retire even at seventy-five and wished to die in harness.'
      },
      {
        contextLabel: 'Historical / Unit 10 Link',
        annotated: 'Just as Gladys Aylward served orphans until the end of her life in Taiwan, true humanitarians prefer to die in harness.',
        plain: 'Just as Gladys Aylward served orphans until the end of her life in Taiwan, true humanitarians prefer to die in harness.'
      }
    ],
    commonMistake: 'Always write "in harness" (no "the" or "a": never "die in the harness").',
    practiceQuestion: {
      prompt: 'Complete the sentence: "Quaid-e-Azam served Pakistan till his final breath; truly, he ________."',
      options: ['died in harness', 'cried wolf', 'ended in smoke'],
      correctIndex: 0,
      explanation: '"Died in harness" describes passing away while still actively devoted to duty.'
    }
  },
  {
    number: 134,
    idiom: 'Dawn on (someone)',
    meaning: 'To suddenly become clear or understood by someone after a period of confusion.',
    deepOrigin:
      'Like sunrise ("dawn") slowly lighting up a dark sky until you can finally see everything clearly, a hidden truth or realization "dawns on" your mind.',
    urduHint: 'بات سمجھ میں آنا / حقیقت عیاں ہونا',
    sentences: [
      {
        contextLabel: 'Exam Standard',
        annotated: 'It suddenly dawned on the young officer that the high-pitched noise was not a Japanese plane, but children singing.',
        plain: 'It suddenly dawned on the young officer that the high-pitched noise was not a Japanese plane, but children singing.'
      },
      {
        contextLabel: 'Everyday Life',
        annotated: 'After re-reading the conditional rule twice, the difference between "would" and "would have" finally dawned on me.',
        plain: 'After re-reading the conditional rule twice, the difference between "would" and "would have" finally dawned on me.'
      }
    ],
    commonMistake: 'Notice the structure: the IDEA is the subject ("It dawned on me that..."), NOT the person ("I dawned on it" is wrong!).',
    practiceQuestion: {
      prompt: 'Which sentence is grammatically accurate?',
      options: [
        'I dawned on the mistake during revision.',
        'The truth finally dawned on the careless student.',
        'The student dawned the truth on himself.'
      ],
      correctIndex: 1,
      explanation: 'A realization or truth dawns ON a person ("The truth dawned on him").'
    }
  },
  {
    number: 135,
    idiom: 'Down and out',
    meaning: 'Completely penniless, ruined, defeated, and lacking resources or support.',
    deepOrigin:
      'From boxing: when a fighter is knocked "down" onto the canvas and cannot get up before the referee counts to ten, they are declared "out." In daily life, it means losing money, job, and hope.',
    urduHint: 'مفلس و تباہ حال / بے سہارا',
    sentences: [
      {
        contextLabel: 'Exam Standard',
        annotated: 'Rising [[unemployment|unemployment]] and [[inflation|inflation]] have left thousands of daily-wage workers down and out.',
        plain: 'Rising unemployment and inflation have left thousands of daily-wage workers down and out.'
      },
      {
        contextLabel: 'Character Contrast',
        annotated: 'Even when a person feels down and out after business failure, determination can help them rebuild.',
        plain: 'Even when a person feels down and out after business failure, determination can help them rebuild.'
      }
    ],
    commonMistake: 'Do not confuse "down and out" (ruined/destitute) with "down to earth" (humble/practical).',
    practiceQuestion: {
      prompt: 'What is the opposite of being "down and out"?',
      options: ['Prosperous and well-supported', 'Shy and quiet', 'Strict and disciplined'],
      correctIndex: 0,
      explanation: '"Down and out" means destitute and without money or prospects.'
    }
  },
  {
    number: 136,
    idiom: 'Down to earth',
    meaning: 'Practical, humble, realistic, and free from arrogance or false pride.',
    deepOrigin:
      'Someone arrogant has their "head in the clouds." Someone "down to earth" keeps both feet firmly on solid ground—approachable, sensible, and realistic.',
    urduHint: 'عاجز مزاج / حقیقت پسند / سادہ طبع',
    sentences: [
      {
        contextLabel: 'Exam Standard',
        annotated: 'Despite winning international fame, the scientist remained remarkably down to earth and polite to every student.',
        plain: 'Despite winning international fame, the scientist remained remarkably down to earth and polite to every student.'
      },
      {
        contextLabel: 'Unit 10 Link',
        annotated: 'Gladys Aylward was a down to earth [[missionary|missionary]] who lived simply among ordinary villagers.',
        plain: 'Gladys Aylward was a down to earth missionary who lived simply among ordinary villagers.'
      }
    ],
    commonMistake: 'Note that when placed directly before a noun, it is often hyphenated ("a down-to-earth leader"), while after "be" it needs no hyphens ("She is down to earth").',
    practiceQuestion: {
      prompt: 'If your teacher gives "down-to-earth advice," her advice is:',
      options: ['Confusing and overly poetic', 'Practical, realistic, and easy to apply', 'Harsh and insulting'],
      correctIndex: 1,
      explanation: 'Down to earth means practical, humble, and realistic.'
    }
  },
  {
    number: 137,
    idiom: 'To draw a line between two things',
    meaning: 'To clearly distinguish or set a firm boundary between two concepts, behaviors, or limits.',
    deepOrigin:
      'Imagine drawing a chalk line across a floor: everything on the left belongs to one side, and everything on the right belongs to the other. It prevents confusion or crossing moral limits.',
    urduHint: 'دو چیزوں کے درمیان واضح حد یا فرق مقرر کرنا',
    sentences: [
      {
        contextLabel: 'Exam Standard',
        annotated: 'Wise parents must draw a line between healthy freedom and careless indiscipline.',
        plain: 'Wise parents must draw a line between healthy freedom and careless indiscipline.'
      },
      {
        contextLabel: 'Composition Link',
        annotated: 'Laws should draw a clear line between constructive criticism and unlawful hate speech.',
        plain: 'Laws should draw a clear line between constructive criticism and unlawful hate speech.'
      }
    ],
    commonMistake: 'Always pair with "between X and Y" (never "draw a line among two things").',
    practiceQuestion: {
      prompt: 'Which preposition follows "draw a line" when comparing two ideas?',
      options: ['among', 'between', 'into'],
      correctIndex: 1,
      explanation: 'We draw a line BETWEEN two things.'
    }
  },
  {
    number: 138,
    idiom: 'To eat one’s cake and have it too',
    meaning: 'To want to enjoy two contradictory benefits at the same time when choosing one means giving up the other.',
    deepOrigin:
      'If you eat a slice of cake, it disappears from your plate—you cannot both eat it now AND still keep it untouched for later. So demanding impossible double advantages is "trying to eat your cake and have it too."',
    urduHint: 'دو متضاد فائدے ایک ساتھ حاصل کرنے کی کوشش کرنا',
    sentences: [
      {
        contextLabel: 'Exam Standard',
        annotated: 'You cannot skip every lecture and still expect a distinction; you cannot eat your cake and have it too.',
        plain: 'You cannot skip every lecture and still expect a distinction; you cannot eat your cake and have it too.'
      },
      {
        contextLabel: 'Civic Life',
        annotated: 'Citizens who refuse to pay taxes yet demand world-class [[civic|civic amenities]] want to eat their cake and have it too.',
        plain: 'Citizens who refuse to pay taxes yet demand world-class civic amenities want to eat their cake and have it too.'
      }
    ],
    commonMistake: 'Make sure the possessive pronoun matches the subject ("He wants to eat HIS cake...", "They want to eat THEIR cake...").',
    practiceQuestion: {
      prompt: 'Choose the correct pronoun match: "She wants to spend all her salary and still save half—she cannot eat ________."',
      options: ['one’s cake and have it too', 'her cake and have it too', 'their cake and have it too'],
      correctIndex: 1,
      explanation: 'Match "one’s" to the subject ("She" -> "her cake").'
    }
  },
  {
    number: 139,
    idiom: 'Ebb and flow',
    meaning: 'The natural rise and fall, or constant ups and downs, of fortunes, emotions, or events over time.',
    deepOrigin:
      'Comes from ocean tides: "flow" is the incoming high tide rushing up the beach, and "ebb" is the outgoing low tide pulling back. Just like tides, life has alternating peaks and declines.',
    urduHint: 'اتار چڑھاؤ / عروج و زوال',
    sentences: [
      {
        contextLabel: 'Exam Standard',
        annotated: 'A mature person remains calm through the ebb and flow of business fortunes.',
        plain: 'A mature person remains calm through the ebb and flow of business fortunes.'
      },
      {
        contextLabel: 'History Context',
        annotated: 'History books record the continuous ebb and flow of great empires.',
        plain: 'History books record the continuous ebb and flow of great empires.'
      }
    ],
    commonMistake: 'Keep the exact word order: "ebb and flow" (not "flow and ebb").',
    practiceQuestion: {
      prompt: 'What does "the ebb and flow of public enthusiasm" refer to?',
      options: [
        'Its steady growth without ever changing',
        'Its natural rise and fall over time',
        'Its sudden permanent destruction'
      ],
      correctIndex: 1,
      explanation: 'Ebb (falling tide) and flow (rising tide) symbolize natural ups and downs.'
    }
  },
  {
    number: 140,
    idiom: 'To egg (someone) on',
    meaning: 'To encourage, urge, or provoke someone strongly—often toward doing something foolish or daring.',
    deepOrigin:
      'Surprisingly, this has nothing to do with chicken eggs! It comes from the Old Norse word "eggja" (meaning "to sharpen or incite with a sharp edge," related to "edge").',
    urduHint: 'اکسانا / شہ دینا / حوصلہ بڑھانا',
    sentences: [
      {
        contextLabel: 'Exam Standard',
        annotated: 'Instead of stopping the argument, the noisy spectators kept egging the two boys on to fight.',
        plain: 'Instead of stopping the argument, the noisy spectators kept egging the two boys on to fight.'
      },
      {
        contextLabel: 'Peer Pressure',
        annotated: 'Bad company often eggs teenagers on to experiment with harmful substances.',
        plain: 'Bad company often eggs teenagers on to experiment with harmful substances.'
      }
    ],
    commonMistake: 'Put the person BETWEEN "egg" and "on" ("egged him on", not "egged on him").',
    practiceQuestion: {
      prompt: 'Where does the object go in "to egg someone on"?',
      options: [
        'He egged on his friend.',
        'He egged his friend on.',
        'He egged his friend at.'
      ],
      correctIndex: 1,
      explanation: 'With pronouns and short nouns, place the person between "egg" and "on" ("egg him/his friend on").'
    }
  },
  {
    number: 141,
    idiom: 'To eke out',
    meaning: 'To make a small supply last longer by using it very carefully, or to obtain something with great difficulty.',
    deepOrigin:
      'From Old English "ecan" meaning "to increase or stretch out." When food, money, or time is scarce, you stretch ("eke out") every last drop so it lasts.',
    urduHint: 'بمشکل گزارا کرنا / تھوڑے وسائل کو کھینچ تان کر پورا کرنا',
    sentences: [
      {
        contextLabel: 'Exam Standard',
        annotated: 'During the siege, the stranded villagers had to eke out their remaining grain for three weeks.',
        plain: 'During the siege, the stranded villagers had to eke out their remaining grain for three weeks.'
      },
      {
        contextLabel: 'Personal Effort',
        annotated: 'By working evening shifts, the college student managed to eke out enough money to pay his tuition fee.',
        plain: 'By working evening shifts, the college student managed to eke out enough money to pay his tuition fee.'
      }
    ],
    commonMistake: 'Do not confuse "eke out" (stretch/earn with struggle) with "leak out" (secret becoming known).',
    practiceQuestion: {
      prompt: 'If a family "ekes out" its savings during a crisis, it:',
      options: [
        'Spends everything on luxuries immediately',
        'Stretches limited money carefully so it lasts longer',
        'Donates all its wealth in one day'
      ],
      correctIndex: 1,
      explanation: 'To eke out means to stretch limited resources or earn something with great effort.'
    }
  },
  {
    number: 142,
    idiom: 'Eke out a living',
    meaning: 'To earn barely enough money to survive with great struggle and hardship.',
    deepOrigin:
      'A classic combination with idiom 141: instead of living comfortably, poor workers or struggling artisans "eke out a living" (scrape together just enough for food and shelter).',
    urduHint: 'بڑی مشکل سے روزی کمانا / بمشکل گزر بسر کرنا',
    sentences: [
      {
        contextLabel: 'Exam Standard',
        annotated: 'Thousands of educated graduates are forced to eke out a living through temporary odd jobs.',
        plain: 'Thousands of educated graduates are forced to eke out a living through temporary odd jobs.'
      },
      {
        contextLabel: 'Social Issue',
        annotated: 'Without vocational skills, rural laborers barely eke out a living in overcrowded cities.',
        plain: 'Without vocational skills, rural laborers barely eke out a living in overcrowded cities.'
      }
    ],
    commonMistake: 'Notice the article "a": always say "eke out A living" (never "eke out living").',
    practiceQuestion: {
      prompt: 'Choose the exact idiomatic expression:',
      options: ['eke out living', 'eke out a living', 'eke in a living'],
      correctIndex: 1,
      explanation: 'The complete idiom requires "a": eke out a living.'
    }
  },
  {
    number: 143,
    idiom: 'Eat humble pie',
    meaning: 'To admit one’s mistake and accept humiliation or apologize meekly after being proved wrong.',
    deepOrigin:
      'In medieval England, nobles ate prime venison meat while servants ate pies made from deer innards called "umbles" ("umble pie"). Because "umble" sounded like "humble," eating humble pie came to mean swallowing your pride.',
    urduHint: 'اپنی غلطی تسلیم کر کے شرمندگی اٹھانا / عاجزی سے معافی مانگنا',
    sentences: [
      {
        contextLabel: 'Exam Standard',
        annotated: 'After boasting that he would top the class without studying, Asim had to eat humble pie when the results were announced.',
        plain: 'After boasting that he would top the class without studying, Asim had to eat humble pie when the results were announced.'
      },
      {
        contextLabel: 'Debate Context',
        annotated: 'When clear evidence proved his accusation false, the critic was forced to eat humble pie publicly.',
        plain: 'When clear evidence proved his accusation false, the critic was forced to eat humble pie publicly.'
      }
    ],
    commonMistake: 'Never insert "a" before humble pie ("eat a humble pie" is incorrect).',
    practiceQuestion: {
      prompt: 'When someone "eats humble pie," how do they feel?',
      options: [
        'Proud and victorious',
        'Humbled after admitting they were wrong',
        'Hungry for dessert'
      ],
      correctIndex: 1,
      explanation: 'Eating humble pie means admitting fault and accepting embarrassment gracefully.'
    }
  },
  {
    number: 144,
    idiom: 'End in smoke',
    meaning: 'To fail completely and produce no practical result after big promises or efforts.',
    deepOrigin:
      'When wood burns down, all you are left with is disappearing smoke—no solid object remains. Similarly, grand plans that vanish without results "end in smoke."',
    urduHint: 'بے نتیجہ رہنا / خاک میں مل جانا / ناکام ہو جانا',
    sentences: [
      {
        contextLabel: 'Exam Standard',
        annotated: 'All his ambitious plans to start an export business ended in smoke due to lack of discipline.',
        plain: 'All his ambitious plans to start an export business ended in smoke due to lack of discipline.'
      },
      {
        contextLabel: 'Civic Report Link',
        annotated: 'Unless laws are enforced strictly, anti-corruption campaigns will always end in smoke.',
        plain: 'Unless laws are enforced strictly, anti-corruption campaigns will always end in smoke.'
      }
    ],
    commonMistake: 'Use "end in smoke" (not "end into smoke" or "go in smoke").',
    practiceQuestion: {
      prompt: 'If peace talks "ended in smoke," what happened?',
      options: [
        'The negotiators reached a brilliant agreement.',
        'The talks failed completely with zero useful outcome.',
        'A fire broke out inside the conference hall.'
      ],
      correctIndex: 1,
      explanation: '"End in smoke" means to come to nothing / fail completely.'
    }
  },
  {
    number: 145,
    idiom: 'Every inch',
    meaning: 'Completely, thoroughly, in every single respect or detail.',
    deepOrigin:
      'From measuring height or fabric inch by inch: if someone is noble from head to toe—in every single inch—they embody that quality 100%.',
    urduHint: 'ہر لحاظ سے / مکمل طور پر',
    sentences: [
      {
        contextLabel: 'Exam Standard',
        annotated: 'Standing at attention to salute the orphans, the commander looked every inch a noble soldier.',
        plain: 'Standing at attention to salute the orphans, the commander looked every inch a noble soldier.'
      },
      {
        contextLabel: 'Everyday Life',
        annotated: 'Through her calm leadership and fairness, she proved herself every inch a capable principal.',
        plain: 'Through her calm leadership and fairness, she proved herself every inch a capable principal.'
      }
    ],
    commonMistake: 'Remember the pattern: "every inch + a/an + noun" (e.g., "every inch a gentleman").',
    practiceQuestion: {
      prompt: 'Complete the sentence: "Even in worn clothes, he behaved ________."',
      options: ['every inch a gentleman', 'every inch gentleman', 'each inch of gentleman'],
      correctIndex: 0,
      explanation: 'The natural idiom pattern is "every inch a [noun]".'
    }
  },
  {
    number: 146,
    idiom: 'Eye opening',
    meaning: 'Surprisingly enlightening; revealing a new truth or reality that one had not realized before.',
    deepOrigin:
      'When you see something shocking or deeply educational, your eyes literally open wide in sudden awareness—hence an "eye-opening" experience.',
    urduHint: 'آنکھیں کھول دینے والا / حیران کن طور پر آگاہی دینے والا',
    sentences: [
      {
        contextLabel: 'Exam Standard',
        annotated: 'The newspaper’s survey report on drug addiction among youth was an eye-opening document for parents.',
        plain: 'The newspaper’s survey report on drug addiction among youth was an eye-opening document for parents.'
      },
      {
        contextLabel: 'Unit 10 Link',
        annotated: 'Reading about Gladys Aylward’s mountain rescue was an eye-opening lesson in selfless courage.',
        plain: 'Reading about Gladys Aylward’s mountain rescue was an eye-opening lesson in selfless courage.'
      }
    ],
    commonMistake: 'Use "eye-opening" as an adjective before a noun ("an eye-opening experience") or "an eye-opener" as a noun.',
    practiceQuestion: {
      prompt: 'Which word best matches "eye-opening"?',
      options: ['Enlightening and revealing', 'Boring and repetitive', 'Sleep-inducing'],
      correctIndex: 0,
      explanation: 'Something eye-opening reveals an important truth you did not see earlier.'
    }
  },
  {
    number: 147,
    idiom: 'Face the music',
    meaning: 'To bravely accept the unpleasant consequences, criticism, or punishment for one’s own actions.',
    deepOrigin:
      'One popular origin points to theater actors stepping out onto the stage right in front of the orchestra pit ("facing the music") even when nervous or facing a tough audience; another points to disgraced soldiers dismissed to drumbeats.',
    urduHint: 'اپنے کیے کا خمیازہ بھگتنا / نتائج کا سامنا کرنا',
    sentences: [
      {
        contextLabel: 'Exam Standard',
        annotated: 'Students caught using unfair means in examinations must eventually face the music.',
        plain: 'Students caught using unfair means in examinations must eventually face the music.'
      },
      {
        contextLabel: 'Accountability',
        annotated: 'Instead of blaming his subordinates, the honest director stepped forward to face the music.',
        plain: 'Instead of blaming his subordinates, the honest director stepped forward to face the music.'
      }
    ],
    commonMistake: 'Do NOT use it to mean attending a concert; it always refers to accepting unpleasant consequences or criticism.',
    practiceQuestion: {
      prompt: 'If a corrupt official has to "face the music," he must:',
      options: [
        'Attend a cultural festival',
        'Accept investigation, criticism, and legal punishment',
        'Sing a song in court'
      ],
      correctIndex: 1,
      explanation: 'Facing the music means confronting unpleasant consequences for your actions.'
    }
  },
  {
    number: 148,
    idiom: 'Fair play',
    meaning: 'Honest, just, and impartial treatment according to the rules, without cheating or favoritism.',
    deepOrigin:
      'Originally a sports phrase ("playing fair" on the field without fouls or bias), later adopted into law, business, and public life.',
    urduHint: 'انصاف اور دیانتداری / اصولوں کے مطابق کھیل یا سلوک',
    sentences: [
      {
        contextLabel: 'Exam Standard',
        annotated: 'Sports and games teach young people the golden values of teamwork, discipline, and fair play.',
        plain: 'Sports and games teach young people the golden values of teamwork, discipline, and fair play.'
      },
      {
        contextLabel: 'Democracy Link',
        annotated: 'A healthy [[democracy|democracy]] cannot survive without [[transparency|transparency]] and fair play in elections.',
        plain: 'A healthy democracy cannot survive without transparency and fair play in elections.'
      }
    ],
    commonMistake: 'Always singular uncountable ("fair play", never "fair plays").',
    practiceQuestion: {
      prompt: 'Which situation best demonstrates "fair play"?',
      options: [
        'A referee favoring the home team',
        'A teacher grading every exam paper strictly on merit without bias',
        'A player hiding a foul from the umpire'
      ],
      correctIndex: 1,
      explanation: 'Fair play means impartial, honest treatment following established rules.'
    }
  },
  {
    number: 149,
    idiom: 'Fair sex',
    meaning: 'Women collectively (a traditional literary and formal expression referring to women).',
    deepOrigin:
      'In classical English literature from the 17th–19th centuries, "fair" meant gentle or graceful, so writers referred to women as "the fair sex." Today it appears mainly in older textbooks and FBISE idiom lists.',
    urduHint: 'خواتین / صنفِ نازک',
    sentences: [
      {
        contextLabel: 'Exam Standard',
        annotated: 'Modern society recognizes that members of the fair sex excel equally in medicine, engineering, and leadership.',
        plain: 'Modern society recognizes that members of the fair sex excel equally in medicine, engineering, and leadership.'
      },
      {
        contextLabel: 'Respectful Usage',
        annotated: 'Equal access to higher education has empowered the fair sex to contribute to national progress.',
        plain: 'Equal access to higher education has empowered the fair sex to contribute to national progress.'
      }
    ],
    commonMistake: 'Always include "the" before it in formal prose: "the fair sex".',
    practiceQuestion: {
      prompt: 'In traditional FBISE idiom lists, "the fair sex" refers to:',
      options: ['Impartial judges', 'Women', 'Honest athletes'],
      correctIndex: 1,
      explanation: '"The fair sex" is a traditional literary idiom meaning women.'
    }
  },
  {
    number: 150,
    idiom: 'Fair weather friend',
    meaning: 'A selfish friend who stays by your side only during good, prosperous times and abandons you during trouble.',
    deepOrigin:
      'Just as sailors enjoy sailing in calm, sunny ("fair") weather but some fair-weather companions jump ship when a storm hits, a fair-weather friend disappears the moment you face hardship.',
    urduHint: 'مطلبی دوست / اچھے وقت کا ساتھی',
    sentences: [
      {
        contextLabel: 'Exam Standard',
        annotated: 'Hardship acts like a mirror that reveals who is loyal and who is merely a fair-weather friend.',
        plain: 'Hardship acts like a mirror that reveals who is loyal and who is merely a fair-weather friend.'
      },
      {
        contextLabel: 'Contrast Example',
        annotated: 'Unlike fair-weather friends who vanished when Tariq lost his job, Salman stood firmly beside him.',
        plain: 'Unlike fair-weather friends who vanished when Tariq lost his job, Salman stood firmly beside him.'
      }
    ],
    commonMistake: 'Do not confuse "fair weather friend" (disloyal in trouble) with "fair play" (honesty/justice).',
    practiceQuestion: {
      prompt: 'How does a "fair-weather friend" behave when you become "down and out"?',
      options: [
        'Supports you generously with time and money',
        'Disappears and stops answering your calls',
        'Helps you solve your crisis quietly'
      ],
      correctIndex: 1,
      explanation: 'A fair-weather friend only stays around when life is sunny and easy.'
    }
  }
];
