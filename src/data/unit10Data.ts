import type { ExamQuestionAnswer, ModelPaperMcq, TextbookParagraph } from '../types/curriculum';

export const UNIT10_METADATA = {
  unitNumber: 'Unit 10',
  title: 'The Small Woman: The Heroic Story of Gladys Aylward',
  author: 'Alan Burgess (1957 Biography Excerpt)',
  textbookPages: 'Pages 115 – 117',
  setting: 'Along the Yellow River (War-torn China, 1938, during the Japanese invasion; journey toward Sian)',
  overview:
    'This inspiring biographical excerpt recounts a tense wartime moment along the Yellow River in 1938. A weary Chinese Nationalist platoon encounters Gladys Aylward—a frail British missionary who became a Chinese citizen—leading over 100 terrified orphans on foot across dangerous mountains toward Sian. Though sick, exhausted, and exposed to Japanese warplanes, her quiet courage moves the hardened soldiers to risk their lives ferrying the children across and saluting them in admiration.'
};

export const UNIT10_PARAGRAPHS: TextbookParagraph[] = [
  {
    id: 'p1',
    pageNumber: 115,
    speakerOrContext: 'Pre-Reading & Opening Scene',
    annotatedText:
      'The Chinese Nationalist officer was commanding the [[platoon|platoon]]. [[scouting|Scouting]] on the wrong side of the river, he looked back at the section of men [[straggling|straggling]] along behind him.',
    plainText:
      'The Chinese Nationalist officer was commanding the platoon. Scouting on the wrong side of the river, he looked back at the section of men straggling along behind him.',
    whileReadingPrompt: {
      label: 'Pre-Reading',
      question: '1. What do you know about Japan and China?  2. Can participatory citizenship be beneficial for us?',
      modelAnswer:
        '1. In 1937–1945 (Second Sino-Japanese War), Imperial Japan invaded large parts of China, causing massive destruction and forcing millions of civilians and children to flee as refugees. 2. Yes, participatory citizenship is hugely beneficial because when citizens actively care for others—volunteering, protecting the vulnerable, and cooperating in crises—communities become resilient and compassionate instead of helpless.',
      keyPoints: [
        '1937–1945 Second Sino-Japanese War context (1938 invasion shown in Unit 10).',
        'Participatory citizenship means stepping up actively during emergencies rather than waiting passively.'
      ]
    }
  },
  {
    id: 'p2',
    pageNumber: 115,
    annotatedText:
      'His wandering thoughts suddenly [[jarred|jarred to a standstill]]. A noise! An odd noise! A far-off, high pitched sound, [[wavering|wavering]] and uncertain. A plane? His men thought so.',
    plainText:
      'His wandering thoughts suddenly jarred to a standstill. A noise! An odd noise! A far-off, high pitched sound, wavering and uncertain. A plane? His men thought so.'
  },
  {
    id: 'p3',
    pageNumber: 115,
    annotatedText:
      'He watched them rolling their eyes round the cloudless sky in an effort to locate it. There had been an unusual air activity up and down the Yellow River for the past week. Usually the Japanese planes [[patrolled|patrolled]] and fired at anything that moved.',
    plainText:
      'He watched them rolling their eyes round the cloudless sky in an effort to locate it. There had been an unusual air activity up and down the Yellow River for the past week. Usually the Japanese planes patrolled and fired at anything that moved.'
  },
  {
    id: 'p4',
    pageNumber: 115,
    annotatedText:
      'And yet this sounded almost high and [[momentous|momentous]]. He shook his head as though to clear it. The river at this point was a mile wide; there might be children left in the village on the other side of the river. Perhaps they were at school; but their voices carry this far. He mounted a slight rise, crawling carefully on the top. He raised himself to see better, and [[grunted|grunted in astonishment]]. He reached for his binoculars and focused. It was an astonishing sight. A great crowd of children were assembled on the bank, all seated in a circle and singing loudly. Some smaller ones were splashing and jumping in the [[shallows|shallows]].',
    plainText:
      'And yet this sounded almost high and momentous. He shook his head as though to clear it. The river at this point was a mile wide; there might be children left in the village on the other side of the river. Perhaps they were at school; but their voices carry this far. He mounted a slight rise, crawling carefully on the top. He raised himself to see better, and grunted in astonishment. He reached for his binoculars and focused. It was an astonishing sight. A great crowd of children were assembled on the bank, all seated in a circle and singing loudly. Some smaller ones were splashing and jumping in the shallows.',
    whileReadingPrompt: {
      label: 'While-Reading',
      question: 'What did the man in the platoon believe the odd noise to be?',
      modelAnswer:
        'The men in the platoon believed the far-off, high-pitched, wavering sound was a Japanese airplane patrolling the sky, because Japanese aircraft had been actively flying over the Yellow River all week and shooting at anything that moved.',
      keyPoints: [
        'They thought it was an enemy Japanese plane.',
        'Reason: Intense Japanese air patrols along the Yellow River that week.'
      ]
    }
  },
  {
    id: 'p5',
    pageNumber: 115,
    annotatedText:
      'He motioned his men back with a hand signal. "Wait here", he said. "It may be a trick. Be alert".\nThe Japanese had driven [[refugees|refugees]] before them on many other occasions. And who were these children? All refugees had left this area days ago. The river was officially closed. As he walked along the bank, he could clearly see that they were Chinese children. They saw him, the young ones, and raced towards him, [[gurgling|gurgling]] and shouting with delight. They screamed, "Here’s a soldier. A soldier!".',
    plainText:
      'He motioned his men back with a hand signal. "Wait here", he said. "It may be a trick. Be alert". The Japanese had driven refugees before them on many other occasions. And who were these children? All refugees had left this area days ago. The river was officially closed. As he walked along the bank, he could clearly see that they were Chinese children. They saw him, the young ones, and raced towards him, gurgling and shouting with delight. They screamed, "Here’s a soldier. A soldier!".'
  },
  {
    id: 'p6',
    pageNumber: 116,
    speakerOrContext: 'Meeting Gladys Aylward',
    annotatedText:
      'A young officer noticed a small woman sitting on the ground. She was thin and hungry-looking. She got to her feet as he approached, and with a shock of surprise, he realized that she was a foreigner.\n\'Are you mad?\' he said. \'Who are you?\'\n\'We are [[refugees|refugees]] trying to reach Sian\', she said simply.',
    plainText:
      'A young officer noticed a small woman sitting on the ground. She was thin and hungry-looking. She got to her feet as he approached, and with a shock of surprise, he realized that she was a foreigner. "Are you mad?" he said. "Who are you?" "We are refugees trying to reach Sian", she said simply.'
  },
  {
    id: 'p7',
    pageNumber: 116,
    annotatedText:
      'Her Chinese was excellent. Although, she was small like own country-woman, and her hair dark, he knew she was a foreigner.\n\'This will soon be a battlefield\', he said wearily.\n\'Are you in charge of these children?\', he asked.\n\'Yes, I am in charge of them. We were trying to cross the river\', she said.\nHe looked at her directly. She was quite a young woman. Her dark hair were scraped back into a bun, her clothes old and [[soiled|soiled]]; there were dark circles under her eyes, and her face had a [[sallow|swallow (sallow)]], unhealthy look.\n\'You are a foreigner?\', he enquired.\n\'Yes, I am a foreigner\'.\n\'For a foreigner you chose a strange occupation\', he said [[suspiciously|suspiciously]].',
    plainText:
      'Her Chinese was excellent. Although, she was small like own country-woman, and her hair dark, he knew she was a foreigner. "This will soon be a battlefield", he said wearily. "Are you in charge of these children?", he asked. "Yes, I am in charge of them. We were trying to cross the river", she said. He looked at her directly. She was quite a young woman. Her dark hair were scraped back into a bun, her clothes old and soiled; there were dark circles under her eyes, and her face had a sallow (printed "swallow"), unhealthy look. "You are a foreigner?", he enquired. "Yes, I am a foreigner". "For a foreigner you chose a strange occupation", he said suspiciously.',
    whileReadingPrompt: {
      label: 'While-Reading',
      question: 'Why did the officer think the woman was a foreigner?',
      modelAnswer:
        'Even though Gladys Aylward was short in height like a Chinese woman, had dark hair, and spoke excellent Chinese, the officer recognized from her Western facial features and general appearance that she was a foreigner—which shocked him in a closed war zone.',
      keyPoints: [
        'She was small with dark hair and spoke fluent Chinese, yet her distinct foreign facial features gave away her non-Chinese origin.',
        'Her presence alone in an active battlefield zone surprised him.'
      ]
    }
  },
  {
    id: 'p8',
    pageNumber: 116,
    annotatedText:
      'She looked steadily at him as he said, \'I think I can get a boat. It will need three journeys to take you all across, and it is dangerous. If a Japanese plane comes over when you are half way cross, there will be little hope.\'\n\'We must cross the river\', she said.\n\'You will probably manage to get food in the village on the other side. The people do not like to leave their homes even when the Japanese come\', the soldier said.\n\'I understand\', she said. \'It was like that in Yang-cheng\'.\nHe walked to the river edge, whistled loudly three times in [[peculiar|peculiar]], [[piercing|piercing]] manner. From across the river came three answering whistles. Two little figures far away on the other bank pushed a boat into the water and began to row it across.',
    plainText:
      'She looked steadily at him as he said, "I think I can get a boat. It will need three journeys to take you all across, and it is dangerous. If a Japanese plane comes over when you are half way cross, there will be little hope." "We must cross the river", she said. "You will probably manage to get food in the village on the other side. The people do not like to leave their homes even when the Japanese come", the soldier said. "I understand", she said. "It was like that in Yang-cheng". He walked to the river edge, whistled loudly three times in peculiar, piercing manner. From across the river came three answering whistles. Two little figures far away on the other bank pushed a boat into the water and began to row it across.'
  },
  {
    id: 'p9',
    pageNumber: 117,
    speakerOrContext: 'The Crossing & Final Salute',
    annotatedText:
      '\'I cannot thank you enough,\' she said. \'I thought it was the end of us when we could not cross the river\'.\nThe young officer noticed her sway a little as one of the children pushed against her.\nHe looked at her [[cautiously|cautiously]]. \'You are ill\', he said. \'You should find a doctor. The Nationalist troops on the other side of the river will have a doctor.\'\n\'I am alright\', she said. \'When we get to Sian, I shall be alright\'. The soldiers [[ferried|ferried]] them rapidly to the other side. They returned and more of the children piled in. On the third journey the soldier helped the small woman into the boat with the last group of children.',
    plainText:
      '"I cannot thank you enough," she said. "I thought it was the end of us when we could not cross the river." The young officer noticed her sway a little as one of the children pushed against her. He looked at her cautiously. "You are ill," he said. "You should find a doctor. The Nationalist troops on the other side of the river will have a doctor." "I am alright," she said. "When we get to Sian, I shall be alright." The soldiers ferried them rapidly to the other side. They returned and more of the children piled in. On the third journey the soldier helped the small woman into the boat with the last group of children.'
  },
  {
    id: 'p10',
    pageNumber: 117,
    annotatedText:
      'His platoon had gathered round to help. As the boat moved away from the bank, he called his men to attend and salute the children. He called, \'Good luck, foreigner!\'.\nHe turned to walk back along the bank to his platoon. As he walked, he looked into the sky, and listened for the [[drone|drone]] of Japanese planes. None came. If this had been close to a large city or a settlement, he could have understood it, but wandering across a battlefield [[scouting|escorting]] an army of [[ragged|ragged]] Chinese children; that was, indeed, very curious and satisfying.',
    plainText:
      'His platoon had gathered round to help. As the boat moved away from the bank, he called his men to attend and salute the children. He called, "Good luck, foreigner!". He turned to walk back along the bank to his platoon. As he walked, he looked into the sky, and listened for the drone of Japanese planes. None came. If this had been close to a large city or a settlement, he could have understood it, but wandering across a battlefield escorting an army of ragged Chinese children; that was, indeed, very curious and satisfying.',
    whileReadingPrompt: {
      label: 'Post-Reading',
      question: 'Why did the platoon commander ask his soldiers to salute the children at the end?',
      modelAnswer:
        'The platoon commander ordered his soldiers to stand at attention and salute the children out of deep respect for their extraordinary courage, innocence, and endurance across a war-torn battlefield—and in honor of the selfless heroism of Gladys Aylward, who risked her own life and health to bring them to safety.',
      keyPoints: [
        'A military salute is the highest mark of honor and respect.',
        'He recognized that marching across a battlefield with a frail woman showed greater bravery than many soldiers possess.'
      ]
    }
  }
];

export const AUTHOR_BIOGRAPHY_BOX = {
  authorName: 'Alan Burgess (1st February 1915 – 10th April 1998)',
  authorSummary:
    'Alan Burgess was an English Royal Air Force pilot and author who wrote several biographical and non-fiction books between the 1950s and the 1970s. His famous 1957 biography "The Small Woman: The Heroic Story of Gladys Aylward" brought worldwide fame to Gladys Aylward’s courage in wartime China.',
  gladysFacts: [
    'Born in Britain; became a Christian missionary who dedicated her life to serving people in China.',
    'Officially became a national (citizen) of the Republic of China in 1936 and became a deeply revered figure among villagers, taking in orphans and adopting several herself.',
    'In 1938, when Japanese forces invaded the region (Yang-cheng), Gladys—despite being wounded and seriously ill—led more than 100 orphans on foot across dangerous mountains and the Yellow River to safety in Sian, personally caring for every child.',
    'Later moved to British-administered Hong Kong and finally settled in Taiwan in 1958, where she founded the Gladys Aylward Orphanage and served children until her death in 1970.'
  ]
};

export const UNIT10_EXAM_QA: ExamQuestionAnswer[] = [
  {
    id: 'q1',
    category: 'Section B (Short Q&A)',
    marks: 3,
    question: 'Why was the Chinese Nationalist officer startled when he first heard the noise across the river, and what was it actually?',
    annotatedAnswer:
      'The officer was startled because Japanese planes had been [[patrolled|patrolling]] the Yellow River all week, firing at anything that moved. He and his men feared the high, [[wavering|wavering]] sound was an enemy aircraft. However, when he looked through his binoculars, he discovered it was actually the joyful singing of a large crowd of Chinese children sitting in a circle on the opposite bank.',
    plainAnswer:
      'The officer was startled because Japanese planes had been patrolling the Yellow River all week, firing at anything that moved. He and his men feared the high, wavering sound was an enemy aircraft. However, when he looked through his binoculars, he discovered it was actually the joyful singing of a large crowd of Chinese children sitting in a circle on the opposite bank.',
    examinerTip: 'Mention BOTH what they feared (Japanese patrol plane) AND what it turned out to be (children singing).'
  },
  {
    id: 'q2',
    category: 'Section B (Short Q&A)',
    marks: 3,
    question: 'Why did the officer initially tell his men to stay back and be alert before approaching the children?',
    annotatedAnswer:
      'He feared it might be a Japanese military trap. The Japanese forces had previously driven [[refugees|refugees]] ahead of their troops to ambush Chinese soldiers, and since the river was officially closed and all civilians were believed to have evacuated days earlier, the sudden appearance of children seemed suspicious.',
    plainAnswer:
      'He feared it might be a Japanese military trap. The Japanese forces had previously driven refugees ahead of their troops to ambush Chinese soldiers, and since the river was officially closed and all civilians were believed to have evacuated days earlier, the sudden appearance of children seemed suspicious.',
    examinerTip: 'Include two reasons: (1) Japanese used refugees as cover/tricks before, (2) river was officially closed.'
  },
  {
    id: 'q3',
    category: 'Section B (Short Q&A)',
    marks: 3,
    question: 'Describe the physical condition of Gladys Aylward when the officer met her by the river.',
    annotatedAnswer:
      'Gladys Aylward looked exhausted, frail, and gravely ill. She was thin and hungry-looking, her dark hair was scraped back into a bun, her clothes were old and [[soiled|soiled]], dark circles ringed her eyes, and her face had a pale, [[sallow|sallow]] and unhealthy look. Despite swaying from weakness, she refused to stop until the children reached Sian.',
    plainAnswer:
      'Gladys Aylward looked exhausted, frail, and gravely ill. She was thin and hungry-looking, her dark hair was scraped back into a bun, her clothes were old and soiled, dark circles ringed her eyes, and her face had a pale, sallow and unhealthy look. Despite swaying from weakness, she refused to stop until the children reached Sian.',
    examinerTip: 'Use direct textual details: thin/hungry-looking, soiled clothes, dark circles, sallow unhealthy face, swaying.'
  },
  {
    id: 'q4',
    category: 'Section B (Short Q&A)',
    marks: 3,
    question: 'How did the Nationalist officer arrange a boat to cross the Yellow River, and what made the crossing risky?',
    annotatedAnswer:
      'The officer walked to the river edge and gave three loud, [[peculiar|peculiar]], [[piercing|piercing]] whistles. Three answering whistles came from the opposite bank, and two boatmen rowed a boat across. The crossing was extremely dangerous because the river was a mile wide, required three separate trips, and if a Japanese plane flew overhead mid-river, there would be little hope of survival.',
    plainAnswer:
      'The officer walked to the river edge and gave three loud, peculiar, piercing whistles. Three answering whistles came from the opposite bank, and two boatmen rowed a boat across. The crossing was extremely dangerous because the river was a mile wide, required three separate trips, and if a Japanese plane flew overhead mid-river, there would be little hope of survival.',
    examinerTip: 'State the three-whistle signal, three journeys across the mile-wide river, and the Japanese air-attack danger.'
  },
  {
    id: 'q5',
    category: 'Section B (Short Q&A)',
    marks: 3,
    question: 'How does Gladys Aylward demonstrate selflessness and determination in the story?',
    annotatedAnswer:
      'Even though she was wounded, sick, and swaying from sheer exhaustion, Gladys Aylward put the safety of over 100 Chinese orphans above her own life. When the officer urged her to see an army doctor immediately, she insisted, "When we get to Sian, I shall be alright," and stayed behind until the very last group of children boarded the third boat.',
    plainAnswer:
      'Even though she was wounded, sick, and swaying from sheer exhaustion, Gladys Aylward put the safety of over 100 Chinese orphans above her own life. When the officer urged her to see an army doctor immediately, she insisted, "When we get to Sian, I shall be alright," and stayed behind until the very last group of children boarded the third boat.',
    examinerTip: 'Highlight that she boarded ONLY with the final group (3rd trip) and prioritized reaching Sian over seeing a doctor.'
  },
  {
    id: 'q6',
    category: 'Character & Theme',
    marks: 5,
    question: 'Character Sketch of Gladys Aylward ("The Small Woman") & Central Theme of Unit 10',
    annotatedAnswer:
      'Gladys Aylward is a portrait of quiet, unshakeable moral courage. Physically small, thin, and wearing [[soiled|soiled]] clothes after weeks of hardship, she nonetheless possesses towering spiritual strength. Though British by birth, she embraced China as her true home—becoming a Chinese citizen in 1936, speaking fluent Chinese, and rescuing more than 100 orphans across war-torn mountains during the 1938 Japanese invasion. Her patience keeps the children calm enough to sing cheerfully beside a dangerous battlefield. Central Theme: True heroism does not depend on physical power, nationality, or weapons; compassionate service, [[participatory|participatory citizenship]], and selfless devotion can conquer fear and save lives even in the darkest hours of war.',
    plainAnswer:
      'Gladys Aylward is a portrait of quiet, unshakeable moral courage. Physically small, thin, and wearing soiled clothes after weeks of hardship, she nonetheless possesses towering spiritual strength. Though British by birth, she embraced China as her true home—becoming a Chinese citizen in 1936, speaking fluent Chinese, and rescuing more than 100 orphans across war-torn mountains during the 1938 Japanese invasion. Her patience keeps the children calm enough to sing cheerfully beside a dangerous battlefield. Central Theme: True heroism does not depend on physical power, nationality, or weapons; compassionate service, participatory citizenship, and selfless devotion can conquer fear and save lives even in the darkest hours of war.',
    examinerTip: 'For 5-mark FBISE character/theme questions, combine textual evidence (1936 citizenship, 100+ orphans, Sian) with moral qualities.'
  }
];

export const UNIT10_MCQS: ModelPaperMcq[] = [
  {
    id: 1,
    sourceTag: 'Unit 10 · Vocabulary in Context',
    question: 'In the line "His wandering thoughts suddenly jarred to a standstill," the word "jarred" means:',
    options: [
      'Gradually drifted asleep',
      'Suddenly shocked or jolted into sharp focus',
      'Became angry at his soldiers',
      'Written down in a journal'
    ],
    correctIndex: 1,
    explanation: '"Jarred to a standstill" means an unexpected noise gave his mind a sudden jolt, stopping his daydreaming instantly.'
  },
  {
    id: 2,
    sourceTag: 'Unit 10 · Comprehension',
    question: 'How many boat journeys were needed to ferry Gladys Aylward and all the children across the Yellow River?',
    options: ['One journey', 'Two journeys', 'Three journeys', 'Five journeys'],
    correctIndex: 2,
    explanation: 'The officer clearly stated: "It will need three journeys to take you all across," and Gladys boarded on the third journey with the last group.'
  },
  {
    id: 3,
    sourceTag: 'Unit 10 · Biography (Page 117)',
    question: 'In what year did Gladys Aylward legally become a national (citizen) of the Republic of China?',
    options: ['1915', '1936', '1938', '1958'],
    correctIndex: 1,
    explanation: 'According to the biography box on Page 117, Aylward became a national of the Republic of China in 1936, two years before the 1938 invasion.'
  },
  {
    id: 4,
    sourceTag: 'Unit 10 · Comprehension',
    question: 'What was the officer’s final gesture as the third boat moved away from the bank?',
    options: [
      'He fired warning shots into the air',
      'He ordered his platoon to stand at attention and salute the children',
      'He boarded the boat with them to Sian',
      'He asked them to stop singing immediately'
    ],
    correctIndex: 1,
    explanation: 'Deeply moved by their bravery and innocence, he called his men to attend and salute the children, calling out "Good luck, foreigner!"'
  }
];
