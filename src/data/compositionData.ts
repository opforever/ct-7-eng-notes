import type { LetterOrReportEntry, ParagraphEntry } from '../types/curriculum';

export const LETTERS_DATA: LetterOrReportEntry[] = [
  {
    id: 'letter-park',
    kind: 'letter',
    title: 'Letter to the City Nazim: Need for a Children’s Park',
    examPrompt: 'Write a letter to the City Nazim requesting the construction of a Children’s Park in your locality.',
    totalMarks: 10,
    audience: 'The City Nazim / Municipal Administrator',
    formatChecklist: [
      'Sender’s Address: Examination Hall, City A.B.C. (No real name/city in FBISE exams)',
      'Date: Written cleanly below sender’s address (e.g., December 14, 2026)',
      'Recipient Address: The City Nazim, Municipal Corporation, City A.B.C.',
      'Subject Line: Brief, bold, underlined or clearly highlighted',
      'Salutation: Respected Sir / Dear Sir,',
      '3-Paragraph Body: (1) Problem & locality details, (2) Harm to children & traffic hazards, (3) Practical site suggestion & polite appeal',
      'Subscription: Yours truly, / Yours sincerely, followed by X.Y.Z.'
    ],
    deepStrategy:
      'To score full marks in an official civic letter, avoid emotional exaggeration and instead sound like a responsible resident. Mention (a) population growth and [[congestion|congested]] housing, (b) risks of children playing on busy streets, (c) a concrete municipal solution (converting an unused vacant plot into a park).',
    segments: [
      {
        id: 'lp-head',
        role: 'Sender Address & Date',
        marksNote: '1 Mark',
        ruleTip: 'Never write your real address or roll number in FBISE exams. Always use Examination Hall, City A.B.C.',
        annotatedText: 'Examination Hall,\nCity A.B.C.\nDecember 14, 2026.',
        plainText: 'Examination Hall,\nCity A.B.C.\nDecember 14, 2026.',
        highlightType: 'format'
      },
      {
        id: 'lp-to',
        role: 'Inside Address & Subject',
        marksNote: '1.5 Marks',
        ruleTip: 'Address the City Nazim formally and keep the subject crisp (under 10 words).',
        annotatedText: 'The City Nazim,\nMunicipal Corporation,\nCity A.B.C.\n\nSubject: Urgent Need for a Children’s Park in Sector G-9',
        plainText: 'The City Nazim,\nMunicipal Corporation,\nCity A.B.C.\n\nSubject: Urgent Need for a Children’s Park in Sector G-9',
        highlightType: 'format'
      },
      {
        id: 'lp-sal',
        role: 'Salutation',
        marksNote: '0.5 Mark',
        ruleTip: 'Use "Respected Sir," or "Sir," followed by a comma.',
        annotatedText: 'Respected Sir,',
        plainText: 'Respected Sir,',
        highlightType: 'format'
      },
      {
        id: 'lp-b1',
        role: 'Paragraph 1: Purpose & Context',
        marksNote: '2 Marks',
        ruleTip: 'State clearly who you represent and why you are writing in the very first two sentences.',
        annotatedText:
          'On behalf of the residents of our densely populated locality, I wish to draw your kind attention toward a pressing civic issue: the complete absence of a safe children’s park in our neighborhood. Over the past decade, rapid construction has turned open fields into [[congestion|congested]] residential blocks, leaving young children with nowhere to play or breathe fresh air.',
        plainText:
          'On behalf of the residents of our densely populated locality, I wish to draw your kind attention toward a pressing civic issue: the complete absence of a safe children’s park in our neighborhood. Over the past decade, rapid construction has turned open fields into congested residential blocks, leaving young children with nowhere to play or breathe fresh air.',
        highlightType: 'topic'
      },
      {
        id: 'lp-b2',
        role: 'Paragraph 2: Consequences & Evidence',
        marksNote: '2.5 Marks',
        ruleTip: 'Explain why this matters physically, mentally, and safely.',
        annotatedText:
          'Deprived of [[recreational|recreational]] grounds, children are forced to play cricket and football on narrow lanes crowded with speeding motorcycles and delivery vans. This exposes them to frequent road accidents and dust pollution. Furthermore, staying indoors glued to mobile screens is weakening their physical health, eyesight, and social skills. A neighborhood park is not a luxury; it is an essential [[civic|civic amenity]] for healthy childhood growth.',
        plainText:
          'Deprived of recreational grounds, children are forced to play cricket and football on narrow lanes crowded with speeding motorcycles and delivery vans. This exposes them to frequent road accidents and dust pollution. Furthermore, staying indoors glued to mobile screens is weakening their physical health, eyesight, and social skills. A neighborhood park is not a luxury; it is an essential civic amenity for healthy childhood growth.',
        highlightType: 'evidence'
      },
      {
        id: 'lp-b3',
        role: 'Paragraph 3: Practical Solution & Appeal',
        marksNote: '1.5 Marks',
        ruleTip: 'Always propose a practical solution rather than only complaining.',
        annotatedText:
          'Fortunately, a large municipal plot near the main community mosque has been lying unused and neglected for years, collecting garbage instead of serving the public. If the Municipal Corporation clears this plot, builds a boundary wall, installs basic swings, benches, and walking tracks, and plants shady trees, it will transform the health and safety of hundreds of families. We earnestly hope for prompt [[redressal|redressal]] of this genuine public need.',
        plainText:
          'Fortunately, a large municipal plot near the main community mosque has been lying unused and neglected for years, collecting garbage instead of serving the public. If the Municipal Corporation clears this plot, builds a boundary wall, installs basic swings, benches, and walking tracks, and plants shady trees, it will transform the health and safety of hundreds of families. We earnestly hope for prompt redressal of this genuine public need.',
        highlightType: 'conclusion'
      },
      {
        id: 'lp-end',
        role: 'Subscription & Signature',
        marksNote: '1 Mark',
        ruleTip: 'Note spelling: "Yours" has NO apostrophe ("Your’s" is a classic mark-losing error!).',
        annotatedText: 'Yours truly,\nX.Y.Z.\n(A Concerned Resident)',
        plainText: 'Yours truly,\nX.Y.Z.\n(A Concerned Resident)',
        highlightType: 'format'
      }
    ]
  },
  {
    id: 'letter-unemployment',
    kind: 'letter',
    title: 'Letter to the Editor: Rising Unemployment',
    examPrompt: 'Write a letter to the editor of a newspaper about the rising unemployment in our country.',
    totalMarks: 10,
    audience: 'The Editor, The Dawn / The News (via Examination Hall format)',
    formatChecklist: [
      'Remember: The Editor does NOT solve the problem personally—the Editor publishes your voice to wake up the authorities!',
      'Opening line signature phrase: "Through the columns of your esteemed newspaper, I wish to draw the attention of the concerned authorities toward..."',
      'Body must analyze Root Causes (outdated curriculum, lack of technical skills, population growth) + Effects (brain drain, crime, depression) + Solutions (vocational training, SME loans).'
    ],
    deepStrategy:
      'In a Letter to the Editor, never ask the Editor "Please give me a job." Instead, ask the newspaper to highlight the national crisis so policymakers act. Mention [[unemployment|chronic unemployment]], lack of industry-linked skills, and practical remedies.',
    segments: [
      {
        id: 'lu-head',
        role: 'Sender Address & Date',
        marksNote: '1 Mark',
        ruleTip: 'Standard FBISE Examination Hall header.',
        annotatedText: 'Examination Hall,\nCity A.B.C.\nDecember 14, 2026.',
        plainText: 'Examination Hall,\nCity A.B.C.\nDecember 14, 2026.',
        highlightType: 'format'
      },
      {
        id: 'lu-to',
        role: 'Inside Address & Subject',
        marksNote: '1.5 Marks',
        ruleTip: 'Use "The Editor," + Newspaper Name + City A.B.C.',
        annotatedText: 'The Editor,\nThe Daily Dawn,\nCity A.B.C.\n\nSubject: Alarming Rise in Unemployment Among Youth',
        plainText: 'The Editor,\nThe Daily Dawn,\nCity A.B.C.\n\nSubject: Alarming Rise in Unemployment Among Youth',
        highlightType: 'format'
      },
      {
        id: 'lu-sal',
        role: 'Salutation',
        marksNote: '0.5 Mark',
        ruleTip: 'Standard formal salutation.',
        annotatedText: 'Sir,',
        plainText: 'Sir,',
        highlightType: 'format'
      },
      {
        id: 'lu-b1',
        role: 'Paragraph 1: Opening & Scope of Crisis',
        marksNote: '2 Marks',
        ruleTip: 'Use the classic FBISE newspaper opening formula smoothly.',
        annotatedText:
          'Through the columns of your esteemed daily, I wish to draw the attention of the federal and provincial authorities toward the alarming rise in [[unemployment|chronic unemployment]] across the country. Every year, thousands of university and college graduates step into the job market clutching hard-earned degrees, only to face closed doors and endless waiting.',
        plainText:
          'Through the columns of your esteemed daily, I wish to draw the attention of the federal and provincial authorities toward the alarming rise in chronic unemployment across the country. Every year, thousands of university and college graduates step into the job market clutching hard-earned degrees, only to face closed doors and endless waiting.',
        highlightType: 'topic'
      },
      {
        id: 'lu-b2',
        role: 'Paragraph 2: Root Causes & Social Cost',
        marksNote: '2.5 Marks',
        ruleTip: 'Connect causes (theory-only education, energy/industrial slowdown) with consequences (brain drain, mental stress).',
        annotatedText:
          'Several factors lie behind this crisis. Firstly, our education system emphasizes [[roteLearning|rote learning]] over practical vocational and digital skills, leaving graduates unprepared for modern industries. Secondly, [[inflation|skyrocketing inflation]] and high energy costs have slowed industrial expansion and private investment. Consequently, talented young professionals are compelled to leave the country in a damaging "brain drain," while those left behind struggle to eke out a living and suffer severe anxiety and frustration.',
        plainText:
          'Several factors lie behind this crisis. Firstly, our education system emphasizes rote learning over practical vocational and digital skills, leaving graduates unprepared for modern industries. Secondly, skyrocketing inflation and high energy costs have slowed industrial expansion and private investment. Consequently, talented young professionals are compelled to leave the country in a damaging "brain drain," while those left behind struggle to eke out a living and suffer severe anxiety and frustration.',
        highlightType: 'evidence'
      },
      {
        id: 'lu-b3',
        role: 'Paragraph 3: Constructive Proposals',
        marksNote: '1.5 Marks',
        ruleTip: 'End with actionable policy recommendations and an appeal for publication.',
        annotatedText:
          'This ticking time bomb can only be defused through urgent structural reforms. The government must integrate technical training, IT skills, and entrepreneurship into college syllabi, offer interest-free micro-loans to small businesses, and ensure strict merit in public hiring. I hope your widely read newspaper will highlight this vital issue so timely action can safeguard our youth’s future.',
        plainText:
          'This ticking time bomb can only be defused through urgent structural reforms. The government must integrate technical training, IT skills, and entrepreneurship into college syllabi, offer interest-free micro-loans to small businesses, and ensure strict merit in public hiring. I hope your widely read newspaper will highlight this vital issue so timely action can safeguard our youth’s future.',
        highlightType: 'conclusion'
      },
      {
        id: 'lu-end',
        role: 'Subscription',
        marksNote: '1 Mark',
        ruleTip: 'Never sign a real name.',
        annotatedText: 'Yours truly,\nX.Y.Z.',
        plainText: 'Yours truly,\nX.Y.Z.',
        highlightType: 'format'
      }
    ]
  },
  {
    id: 'letter-law-order',
    kind: 'letter',
    title: 'Letter to the Editor: Present Law and Order Situation',
    examPrompt: 'Write a letter to the editor of a newspaper about the present law and order situation in the country.',
    totalMarks: 10,
    audience: 'The Editor, A National Daily',
    formatChecklist: [
      'Maintain formal, objective tone (avoid blaming a single party politically; focus on rule of law and citizen safety).',
      'Highlight concrete street-level realities: street crime, snatching, weak policing, delayed justice.',
      'Conclude with institutional solutions: merit-based policing, CCTV monitoring, speedy courts.'
    ],
    deepStrategy:
      'Examiners award top marks when you link lawlessness to its root causes—weak deterrence, delayed court verdicts, and economic hardship—and propose realistic solutions like community policing and judicial [[accountability|accountability]].',
    segments: [
      {
        id: 'llo-head',
        role: 'Sender Address & Date',
        marksNote: '1 Mark',
        ruleTip: 'Standard Examination Hall heading.',
        annotatedText: 'Examination Hall,\nCity A.B.C.\nDecember 14, 2026.',
        plainText: 'Examination Hall,\nCity A.B.C.\nDecember 14, 2026.',
        highlightType: 'format'
      },
      {
        id: 'llo-to',
        role: 'Inside Address & Subject',
        marksNote: '1.5 Marks',
        ruleTip: 'Clear, direct subject line.',
        annotatedText: 'The Editor,\nThe News International,\nCity A.B.C.\n\nSubject: Deteriorating Law and Order Situation in the Country',
        plainText: 'The Editor,\nThe News International,\nCity A.B.C.\n\nSubject: Deteriorating Law and Order Situation in the Country',
        highlightType: 'format'
      },
      {
        id: 'llo-sal',
        role: 'Salutation',
        marksNote: '0.5 Mark',
        ruleTip: 'Polite formal greeting.',
        annotatedText: 'Sir,',
        plainText: 'Sir,',
        highlightType: 'format'
      },
      {
        id: 'llo-b1',
        role: 'Paragraph 1: Public Fear & Daily Reality',
        marksNote: '2 Marks',
        ruleTip: 'Describe the urgency clearly in the opening lines.',
        annotatedText:
          'Through the columns of your respected newspaper, I wish to voice the deep anxiety of ordinary citizens regarding the worsening law and order situation in our country. Incidents of mobile snatching, armed robbery, highway dacoity, and senseless street violence have become tragically common, leaving citizens insecure even in broad daylight.',
        plainText:
          'Through the columns of your respected newspaper, I wish to voice the deep anxiety of ordinary citizens regarding the worsening law and order situation in our country. Incidents of mobile snatching, armed robbery, highway dacoity, and senseless street violence have become tragically common, leaving citizens insecure even in broad daylight.',
        highlightType: 'topic'
      },
      {
        id: 'llo-b2',
        role: 'Paragraph 2: Root Causes & Economic Damage',
        marksNote: '2.5 Marks',
        ruleTip: 'Show how weak deterrence and economic stress feed crime, hurting business and investment.',
        annotatedText:
          'The primary reason behind this breakdown is the absence of swift [[accountability|accountability]] and effective deterrence. Because criminal cases drag on for years in overburdened courts, offenders rarely fear punishment. Moreover, rising poverty, drug abuse, and under-equipped policing worsen the [[menace|menace]]. When life and property are unsafe, shopkeepers close early, foreign investors stay away, and society begins to lose faith in public institutions.',
        plainText:
          'The primary reason behind this breakdown is the absence of swift accountability and effective deterrence. Because criminal cases drag on for years in overburdened courts, offenders rarely fear punishment. Moreover, rising poverty, drug abuse, and under-equipped policing worsen the menace. When life and property are unsafe, shopkeepers close early, foreign investors stay away, and society begins to lose faith in public institutions.',
        highlightType: 'evidence'
      },
      {
        id: 'llo-b3',
        role: 'Paragraph 3: Practical Reforms & Closing',
        marksNote: '1.5 Marks',
        ruleTip: 'Close with actionable measures.',
        annotatedText:
          'Peace cannot be restored without depoliticizing the police force, expanding smart CCTV surveillance, creating rapid-response patrols, and ensuring speedy trials for violent crimes. Let us hope the concerned authorities take decisive notice upon reading these lines and restore the rule of law without delay.',
        plainText:
          'Peace cannot be restored without depoliticizing the police force, expanding smart CCTV surveillance, creating rapid-response patrols, and ensuring speedy trials for violent crimes. Let us hope the concerned authorities take decisive notice upon reading these lines and restore the rule of law without delay.',
        highlightType: 'conclusion'
      },
      {
        id: 'llo-end',
        role: 'Subscription',
        marksNote: '1 Mark',
        ruleTip: 'No apostrophe in Yours.',
        annotatedText: 'Yours sincerely,\nX.Y.Z.',
        plainText: 'Yours sincerely,\nX.Y.Z.',
        highlightType: 'format'
      }
    ]
  }
];

export const REPORTS_DATA: LetterOrReportEntry[] = [
  {
    id: 'report-drug-addiction',
    kind: 'report',
    title: 'Newspaper Survey Report: Drug Addiction',
    examPrompt: 'As a news reporter, make a survey report for your newspaper on "Drug Addiction".',
    totalMarks: 10,
    audience: 'Newspaper Editorial Desk & General Public',
    formatChecklist: [
      'Headline: Catchy, clear, capitalized title (e.g., "Rising Menace of Drug Addiction Among Youth: A Special Survey")',
      'Byline: By A Staff Reporter / Special Correspondent (never write your real name!)',
      'Dateline: City A.B.C., December 14, 2026:',
      'Lead Paragraph: Summarizes What, Who, Where, and Why of the survey',
      'Survey Findings: Present realistic statistical observations, causes, and target groups (use Past Tense for what you surveyed!)',
      'Recommendations: Actionable steps for government, parents, and institutions'
    ],
    deepStrategy:
      'Unlike a personal letter ("I feel sad"), a newspaper survey report uses **objective, third-person journalistic language** ("Interviews with doctors revealed...", "Nearly 60% of respondents cited peer pressure..."). Always include a Headline, Byline, and Dateline!',
    segments: [
      {
        id: 'rda-head',
        role: 'Headline, Byline & Dateline',
        marksNote: '2 Marks',
        ruleTip: 'Headline + "By Staff Reporter" + "City A.B.C., Date:" are mandatory for FBISE Newspaper Reports.',
        annotatedText:
          'ALARMING SPREAD OF DRUG ADDICTION AMONG YOUTH\nBy Staff Reporter\nCity A.B.C., December 14, 2026:',
        plainText:
          'ALARMING SPREAD OF DRUG ADDICTION AMONG YOUTH\nBy Staff Reporter\nCity A.B.C., December 14, 2026:',
        highlightType: 'format'
      },
      {
        id: 'rda-lead',
        role: 'Lead Paragraph (Survey Scope)',
        marksNote: '2 Marks',
        ruleTip: 'State who conducted the survey, over what period, and where.',
        annotatedText:
          'A two-week field survey conducted across major colleges, hostels, and public hospitals in City A.B.C. has revealed a deeply troubling rise in substance abuse among teenagers and young adults. Interviews with over 120 students, parents, counselors, and anti-narcotics officials show that the [[menace|menace]] of synthetic drugs, hashish, and crystal meth ("ice") is silently eroding the health and academic future of our youth.',
        plainText:
          'A two-week field survey conducted across major colleges, hostels, and public hospitals in City A.B.C. has revealed a deeply troubling rise in substance abuse among teenagers and young adults. Interviews with over 120 students, parents, counselors, and anti-narcotics officials show that the menace of synthetic drugs, hashish, and crystal meth ("ice") is silently eroding the health and academic future of our youth.',
        highlightType: 'topic'
      },
      {
        id: 'rda-findings',
        role: 'Key Survey Findings (Causes & Patterns)',
        marksNote: '3.5 Marks',
        ruleTip: 'Use crisp factual observations—peer pressure, easy supply near campuses, family neglect.',
        annotatedText:
          'According to data gathered from hospital addiction wards, peer pressure remains the single largest trigger, with friends often egging unsuspecting students on to try "harmless" stimulants during exam stress. Easy availability of narcotics through discreet peddlers near cafés and hostels, combined with weak parental supervision and academic anxiety, has worsened the crisis. Medical officers warned that addiction destroys memory, triggers severe depression, and frequently drives desperate youths toward street crime.',
        plainText:
          'According to data gathered from hospital addiction wards, peer pressure remains the single largest trigger, with friends often egging unsuspecting students on to try "harmless" stimulants during exam stress. Easy availability of narcotics through discreet peddlers near cafés and hostels, combined with weak parental supervision and academic anxiety, has worsened the crisis. Medical officers warned that addiction destroys memory, triggers severe depression, and frequently drives desperate youths toward street crime.',
        highlightType: 'evidence'
      },
      {
        id: 'rda-rec',
        role: 'Recommendations & Conclusion',
        marksNote: '2.5 Marks',
        ruleTip: 'Survey reports always end with clear solutions (crackdown + rehabilitation + awareness).',
        annotatedText:
          'Experts interviewed during the survey stressed that arrests alone cannot end this crisis. They recommended strict anti-narcotics patrolling around educational institutions, mandatory counseling cells inside colleges, open parent-child communication, and free government [[rehabilitation|rehabilitation]] centers to help victims recover with dignity. Without immediate collective action, the nation risks losing an entire generation.',
        plainText:
          'Experts interviewed during the survey stressed that arrests alone cannot end this crisis. They recommended strict anti-narcotics patrolling around educational institutions, mandatory counseling cells inside colleges, open parent-child communication, and free government rehabilitation centers to help victims recover with dignity. Without immediate collective action, the nation risks losing an entire generation.',
        highlightType: 'conclusion'
      }
    ]
  },
  {
    id: 'report-discipline',
    kind: 'report',
    title: 'Formal Report to Principal: Improvement of College Discipline',
    examPrompt: 'Write a report for the Principal stating the outcome of recent steps taken for the improvement of college discipline.',
    totalMarks: 10,
    audience: 'The Principal of the College',
    formatChecklist: [
      'Memo-style Formal Header: To: The Principal, From: Head Prefect / Discipline Committee, Date, Subject',
      'Introduction: State clearly why the report was commissioned and which recent steps are being evaluated',
      'Positive Outcomes: Measure concrete results (punctuality, uniform compliance, calmer corridors, improved attendance)',
      'Remaining Challenges & Suggestions: Balanced, honest feedback + recommendations + formal sign-off'
    ],
    deepStrategy:
      'A formal institutional report is NOT a newspaper story—so do NOT write "By Staff Reporter." Instead, use the **To / From / Date / Subject** memo header, clear subheadings or well-linked paragraphs, and measured, respectful administrative language.',
    segments: [
      {
        id: 'rdc-head',
        role: 'Formal Report Header (Memo Block)',
        marksNote: '2 Marks',
        ruleTip: 'Use To / From / Date / Subject cleanly. Never reveal personal identity.',
        annotatedText:
          'To: The Principal, Government Degree College, City A.B.C.\nFrom: Convener, Student Discipline Committee (X.Y.Z.)\nDate: December 14, 2026\nSubject: Report on the Outcome of Recent Measures for Improving College Discipline',
        plainText:
          'To: The Principal, Government Degree College, City A.B.C.\nFrom: Convener, Student Discipline Committee (X.Y.Z.)\nDate: December 14, 2026\nSubject: Report on the Outcome of Recent Measures for Improving College Discipline',
        highlightType: 'format'
      },
      {
        id: 'rdc-intro',
        role: '1. Background & Steps Implemented',
        marksNote: '2 Marks',
        ruleTip: 'Briefly list the recent measures taken (gate checks, ID cards, attendance SMS, prefect monitoring).',
        annotatedText:
          'Respected Sir,\nIn compliance with your instructions, this report evaluates the impact of the disciplinary reforms introduced over the past two months. These measures included mandatory student ID cards at the main gate, strict closure of gates ten minutes after morning assembly, regular uniform inspection, ban on mobile phone use inside classrooms, and active monitoring by the Student Prefect Board.',
        plainText:
          'Respected Sir,\nIn compliance with your instructions, this report evaluates the impact of the disciplinary reforms introduced over the past two months. These measures included mandatory student ID cards at the main gate, strict closure of gates ten minutes after morning assembly, regular uniform inspection, ban on mobile phone use inside classrooms, and active monitoring by the Student Prefect Board.',
        highlightType: 'topic'
      },
      {
        id: 'rdc-outcome',
        role: '2. Observable Positive Outcomes',
        marksNote: '3.5 Marks',
        ruleTip: 'Highlight specific improvements with clear cause-and-effect details.',
        annotatedText:
          'The outcome of these steps has been highly encouraging. Firstly, late arrivals have dropped sharply by nearly seventy percent, and morning classes now begin promptly on time. Secondly, strict ID verification has completely stopped unauthorized outsiders from entering the campus. Thirdly, classroom disturbance has fallen noticeably since mobile phone restrictions came into force, creating a peaceful atmosphere [[conducive|conducive]] to focused study. Even the canteen and corridors remain orderly during break hours.',
        plainText:
          'The outcome of these steps has been highly encouraging. Firstly, late arrivals have dropped sharply by nearly seventy percent, and morning classes now begin promptly on time. Secondly, strict ID verification has completely stopped unauthorized outsiders from entering the campus. Thirdly, classroom disturbance has fallen noticeably since mobile phone restrictions came into force, creating a peaceful atmosphere conducive to focused study. Even the canteen and corridors remain orderly during break hours.',
        highlightType: 'evidence'
      },
      {
        id: 'rdc-rec',
        role: '3. Minor Gaps, Recommendations & Sign-off',
        marksNote: '2.5 Marks',
        ruleTip: 'Add 1–2 constructive next steps and close respectfully.',
        annotatedText:
          'While overall discipline has improved substantially, a few students still loiter near the back boundary during free periods. To sustain this progress, the committee recommends installing two additional CCTV cameras near the sports ground, rewarding classes with the highest monthly attendance, and organizing bi-weekly mentor meetings. With continued cooperation between faculty and prefects, our campus will remain an exemplary center of learning.\n\nSubmitted respectfully,\nX.Y.Z.\nConvener, Discipline Committee',
        plainText:
          'While overall discipline has improved substantially, a few students still loiter near the back boundary during free periods. To sustain this progress, the committee recommends installing two additional CCTV cameras near the sports ground, rewarding classes with the highest monthly attendance, and organizing bi-weekly mentor meetings. With continued cooperation between faculty and prefects, our campus will remain an exemplary center of learning.\n\nSubmitted respectfully,\nX.Y.Z.\nConvener, Discipline Committee',
        highlightType: 'conclusion'
      }
    ]
  }
];

export const PARAGRAPHS_DATA: ParagraphEntry[] = [
  {
    id: 'para-democracy',
    title: 'Democracy',
    examPrompt: 'Write a well-structured paragraph on "Democracy" (FBISE Section C Pattern).',
    totalMarks: 8,
    wordCountTarget: '130 – 160 words (Single unified paragraph)',
    deepStrategy:
      'In FBISE "Paragraph Writing," DO NOT break the text into 3–4 separate mini-paragraphs! Write ONE cohesive paragraph with (1) a sharp Topic Sentence defining democracy, (2) Supporting ideas (equality, free speech, peaceful change of government), (3) Challenges (illiteracy, corruption), and (4) a memorable Concluding Sentence.',
    segments: [
      {
        id: 'pd-1',
        role: 'Topic Sentence (Definition & Core Idea)',
        marksNote: '2 Marks',
        ruleTip: 'Define democracy crisply in one strong opening sentence.',
        annotatedText:
          '[[democracy|Democracy]], classically defined as government of the people, by the people, and for the people, is the most widely respected political system in the modern world.',
        plainText:
          'Democracy, classically defined as government of the people, by the people, and for the people, is the most widely respected political system in the modern world.',
        highlightType: 'topic'
      },
      {
        id: 'pd-2',
        role: 'Supporting Arguments & Strengths',
        marksNote: '3 Marks',
        ruleTip: 'Use cohesive linkers ("Unlike...", "Furthermore...") to explain why democracy protects citizens.',
        annotatedText:
          ' Unlike dictatorship, which concentrates unchecked power in one ruler, a democratic state derives its authority from free and fair elections. It guarantees fundamental human rights, freedom of expression, equality before the law, and peaceful transfer of power through the ballot rather than violence. Furthermore, democratic [[accountability|accountability]] compels elected leaders to answer to citizens for public funds and national policies.',
        plainText:
          ' Unlike dictatorship, which concentrates unchecked power in one ruler, a democratic state derives its authority from free and fair elections. It guarantees fundamental human rights, freedom of expression, equality before the law, and peaceful transfer of power through the ballot rather than violence. Furthermore, democratic accountability compels elected leaders to answer to citizens for public funds and national policies.',
        highlightType: 'evidence'
      },
      {
        id: 'pd-3',
        role: 'Nuance / Condition for Success',
        marksNote: '1.5 Marks',
        ruleTip: 'Show mature critical thinking: democracy needs educated, responsible voters.',
        annotatedText:
          ' However, democracy cannot flourish automatically; it requires an educated electorate, an independent judiciary, and genuine [[fair-play|fair play]] rather than blind party loyalty.',
        plainText:
          ' However, democracy cannot flourish automatically; it requires an educated electorate, an independent judiciary, and genuine fair play rather than blind party loyalty.',
        highlightType: 'linker'
      },
      {
        id: 'pd-4',
        role: 'Concluding Sentence',
        marksNote: '1.5 Marks',
        ruleTip: 'End with a timeless closing thought.',
        annotatedText:
          ' In essence, when citizens participate responsibly and institutions uphold justice, democracy remains humanity’s surest safeguard against tyranny.',
        plainText:
          ' In essence, when citizens participate responsibly and institutions uphold justice, democracy remains humanity’s surest safeguard against tyranny.',
        highlightType: 'conclusion'
      }
    ]
  },
  {
    id: 'para-examinations',
    title: 'Examinations',
    examPrompt: 'Write a well-structured paragraph on "Examinations".',
    totalMarks: 8,
    wordCountTarget: '130 – 160 words (Single unified paragraph)',
    deepStrategy:
      'Present a balanced view: acknowledge why exams are needed (measuring merit, motivating study) while critiquing their flaws ([[roteLearning|rote learning]], anxiety, unfair means) and suggesting SLO-based conceptual assessment.',
    segments: [
      {
        id: 'pe-1',
        role: 'Topic Sentence',
        marksNote: '2 Marks',
        ruleTip: 'State the role of examinations clearly.',
        annotatedText:
          'Examinations serve as the formal yardstick by which educational institutions measure a student’s knowledge, discipline, and academic readiness.',
        plainText:
          'Examinations serve as the formal yardstick by which educational institutions measure a student’s knowledge, discipline, and academic readiness.',
        highlightType: 'topic'
      },
      {
        id: 'pe-2',
        role: 'Positive Purpose vs. Flaws',
        marksNote: '3 Marks',
        ruleTip: 'Balance usefulness with honest criticism.',
        annotatedText:
          ' Without periodic assessments, many learners would drift through the academic year without serious effort, and merit-based selection for higher studies would become impossible. Yet, traditional memory-based examinations have long been criticized for encouraging [[roteLearning|rote learning]] instead of genuine understanding. Often, a single three-hour paper decides a student’s entire future, generating intense mental stress and tempting weak students toward cheating.',
        plainText:
          ' Without periodic assessments, many learners would drift through the academic year without serious effort, and merit-based selection for higher studies would become impossible. Yet, traditional memory-based examinations have long been criticized for encouraging rote learning instead of genuine understanding. Often, a single three-hour paper decides a student’s entire future, generating intense mental stress and tempting weak students toward cheating.',
        highlightType: 'evidence'
      },
      {
        id: 'pe-3',
        role: 'Reform & Balanced View',
        marksNote: '1.5 Marks',
        ruleTip: 'Mention conceptual learning and fairness.',
        annotatedText:
          ' Fortunately, modern conceptual testing aims to evaluate critical thinking, comprehension, and practical application rather than blind cramming.',
        plainText:
          ' Fortunately, modern conceptual testing aims to evaluate critical thinking, comprehension, and practical application rather than blind cramming.',
        highlightType: 'linker'
      },
      {
        id: 'pe-4',
        role: 'Concluding Sentence',
        marksNote: '1.5 Marks',
        ruleTip: 'Wrap up crisply.',
        annotatedText:
          ' Truly, an examination fulfills its noble purpose only when it rewards honest understanding and inspires lifelong curiosity rather than fear.',
        plainText:
          ' Truly, an examination fulfills its noble purpose only when it rewards honest understanding and inspires lifelong curiosity rather than fear.',
        highlightType: 'conclusion'
      }
    ]
  },
  {
    id: 'para-corruption',
    title: 'Corruption',
    examPrompt: 'Write a well-structured paragraph on "Corruption".',
    totalMarks: 8,
    wordCountTarget: '130 – 160 words (Single unified paragraph)',
    deepStrategy:
      'Define corruption broadly (not just money bribery, also nepotism and abuse of authority), show its destructive impact on merit and national progress, and highlight [[transparency|transparency]] + [[accountability|accountability]] as the cure.',
    segments: [
      {
        id: 'pc-1',
        role: 'Topic Sentence',
        marksNote: '2 Marks',
        ruleTip: 'Define corruption as abuse of entrusted power.',
        annotatedText:
          'Corruption—the dishonest misuse of public office or entrusted authority for personal gain—is a slow poison that eats away at the moral and economic foundations of a nation.',
        plainText:
          'Corruption—the dishonest misuse of public office or entrusted authority for personal gain—is a slow poison that eats away at the moral and economic foundations of a nation.',
        highlightType: 'topic'
      },
      {
        id: 'pc-2',
        role: 'Forms & Damage to Society',
        marksNote: '3 Marks',
        ruleTip: 'Show concrete harm: broken roads, neglected hospitals, discouraged talent.',
        annotatedText:
          ' It takes many ugly forms, including bribery, embezzlement of public funds, tax evasion, and nepotism in appointments. When merit is sacrificed for bribes or personal connections, incompetent individuals occupy vital posts while deserving youth become disillusioned. Consequently, public hospitals lack medicine, roads crumble within months, and honest citizens lose trust in justice.',
        plainText:
          ' It takes many ugly forms, including bribery, embezzlement of public funds, tax evasion, and nepotism in appointments. When merit is sacrificed for bribes or personal connections, incompetent individuals occupy vital posts while deserving youth become disillusioned. Consequently, public hospitals lack medicine, roads crumble within months, and honest citizens lose trust in justice.',
        highlightType: 'evidence'
      },
      {
        id: 'pc-3',
        role: 'Cure & Prevention',
        marksNote: '1.5 Marks',
        ruleTip: 'Use "Therefore" or "To eradicate..." to pivot cleanly to solutions.',
        annotatedText:
          ' Eradicating this [[menace|menace]] demands digital [[transparency|transparency]], swift and impartial [[accountability|accountability]] without fear or favor, and moral education at home and school.',
        plainText:
          ' Eradicating this menace demands digital transparency, swift and impartial accountability without fear or favor, and moral education at home and school.',
        highlightType: 'linker'
      },
      {
        id: 'pc-4',
        role: 'Concluding Sentence',
        marksNote: '1.5 Marks',
        ruleTip: 'Strong ethical closing.',
        annotatedText:
          ' Without honesty in public and private life, no amount of natural wealth can ever make a country truly prosperous.',
        plainText:
          ' Without honesty in public and private life, no amount of natural wealth can ever make a country truly prosperous.',
        highlightType: 'conclusion'
      }
    ]
  },
  {
    id: 'para-sports',
    title: 'Sports and Games',
    examPrompt: 'Write a well-structured paragraph on "Sports and Games".',
    totalMarks: 8,
    wordCountTarget: '130 – 160 words (Single unified paragraph)',
    deepStrategy:
      'Remember the classic proverb: "A sound mind in a sound body." Connect physical fitness, mental focus, teamwork, and [[sportsmanship|sportsmanship]] smoothly in one paragraph.',
    segments: [
      {
        id: 'ps-1',
        role: 'Topic Sentence',
        marksNote: '2 Marks',
        ruleTip: 'Lead with the holistic value of sports.',
        annotatedText:
          'Sports and games are far more than mere pastimes; they are essential pillars of physical vitality, mental resilience, and character building.',
        plainText:
          'Sports and games are far more than mere pastimes; they are essential pillars of physical vitality, mental resilience, and character building.',
        highlightType: 'topic'
      },
      {
        id: 'ps-2',
        role: 'Physical & Mental Benefits',
        marksNote: '3 Marks',
        ruleTip: 'Contrast sedentary screen life with active play.',
        annotatedText:
          ' As the famous saying goes, "A sound mind resides in a sound body." Regular outdoor athletics strengthen the heart, sharpen reflexes, and relieve the fatigue of heavy academic study. Especially in an era when smartphones keep youth indoors, playgrounds restore energy and protect against lifestyle diseases.',
        plainText:
          ' As the famous saying goes, "A sound mind resides in a sound body." Regular outdoor athletics strengthen the heart, sharpen reflexes, and relieve the fatigue of heavy academic study. Especially in an era when smartphones keep youth indoors, playgrounds restore energy and protect against lifestyle diseases.',
        highlightType: 'evidence'
      },
      {
        id: 'ps-3',
        role: 'Moral & Social Lessons',
        marksNote: '1.5 Marks',
        ruleTip: 'Highlight teamwork, obedience to rules, and grace in defeat.',
        annotatedText:
          ' Beyond health, team games cultivate cooperation, leadership, punctuality, and true [[sportsmanship|sportsmanship]]—teaching players to accept victory with humility and defeat with dignity.',
        plainText:
          ' Beyond health, team games cultivate cooperation, leadership, punctuality, and true sportsmanship—teaching players to accept victory with humility and defeat with dignity.',
        highlightType: 'linker'
      },
      {
        id: 'ps-4',
        role: 'Concluding Sentence',
        marksNote: '1.5 Marks',
        ruleTip: 'Tie education and sports together.',
        annotatedText:
          ' Therefore, every school and city must treat playgrounds as just as vital as classrooms for raising confident, balanced citizens.',
        plainText:
          ' Therefore, every school and city must treat playgrounds as just as vital as classrooms for raising confident, balanced citizens.',
        highlightType: 'conclusion'
      }
    ]
  }
];
