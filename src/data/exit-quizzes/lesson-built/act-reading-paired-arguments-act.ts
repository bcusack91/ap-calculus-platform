/**
 * Exit-quiz pool for the ACT Reading lesson "Paired Passages & Arguments" (questions on
 * each passage of a pair, agreement and difference, the relationship between two authors,
 * how one would respond to the other, claim / evidence / reasoning, fact versus opinion,
 * and a table or graph that accompanies a passage), written from the 3-part lesson and
 * tagged by exam-yield tier (see ../lesson-built.ts).
 */
import { makeLessonExitQuiz, type LessonExitItem } from '../lesson-built'

const STREETLIGHT_PASSAGES = `Passage A: The night sky over Corran had been lost to streetlights for two generations when the council voted, in 2016, to switch them off from midnight to five. The objection was crime, and the objection has been answered. Reported crime in the dark hours did not rise in the first year, or the second, or the third. Meanwhile the town saves 40,000 dollars annually, moths have returned to the river path, and children who had never seen the Milky Way are taken out of bed to look at it. Other towns write to ask how it was done. The answer is that nothing needed doing. The danger was in our heads, and we had been paying to light it.

Passage B: I like the stars as much as anyone, and I concede the figures: reported crime in Corran did not rise after the lights went out. But a crime must first have a victim on the street. The night nurses at the hospital used to walk home along the river path; a survey by their union found that two in three now pay for a taxi or wait for daylight. The bakery moved its first shift from four o'clock to half past five. A street that no one uses after midnight will have very little crime, as will a street that has been bricked up. The savings are real too. I would only ask the council to record who is paying for them.`

export const EXIT_POOL: LessonExitItem[] = [
  // ───────────── Part 1 — each passage alone, agreement, difference ─────────────
  {
    question: `Passage A: Urban planners in Rotterdam have turned public squares into "water plazas" that collect stormwater during heavy rains and serve as basketball courts and seating areas in dry weather. The designs cost more to build than traditional drains, but they reduce flooding while giving neighborhoods usable public space.

Passage B: Water plazas are attractive, if costly to build, but they work only where there is open land to spare. In dense older districts, the cheaper and more reliable solution is still to enlarge underground drains, which handle far greater volumes of water than any plaza can hold.

Both authors would most likely agree that water plazas:`,
    options: [
      `cost more to build than traditional drains`,
      `give neighborhoods usable public space when dry`,
      `hold less water than enlarged underground drains`,
      `need open land that dense districts lack`,
    ],
    correctAnswer: 0,
    explanation: `Passage A says plazas cost more to build than traditional drains, and Passage B calls enlarged drains the cheaper solution, so both accept that plazas are pricier. Only Passage A mentions the plazas' use as courts and seating in dry weather; Passage B calls them attractive but says nothing about public space. Only Passage B compares the volume of water plazas and drains can hold, and only Passage B argues that plazas need open land, a limit Passage A never raises.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `Passage A: Urban planners in Rotterdam have turned public squares into "water plazas" that collect stormwater during heavy rains and serve as basketball courts and seating areas in dry weather. The designs cost more to build than traditional drains, but they reduce flooding while giving neighborhoods usable public space.

Passage B: Water plazas are attractive, if costly to build, but they work only where there is open land to spare. In dense older districts, the cheaper and more reliable solution is still to enlarge underground drains, which handle far greater volumes of water than any plaza can hold.

Compared with Passage A, Passage B places more emphasis on:`,
    options: [
      `the recreational uses of water plazas in dry weather`,
      `the history of flooding in Rotterdam's neighborhoods`,
      `the design process planners used for the plazas`,
      `the limits on where water plazas can really be built`,
    ],
    correctAnswer: 3,
    explanation: `Passage B's main point is that plazas work only where open land is available, a limit Passage A never raises. The recreational uses are Passage A's emphasis. Neither passage discusses Rotterdam's flood history or the planners' design process.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Passage A: Four-day school weeks save rural districts money on buses, heating, and substitute teachers. Districts that have switched report that teachers are less likely to leave, since the schedule is a perk that wealthier districts nearby do not offer.

Passage B: The savings from a four-day week are usually modest, often less than 2 percent of a district's budget. Meanwhile, working parents must find child care for the fifth day, a cost that falls on families rather than on the district.

Which concern is raised in Passage B but not in Passage A?`,
    options: [
      `The cost of heating school buildings`,
      `Teachers' decisions to leave a district`,
      `Child care on the fifth day`,
      `Competition with wealthier districts nearby`,
    ],
    correctAnswer: 2,
    explanation: `Only Passage B raises the problem of working parents needing child care on the fifth day. Heating costs, teacher retention, and competition with wealthier districts all appear in Passage A.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Passage A: Museums should let visitors photograph the art. A photo extends a visit, lets people study a painting's details at home, and spreads interest in a collection to friends who have never been inside the building.

Passage B: A gallery full of raised phones is a gallery where no one is looking. Visitors who photograph a painting spend less time in front of it, and studies of museum memory suggest they later recall fewer of its details than visitors who simply looked.

Which question is addressed by both passages?`,
    options: [
      `Do photos spread interest to people who never visited?`,
      `What do studies of museum memory show about recall?`,
      `Should museums ban phones from their galleries entirely?`,
      `Does photographing art help visitors engage with it?`,
    ],
    correctAnswer: 3,
    explanation: `Passage A says photos let people study details and spread interest, while Passage B says photographing cuts looking time and later recall, so both address whether photography helps visitors engage with art, even though they answer differently. Only Passage A raises spreading interest to friends who have never been inside, and only Passage B cites studies of museum memory. Passage B criticizes raised phones, but neither passage takes up whether museums should ban phones outright.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Passage A: Rental electric scooters have given city residents a cheap, quick way to cover the distance between a train station and work. In several cities, many riders say they now use scooters in place of short car trips.

Passage B: Rental scooters do replace some car trips, but studies in several cities find that most scooter rides replace walking or bus trips instead. And scooters left lying on sidewalks can block the way for wheelchair users.

The authors of both passages would most likely agree that:`,
    options: [
      `some scooter rides take the place of car trips`,
      `most scooter rides replace walking or bus trips`,
      `parked scooters often block sidewalks for wheelchair users`,
      `scooters are the best way to reach a train station`,
    ],
    correctAnswer: 0,
    explanation: `Passage A reports riders using scooters instead of short car trips, and Passage B grants that scooters "do replace some car trips," so that point passes both tests. The walking-and-bus finding and the sidewalk problem appear only in B, and A calls scooters cheap and quick without claiming they are the best way to reach a station.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Passage A: The closing of local newspapers has left many towns with no one to cover city council meetings, and studies have linked these "news deserts" to lower voter turnout.

Passage B: Local news has not disappeared; it has moved. In many towns, volunteer-run websites and community radio stations now report on council meetings, sometimes reaching more residents than the old papers did.

Unlike the author of Passage A, the author of Passage B:`,
    options: [
      `links the loss of local news to lower voter turnout`,
      `points to new outlets that now cover council meetings`,
      `argues that newspapers should receive public funding`,
      `describes why so many local newspapers have closed`,
    ],
    correctAnswer: 1,
    explanation: `Only Passage B mentions volunteer websites and community radio taking over council coverage. The link to voter turnout is A's point, not B's, and neither passage discusses public funding or explains why the newspapers closed.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Passage A: For ninety years the Harlow Dam has blocked the Tessin River, and the salmon that once swam forty miles upstream to spawn now stop at its concrete wall. The dam's small power station supplies less than one percent of the county's electricity, and its reservoir has filled so far with silt that it stores little water. Taking the dam out would reopen the river to fish within a few seasons. On rivers where old dams have come down, salmon have returned faster than biologists predicted.

Passage B: The Harlow Dam produces little power, and few would miss its electricity. The reservoir is another matter. Three generations of families have fished, swum and kept cabins on Harlow Lake, and the town of Pell earns most of its summer income from visitors to the lake. Remove the dam and the lake becomes a mudflat for years. A fish ladder built alongside the dam would let salmon pass upstream at a fraction of the cost and leave the lake, and the town, in place.

According to Passage B, the town of Pell depends on Harlow Lake for:`,
    options: [
      `less than one percent of its power`,
      `the salmon it sells every season`,
      `most of its summer income`,
      `water stored for dry years`,
    ],
    correctAnswer: 2,
    explanation: `Passage B says "the town of Pell earns most of its summer income from visitors to the lake." The one percent figure is Passage A's detail about the county's electricity (wrong passage). Neither passage mentions Pell selling salmon, and A says the reservoir stores little water.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `Passage A: For ninety years the Harlow Dam has blocked the Tessin River, and the salmon that once swam forty miles upstream to spawn now stop at its concrete wall. The dam's small power station supplies less than one percent of the county's electricity, and its reservoir has filled so far with silt that it stores little water. Taking the dam out would reopen the river to fish within a few seasons. On rivers where old dams have come down, salmon have returned faster than biologists predicted.

Passage B: The Harlow Dam produces little power, and few would miss its electricity. The reservoir is another matter. Three generations of families have fished, swum and kept cabins on Harlow Lake, and the town of Pell earns most of its summer income from visitors to the lake. Remove the dam and the lake becomes a mudflat for years. A fish ladder built alongside the dam would let salmon pass upstream at a fraction of the cost and leave the lake, and the town, in place.

Both authors would most likely agree that:`,
    options: [
      `the county could do without the dam's power station`,
      `the reservoir no longer matters much to the county`,
      `removal is the cheapest way to help the salmon`,
      `salmon would return within a few seasons of removal`,
    ],
    correctAnswer: 0,
    explanation: `Passage A says the station supplies less than one percent of the county's electricity, and Passage B concedes that "few would miss its electricity," so both treat the power as minor. B insists the reservoir matters ("another matter"), and B calls a fish ladder far cheaper than removal, so those two are contradicted by one author. The speed of the salmon's return is A's point only; B is silent on it.`,
    difficulty: 'hard',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `Passage A: For ninety years the Harlow Dam has blocked the Tessin River, and the salmon that once swam forty miles upstream to spawn now stop at its concrete wall. The dam's small power station supplies less than one percent of the county's electricity, and its reservoir has filled so far with silt that it stores little water. Taking the dam out would reopen the river to fish within a few seasons. On rivers where old dams have come down, salmon have returned faster than biologists predicted.

Passage B: The Harlow Dam produces little power, and few would miss its electricity. The reservoir is another matter. Three generations of families have fished, swum and kept cabins on Harlow Lake, and the town of Pell earns most of its summer income from visitors to the lake. Remove the dam and the lake becomes a mudflat for years. A fish ladder built alongside the dam would let salmon pass upstream at a fraction of the cost and leave the lake, and the town, in place.

Which choice best describes the main difference between the authors' positions?`,
    options: [
      `A values the lake for recreation; B values the river's fish`,
      `A would remove the dam; B would keep it and add a fish ladder`,
      `A doubts that salmon would return; B is sure they would`,
      `A would build a fish ladder; B would drain the reservoir`,
    ],
    correctAnswer: 1,
    explanation: `Passage A argues for "taking the dam out," while Passage B wants the lake left in place with a fish ladder beside the dam. "A values the lake for recreation" and "A would build a fish ladder" both swap the two authors: recreation and the fish ladder belong to B. A is confident that salmon would return, so "A doubts that salmon would return" is contradicted.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `Passage A: A translator's first duty is to the words on the page. When I translated the poems of Ilse Varn, I kept her odd line breaks and her habit of repeating a plain word, "stone," nine times in one short poem, even where the English sounded stiff. Readers deserve to meet the poet as she is, awkwardness included. A translator who smooths every rough place hands readers a pleasant poem that the poet never wrote.

Passage B: A poem is more than its dictionary meanings. In the original, a line may rhyme, or drum like rain, and a word-for-word version loses all of that and keeps only the sense. When I translate, I ask what the poem does to a reader in its own language, whether it soothes or startles, and I try to build an English poem that does the same thing. If that means changing an image or dropping a repeated word, I change it. A faithful translation that reads like a list is not faithful to the poetry.

According to Passage A, the author kept the poet's repeated word even though:`,
    options: [
      `the line no longer rhymed`,
      `readers found it soothing`,
      `the poet asked for a change`,
      `the English sounded stiff`,
    ],
    correctAnswer: 3,
    explanation: `Passage A says the author kept the repeated word "even where the English sounded stiff." Rhyme and whether a poem soothes are concerns of Passage B (wrong passage). Nothing in either passage says the poet asked for any change.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Passage A: A translator's first duty is to the words on the page. When I translated the poems of Ilse Varn, I kept her odd line breaks and her habit of repeating a plain word, "stone," nine times in one short poem, even where the English sounded stiff. Readers deserve to meet the poet as she is, awkwardness included. A translator who smooths every rough place hands readers a pleasant poem that the poet never wrote.

Passage B: A poem is more than its dictionary meanings. In the original, a line may rhyme, or drum like rain, and a word-for-word version loses all of that and keeps only the sense. When I translate, I ask what the poem does to a reader in its own language, whether it soothes or startles, and I try to build an English poem that does the same thing. If that means changing an image or dropping a repeated word, I change it. A faithful translation that reads like a list is not faithful to the poetry.

Unlike the author of Passage A, the author of Passage B is willing to:`,
    options: [
      `alter an image to keep a poem's effect`,
      `keep a poet's unusual line breaks`,
      `let an English version sound stiff`,
      `translate poems that do not rhyme`,
    ],
    correctAnswer: 0,
    explanation: `Passage B says, "If that means changing an image or dropping a repeated word, I change it," while Passage A keeps the poet's words as they are. Keeping the line breaks and accepting stiff English are what the author of Passage A does, so those choices swap the authors. Neither author says anything about refusing or accepting poems without rhyme.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },

  // ───────────── Part 2 — relationship, response, applying a view ─────────────
  {
    question: `Passage A: Urban planners in Rotterdam have turned public squares into "water plazas" that collect stormwater during heavy rains and serve as basketball courts and seating areas in dry weather. The designs cost more to build than traditional drains, but they reduce flooding while giving neighborhoods usable public space.

Passage B: Water plazas are attractive, if costly to build, but they work only where there is open land to spare. In dense older districts, the cheaper and more reliable solution is still to enlarge underground drains, which handle far greater volumes of water than any plaza can hold.

Which choice best describes the relationship between the two passages?`,
    options: [
      `Passage B rejects every benefit Passage A credits to plazas`,
      `Passage B grants the plazas' appeal but limits where they fit`,
      `Passage B extends Passage A by applying plazas to old districts`,
      `Passage B adds new flood data that confirms Passage A's view`,
    ],
    correctAnswer: 1,
    explanation: `Passage B calls the plazas "attractive" and accepts that they work where there is open land, but argues they do not suit dense older districts, so it qualifies Passage A rather than rejecting it outright. Saying plazas do not fit dense older districts is the opposite of extending them there. Passage B offers no flood data, and it prefers drains for those districts rather than confirming Passage A's view.`,
    difficulty: 'hard',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `Passage A: Four-day school weeks save rural districts money on buses, heating, and substitute teachers. Districts that have switched report that teachers are less likely to leave, since the schedule is a perk that wealthier districts nearby do not offer.

Passage B: The savings from a four-day week are usually modest, often less than 2 percent of a district's budget. Meanwhile, working parents must find child care for the fifth day, a cost that falls on families rather than on the district.

The author of Passage B would most likely respond to Passage A's point about cost savings by arguing that the savings are:`,
    options: [
      `larger than most districts have ever publicly reported`,
      `small and partly shift costs onto families instead`,
      `wiped out by the extra expense of hiring teachers`,
      `limited to districts that do not own school buses`,
    ],
    correctAnswer: 1,
    explanation: `Passage B calls the savings "modest" and adds that families pay for fifth-day child care, so the cost partly moves from the district to households. Passage B describes the savings as small, not larger than reported. It never mentions teacher hiring costs or bus ownership.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `Passage A: Rental electric scooters have given city residents a cheap, quick way to cover the distance between a train station and work. In several cities, many riders say they now use scooters in place of short car trips.

Passage B: Rental scooters do replace some car trips, but studies in several cities find that most scooter rides replace walking or bus trips instead. And scooters left lying on sidewalks can block the way for wheelchair users.

The author of Passage B would most likely respond to the claim in Passage A by:`,
    options: [
      `denying that scooters ever replace car trips`,
      `agreeing that scooters mostly replace car travel`,
      `conceding some car trips are replaced but noting other costs`,
      `arguing that cities should ban rental scooters`,
    ],
    correctAnswer: 2,
    explanation: `Passage B opens by granting A's point ("do replace some car trips") and then limits it with what most rides replace and the sidewalk problem, which is a qualification. B explicitly accepts that some car trips are replaced, it says most rides replace walking or buses rather than cars, and it raises concerns without calling for a ban.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Passage A: The closing of local newspapers has left many towns with no one to cover city council meetings, and studies have linked these "news deserts" to lower voter turnout.

Passage B: Local news has not disappeared; it has moved. In many towns, volunteer-run websites and community radio stations now report on council meetings, sometimes reaching more residents than the old papers did.

Which choice best describes how Passage B relates to Passage A?`,
    options: [
      `B accepts A's claim and adds evidence about voter turnout`,
      `B offers one town's case as an example of A's point`,
      `B turns to a topic unrelated to local news coverage`,
      `B disputes A's claim that towns are left without coverage`,
    ],
    correctAnswer: 3,
    explanation: `Passage B opens with "Local news has not disappeared," which denies A's central claim instead of granting part of it, so the relationship is a challenge. B never mentions voter turnout, it describes many towns where coverage continues rather than illustrating A's decline, and it stays on the coverage of council meetings.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Passage A: A translator's first duty is to the words on the page. When I translated the poems of Ilse Varn, I kept her odd line breaks and her habit of repeating a plain word, "stone," nine times in one short poem, even where the English sounded stiff. Readers deserve to meet the poet as she is, awkwardness included. A translator who smooths every rough place hands readers a pleasant poem that the poet never wrote.

Passage B: A poem is more than its dictionary meanings. In the original, a line may rhyme, or drum like rain, and a word-for-word version loses all of that and keeps only the sense. When I translate, I ask what the poem does to a reader in its own language, whether it soothes or startles, and I try to build an English poem that does the same thing. If that means changing an image or dropping a repeated word, I change it. A faithful translation that reads like a list is not faithful to the poetry.

The author of Passage B would most likely respond to Passage A's claim that readers "deserve to meet the poet as she is" by arguing that:`,
    options: [
      `readers seldom care which poet wrote a poem`,
      `a poet's life matters more than her wording`,
      `a stiff version hides how the poem really feels`,
      `repeated words should always be cut in English`,
    ],
    correctAnswer: 2,
    explanation: `For Passage B, what a poem "does to a reader" is part of the poem, and a word-for-word version "keeps only the sense." So B would say that A's stiff, literal version does not show the poet as she is, because it loses the poem's effect. Nothing in B concerns readers' interest in the poet or her life, and B drops a repeated word only "if that means" saving the effect, so "always" is too extreme.`,
    difficulty: 'hard',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `Passage A: On Crane Island, the beaks of seed-eating finches have grown shorter over thirty years. Biologist Dara Okoye attributes the change to bird feeders. Islanders began putting out small, soft seeds in the 1990s, and a finch that eats from a feeder has no need of the long, heavy beak that cracks the island's hard native nuts. Birds with shorter beaks handle small seeds faster, so they eat more and raise more young. Okoye notes that the shortest beaks are found in the village, where the feeders are.

Passage B: Okoye's measurements are sound: the beaks are shorter. But the feeders may not deserve the credit. A drought in 1998 killed most of the island's nut trees, and the hard nuts became scarce everywhere, not only near the village. A long beak is costly to grow, and with few nuts left to crack it stopped paying for itself. If feeders were the cause, finches on the uninhabited north shore should have kept long beaks. Surveys there show beaks nearly as short as those in the village.

Which choice best describes the relationship between the passages?`,
    options: [
      `B questions whether the beaks have changed at all`,
      `B accepts A's measurements but proposes another cause`,
      `B confirms A's cause with data from the north shore`,
      `B extends A's explanation to a second kind of bird`,
    ],
    correctAnswer: 1,
    explanation: `Passage B opens "Okoye's measurements are sound: the beaks are shorter," then argues that the drought, not the feeders, explains the change. That accepts the facts and offers another explanation. Questioning the change is contradicted by B's first sentence. The north shore data count against the feeder explanation, so "confirms" is reversed, and no second kind of bird appears.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `Passage A: On Crane Island, the beaks of seed-eating finches have grown shorter over thirty years. Biologist Dara Okoye attributes the change to bird feeders. Islanders began putting out small, soft seeds in the 1990s, and a finch that eats from a feeder has no need of the long, heavy beak that cracks the island's hard native nuts. Birds with shorter beaks handle small seeds faster, so they eat more and raise more young. Okoye notes that the shortest beaks are found in the village, where the feeders are.

Passage B: Okoye's measurements are sound: the beaks are shorter. But the feeders may not deserve the credit. A drought in 1998 killed most of the island's nut trees, and the hard nuts became scarce everywhere, not only near the village. A long beak is costly to grow, and with few nuts left to crack it stopped paying for itself. If feeders were the cause, finches on the uninhabited north shore should have kept long beaks. Surveys there show beaks nearly as short as those in the village.

The author of Passage B would most likely respond to Okoye's point that the shortest beaks are found in the village by noting that:`,
    options: [
      `village finches still crack the hard native nuts`,
      `the village measurements were taken carelessly`,
      `feeders were removed after the 1998 drought`,
      `beaks far from any feeder are almost as short`,
    ],
    correctAnswer: 3,
    explanation: `B's answer to the village evidence is the north shore, which has no people and so no feeders, yet "surveys there show beaks nearly as short as those in the village." B calls Okoye's measurements "sound," so carelessness is contradicted. Neither passage says village finches still eat the hard nuts or that the feeders were removed.`,
    difficulty: 'hard',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `Passage A: On Crane Island, the beaks of seed-eating finches have grown shorter over thirty years. Biologist Dara Okoye attributes the change to bird feeders. Islanders began putting out small, soft seeds in the 1990s, and a finch that eats from a feeder has no need of the long, heavy beak that cracks the island's hard native nuts. Birds with shorter beaks handle small seeds faster, so they eat more and raise more young. Okoye notes that the shortest beaks are found in the village, where the feeders are.

Passage B: Okoye's measurements are sound: the beaks are shorter. But the feeders may not deserve the credit. A drought in 1998 killed most of the island's nut trees, and the hard nuts became scarce everywhere, not only near the village. A long beak is costly to grow, and with few nuts left to crack it stopped paying for itself. If feeders were the cause, finches on the uninhabited north shore should have kept long beaks. Surveys there show beaks nearly as short as those in the village.

Which finding, if true, would the author of Passage A most likely cite against Passage B's explanation?`,
    options: [
      `Beaks were already shortening years before 1998`,
      `Nut trees have not regrown on the north shore`,
      `Long-beaked finches are slow to eat small seeds`,
      `Some islanders left feeders empty in dry years`,
    ],
    correctAnswer: 0,
    explanation: `Passage B blames the 1998 drought. If beaks were shortening before the drought, the drought cannot be the whole cause, which is the point A would press. Nut trees failing to regrow fits B's account. Slow eating by long-beaked finches supports A's own explanation but does nothing against B's, and empty feeders would weaken A's case instead.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Passage A: Two years ago the city of Marlow stopped charging bus fares, and ridership rose by a third. The riders who gained most were those with the least: people for whom two dollars each way decided whether they could reach a clinic or a job interview. Collecting fares had also cost the city money, in fare boxes, counting rooms and delays at every stop. A service that everyone pays for through taxes should be open to everyone, like a sidewalk or a public park.

Passage B: Free fares in Marlow did bring more riders, and for the poorest residents that matters. But surveys show that many of the new trips replaced walking or cycling, not driving, so traffic barely changed. Meanwhile the lost fare money, about four million dollars a year, came out of the budget for new routes, and buses still do not reach the east side at all. Riders with low incomes would be better served by a discount pass for them and more buses for everyone.

Which choice best describes the relationship between the passages?`,
    options: [
      `B denies that free fares raised ridership at all`,
      `B adds evidence that free fares reduced traffic`,
      `B agrees with part of A but prefers another policy`,
      `B shows that A's plan would work in other cities`,
    ],
    correctAnswer: 2,
    explanation: `Passage B grants that free fares "did bring more riders" and that this matters for the poorest residents, then argues for a discount pass and more buses instead. That is partial agreement followed by a different policy. "Denies" is contradicted by B's first sentence, B says traffic "barely changed," and B never discusses other cities.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `Passage A: Two years ago the city of Marlow stopped charging bus fares, and ridership rose by a third. The riders who gained most were those with the least: people for whom two dollars each way decided whether they could reach a clinic or a job interview. Collecting fares had also cost the city money, in fare boxes, counting rooms and delays at every stop. A service that everyone pays for through taxes should be open to everyone, like a sidewalk or a public park.

Passage B: Free fares in Marlow did bring more riders, and for the poorest residents that matters. But surveys show that many of the new trips replaced walking or cycling, not driving, so traffic barely changed. Meanwhile the lost fare money, about four million dollars a year, came out of the budget for new routes, and buses still do not reach the east side at all. Riders with low incomes would be better served by a discount pass for them and more buses for everyone.

Based on Passage A, its author would most likely also support which of the following?`,
    options: [
      `Charging drivers a toll to enter the city center`,
      `Ending the entry fee at a city-funded swimming pool`,
      `Selling discount pool passes to low-income families`,
      `Closing the bus routes that carry the fewest riders`,
    ],
    correctAnswer: 1,
    explanation: `A's principle is in the last sentence: "A service that everyone pays for through taxes should be open to everyone." A pool funded by the city fits that principle, so A would end its entry fee. A discount pass for low-income residents is Passage B's approach, not A's. Tolls and route closings have nothing to do with opening a tax-funded service to all.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Passage A: Two years ago the city of Marlow stopped charging bus fares, and ridership rose by a third. The riders who gained most were those with the least: people for whom two dollars each way decided whether they could reach a clinic or a job interview. Collecting fares had also cost the city money, in fare boxes, counting rooms and delays at every stop. A service that everyone pays for through taxes should be open to everyone, like a sidewalk or a public park.

Passage B: Free fares in Marlow did bring more riders, and for the poorest residents that matters. But surveys show that many of the new trips replaced walking or cycling, not driving, so traffic barely changed. Meanwhile the lost fare money, about four million dollars a year, came out of the budget for new routes, and buses still do not reach the east side at all. Riders with low incomes would be better served by a discount pass for them and more buses for everyone.

The author of Passage B would most likely respond to Passage A's comparison of buses to "a sidewalk or a public park" by pointing out that:`,
    options: [
      `sidewalks and parks also charge fees in Marlow`,
      `taxes should never be spent on public transit`,
      `fare boxes cost little to buy and to maintain`,
      `a free bus is no use where no bus runs at all`,
    ],
    correctAnswer: 3,
    explanation: `A's comparison says buses should be open to everyone. B's own evidence is that the lost fares came out of the budget for new routes and that "buses still do not reach the east side at all," so a free service is not open to people it does not reach. B never says sidewalks or parks charge fees or that fare boxes are cheap, and B wants more buses, which contradicts opposing tax money for transit.`,
    difficulty: 'hard',
    yield: 'ULTRA_HIGH',
    part: 2,
  },

  // ───────────── Part 3 — arguments, fact and opinion, tables and graphs ─────────────
  {
    question: `The intersection of Pike Road and Route 9 should be rebuilt as a roundabout. In the five years before the town of Avery replaced a similar four-way stop with a roundabout, that crossing saw 23 injury crashes; in the five years after, it saw 6. The reason is simple geometry. At a four-way stop, cars cross each other's paths at right angles, and a driver who runs the sign strikes another car in the side at full speed. In a roundabout every car curves the same way and slows to enter, so the collisions that do happen are slow and glancing. A traffic light would cost nearly as much and would not remove the right-angle crash.

The author's central claim is that:`,
    options: [
      `the Pike Road intersection should become a roundabout`,
      `the Avery crossing had 23 injury crashes in five years`,
      `a traffic light costs nearly as much as a roundabout`,
      `every four-way stop in the state should be replaced`,
    ],
    correctAnswer: 0,
    explanation: `The first sentence states what the author wants the reader to accept: the intersection "should be rebuilt as a roundabout." The Avery crash count and the cost of a traffic light are evidence offered for that claim, which makes them too narrow. The author argues about one intersection, so "every four-way stop" is too broad.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `The intersection of Pike Road and Route 9 should be rebuilt as a roundabout. In the five years before the town of Avery replaced a similar four-way stop with a roundabout, that crossing saw 23 injury crashes; in the five years after, it saw 6. The reason is simple geometry. At a four-way stop, cars cross each other's paths at right angles, and a driver who runs the sign strikes another car in the side at full speed. In a roundabout every car curves the same way and slows to enter, so the collisions that do happen are slow and glancing. A traffic light would cost nearly as much and would not remove the right-angle crash.

Which evidence does the author offer to support the claim that a roundabout would be safer?`,
    options: [
      `The cost of installing a new traffic light`,
      `A survey of drivers who use Pike Road`,
      `The drop in injury crashes at a crossing in Avery`,
      `The number of cars that travel on Route 9`,
    ],
    correctAnswer: 2,
    explanation: `The author's evidence is the Avery crossing, where injury crashes fell from 23 to 6 after a roundabout replaced a four-way stop. The cost of a traffic light is mentioned, but it concerns price, not safety. No survey of drivers and no traffic count appear anywhere in the passage.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `The intersection of Pike Road and Route 9 should be rebuilt as a roundabout. In the five years before the town of Avery replaced a similar four-way stop with a roundabout, that crossing saw 23 injury crashes; in the five years after, it saw 6. The reason is simple geometry. At a four-way stop, cars cross each other's paths at right angles, and a driver who runs the sign strikes another car in the side at full speed. In a roundabout every car curves the same way and slows to enter, so the collisions that do happen are slow and glancing. A traffic light would cost nearly as much and would not remove the right-angle crash.

Which finding, if true, would most weaken the evidence the author draws from Avery?`,
    options: [
      `Avery's roundabout cost more than the town had planned`,
      `Most crashes in Avery's roundabout were slow and glancing`,
      `Several other towns saw crashes fall after such a change`,
      `A bypass opened then and cut the crossing's traffic by 70%`,
    ],
    correctAnswer: 3,
    explanation: `The author credits the roundabout for the drop from 23 crashes to 6. If a bypass removed most of the traffic at the same time, fewer cars could explain the drop, and the evidence no longer shows that the roundabout made the crossing safer. Slow, glancing crashes and similar results in other towns both strengthen the argument. The cost of Avery's roundabout has no bearing on its crash record.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Students who want to remember what they study should sleep soon afterward, according to psychologist Lena Farrow. In her experiment, 60 volunteers memorized a list of 40 word pairs. Half learned the list at 9 in the evening and slept through the night; half learned it at 9 in the morning and stayed awake all day. Tested twelve hours later, the sleepers recalled an average of 31 pairs and the others 24. Farrow reasons that during sleep the brain replays new memories and fixes them in place, while a waking day fills the mind with new material that crowds the list out. Her advice is, in my view, the most useful any student will receive this year.

Which statement from the passage is an opinion rather than a fact?`,
    options: [
      `The volunteers memorized a list of 40 word pairs.`,
      `The advice is the most useful a student will receive.`,
      `The sleepers recalled an average of 31 word pairs.`,
      `Half of the volunteers learned the list at 9 a.m.`,
    ],
    correctAnswer: 1,
    explanation: `"Most useful" is a judgment, and the writer even marks it with "in my view." The size of the list, the sleepers' average and the morning group's schedule are all details of the experiment that could be checked in its records. Choosing one of them mistakes a reported measurement for a judgment.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Students who want to remember what they study should sleep soon afterward, according to psychologist Lena Farrow. In her experiment, 60 volunteers memorized a list of 40 word pairs. Half learned the list at 9 in the evening and slept through the night; half learned it at 9 in the morning and stayed awake all day. Tested twelve hours later, the sleepers recalled an average of 31 pairs and the others 24. Farrow reasons that during sleep the brain replays new memories and fixes them in place, while a waking day fills the mind with new material that crowds the list out. Her advice is, in my view, the most useful any student will receive this year.

Which finding, if true, would most strengthen Farrow's reasoning?`,
    options: [
      `Morning learners who then took a long nap recalled 30 pairs`,
      `Evening learners said they felt more alert during the test`,
      `Both groups rated the word pairs as equally hard to learn`,
      `Volunteers who stayed awake recalled 24 pairs on average`,
    ],
    correctAnswer: 0,
    explanation: `The two groups differed in two ways: whether they slept and what time of day they learned and were tested. If morning learners who napped also recalled about as much as the night sleepers, time of day is ruled out and sleep itself is left as the cause, which is Farrow's reasoning. Greater alertness in the evening group would offer a rival explanation and weaken it. Equal difficulty adds nothing about sleep, and the 24-pair average only repeats a result already given.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `The Orpheum Theater reopened on Friday after a restoration that took four years and cost 12 million dollars. Workers stripped six layers of paint from the lobby ceiling to uncover the original 1926 mural of the night sky, and they replaced all 1,400 seats. The result is the most beautiful room in the city. The new seats, however, are a mistake: they are wider than the old ones, and the theater now holds 300 fewer people than it did. A hall this fine deserves to be full, and ticket prices that have doubled will not help.

Which statement from the passage is a fact rather than an opinion?`,
    options: [
      `The new seats are a mistake.`,
      `The theater is the most beautiful room in the city.`,
      `The restoration took four years.`,
      `A hall this fine deserves to be full.`,
    ],
    correctAnswer: 2,
    explanation: `The length of the restoration can be checked against the dates the work began and ended. "A mistake," "most beautiful" and "deserves" are judgments that two people could dispute without any record settling the matter. Choosing one of them treats a confident opinion as a fact.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `The Orpheum Theater reopened on Friday after a restoration that took four years and cost 12 million dollars. Workers stripped six layers of paint from the lobby ceiling to uncover the original 1926 mural of the night sky, and they replaced all 1,400 seats. The result is the most beautiful room in the city. The new seats, however, are a mistake: they are wider than the old ones, and the theater now holds 300 fewer people than it did. A hall this fine deserves to be full, and ticket prices that have doubled will not help.

The reviewer's judgment that the new seats are "a mistake" is supported in the passage by which fact?`,
    options: [
      `The restoration cost 12 million dollars`,
      `Ticket prices have doubled since reopening`,
      `The hall is the most beautiful in the city`,
      `The theater holds 300 fewer people than before`,
    ],
    correctAnswer: 3,
    explanation: `The reviewer gives the reason right after the judgment: the seats are wider, "and the theater now holds 300 fewer people than it did." The cost of the restoration and the doubled ticket prices are facts, but they are not offered as reasons the seats are a mistake. "Most beautiful" is an opinion, not a fact.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `City forester Malik Odum argues that planting street trees is the cheapest way to cool a neighborhood in summer. Shade keeps pavement from absorbing heat, he says, and the more of a street the trees cover, the cooler its afternoon air. He also claims that shaded streets lead residents to use less electricity for air conditioning. Last July his staff measured four streets of similar width and traffic at 3 p.m. on the same day.

| Street | Share of street shaded by trees | Air temperature at 3 p.m. (°F) |
|---|---|---|
| Alder | 5% | 96 |
| Birch | 20% | 94 |
| Cedar | 45% | 90 |
| Dover | 70% | 87 |

According to the table, the air temperature on Cedar Street at 3 p.m. was:`,
    options: [
      `87°F`,
      `90°F`,
      `94°F`,
      `96°F`,
    ],
    correctAnswer: 1,
    explanation: `Go to the Cedar row and read across to the temperature column: 90. The values 87 and 94 belong to Dover and Birch, the rows on either side, and 96 is Alder's reading at the top of the column.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `City forester Malik Odum argues that planting street trees is the cheapest way to cool a neighborhood in summer. Shade keeps pavement from absorbing heat, he says, and the more of a street the trees cover, the cooler its afternoon air. He also claims that shaded streets lead residents to use less electricity for air conditioning. Last July his staff measured four streets of similar width and traffic at 3 p.m. on the same day.

| Street | Share of street shaded by trees | Air temperature at 3 p.m. (°F) |
|---|---|---|
| Alder | 5% | 96 |
| Birch | 20% | 94 |
| Cedar | 45% | 90 |
| Dover | 70% | 87 |

Which claim made by Odum is directly supported by the data in the table?`,
    options: [
      `Streets with more tree cover have cooler afternoon air`,
      `Shaded streets lead residents to use less electricity`,
      `Planting trees is the cheapest way to cool a street`,
      `Shade keeps pavement from absorbing the sun's heat`,
    ],
    correctAnswer: 0,
    explanation: `The table measures two things, shade and air temperature, and as shade rises from 5% to 70% the temperature falls from 96 to 87. That matches the claim about tree cover and cooler air. Electricity use, cost and pavement heat are claims in the passage, but no column records them, so the table says nothing about them.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `City forester Malik Odum argues that planting street trees is the cheapest way to cool a neighborhood in summer. Shade keeps pavement from absorbing heat, he says, and the more of a street the trees cover, the cooler its afternoon air. He also claims that shaded streets lead residents to use less electricity for air conditioning. Last July his staff measured four streets of similar width and traffic at 3 p.m. on the same day.

| Street | Share of street shaded by trees | Air temperature at 3 p.m. (°F) |
|---|---|---|
| Alder | 5% | 96 |
| Birch | 20% | 94 |
| Cedar | 45% | 90 |
| Dover | 70% | 87 |

Odum's staff most likely chose streets "of similar width and traffic" so that:`,
    options: [
      `each street would have the same number of trees`,
      `the readings could all be taken at 3 p.m.`,
      `differences in temperature could be credited to shade`,
      `residents on each street would use equal electricity`,
    ],
    correctAnswer: 2,
    explanation: `Odum's argument links shade to temperature. Width and traffic could also change how hot a street gets, so keeping them similar leaves shade as the difference that explains the readings. The streets plainly do not have equal tree cover, the time of day does not depend on street width, and the table never measures electricity.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Residents of Lake Senna have recorded the dates on which the lake freezes over and thaws each winter since 1950, and ecologist Priya Lund has used their notebooks to argue that the lake's winters are changing. "The ice now comes later and leaves sooner," she writes. Lund adds that the shorter ice season is harming the lake's trout, which need cold water.

A line graph accompanies the passage. Its x-axis shows the decade, from the 1950s to the 2010s; its y-axis shows the average number of days per year that the lake was covered with ice. The line stands at 112 days in the 1950s, 110 in the 1960s, 104 in the 1970s, 105 in the 1980s, 96 in the 1990s, 90 in the 2000s and 81 in the 2010s.

According to the graph, in which decade did the average number of ice-covered days rise compared with the decade before?`,
    options: [
      `The 1960s`,
      `The 1970s`,
      `The 1980s`,
      `The 2000s`,
    ],
    correctAnswer: 2,
    explanation: `Compare each decade with the one before it: the only increase is from 104 days in the 1970s to 105 in the 1980s. The 1960s (112 to 110), the 1970s (110 to 104) and the 2000s (96 to 90) all show a fall, so choosing one of them reads the comparison in the wrong direction.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Residents of Lake Senna have recorded the dates on which the lake freezes over and thaws each winter since 1950, and ecologist Priya Lund has used their notebooks to argue that the lake's winters are changing. "The ice now comes later and leaves sooner," she writes. Lund adds that the shorter ice season is harming the lake's trout, which need cold water.

A line graph accompanies the passage. Its x-axis shows the decade, from the 1950s to the 2010s; its y-axis shows the average number of days per year that the lake was covered with ice. The line stands at 112 days in the 1950s, 110 in the 1960s, 104 in the 1970s, 105 in the 1980s, 96 in the 1990s, 90 in the 2000s and 81 in the 2010s.

Which of the following statements is NOT something the graph alone can confirm?`,
    options: [
      `The lake had fewer ice-covered days in the 2010s than in the 1990s`,
      `The ice season shortened by about a month over the full record`,
      `The ice season was shorter in the 2000s than in the 1950s`,
      `The ice now forms later in the year than it did in the 1950s`,
    ],
    correctAnswer: 3,
    explanation: `The graph's y-axis is the number of days of ice cover, not the dates on which ice formed or melted. It shows the season shrinking from 112 days to 81, about a month, but it cannot show whether that loss came from later freezing, earlier thawing, or both; that detail comes from Lund's sentence in the passage. The other three statements can each be read directly from the plotted values.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  // ───────────────────────── Last-ten-questions items (Dec 2026): the hardest of the section ─────────────────────────
  {
    question: `${STREETLIGHT_PASSAGES}

How does the author of Passage B respond to the crime figures given in Passage A?`,
    options: [`B accepts them but says they show that people now avoid the streets.`, `B rejects them, arguing that many crimes were never reported.`, `B accepts them but says that the rise in crime came years later.`, `B rejects them, since the council counted only the first year.`],
    correctAnswer: 0,
    explanation: `B says "I concede the figures" and then explains them in another way: "a crime must first have a victim on the street," and the nurses and the bakers are no longer there. So the numbers are right, but they do not show that the dark is safe. B never claims that crimes went unreported, although the phrase "reported crime" may suggest it. A gives three years of figures, and B mentions no later rise.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `${STREETLIGHT_PASSAGES}

The author of Passage B mentions "a street that has been bricked up" in order to:`,
    options: [`propose that the council close the river path at night.`, `admit that streetlights never did much to prevent crime.`, `describe how dark the town looks after midnight.`, `show that little crime need not mean a safe street.`],
    correctAnswer: 3,
    explanation: `The bricked-up street is an extreme case: it has no crime because nobody can use it, so a low count cannot prove that a street is working well. That is B's answer to A's main evidence. B wants people to be able to use the path, so closing it is the reverse of the point. The comparison is about emptiness, not darkness, and B admits nothing about whether the lights prevented crime.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `${STREETLIGHT_PASSAGES}

Which of the following findings, if true, would most weaken the argument in Passage B?`,
    options: [`Reported crime also held steady in nearby towns that kept their lights on.`, `As many people walk in Corran after midnight now as did before 2016.`, `Most people in Corran say that they enjoy being able to see the stars.`, `The price of a taxi ride in Corran has gone up every year since 2016.`],
    correctAnswer: 1,
    explanation: `B's whole explanation is that crime stayed level because people left the streets. If just as many people still walk after midnight, that explanation fails, and A's reading of the figures stands. Steady crime in lighted towns says nothing about who is out walking in Corran. B already grants that the stars are pleasant, and higher taxi fares would strengthen the point about who pays.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 3,
  },
]

export const generateExitQuiz = makeLessonExitQuiz(EXIT_POOL, 'act-reading-paired-arguments-act')
