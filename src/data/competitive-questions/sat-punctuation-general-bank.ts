
import { shuffleArray } from '@/lib/shuffle-options'
export interface SatPunctuationGeneralQuestion {
  id: number
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
  difficulty: 'easy' | 'medium' | 'hard'
}

const allQuestions: SatPunctuationGeneralQuestion[] = [
  // ─── EASY ──────────────────────────────────────────────────────────
  {
    id: 1,
    question: 'Which sentence is a comma splice?',
    options: [
      'The train arrived, and the passengers boarded.',
      'The train arrived, the passengers boarded.',
      'The train arrived; the passengers boarded.',
      'The train arrived. The passengers boarded.'
    ],
    correctAnswer: 1,
    explanation: 'A comma splice joins two independent clauses with only a comma and no conjunction. "The train arrived" and "the passengers boarded" are both independent clauses.',
    difficulty: 'easy',
  },
  {
    id: 2,
    question: 'Which sentence is punctuated correctly?',
    options: [
      'Furthermore the evidence, was compelling.',
      'Furthermore, the evidence was compelling.',
      'Furthermore the, evidence was compelling.',
      'Furthermore the evidence was compelling.'
    ],
    correctAnswer: 1,
    explanation: '"Furthermore" is an introductory word (a conjunctive adverb) at the start of a sentence and needs a comma after it. A comma between "the" and "evidence" or between the subject "the evidence" and its verb "was" is never correct.',
    difficulty: 'easy',
  },
  {
    id: 3,
    question: 'Which sentence correctly uses an apostrophe?',
    options: [
      'The dog chased it\'s tail around the yard.',
      'The dogs\' owner called it home.',
      'The dogs bark was very loud.',
      'The dogs\'s toys were left in the park.'
    ],
    correctAnswer: 1,
    explanation: '"Dogs\'" shows possession by multiple dogs (plural possessive). "It\'s" means "it is" (wrong here; the possessive is "its"). "Dogs bark" needs an apostrophe to show possession. A plural ending in s takes only an apostrophe, so "dogs\'s" is wrong.',
    difficulty: 'easy',
  },
  {
    id: 4,
    question: 'Which sentence uses a period correctly to fix a run-on?',
    options: [
      'She finished the book. She started a new one.',
      'She finished the book, she started a new one.',
      'She finished the book she started a new one.',
      'She finished. The book she started a new one.'
    ],
    correctAnswer: 0,
    explanation: 'A period between two independent clauses correctly separates them into individual sentences.',
    difficulty: 'easy',
  },
  {
    id: 5,
    question: 'Choose the correct form: "___ coming to the party tonight?"',
    options: [
      'Their',
      'There',
      'They\'re',
      'There\'s'
    ],
    correctAnswer: 2,
    explanation: '"They\'re" = "they are." The sentence means "They are coming to the party tonight." "Their" is possessive, "there" refers to a place, and "there\'s" means "there is," which does not fit "coming."',
    difficulty: 'easy',
  },
  {
    id: 6,
    question: 'Which sentence is punctuated correctly?',
    options: [
      'The museum has, paintings sculptures and photographs.',
      'The museum has paintings, sculptures, and photographs.',
      'The museum has paintings sculptures, and photographs.',
      'The museum, has paintings sculptures and photographs.'
    ],
    correctAnswer: 1,
    explanation: 'Three items in a series need commas between them: paintings, sculptures, and photographs (with Oxford comma before "and").',
    difficulty: 'easy',
  },
  {
    id: 7,
    question: 'Which option correctly uses a semicolon?',
    options: [
      'The weather was beautiful; so we went hiking.',
      'The weather was beautiful; we went hiking.',
      'The weather; was beautiful we went hiking.',
      'The weather was; beautiful we went hiking.'
    ],
    correctAnswer: 1,
    explanation: 'A semicolon joins two independent clauses without a conjunction. Both "The weather was beautiful" and "we went hiking" are complete sentences.',
    difficulty: 'easy',
  },
  {
    id: 8,
    question: 'Which sentence uses "it\'s" or "its" correctly?',
    options: [
      'The storm lost it\'s strength overnight.',
      'It\'s been raining since early morning.',
      'The bird fed it\'s chicks every hour.',
      'Its been a long week for the whole team.'
    ],
    correctAnswer: 1,
    explanation: '"It\'s" is a contraction meaning "it is" or "it has," so "It\'s been raining" (it has been raining) is correct. The possessive form is "its" with no apostrophe, so "lost it\'s strength" and "fed it\'s chicks" are wrong, and "Its been" needs the apostrophe because it means "it has been."',
    difficulty: 'easy',
  },
  // ─── MEDIUM ────────────────────────────────────────────────────────
  {
    id: 9,
    question: 'Which sentence correctly uses dashes?',
    options: [
      'The project—which took two years, was finally completed.',
      'The project, which took two years—was finally completed.',
      'The project—which took two years—was finally completed.',
      'The project—which took two years was finally completed.'
    ],
    correctAnswer: 2,
    explanation: 'Dashes must come in pairs when setting off a nonessential element in the middle of a sentence. You cannot open with a dash and close with a comma (or the reverse), and an opening dash with no closing dash leaves the interruption unfinished.',
    difficulty: 'medium',
  },
  {
    id: 10,
    question: 'Which sentence correctly uses a colon?',
    options: [
      'The ingredients for the cake are: flour, sugar, and butter.',
      'She excels at three subjects: math, science, and history.',
      'The store sells: clothing, electronics, and furniture.',
      'They offer: premium and standard plans.'
    ],
    correctAnswer: 1,
    explanation: 'A colon must follow a complete sentence (independent clause). "She excels at three subjects" is complete. "The ingredients are," "The store sells," and "They offer" are all incomplete.',
    difficulty: 'medium',
  },
  {
    id: 11,
    question: 'Select the sentence with correct punctuation throughout.',
    options: [
      'The team—exhausted after the match—celebrated its victory.',
      'The team—exhausted after the match—celebrated it\'s victory.',
      'The team, exhausted after the match—celebrated its victory.',
      'The team—exhausted after the match, celebrated its victory.'
    ],
    correctAnswer: 0,
    explanation: 'Dashes match on both sides. "Its" (possessive, no apostrophe) is correct for "the team\'s victory," so "it\'s victory" is wrong. The two sentences that open the interruption with one mark and close it with another (a comma and a dash) are also wrong.',
    difficulty: 'medium',
  },
  {
    id: 12,
    question: 'The researchers published their findings ___ however ___ the sample size was too small to draw definitive conclusions. Choose the correct punctuation.',
    options: [
      ', however,',
      '; however,',
      '; however;',
      ', however;'
    ],
    correctAnswer: 1,
    explanation: '"However" is a conjunctive adverb connecting two independent clauses. The pattern is: clause + semicolon + however + comma + clause.',
    difficulty: 'medium',
  },
  {
    id: 13,
    question: 'Which sentence has correct apostrophe usage?',
    options: [
      'The children\'s playground was newly renovated.',
      'The childrens\' playground was newly renovated.',
      'The childrens playground was newly renovated.',
      'The children playground\'s was newly renovated.'
    ],
    correctAnswer: 0,
    explanation: '"Children" is an irregular plural (not ending in "s"), so the possessive is formed by adding \'s → children\'s.',
    difficulty: 'medium',
  },
  {
    id: 14,
    question: 'Which is correct? "The novel ___ which won the Pulitzer Prize ___ was her third book."',
    options: [
      'no punctuation / no punctuation',
      ', / ,',
      ', / no punctuation',
      '; / ,'
    ],
    correctAnswer: 1,
    explanation: '"Which won the Pulitzer Prize" is a nonrestrictive clause — it provides extra information. Nonrestrictive clauses need commas on both sides.',
    difficulty: 'medium',
  },
  {
    id: 15,
    question: 'Which sentence contains an UNNECESSARY comma?',
    options: [
      'After the lecture ended, the students asked questions.',
      'The professor explained, that the deadline had been extended.',
      'She packed her bag, locked the door, and left for work.',
      'Our old dog, who had been sick for weeks, slept all day.'
    ],
    correctAnswer: 1,
    explanation: 'A comma should never be placed between a verb ("explained") and a "that" clause ("that the deadline had been extended"). The other commas are all needed: one follows an introductory clause, two separate items in a series, and a pair sets off a nonessential "who" clause.',
    difficulty: 'medium',
  },
  // ─── HARD ──────────────────────────────────────────────────────────
  {
    id: 18,
    question: 'Which sentence is completely free of punctuation errors?',
    options: [
      'The principal—who has served for ten years—announced her retirement, the school board praised her leadership.',
      'The principal who has served for ten years, announced her retirement; the school board praised her leadership.',
      'The principal, who has served for ten years, announced her retirement; the school board praised her leadership.',
      'The principal, who has served for ten years announced her retirement; the school board praised her leadership.'
    ],
    correctAnswer: 2,
    explanation: '"Who has served for ten years" is nonrestrictive, so it takes paired commas (paired dashes would also work). The two main clauses are joined by a semicolon. The version with dashes joins the two main clauses with only a comma (a comma splice); another puts a comma between the subject and its verb ("years, announced"); and the version with "years announced" is missing the closing comma after "years."',
    difficulty: 'hard',
  },
  {
    id: 19,
    question: 'The report concluded that the company\'s profits had declined for three consecutive ___ board of directors, therefore, voted to restructure operations. Which choice fills the blank correctly?',
    options: [
      'quarters; its',
      'quarters, its',
      'quarters its',
      'quarters, and, its'
    ],
    correctAnswer: 0,
    explanation: 'Both parts are independent clauses, and "therefore" sits inside the second one, so it cannot join them. A semicolon is needed; a comma alone creates a comma splice, no punctuation creates a run-on, and a comma after "and" separates the conjunction from its clause.',
    difficulty: 'hard',
  },
  {
    id: 21,
    question: 'The new regulation, introduced without public comment, affected three ___ banking, healthcare, and real estate. Which choice fills the blank correctly?',
    options: [
      'industries:',
      'industries;',
      'industries',
      'industries, including:'
    ],
    correctAnswer: 0,
    explanation: 'A colon introduces a list after a complete independent clause ("The new regulation ... affected three industries"). A semicolon needs an independent clause after it, no punctuation runs the list into the clause, and a colon cannot follow "including," which already introduces the list.',
    difficulty: 'hard',
  },
  {
    id: 25,
    question: 'The orchestra performed three pieces ___ Beethoven\'s Fifth Symphony, Dvořák\'s New World Symphony, and Tchaikovsky\'s 1812 Overture ___ before the intermission. What punctuation goes in the two blanks?',
    options: [
      ': / no punctuation',
      '— / —',
      ', / ,',
      ': / ,'
    ],
    correctAnswer: 1,
    explanation: 'The list is embedded in the middle of the sentence, so a colon cannot work: a colon cannot close an interruption, and "before the intermission" belongs to "performed," not to the list. Commas fail because the list already contains commas; a comma before "Beethoven\'s" and after "Overture" would make the three titles read as a longer series with "three pieces" as its first item. Paired dashes set the list off clearly.',
    difficulty: 'hard',
  },
  // ─── EASY (added) ──────────────────────────────────────────────────
  {
    id: 26,
    question: 'Choose the correct word: "The ___ collar was too tight," referring to one dog.',
    options: [
      'dogs',
      'dogs\'',
      'dog\'s',
      'dogs\'s'
    ],
    correctAnswer: 2,
    explanation: 'For a single dog, the singular possessive adds apostrophe + s: dog\'s.',
    difficulty: 'easy',
  },
  {
    id: 27,
    question: 'Choose the correct word: "The company increased ___ profits."',
    options: [
      'it\'s',
      'its',
      'its\'',
      'it is'
    ],
    correctAnswer: 1,
    explanation: 'The possessive "its" has no apostrophe; "it\'s" means "it is."',
    difficulty: 'easy',
  },
  {
    id: 28,
    question: 'Choose the correct word: "___ going to love the new park."',
    options: [
      'Their',
      'There',
      'Their\'s',
      'They\'re'
    ],
    correctAnswer: 3,
    explanation: '"They\'re" is the contraction of "they are": "They are going to love the new park." "Their" is possessive, "there" refers to a place, and "their\'s" is not a word (the possessive pronoun is "theirs").',
    difficulty: 'easy',
  },
  {
    id: 29,
    question: 'Which sentence is punctuated correctly?',
    options: [
      'What time does the movie start?',
      'What time does the movie start.',
      'What time does the movie start!',
      'What time does the movie start'
    ],
    correctAnswer: 0,
    explanation: 'A direct question ends with a question mark.',
    difficulty: 'easy',
  },
  {
    id: 30,
    question: 'Which sentence is punctuated correctly?',
    options: [
      '"Let\'s go" she said.',
      '"Let\'s go", she said.',
      '"Let\'s go," she said.',
      '"Let\'s go she said."'
    ],
    correctAnswer: 2,
    explanation: 'The comma that separates the quotation from the tag goes inside the closing quotation mark.',
    difficulty: 'easy',
  },
  {
    id: 31,
    question: 'Choose the correct word: "The ___ toys were scattered," referring to toys belonging to several children.',
    options: [
      'children\'s',
      'childrens\'',
      'childrens',
      'children'
    ],
    correctAnswer: 0,
    explanation: '"Children" is an irregular plural, so the possessive adds apostrophe + s: children\'s.',
    difficulty: 'easy',
  },
  {
    id: 32,
    question: 'Which sentence uses a colon correctly?',
    options: [
      'He had one wish: to travel the world.',
      'He had: one wish to travel the world.',
      'He had one: wish to travel the world.',
      'He: had one wish to travel the world.'
    ],
    correctAnswer: 0,
    explanation: 'A colon follows a complete clause ("He had one wish") to introduce an explanation.',
    difficulty: 'easy',
  },
  {
    id: 33,
    question: 'Choose the correct word: "___ going to need a jacket."',
    options: [
      'Your',
      'Your\'s',
      'You\'re',
      'Yours'
    ],
    correctAnswer: 2,
    explanation: '"You\'re" is the contraction of "you are": "You are going to need a jacket." "Your" and "yours" are possessives, and "your\'s" is not a word.',
    difficulty: 'easy',
  },
  {
    id: 34,
    question: 'Which sentence uses a dash correctly?',
    options: [
      'I finally found—it my missing key.',
      'I—finally found it my missing key.',
      'I finally found it my—missing key.',
      'I finally found it—my missing key.'
    ],
    correctAnswer: 3,
    explanation: 'A dash sets off the added detail "my missing key" from the complete clause before it.',
    difficulty: 'easy',
  },
  {
    id: 35,
    question: 'Which sentence is punctuated correctly?',
    options: [
      'The apples were on sale.',
      'The apple\'s were on sale.',
      'The apples\' were on sale.',
      'The apples\'s were on sale.'
    ],
    correctAnswer: 0,
    explanation: 'A simple plural takes no apostrophe; "apples" is correct.',
    difficulty: 'easy',
  },
  {
    id: 36,
    question: 'Which sentence is punctuated correctly?',
    options: [
      'She asked, "Are you ready"?',
      'She asked, "Are you ready?"',
      'She asked "Are you ready?".',
      'She asked, Are you ready?'
    ],
    correctAnswer: 1,
    explanation: 'The quoted words form a question, so the question mark belongs inside the quotation marks, and a comma introduces the quote.',
    difficulty: 'easy',
  },
  {
    id: 37,
    question: 'Choose the correct possessive: "This is ___ book," referring to James.',
    options: [
      'James\'s',
      'Jame\'s',
      'Jamess',
      'Jams\''
    ],
    correctAnswer: 0,
    explanation: 'The singular possessive of James is James\'s.',
    difficulty: 'easy',
  },
  {
    id: 38,
    question: 'Choose the correct word: "___ car is parked outside?"',
    options: [
      'Whose',
      'Who\'s',
      'Whos',
      'Whom'
    ],
    correctAnswer: 0,
    explanation: '"Whose" is the possessive pronoun, which is needed to ask about the owner of the car. "Who\'s" means "who is," "whom" is an object pronoun that cannot modify "car," and "whos" is not a word.',
    difficulty: 'easy',
  },
  {
    id: 39,
    question: 'Which sentence is punctuated correctly?',
    options: [
      'My favorite colors are red, blue, and green.',
      'My favorite colors are: red, blue, and green.',
      'My favorite: colors are red, blue, and green.',
      'My favorite colors: are red, blue, and green.'
    ],
    correctAnswer: 0,
    explanation: 'A colon cannot follow "are" because "My favorite colors are" is not a complete sentence; no colon is needed.',
    difficulty: 'easy',
  },
  // ─── MEDIUM (added) ────────────────────────────────────────────────
  {
    id: 40,
    question: 'Which sentence uses dashes correctly?',
    options: [
      'The device—small but powerful—fit in her pocket.',
      'The device—small but powerful, fit in her pocket.',
      'The device, small but powerful—fit in her pocket.',
      'The device—small but powerful fit in her pocket.'
    ],
    correctAnswer: 0,
    explanation: 'Dashes must come in pairs when setting off a nonessential element; mixing a dash with a comma is incorrect, and an opening dash needs a closing dash after "powerful."',
    difficulty: 'medium',
  },
  {
    id: 41,
    question: 'Choose the correct word: "The ___ locker room was renovated," referring to the room used by the players.',
    options: [
      'player\'s',
      'players',
      'players\'',
      'players\'s'
    ],
    correctAnswer: 2,
    explanation: 'The room belongs to multiple players, so the plural possessive "players\'" (apostrophe after the s) is correct.',
    difficulty: 'medium',
  },
  {
    id: 42,
    question: 'Which sentence uses a colon correctly?',
    options: [
      'The workshop covered three topics: budgeting, saving, and investing.',
      'The workshop covered: budgeting, saving, and investing.',
      'The workshop: covered three topics budgeting, saving, and investing.',
      'The workshop covered three topics; budgeting, saving, and investing.'
    ],
    correctAnswer: 0,
    explanation: 'A colon must follow a complete clause. "The workshop covered three topics" is complete; "The workshop covered" is not.',
    difficulty: 'medium',
  },
  {
    id: 43,
    question: 'Which sentence is correct?',
    options: [
      'Its clear that the plan has it\'s flaws.',
      'It\'s clear that the plan has it\'s flaws.',
      'Its clear that the plan has its flaws.',
      'It\'s clear that the plan has its flaws.'
    ],
    correctAnswer: 3,
    explanation: '"It\'s" means "it is," and "its" is the possessive. The sentence needs "It\'s" at the start and "its" before "flaws."',
    difficulty: 'medium',
  },
  {
    id: 44,
    question: 'Which sentence is punctuated correctly?',
    options: [
      '"I think," he said, "that we should wait."',
      '"I think", he said, "that we should wait."',
      '"I think," he said "that we should wait."',
      '"I think" he said, "that we should wait."'
    ],
    correctAnswer: 0,
    explanation: 'When a dialogue tag interrupts a quotation, commas set off the tag on both sides, and the first comma goes inside the closing quotation mark.',
    difficulty: 'medium',
  },
  {
    id: 45,
    question: 'Which sentence uses a colon correctly?',
    options: [
      'The kit contained the following items: bandages, tape, and scissors.',
      'The kit contained the following items; bandages, tape, and scissors.',
      'The kit contained the following items, bandages, tape, and scissors.',
      'The kit contained: the following items, bandages, tape, and scissors.'
    ],
    correctAnswer: 0,
    explanation: 'A colon follows the complete clause "The kit contained the following items" to introduce the list. A semicolon cannot introduce a list, a comma there blurs the introduction into the list itself, and a colon cannot come between the verb "contained" and its object.',
    difficulty: 'medium',
  },
  {
    id: 46,
    question: 'Choose the correct word: "The ___ decisions affected everyone," referring to the decisions of two managers.',
    options: [
      'manager\'s',
      'managers\'',
      'managers',
      'managers\'s'
    ],
    correctAnswer: 1,
    explanation: 'The decisions belong to two managers, so the plural possessive "managers\'" is correct.',
    difficulty: 'medium',
  },
  {
    id: 47,
    question: 'Which sentence is punctuated correctly?',
    options: [
      '"Watch out!" she shouted.',
      '"Watch out"! she shouted.',
      '"Watch out!," she shouted.',
      '"Watch out" she shouted!'
    ],
    correctAnswer: 0,
    explanation: 'The exclamation point belongs to the quoted words, so it stays inside the quotation marks, and no comma is added after it.',
    difficulty: 'medium',
  },
  {
    id: 48,
    question: 'Which sentence is punctuated correctly?',
    options: [
      'He brought only one thing,—his guitar.',
      'He brought only one thing—his guitar,.',
      'He brought—only one thing his guitar.',
      'He brought only one thing—his guitar.'
    ],
    correctAnswer: 3,
    explanation: 'A single dash sets off the end appositive "his guitar" after the complete clause; it should not be paired with a comma.',
    difficulty: 'medium',
  },
  {
    id: 49,
    question: 'Which sentence is correct?',
    options: [
      'The city is proud of its new library.',
      'The city is proud of it\'s new library.',
      'The city is proud of its\' new library.',
      'The city is proud of their new library.'
    ],
    correctAnswer: 0,
    explanation: 'Possessive "its" (no apostrophe) is correct, and the singular subject "city" takes "its," not "their."',
    difficulty: 'medium',
  },
  {
    id: 50,
    question: 'Which sentence is punctuated correctly?',
    options: [
      '"It\'s the children\'s turn," the coach announced.',
      '"Its the childrens\' turn," the coach announced.',
      '"It\'s the childrens turn" the coach announced.',
      '"Its the children\'s turn", the coach announced.'
    ],
    correctAnswer: 0,
    explanation: '"It\'s" means "it is," "children\'s" is the correct possessive, and the comma before the tag stays inside the quotation marks.',
    difficulty: 'medium',
  },
  {
    id: 51,
    question: 'Which sentence is punctuated correctly?',
    options: [
      'Her explanation—clear and thorough—satisfied everyone.',
      'Her explanation—clear and thorough, satisfied everyone.',
      'Her explanation, clear and thorough—satisfied everyone.',
      'Her explanation—clear and thorough satisfied everyone.'
    ],
    correctAnswer: 0,
    explanation: 'A pair of dashes sets off the interrupting phrase; mixing a dash with a comma is incorrect, and leaving out the closing dash runs "thorough" into the verb "satisfied."',
    difficulty: 'medium',
  },
  {
    id: 52,
    question: 'Choose the correct word: "The ___ team won the championship," referring to a team of women.',
    options: [
      'womens\'',
      'womens',
      'women\'s',
      'woman\'s'
    ],
    correctAnswer: 2,
    explanation: '"Women" is an irregular plural, so the possessive adds apostrophe + s: women\'s.',
    difficulty: 'medium',
  },
  {
    id: 53,
    question: 'Which sentence is punctuated correctly?',
    options: [
      'I wonder whether the store is open.',
      'I wonder whether the store is open?',
      'I wonder whether the store is open!',
      'I wonder whether the store is open,'
    ],
    correctAnswer: 0,
    explanation: 'An indirect question is a statement and ends with a period, not a question mark.',
    difficulty: 'medium',
  },
  // ─── HARD (added) ──────────────────────────────────────────────────
  {
    id: 54,
    question: 'Which revision corrects every error in "The teams mascot, a bulldog, energized the crowd its antics delighted fans of all ages"?',
    options: [
      'The team\'s mascot, a bulldog, energized the crowd; its antics delighted fans of all ages.',
      'The teams\' mascot, a bulldog, energized the crowd; it\'s antics delighted fans of all ages.',
      'The team\'s mascot a bulldog energized the crowd, its antics delighted fans of all ages.',
      'The team\'s mascot, a bulldog energized the crowd; its antics delighted fans of all ages.'
    ],
    correctAnswer: 0,
    explanation: '"Team\'s" is the singular possessive, the appositive "a bulldog" takes paired commas, a semicolon fixes the run-on, and "its" is the correct possessive.',
    difficulty: 'hard',
  },
  {
    id: 55,
    question: 'Which sentence is punctuated correctly?',
    options: [
      '"Success" the coach said "comes from discipline and it\'s constant practice."',
      '"Success," the coach said, "comes from discipline and its constant practice."',
      '"Success," the coach said "comes from discipline and its constant practice."',
      '"Success", the coach said, "comes from discipline and its constant practice."'
    ],
    correctAnswer: 1,
    explanation: 'Commas set off the interrupting tag and stay inside the quotation marks, and "its" is the correct possessive.',
    difficulty: 'hard',
  },
  {
    id: 56,
    question: 'The professor\'s lecture ran ___ the students stayed until the very end. Which choice fills the blank correctly?',
    options: [
      'long; nevertheless,',
      'long, nevertheless,',
      'long nevertheless,',
      'long, nevertheless'
    ],
    correctAnswer: 0,
    explanation: 'The conjunctive adverb "nevertheless" joins two independent clauses, so it takes a semicolon before it and a comma after it. A comma before "nevertheless" creates a comma splice, and omitting the punctuation before it creates a run-on.',
    difficulty: 'hard',
  },
  {
    id: 57,
    question: 'The company\'s new headquarters, which cost millions to ___ last spring. Which choice fills the blank correctly?',
    options: [
      'build, opened',
      'build opened',
      'build; opened',
      'build: opened'
    ],
    correctAnswer: 0,
    explanation: 'The nonessential clause "which cost millions to build" opens with a comma, so it must close with one before the verb "opened." Leaving out the closing comma leaves the clause unbalanced, and a semicolon or colon would split the subject from its verb.',
    difficulty: 'hard',
  },
  {
    id: 58,
    question: 'Which sentence is punctuated correctly?',
    options: [
      'My sister\'s apartment—small but cozy—overlooks the park; it\'s her favorite feature.',
      'My sisters apartment—small but cozy—overlooks the park; its her favorite feature.',
      'My sister\'s apartment, small but cozy—overlooks the park; it\'s her favorite feature.',
      'My sister\'s apartment—small but cozy—overlooks the park, it\'s her favorite feature.'
    ],
    correctAnswer: 0,
    explanation: '"Sister\'s" is possessive, the dashes are paired, a semicolon joins the two independent clauses, and "it\'s" correctly means "it is."',
    difficulty: 'hard',
  },
  {
    id: 59,
    question: 'Which revision is punctuated correctly? Original: "The witnesss account—detailed and consistent, helped the jury reach it\'s verdict."',
    options: [
      'The witnesss account—detailed and consistent—helped the jury reach its verdict.',
      'The witness\'s account—detailed and consistent—helped the jury reach its verdict.',
      'The witness\'s account, detailed and consistent—helped the jury reach it\'s verdict.',
      'The witness\'s account—detailed and consistent—helped the jury reach it\'s verdict.'
    ],
    correctAnswer: 1,
    explanation: '"Witness\'s" is the correct singular possessive, paired dashes set off the interrupting phrase, and "its" is the possessive (not "it\'s").',
    difficulty: 'hard',
  },
  {
    id: 60,
    question: 'Which sentence is punctuated correctly?',
    options: [
      'Did she really say, "I quit"?',
      'Did she really say, "I quit?"',
      'Did she really say, "I quit?".',
      'Did she really say, "I quit."?'
    ],
    correctAnswer: 0,
    explanation: 'The quoted words form a statement, so the question mark for the whole sentence goes outside the quotation marks; a comma introduces the quotation.',
    difficulty: 'hard',
  },
  {
    id: 61,
    question: 'Which sentence is punctuated correctly?',
    options: [
      'Charles Dickens\' novels remain popular, and his many reader\'s devotion endures.',
      'Charles Dicken\'s novels remain popular, and his many readers\' devotion endures.',
      'Charles Dickens\'s novels remain popular, and his many readers\' devotion endures.',
      'Charles Dickens\'s novels remain popular, and his many readers devotion endures.'
    ],
    correctAnswer: 2,
    explanation: 'The author\'s name is Dickens, so the apostrophe goes after the full name: "Dickens\'s" ("Dicken\'s" treats the name as "Dicken"). "Many readers" is plural, so the plural possessive "readers\'" is needed; "reader\'s" is singular, and "readers" with no apostrophe does not show possession.',
    difficulty: 'hard',
  },
  {
    id: 62,
    question: 'Which sentence contains no punctuation error?',
    options: [
      'After the storm passed, we surveyed the damage: fallen trees, flooded roads, and downed power lines.',
      'After the storm passed we surveyed the damage: fallen trees, flooded roads, and downed power lines.',
      'After the storm passed, we surveyed the damage; fallen trees, flooded roads, and downed power lines.',
      'After the storm passed, we surveyed the damage, fallen trees, flooded roads, and downed power lines.'
    ],
    correctAnswer: 0,
    explanation: 'The introductory clause takes a comma, and a colon (not a semicolon or comma) introduces the list after the complete clause "we surveyed the damage."',
    difficulty: 'hard',
  },
  {
    id: 63,
    question: 'Which sentence is punctuated correctly?',
    options: [
      'The ingredients, flour, sugar, and eggs—were measured carefully.',
      'The ingredients: flour, sugar, and eggs: were measured carefully.',
      'The ingredients—flour, sugar, and eggs, were measured carefully.',
      'The ingredients—flour, sugar, and eggs—were measured carefully.'
    ],
    correctAnswer: 3,
    explanation: 'Because the interrupting list already contains commas, paired dashes must set it off. A dash cannot be paired with a comma, and a colon cannot close the interruption.',
    difficulty: 'hard',
  },
  {
    id: 64,
    question: 'The author\'s memoir, which took years to write, finally reached ___ praised its unflinching honesty. Which choice fills the blank correctly?',
    options: [
      'bookstores; readers',
      'bookstores, readers',
      'bookstores readers',
      'bookstores: and readers'
    ],
    correctAnswer: 0,
    explanation: '"The author\'s memoir ... finally reached bookstores" and "readers praised its unflinching honesty" are independent clauses, so a semicolon joins them. A comma alone creates a comma splice, no punctuation creates a run-on, and a colon cannot come directly before the conjunction "and."',
    difficulty: 'hard',
  },
  {
    id: 65,
    question: 'Which sentence is punctuated correctly?',
    options: [
      'The teachers advice was memorable: "Never stop asking questions."',
      'The teacher\'s advice was memorable, "Never stop asking questions."',
      'The teacher\'s advice was memorable: "Never stop asking questions."',
      'The teacher\'s advice was memorable; "Never stop asking questions."'
    ],
    correctAnswer: 2,
    explanation: '"Teacher\'s" is the possessive, and a colon correctly follows the complete clause to introduce the quotation.',
    difficulty: 'hard',
  },
  {
    id: 66,
    question: 'Which revision produces a fully correct sentence? Original: "Its been a long journey the explorers—exhausted but triumphant reached the summit, they planted their flag."',
    options: [
      'It\'s been a long journey; the explorers—exhausted but triumphant—reached the summit, and they planted their flag.',
      'Its been a long journey; the explorers—exhausted but triumphant—reached the summit, and they planted their flag.',
      'It\'s been a long journey, the explorers—exhausted but triumphant—reached the summit, and they planted their flag.',
      'It\'s been a long journey; the explorers, exhausted but triumphant—reached the summit and they planted their flag.'
    ],
    correctAnswer: 0,
    explanation: '"It\'s" means "it has," a semicolon separates the two main statements, paired dashes set off the interrupting phrase, and a comma before "and" joins the two independent clauses.',
    difficulty: 'hard',
  },
]

export function getSatPunctuationGeneralQuestions(count: number = 10): SatPunctuationGeneralQuestion[] {
  const shuffled = shuffleArray(allQuestions)
  return shuffled.slice(0, Math.min(count, shuffled.length))
}
