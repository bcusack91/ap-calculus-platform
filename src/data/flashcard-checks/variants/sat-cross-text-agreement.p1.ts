import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-cross-text-agreement`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`Agreement question ("both authors would most likely agree with which statement?"): what test do you run on each choice?`]: {
    kind: 'concept',
    more: [
      {
        question: r`**Text 1:** Ranger Ola Finch reports that beavers returned to Pine Creek in 2019 and that the ponds behind their dams now hold water all summer.

**Text 2:** Hydrologist Ken Abe measured Pine Creek's beaver ponds and found that they stay full through the dry months. He adds that the ponds have raised the water table under nearby fields.

Which statement fails the two-signature test because one text gives no basis for it?`,
        options: [r`The beaver ponds have raised the water table under nearby fields.`, r`The beaver ponds on Pine Creek hold water through the summer.`, r`Beavers have built dams and ponds along Pine Creek.`, r`Water stays in the creek's ponds even during the dry months.`],
        correctAnswer: 0,
        explanation: r`Only Abe mentions the water table; Finch's text gives no basis for a signature on it. Both texts say the ponds hold water through the dry season, in two wordings, and both treat the beaver dams on Pine Creek as a fact.`,
      },
      {
        question: r`**Text 1:** Critic Hal Dorn calls the new concert hall a triumph, praising both its sound and its glass exterior.

**Text 2:** Critic Yun Seo writes that the hall's sound is superb but that its glass exterior glares into neighbors' windows and should have been stone.

Which statement would get the signatures of both critics?`,
        options: [r`The hall's exterior is a success.`, r`The hall should be clad in stone.`, r`The hall's sound is excellent.`, r`The hall is a triumph in every way.`],
        correctAnswer: 2,
        explanation: r`Dorn praises the sound and Seo calls it superb, so both would sign a statement that the sound is excellent. Seo objects to the glass exterior, so she would not sign that it is a success or that the hall is a triumph in every way. Only Seo wants stone.`,
      },
    ],
  },
  [r`How strongly worded is the right answer to an agreement question, usually?`]: {
    kind: 'concept',
    more: [
      {
        question: r`**Text 1:** Dietitian Paul Cray holds that fiber supplements improve digestion for everyone who takes them.

**Text 2:** A trial found that the supplements improved digestion in about half of the participants and did nothing for the rest.

Which wording would both authors accept?`,
        options: [r`Fiber supplements improve digestion for all people.`, r`Fiber supplements improve digestion for some people.`, r`Fiber supplements improve digestion for most people.`, r`Fiber supplements improve digestion for few people.`],
        correctAnswer: 1,
        explanation: r`"Some" is the modest wording both can sign: Cray says everyone benefits, which includes some, and the trial found that about half did. "All" loses Text 2. About half is not "most," and Cray would not sign "few."`,
      },
      {
        question: r`**Text 1:** Tire maker Nordvik says that its winter tires shorten stopping distances on every winter road.

**Text 2:** Tests by engineer Isla Thorne confirmed shorter stops on snow and ice but found slightly longer stops on dry, cold pavement.

Based on the texts, both Nordvik and Thorne would most likely agree with which statement?`,
        options: [r`Winter tires shorten stops on every kind of winter road.`, r`Winter tires always lengthen stops on cold, dry pavement.`, r`Winter tires proved no better than others in any test.`, r`Winter tires have been found to shorten stops on snow.`],
        correctAnswer: 3,
        explanation: r`Nordvik claims shorter stops on every winter road, which includes snow, and Thorne confirmed shorter stops on snow, so the modest statement about snow gets both signatures. "Every kind of winter road" loses Thorne because of dry pavement. Nordvik would not sign either of the other two.`,
      },
    ],
  },
  [r`Two authors disagree. Where does their shared ground usually hide?`]: {
    kind: 'concept',
    more: [
      {
        question: r`**Text 1:** The town's only pool loses money every year, writes resident Carl Oduya, so the town should close it.

**Text 2:** The pool does run at a loss, resident Fay Lindgren replies. The answer is to raise fees for out-of-town swimmers, not to close it.

The shared ground between Oduya and Lindgren is of which kind?`,
        options: [r`A fix both favor, though they differ on the problem`, r`A background fact that only one of them accepts`, r`A problem both see, though they differ on the fix`, r`A reading of the evidence that neither one states`],
        correctAnswer: 2,
        explanation: r`Both writers say the pool loses money, so they see the same problem. They part over the fix: Oduya would close the pool and Lindgren would raise some fees. They do not favor one fix, and the loss is accepted by both, not by one.`,
      },
      {
        question: r`**Text 1:** Glass was costly in the 1500s, and historian Ivo Kranz argues that the large windows in merchants' houses were chiefly a display of wealth.

**Text 2:** Since glass cost so much in the 1500s, historian Mae Coll reasons, merchants would have bought it only for a practical gain: daylight for bookkeeping.

Based on the texts, both Kranz and Coll would most likely agree with which statement?`,
        options: [r`Large windows mainly showed wealth.`, r`Glass was expensive in the 1500s.`, r`Windows were bought for bookkeeping.`, r`Merchants in the 1500s avoided glass.`],
        correctAnswer: 1,
        explanation: r`Both historians start from the same background fact, that glass was costly, and then argue from it in opposite directions. Display of wealth is Kranz's reading alone and daylight for bookkeeping is Coll's alone. Both texts have merchants buying glass, not avoiding it.`,
      },
    ],
  },
  [r`What are the three agreement traps?`]: {
    kind: 'concept',
    more: [
      {
        question: r`**Text 1:** Teacher Abe Tovar finds that a short quiz at the start of class helps his students recall the last lesson.

**Text 2:** A review of forty studies reports that frequent low-stakes quizzes tend to improve students' recall.

The stem asks what both authors would agree with. The choice "Quizzes always improve recall for every student" is which trap?`,
        options: [r`Too strong: it turns "tend to" into "always"`, r`One author only: Text 2 says nothing on recall`, r`Neither author: no text mentions any quizzes`, r`No trap: it matches what both of the texts say`],
        correctAnswer: 0,
        explanation: r`Both texts support a mild point, that quizzes help recall, and the choice inflates it with "always" and "every student." The review says only "tend to." Both texts discuss quizzes and recall, so the choice is not a one-author or neither-author statement.`,
      },
      {
        question: r`**Text 1:** Ecologist Tam Ngo argues that city foxes thrive mainly because of the food waste left in bins.

**Text 2:** Biologist Cy Okafor agrees that bins feed city foxes, but he argues that railway banks, which give them safe dens, matter just as much.

Based on the texts, both Ngo and Okafor would most likely agree with which statement?`,
        options: [r`Food waste in bins is the only thing foxes need.`, r`Railway banks matter as much as bins do to foxes.`, r`City foxes are healthier than foxes in the country.`, r`Food waste in bins helps support foxes in cities.`],
        correctAnswer: 3,
        explanation: r`Ngo credits bins and Okafor "agrees that bins feed city foxes," so both sign the statement that bins help support them. "The only thing foxes need" is too strong for either. The railway banks are Okafor's point alone, and neither text compares city foxes with country foxes.`,
      },
    ],
  },
  [r`Difference question ("a difference in how the authors view X"): what is the two-column method?`]: {
    kind: 'concept',
    more: [
      {
        question: r`**Text 1:** The village's 1820 census lists only three shoemakers, which historian Ruth Engel takes as a sign that most villagers went barefoot.

**Text 2:** Historian Dov Arlen reads the same census differently. With so few shoemakers, he argues, the villagers must have bought their shoes in the market town nearby.

Which choice best describes a difference in how Engel and Arlen interpret the census's count of shoemakers?`,
        options: [r`Engel infers that villagers bought shoes elsewhere, while Arlen infers that few wore shoes.`, r`Engel doubts that the census count is accurate, while Arlen accepts the count as it stands.`, r`Engel infers that few villagers wore shoes, while Arlen infers that the village had no market.`, r`Engel infers that few villagers wore shoes, while Arlen infers that they bought shoes elsewhere.`],
        correctAnswer: 3,
        explanation: r`Both historians accept the count and read it in two ways: Engel as a sign of bare feet, Arlen as a sign of shoes bought elsewhere. Saying Engel infers shoes bought elsewhere and Arlen infers few wore shoes gives each the other's reading. Engel never doubts the count, and Arlen says nothing about the village lacking a market.`,
      },
      {
        question: r`**Text 1:** Farmer Ebba Holt plows her fields each fall, saying that turning the soil buries weed seeds.

**Text 2:** Farmer Jude Okon has stopped plowing, saying that undisturbed soil holds more water in dry years.

A student's two columns on plowing read: "Holt: ____. Okon: leaving soil alone saves water." Which phrase belongs in Holt's column?`,
        options: [r`Turning the soil buries weed seeds`, r`Turning the soil helps it hold water`, r`Leaving the soil alone stops weeds`, r`Plowing in the fall costs too much`],
        correctAnswer: 0,
        explanation: r`Holt's column must hold her own stated view of plowing: it buries weed seeds. Water is Okon's concern, not hers, and she favors turning the soil, not leaving it alone. The cost of plowing appears in neither text.`,
      },
    ],
  },
  [r`What are the four ways a difference choice goes wrong?`]: {
    kind: 'concept',
    more: [
      {
        question: r`**Text 1:** Economist Lia Fenn expects remote work to shrink demand for some downtown offices.

**Text 2:** Economist Ravi Menon doubts that the shrinkage will last, since many firms are calling their staff back.

The choice "Fenn says all downtown offices will empty, while Menon denies that remote work affects offices" goes wrong in which way?`,
        options: [r`It swaps the views: Fenn is given Menon's position and Menon is given hers.`, r`It exaggerates both views: "some" becomes "all" and "doubts" becomes "denies."`, r`It joins two true halves that concern different issues instead of one.`, r`It has one accurate half and one half on a topic that is in neither text.`],
        correctAnswer: 1,
        explanation: r`Fenn says "some" offices and Menon only "doubts" that the effect will last. The choice inflates these to "all" and "denies," so both halves are exaggerated. The views are not swapped, and neither half is accurate as written.`,
      },
      {
        question: r`**Text 1:** Gardener Kit Moyo waters in the morning so that the leaves dry before night.

**Text 2:** Gardener Ina Roos waters in the evening so that less water evaporates.

Which choice has one accurate half and one invented half?`,
        options: [r`Moyo waters in the evening, while Roos waters in the morning.`, r`Moyo waters in the morning, while Roos waters in the evening.`, r`Moyo waters in the morning, while Roos avoids watering altogether.`, r`Moyo never waters his plants, while Roos floods hers each day.`],
        correctAnswer: 2,
        explanation: r`"Moyo waters in the morning" is accurate, but Roos does water, in the evening, so "avoids watering altogether" is invented: one bad half. The evening-and-morning choice swaps the two gardeners. The morning-and-evening choice is accurate in both halves, and the choice in which Moyo never waters and Roos floods is false in both.`,
      },
    ],
  },
  [r`A difference choice has two true halves. How can it still be wrong?`]: {
    kind: 'concept',
    more: [
      {
        question: r`**Text 1:** Composer Nia Okoye, who has scored eleven films, writes on paper; a pencil, she says, slows her down enough to hear each line.

**Text 2:** Composer Lars Etting, who trained in Oslo, writes at a computer; instant playback, he says, catches mistakes early.

Which choice pairs two true statements that are not views of one issue?`,
        options: [r`Okoye values the slowness of paper, while Etting values quick playback.`, r`Okoye values quick playback, while Etting values the slowness of paper.`, r`Okoye has scored eleven films, while Etting trained as a composer in Oslo.`, r`Okoye refuses to use any computer, while Etting has never used paper.`],
        correctAnswer: 2,
        explanation: r`Both halves of the eleven-films choice are true, but one is about a career total and the other about training, so they are not views of one issue. The paper-and-playback choice is a real difference in view. Giving Okoye the quick playback swaps the composers, and "refuses to use any computer" is not supported by either text.`,
      },
      {
        question: r`**Text 1:** Coach Mia Dufour has her rowers train at dawn, when the lake is calm. Her crew won the regional title last year.

**Text 2:** Coach Stan Wolk trains his rowers in the afternoon, when they are rested. His boathouse was rebuilt in 2020.

For a question about how the coaches view training times, a student writes: "Dufour's crew won a title, while Wolk's boathouse was rebuilt." What would fix this choice?`,
        options: [r`Stating each coach's reason for the training time they choose`, r`Swapping the halves so each coach gets the other's detail`, r`Adding the year of the title so both halves include a date`, r`Softening both halves with "may" so neither is too strong`],
        correctAnswer: 0,
        explanation: r`Both halves are true, but neither is a view of training times, the issue the stem names. The fix is to put each coach's view of that issue in each half: calm water at dawn, rested rowers in the afternoon. Swapping, adding a date, or softening leaves the halves on different issues.`,
      },
    ],
  },
  [r`Stem: "Which part of Text 1's argument would the author of Text 2 most likely challenge?" What are the links of an argument, and which one usually breaks?`]: {
    kind: 'concept',
    more: [
      {
        question: r`**Text 1:** A cafe switched to paper straws, and its weekly trash fell by two bags. Owner Pat Greer infers that the straws caused the drop and recommends that every cafe switch.

**Text 2:** The cafe's waste hauler points out that the cafe also stopped selling bottled drinks that week, and the bottles had filled about two bags.

The hauler's evidence breaks which link in Greer's argument?`,
        options: [r`The observation that weekly trash fell by two bags`, r`The observation that the cafe changed to paper straws`, r`The recommendation that cafes stop selling bottles`, r`The inference that the straws caused the drop in trash`],
        correctAnswer: 3,
        explanation: r`The hauler accepts that trash fell by two bags and offers the bottles as the source, which breaks the inference that the straws did it. Neither observation is disputed. Greer recommends switching straws, not ending bottle sales, so a recommendation to stop selling bottles is not a link in the argument.`,
      },
      {
        question: r`**Text 1:** Sales rose 12 percent after a grocery store moved its bakery to the entrance. The manager concludes that the smell of bread draws shoppers in, and she plans to move the bakery forward in all forty stores.

**Text 2:** An analyst confirms the 12 percent rise but notes that a rival grocery two blocks away closed that same month.

Which link of the manager's argument does the analyst accept?`,
        options: [r`The inference that bread's smell drew shoppers`, r`The observation that sales rose 12 percent`, r`The plan to move bakeries in all forty stores`, r`The inference that a rival's closing cut sales`],
        correctAnswer: 1,
        explanation: r`The analyst "confirms" the rise, so the observation is accepted. The rival's closing gives another source for the added sales, which undercuts the inference about the smell of bread and, with it, the plan for forty stores. Nobody infers that the closing cut sales.`,
      },
    ],
  },
  [r`Too-strong trap: one choice says the author finds a claim false; another says the claim may not hold in every case. Which words in the text point to the limited version?`]: {
    kind: 'concept',
    more: [
      {
        question: r`**Text 1:** Trainer Jon Akers says that compression socks speed recovery after long runs.

**Text 2:** Physiologist Dee Moreno reports that the socks sped recovery only for runners over forty. Younger runners recovered at the same pace with or without them.

Which choice is the too-strong version of Moreno's response to Akers?`,
        options: [r`Compression socks may not help every runner recover.`, r`Compression socks do not speed anyone's recovery.`, r`Compression socks helped the older runners recover.`, r`Compression socks did not help the younger runners.`],
        correctAnswer: 1,
        explanation: r`Moreno limits the claim with "only for runners over forty." Saying the socks speed no one's recovery turns that limit into a denial, since the older runners did recover faster. The other three statements each match what she reports.`,
      },
      {
        question: r`**Text 1:** A guidebook says that the island's hot springs cure joint pain.

**Text 2:** Dr. Sana Iqbal writes that bathers often feel relief for a few hours, but she cautions that no trial has shown the springs to cure any joint condition.

Which choice gives Iqbal's position at its true strength?`,
        options: [r`The springs do nothing at all for people who have joint pain.`, r`The springs cure joint pain, as the bathers' reports make clear.`, r`The springs make joint pain worse a few hours after bathing.`, r`The springs may ease pain briefly, but a cure has not been shown.`],
        correctAnswer: 3,
        explanation: r`Iqbal grants a few hours of relief and "cautions" that no cure has been shown, so the limited statement matches her. "Do nothing at all" is too strong, because she reports relief. She does not accept the cure, and she never says the springs make pain worse.`,
      },
    ],
  },
  [r`Full-agreement trap: what does it skip, and how do you catch it?`]: {
    kind: 'concept',
    more: [
      {
        question: r`**Text 1:** Mayor Dana Okpara says that the new tram line has revived Mill Street.

**Text 2:** Shops near the tram stops are indeed busier, writes reporter Leo Hask, but shops in the long gaps between stops have lost customers.

A full-agreement choice would leave out which part of Text 2?`,
        options: [r`Shops between the stops have lost customers`, r`Shops near the tram stops are indeed busier`, r`The new tram line has revived Mill Street`, r`Hask is a reporter who writes about the shops`],
        correctAnswer: 0,
        explanation: r`The full-agreement trap stops before the turn word. Here the turn is "but," and what follows it is that shops between the stops have lost customers. The busier shops near the stops are the part where Hask agrees, and the revival of Mill Street is the mayor's claim in Text 1.`,
      },
      {
        question: r`**Text 1:** Veterinarian Carla Nyman tells owners that indoor cats live longer than outdoor cats.

**Text 2:** Veterinarian Hugo Teller agrees that indoor cats avoid cars and fights and so live longer. He cautions that without daily play they often become overweight.

For the stem "How would Teller most likely respond to Nyman's advice?", which choice is the full-agreement trap?`,
        options: [r`By saying that indoor cats live longer but still need daily play`, r`By saying that outdoor cats outlive the cats that stay indoors`, r`By saying that keeping a cat indoors is simply better for the cat`, r`By saying that owners should be fined if they let their cats out`],
        correctAnswer: 2,
        explanation: r`"Simply better" has Teller agree and skips his caution about weight, so it is the full-agreement trap. The choice with "but still need daily play" keeps the caution and is the accurate response. The other two reverse his view or add a penalty he never mentions.`,
      },
    ],
  },
  [r`Invented-recommendation trap: what is it, and what do you look for?`]: {
    kind: 'concept',
    more: [
      {
        question: r`**Text 1:** Columnist Ward Finley says that self-checkout lanes save shoppers time.

**Text 2:** Timing 500 shoppers, analyst Noor Salim found that self-checkout was faster for baskets of under ten items and slower for full carts.

Which choice adds a recommendation that neither text makes?`,
        options: [r`Self-checkout was slower for those with full carts.`, r`Self-checkout saved time for those with few items.`, r`Self-checkout does not save time for all shoppers.`, r`Stores should limit self-checkout to ten items.`],
        correctAnswer: 3,
        explanation: r`Salim only reports timings; neither text says what stores "should" do, so the ten-item limit is invented. The other three statements restate or follow directly from her finding that self-checkout was faster for small baskets and slower for full carts.`,
      },
      {
        question: r`**Text 1:** Dentist Ora Lindh says that flossing every night prevents gum disease.

**Text 2:** Hygienist Pete Marwick agrees, and he writes that patients who find floss awkward should use small interdental brushes, which clean just as well.

Which choice is supported because Text 2 itself makes the recommendation?`,
        options: [r`Marwick would advise patients to give up on flossing altogether.`, r`Marwick would advise dentists to stop recommending floss to anyone.`, r`Marwick would advise brushes for patients who find floss awkward.`, r`Marwick would advise schools to teach flossing to every child.`],
        correctAnswer: 2,
        explanation: r`A recommendation in a choice is fine when the text contains it: Marwick writes that patients who find floss awkward "should use" interdental brushes. He agrees with nightly flossing, so he would not tell anyone to give it up. Dentists' advice and schools appear nowhere in the texts.`,
      },
    ],
  },
  [r`True-but-not-responsive trap: what is it, and what question catches it?`]: {
    kind: 'concept',
    more: [
      {
        question: r`**Text 1:** Farmer Nils Oakes claims that playing the radio in his barn makes his cows give more milk.

**Text 2:** Over six months, researcher Ada Wren alternated weeks with and without radio in twelve barns and measured no change in milk output.

For the stem "How would Wren most likely respond to Oakes's claim?", why is the choice "By pointing out that her study ran for six months in twelve barns" wrong?`,
        options: [r`It is false, since her study ran for a much shorter time.`, r`It is true but does not say what she found about the claim.`, r`It is too strong, since she denies less than it states.`, r`It adds a recommendation that her text does not make.`],
        correctAnswer: 1,
        explanation: r`The six months and twelve barns are accurate details, so the choice is not false. It fails because it is not a response: it leaves out her finding of no change in milk. It denies nothing and recommends nothing, so the other labels do not fit.`,
      },
      {
        question: r`**Text 1:** Historian Cal Reuter argues that the village mill was abandoned after a flood in 1742.

**Text 2:** Archivist Sunniva Dahl found the mill's account book, kept in a tin box, with entries for grain ground in every month through 1760.

Which statement responds to Reuter's claim instead of only stating something true?`,
        options: [r`The mill was still grinding grain years after 1742.`, r`The mill's account book was kept in a tin box.`, r`The account book was found by an archivist.`, r`The account book records amounts of grain.`],
        correctAnswer: 0,
        explanation: r`Reuter's claim is that the mill was abandoned after 1742, and entries through 1760 answer it: the mill was still working. The tin box, the archivist, and the fact that the book records grain are all true, but none of them says anything about when the mill stopped.`,
      },
    ],
  },
  [r`Traps of aim: what do "wrong direction," "swapped authors," and "wrong point of contact" each do?`]: {
    kind: 'concept',
    more: [
      {
        question: r`**Text 1:** Principal Amos Reid wants to ban phones in class, saying that they distract students.

**Text 2:** Teacher Bea Soto opposes a ban, saying that phones let her students look up sources during lessons.

For the stem "How would Soto most likely respond to Reid's plan?", the choice "By saying that phones distract students in class" is which trap?`,
        options: [r`Wrong direction: it gives Reid's own view back`, r`Wrong point of contact: it answers a side detail`, r`Too strong: it turns her doubt into a denial`, r`Invented plan: it adds a policy she never states`],
        correctAnswer: 0,
        explanation: r`Soto is the one responding, and "phones distract students" is the view of Reid, the person she is responding to. That is the wrong direction. The choice is about the main issue, not a side detail, and it neither strengthens her view nor adds a policy.`,
      },
      {
        question: r`**Text 1:** Geologist Hana Brooks dates the cave floor to 9,000 years ago, using charcoal from an old hearth.

**Text 2:** Geologist Emil Vasko dates the same floor to 12,000 years ago, using pollen sealed in the clay.

Which statement swaps the authors?`,
        options: [r`Brooks relies on charcoal, and Vasko relies on pollen.`, r`Brooks relies on pollen, and Vasko relies on charcoal.`, r`Brooks gives 9,000 years, and Vasko gives 12,000 years.`, r`Brooks and Vasko both set out to date the cave's floor.`],
        correctAnswer: 1,
        explanation: r`Brooks uses charcoal and Vasko uses pollen, so the statement that gives Brooks the pollen and Vasko the charcoal hands each geologist the other's method. The other three statements match the texts as written, which is why each claim must be checked against its own text.`,
      },
    ],
  },
}
