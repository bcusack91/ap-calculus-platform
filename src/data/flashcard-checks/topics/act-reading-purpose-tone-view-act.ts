import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `act-reading-purpose-tone-view-act`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`A main-purpose choice is a verb plus a subject. How do you pick the right verb family?`]: {
    question: r`Most schools in the Garrow district end the day at 3:10, and the late buses leave at 3:25. That leaves a student who needs help from a teacher fifteen minutes, which is to say almost no time at all. The district should move the late buses to 4:00. Three schools tried this last spring, and their teachers reported twice as many students staying for help.

The main purpose of the passage is to:`,
    options: [
      r`explain how the district schedules its late buses.`,
      r`recount how three schools changed their bus times.`,
      r`urge the district to run its late buses later.`,
      r`question whether students want help after class.`,
    ],
    correctAnswer: 2,
    explanation: r`"The district should move the late buses" shows an author pushing for a change, so the verb comes from the argue or urge family. "Explain how the district schedules" uses a neutral verb for a passage that takes a side. The three schools are one supporting sentence, not a story being recounted, and the passage assumes students want help rather than questioning it.`,
  },
  [r`A purpose choice has a fitting verb, but its subject matches only one sentence of the passage. Keep it or reject it?`]: {
    question: r`The Pell Island ponies are often called wild, but they are better described as abandoned. Their ancestors were farm horses left behind when the last families moved to the mainland in 1911. With no one to feed them, the herd learned to graze on seaweed at low tide, and within a few generations their coats grew thicker. About sixty ponies live on the island today, and no one owns them.

The main purpose of the passage is to:`,
    options: [
      r`describe how abandoned farm horses adapted to island life.`,
      r`describe how the ponies came to eat seaweed at low tide.`,
      r`explain why the last families left the island in 1911.`,
      r`argue that someone should take ownership of the ponies.`,
    ],
    correctAnswer: 0,
    explanation: r`The passage runs from the horses' origin through their changes to the herd today, so the subject that covers it all is how abandoned farm horses adapted. "Came to eat seaweed" has a fitting verb but matches one sentence, so it is too narrow. No reason for the families' move is given, and nothing urges anyone to own the ponies.`,
  },
  [r`'The author most likely mentions X in order to...' What is the deletion test?`]: {
    question: r`Many early bicycles were dangerous to ride. The high-wheeler of the 1870s put its rider five feet off the ground, directly above a front wheel that could stop dead on a single stone. Riders thrown over the handlebars put out their hands to break the fall, and doctors treated so many broken wrists that the injury earned a nickname of its own. The safety bicycle of the 1880s, with two wheels of equal size, ended the problem almost at once.

The author most likely mentions the broken wrists in order to:`,
    options: [
      r`explain how doctors in the 1870s set broken bones.`,
      r`argue that high-wheelers ought to have been banned.`,
      r`suggest that safety bicycles cost more to produce.`,
      r`show how common injuries on high-wheelers were.`,
    ],
    correctAnswer: 3,
    explanation: r`Cover the broken wrists and the claim just before them, "Many early bicycles were dangerous," loses its evidence, so the detail's job is to show how often riders were hurt. No method of setting bones is described, no ban is proposed, and the cost of safety bicycles never comes up.`,
  },
  [r`A passage states a cost or drawback, and the next sentence begins 'Yet' and lists benefits. What job does the drawback do?`]: {
    question: r`A four-day school week is hard on working parents. Families with young children must find care every Friday, and many have to pay for it. Even so, the Haldane district's switch has been a success. Teacher openings that once stayed empty for months now fill within weeks, and attendance on the four remaining days has risen. The district's budget officer calls Fridays "the best recruiting tool we have."

The author most likely mentions the cost of child care on Fridays in order to:`,
    options: [
      r`argue that the district should go back to five days.`,
      r`grant a cost of the plan before arguing it has worked.`,
      r`explain why teacher openings once stayed empty so long.`,
      r`show that parents and teachers disagree about Fridays.`,
    ],
    correctAnswer: 1,
    explanation: r`The cost is answered at once by "Even so, the Haldane district's switch has been a success," the pattern of a concession. Going back to five days mistakes the concession for the author's conclusion. The passage gives no reason teacher openings stayed empty, and no disagreement between parents and teachers is described.`,
  },
  [r`A choice for 'The author mentions the 1953 storm in order to...' reads 'give the date of a storm'. Why is it a trap?`]: {
    question: r`In the 1920s, a long-distance call from Chicago to New York was connected by hand through a chain of operators, and it could take several minutes just to set up. A three-minute call cost about as much as a family's groceries for a week. Today the same call goes through in seconds, costs nothing extra on most phone plans, and few people think about distance when they dial.

Which choice names what the detail about the 1920s price DOES in the passage, not only what it says?`,
    options: [
      r`It gives the price of a three-minute call in the 1920s.`,
      r`It sets an old cost beside today's to show the change.`,
      r`It reports that operators once connected calls by hand.`,
      r`It states that early calls between cities cost money.`,
    ],
    correctAnswer: 1,
    explanation: r`The price matters because today's call "costs nothing extra," so its job is contrast: an old cost that makes the present stand out. "Gives the price" and "states that early calls cost money" only say what the detail is. The operators are a different detail, and reporting them is also content, not a job.`,
  },
  [r`A tone question asks for the author's attitude. What two things do you judge, and in what order?`]: {
    question: r`The Harlow Street redesign was meant to slow traffic, and on paper it does. In practice, drivers now cut through the narrow lanes behind the school to avoid it, and those lanes have no sidewalks. The planners counted cars on Harlow Street; they did not count them anywhere else. A plan that moves danger onto children's walking routes has not made the neighborhood safer.

The author's attitude toward the redesign is best described as:`,
    options: [
      r`scornful outrage`,
      r`warm enthusiasm`,
      r`cool neutrality`,
      r`clear criticism`,
    ],
    correctAnswer: 3,
    explanation: r`"Moves danger onto children's walking routes" and "has not made the neighborhood safer" set a negative direction, and the calm, evidence-based voice sets a moderate strength: clear criticism. "Scornful outrage" has the right direction but too much strength. Warm enthusiasm has the wrong direction, and the charged wording rules out neutrality.`,
  },
  [r`An author praises someone calmly, through plain facts. Two choices are 'quiet admiration' and 'breathless worship'. Which fits, and what is the trap?`]: {
    question: r`Petra Lund has looked after the clocks on the town hall, the church and the railway station for thirty-one years. She charges the rate she charged in 1995, keeps a spare part for every clock in a labeled drawer, and has never let the station clock run more than a minute slow. Asked about her work, she says that clocks are easy; it is people who are late.

The author's attitude toward Lund is best described as:`,
    options: [
      r`respectful approval`,
      r`gushing adoration`,
      r`mild disapproval`,
      r`flat indifference`,
    ],
    correctAnswer: 0,
    explanation: r`The praise comes through plain facts (the unchanged rate, the labeled drawer, the clock never a minute slow), so the direction is positive and the strength moderate: respectful approval. "Gushing adoration" is the right direction at the wrong strength, since no word in the passage gushes. Nothing criticizes Lund, and choosing these admiring details is not indifference.`,
  },
  [r`A tone choice is a pair, such as 'admiring, with reservations'. How do you test it?`]: {
    question: r`The Varden Hotel's rooms are small, its elevator groans, and breakfast ends at an unreasonable 8:30. Still, I have stayed there on every trip to the city for ten years. The staff remember my name, the windows open onto the river, and the price has hardly changed. I keep meaning to try somewhere newer, and I keep booking the Varden.

The author's attitude toward the hotel is best described as:`,
    options: [
      r`critical of its flaws, and ready to leave it`,
      r`pleased with it, and blind to all its flaws`,
      r`aware of its flaws, yet loyal to the hotel`,
      r`loyal to it, and proud of its modern rooms`,
    ],
    correctAnswer: 2,
    explanation: r`The small rooms and groaning elevator supply the first half, and the turn at "Still" and the repeated bookings supply the second, so "aware of its flaws, yet loyal" fits on both counts. "Ready to leave it" fails its second half, since the author keeps booking. "Blind to all its flaws" fails its first half, and "proud of its modern rooms" fails because the rooms are called small and the author wonders about somewhere newer.`,
  },
  [r`An author writes 'Admittedly, the plan is expensive' and spends the rest of the passage backing the plan. What is the main attitude?`]: {
    question: r`It is true that a bike-share program costs money to run: bikes need repairs, docks take up parking spaces, and some bikes are stolen. But riders in Ellery took 400,000 trips last year, most of them under two miles, and a survey found that many would otherwise have been made by car. Short car trips are the ones that clog downtown streets. The program is worth every dollar the council spends on it.

The author's main attitude toward the bike-share program is best described as:`,
    options: [
      r`reluctant opposition`,
      r`uncertain neutrality`,
      r`amused contempt`,
      r`firm support`,
    ],
    correctAnswer: 3,
    explanation: r`"It is true that" marks the costs as a concession, and the passage ends on "worth every dollar," so the main attitude is firm support. "Reluctant opposition" stops at the concession and ignores where the author ends. Taking a clear side rules out neutrality, and nothing in the passage mocks the program.`,
  },
  [r`A narrator jokes about a relative's odd habits but has kept every note the relative wrote. Mockery or affection?`]: {
    question: r`My grandfather believed any machine could be fixed with a butter knife and patience. He fixed the toaster this way, and the lawn mower, and once, with mixed results, the family car. Every butter knife in our kitchen was slightly bent. When he died, my mother found a drawer of them in his workshop, each labeled with the job it had done, and gave one to each of us. Mine is on my desk.

The narrator's attitude toward the grandfather is best described as:`,
    options: [
      r`scornful mockery`,
      r`affectionate humor`,
      r`bitter resentment`,
      r`detached interest`,
    ],
    correctAnswer: 1,
    explanation: r`"With mixed results" and the bent knives are jokes, and keeping a labeled knife on the desk shows fondness, so humor plus fondness reads as affection. "Scornful mockery" keeps the jokes but has the wrong direction. Nothing suggests resentment, and a narrator who keeps the knife is not detached.`,
  },
  [r`A writer calls a parking plan 'a masterpiece', then notes nine thousand fans and four thousand spaces. How do you read 'masterpiece'?`]: {
    question: r`The new self-checkout machines at Corley's Market are a marvel of convenience. Each one asks you to scan an item, place it in the bagging area, remove it, and then wait for an employee because an unexpected item has been detected. On Saturday I counted six machines and one employee, who hurried between them like a doctor on a crowded ward. The old line with a cashier moved faster.

The phrase "a marvel of convenience" expresses the author's:`,
    options: [
      r`sincere praise for how quickly the machines work`,
      r`neutral interest in how the machines operate`,
      r`ironic criticism of how slowly the machines work`,
      r`angry blame aimed at the market's only employee`,
    ],
    correctAnswer: 2,
    explanation: r`The details that follow (waiting for help, one employee for six machines, a cashier line that "moved faster") clash with the praise, so "marvel of convenience" is ironic and the direction is negative. Sincere praise misses the irony. The charged comparison to a crowded ward is not neutral, and the employee is pitied, not blamed.`,
  },
  [r`An adult narrator recalls being fifteen. A question asks how the narrator felt at fifteen. What is the trap, and what marks the gap?`]: {
    question: r`When I was ten, the Saturday piano lessons at Mrs. Kowal's house were the worst hour of my week. Her parlor smelled of cabbage, and she tapped a pencil on the music stand whenever I rushed a bar. I begged to quit for two years. Now I teach piano myself, and last week I caught myself tapping a pencil, and I understood at last that she had been counting for me, not scolding.

At age ten, the narrator regarded the lessons:`,
    options: [
      r`with dread, as the worst part of the week`,
      r`with gratitude for Mrs. Kowal's patience`,
      r`with pride in how quickly they improved`,
      r`with indifference, as one hour of many`,
    ],
    correctAnswer: 0,
    explanation: r`"When I was ten" and "the worst hour of my week" give the narrator then: dread. Gratitude belongs to the narrator now, who "understood at last," so it answers for the wrong time. No improvement is mentioned, and begging to quit for two years is not indifference.`,
  },
  [r`A passage uses 'she' throughout and reports only one character's thoughts, while other people's feelings are only guessed at. What point of view is it?`]: {
    question: r`Teodora stood at the back of the hall and watched her son walk to the podium. He had written the speech himself and would not let her read it. She counted the note cards in his hand, seven, and wondered whether the people in the front row could see his knees shaking or whether only a mother would notice. He cleared his throat, and she realized she was holding her breath.

Which sentence could be added to the passage without breaking its point of view?`,
    options: [
      r`She noticed that his tie was crooked again.`,
      r`Her son was sure he would lose the second page.`,
      r`I had never been so nervous for him before.`,
      r`The front row all thought he looked too young.`,
    ],
    correctAnswer: 0,
    explanation: r`The passage is third person limited to Teodora: it reports only what she sees, counts and wonders. A crooked tie is something she notices, so it fits. The son's certainty and the front row's thoughts would enter other minds, and "I" would turn it into first person.`,
  },
  [r`A character calls a family quilt 'just an old blanket' but will not let anyone else fold it. Which shows the real attitude, the words or the actions?`]: {
    question: r`"I don't care what happens to the old truck," Marisol told her brother when he asked whether she would sell it. "Take whatever anyone offers." That afternoon she washed it by hand, though it had not been driven in a year, and spent twenty minutes searching the cab for a cassette tape. When the buyer came, she stayed in the kitchen and did not watch it go.

The passage most strongly suggests that Marisol feels:`,
    options: [
      r`the indifference she claims to feel`,
      r`relief that someone will buy the truck`,
      r`sadness at losing it, which she hides`,
      r`annoyance that her brother wants it sold`,
    ],
    correctAnswer: 2,
    explanation: r`Her words claim she does not care, but washing a truck no one drives, hunting for the tape and refusing to watch it leave show hidden sadness, and when words and actions disagree, the actions win. "The indifference she claims" takes the words at face value. Nothing in her actions suggests relief, and she never objects to her brother's plan to sell.`,
  },
  [r`On an author's-view question, a choice repeats a claim that appears almost word for word in the passage. Why might it still be wrong?`]: {
    question: r`Fans of the four-hour workday argue that people do their best work in short bursts and waste the rest of the day. The consultant Rhea Mott calls the eight-hour day "a habit left over from factories." Some of this is fair: few office workers can concentrate for eight straight hours. But firms that tried shorter days report mixed results, and most went back within two years. Short days suit some jobs, not all.

Which claim belongs to someone other than the author?`,
    options: [
      r`Few office workers focus for eight hours.`,
      r`The eight-hour day is a factory leftover.`,
      r`Short workdays suit some jobs, not others.`,
      r`Most firms that tried short days went back.`,
    ],
    correctAnswer: 1,
    explanation: r`The factory remark is tagged to "The consultant Rhea Mott," so it is a reported view. "Few office workers can concentrate" is a point the author grants in their own voice ("Some of this is fair"). The firms going back and the final judgment about some jobs carry no other name, so they are the author's.`,
  },
  [r`In a passage that reports other people's opinions, where does the author's own view usually appear, and what do you ask about each reported view?`]: {
    question: r`Critics of the city's new tram line say it cost too much and serves too few riders. On the first point they are right: the line ran forty percent over budget, and the council's estimates were careless. But ridership, which the critics call a failure, has doubled in eighteen months and already matches the forecast for year three. The line was badly budgeted. It was not a bad idea.

The author's response to the critics is best described as:`,
    options: [
      r`agreeing with both of the critics' complaints.`,
      r`rejecting both of the critics' complaints.`,
      r`agreeing that the line serves too few riders.`,
      r`granting the cost point, rejecting the other.`,
    ],
    correctAnswer: 3,
    explanation: r`"On the first point they are right" accepts the cost complaint, and the turn at "But" rejects the ridership complaint, ending on "It was not a bad idea." Agreeing with both stops before the turn, and rejecting both ignores "they are right." The doubling ridership contradicts "too few riders."`,
  },
}
