/**
 * Exit Quiz — SAT Cross-Text Connections (lesson-built)
 * 38 digital-SAT-format items written from the 7-part lesson, tagged by
 * difficulty and by the lesson part that teaches them (see ./sat-craft-pool.ts).
 */
import { makeSatCraftExitQuiz, type SatCraftExitItem } from './sat-craft-pool'

export const EXIT_POOL: SatCraftExitItem[] = [
  // ── Part 1 — Meet the Paired Texts ──
  {
    question: `Text 1\nWhen astronomers discovered Pluto in 1930, they classified it as the ninth planet. Astronomer Gail Porter argues that it should still be called a planet: it is round, it orbits the Sun, and generations of students learned it as one.\n\nText 2\nAstronomer Kenji Mori points out that since the 1990s, astronomers have found many icy bodies beyond Neptune, some nearly as large as Pluto. If Pluto is a planet, Mori argues, then dozens of these objects must be planets too. It is more sensible, he concludes, to group Pluto with them as a dwarf planet.\n\nBased on the texts, how would Mori most likely respond to Porter's argument?`,
    options: [
      `By agreeing that astronomers should still classify Pluto as the ninth planet`,
      `By questioning whether Pluto actually orbits the Sun the way other planets do`,
      `By arguing that her reasoning would make many similar objects planets too`,
      `By claiming that students no longer learn about Pluto or similar objects in school`,
    ],
    correctAnswer: 2,
    explanation: `Porter says Pluto is a planet because it is round and orbits the Sun; Mori replies that the same reasoning would make "dozens of these objects" planets too. Mori favors calling Pluto a dwarf planet, so he does not agree with Porter. Neither text questions Pluto's orbit or says anything about what students learn today.`,
    difficulty: 'easy',
    part: 1,
  },
  {
    question: `Text 1\nRoman harbor walls built of concrete two thousand years ago still stand in seawater that cracks many modern concrete structures within decades. Materials scientist Lia Romano attributes this durability to volcanic ash in the Roman mix, which reacts with seawater to form new minerals that strengthen the concrete over time.\n\nText 2\nEngineer Victor Nash agrees that Roman marine concrete is remarkably durable, but he cautions against copying it directly. The Roman mix hardened slowly, taking months or years to reach full strength, and modern builders usually cannot wait that long. Nash suggests studying the Roman recipe to design faster-setting materials with similar properties.\n\nBased on the texts, both Romano and Nash would most likely agree with which statement?`,
    options: [
      `Concrete made by the Romans for harbor walls has proved unusually durable.`,
      `Modern builders should copy the Roman recipe for harbor walls without any changes.`,
      `Volcanic ash makes concrete less durable when it is exposed to seawater.`,
      `Roman concrete hardened faster than most modern concrete does today.`,
    ],
    correctAnswer: 0,
    explanation: `Romano explains why Roman harbor walls "still stand," and Nash "agrees that Roman marine concrete is remarkably durable," so both accept its durability. Nash cautions against copying the recipe directly, and he says Roman concrete hardened slowly. Romano says the volcanic ash strengthens the concrete rather than weakening it.`,
    difficulty: 'easy',
    part: 1,
  },
  {
    question: `Text 1\nHorses first evolved in North America and lived there for millions of years before disappearing from the continent roughly ten thousand years ago. Biologist Ana Ruiz argues that the wild horses roaming the American West today, descended from horses brought by Spanish colonists, should therefore be treated as a native species that has returned home.\n\nText 2\nRange ecologist Bill Carver points out that the grasslands of the West changed greatly over those ten thousand years. The plants and animals living there today developed without horses, he argues, so the modern herds behave like an introduced species, overgrazing grasses that native animals such as pronghorn depend on.\n\nWhich choice best describes a difference in how Ruiz and Carver view the wild horses of the American West?`,
    options: [
      `Ruiz sees them as a threat to native animals such as pronghorn, while Carver sees them as essential to the grasslands.`,
      `Ruiz believes they returned ten thousand years ago, while Carver believes Spanish colonists introduced them.`,
      `Ruiz thinks the species should be removed from the West, while Carver thinks its numbers should grow.`,
      `Ruiz regards them as a returning native species, while Carver regards them as introduced.`,
    ],
    correctAnswer: 3,
    explanation: `Ruiz says the horses "should therefore be treated as a native species that has returned home," while Carver says they "behave like an introduced species." The pronghorn choice and the removal choice both swap the authors' positions. Both texts agree that today's horses descend from Spanish horses; Ruiz never says they arrived ten thousand years ago.`,
    difficulty: 'easy',
    part: 1,
  },
  {
    question: `Text 1\nBiologist Rosa Lindqvist placed a mirror in tanks of cleaner fish and marked each fish with a small colored spot visible only in its reflection. Many fish scraped at the spot after viewing themselves. Lindqvist concludes that the fish recognize their own reflections, an ability once thought limited to a few mammals and birds.\n\nText 2\nAnimal behaviorist Theo Banks notes that cleaner fish spend their lives removing parasites from other fish, so a spot that resembles a parasite may simply trigger scraping. He argues that Lindqvist's results, while intriguing, do not show that the fish understand that the reflection is themselves.\n\nBased on the texts, how would Banks most likely respond to Lindqvist's conclusion?`,
    options: [
      `By agreeing that the fish clearly recognize their own reflections`,
      `By offering another explanation for why the fish scraped at the spot`,
      `By questioning whether the fish scraped at the spot after looking into the mirror`,
      `By arguing that mammals and birds cannot recognize their own reflections`,
    ],
    correctAnswer: 1,
    explanation: `Banks suggests that the parasite-like spot "may simply trigger scraping," an alternative explanation for the behavior Lindqvist observed. He says her results "do not show" self-recognition, so he does not agree. He never doubts that the fish scraped at the spot after viewing the mirror, and neither text denies that some mammals and birds recognize themselves.`,
    difficulty: 'easy',
    part: 1,
  },
  {
    question: `Text 1\nHydroelectric dams generate electricity without burning fuel. Engineer Priya Nair argues that building more of them is one of the best ways to cut the greenhouse gas emissions produced by power plants.\n\nText 2\nEcologist Sam Okoro agrees that dams produce electricity without burning fuel. But he notes that reservoirs in warm regions can flood large forests, and as the drowned plants rot, they release methane, a powerful greenhouse gas. In such places, he argues, a dam's climate benefits may be much smaller than they first appear.\n\nBased on the texts, how would Okoro most likely respond to Nair's argument?`,
    options: [
      `By noting that some dams emit a greenhouse gas that cuts their benefits`,
      `By claiming that every dam releases more greenhouse gas than a fuel-burning power plant`,
      `By agreeing that dams deliver the same climate benefits wherever they are built`,
      `By arguing that dams in warm regions often cannot generate enough electricity`,
    ],
    correctAnswer: 0,
    explanation: `Okoro accepts that dams burn no fuel but adds that some reservoirs release methane, so a dam's climate benefits "may be much smaller than they first appear." He limits this to warm regions with flooded forests, so the "every dam" claim is too strong, and the methane point rules out agreeing that dams deliver the same benefits everywhere. He never says dams fail to generate electricity.`,
    difficulty: 'easy',
    part: 1,
  },
  {
    question: `Text 1\nWhen sound films arrived in the late 1920s, many critics mourned the end of silent cinema. Film historian Ruth Abara argues that the critics were right to mourn: silent directors had developed a rich visual language of gesture and camera movement, and early sound films, with their bulky microphones and stationary cameras, abandoned much of it.\n\nText 2\nFilm historian Leo Marchetti grants that the first sound films were often stiff. But he argues that the setback was brief. Within a few years, directors had learned to move their cameras again and to use sound itself, such as offscreen voices and music, to tell stories in ways silent films never could.\n\nWhich choice best describes a difference in how Abara and Marchetti view the arrival of sound in film?`,
    options: [
      `Abara thinks early sound films were stiff, while Marchetti thinks they moved their cameras freely.`,
      `Abara believes silent films lacked a visual language, while Marchetti believes they had a rich one.`,
      `Abara stresses what filmmaking lost, while Marchetti stresses the new storytelling methods it soon gained.`,
      `Abara blames the critics of the late 1920s for the decline, while Marchetti praises the judgment of those critics.`,
    ],
    correctAnswer: 2,
    explanation: `Abara focuses on the visual language that early sound films "abandoned," while Marchetti calls the setback "brief" and points to new storytelling uses of sound. Marchetti grants that the first sound films were stiff, so the cameras-moved-freely choice misstates his view. Abara praises silent films' visual language, and she says the critics were right, not blameworthy.`,
    difficulty: 'medium',
    part: 1,
  },

  // ── Part 2 — Mapping Each Author's Position ──
  {
    question: `Text 1\nToxicologist Dana Ivers detected tiny plastic particles in blood samples from 17 of 22 volunteers. She argues that the particles are likely harming human health and that governments should restrict single-use plastics immediately.\n\nText 2\nPhysician Omar Sule calls the detection of plastic in human blood an important and well-documented finding. But he notes that no study has yet shown what, if anything, these particles do inside the body. Restrictions on plastics may be justified for other reasons, he writes, yet the claim that the particles harm health still needs evidence.\n\nBased on the texts, how would Sule most likely respond to Ivers's argument?`,
    options: [
      `By disputing her finding that plastic particles were present in the blood samples`,
      `By accepting her finding but questioning her claim about the particles' effects`,
      `By agreeing with her claim that the particles have been shown to damage health`,
      `By arguing that single-use plastics should never be restricted by governments`,
    ],
    correctAnswer: 1,
    explanation: `Sule calls the blood finding "well-documented" but says the claim that the particles harm health "still needs evidence," so he accepts her data and questions her interpretation. He does not dispute the detection, and he says no study has shown harm. He allows that restrictions "may be justified," so he does not oppose them outright.`,
    difficulty: 'easy',
    part: 2,
  },
  {
    question: `Text 1\nNorse sagas written down centuries after the events describe voyages, around the year 1000, to a land west of Greenland called Vinland. For many years, historians treated these accounts as legend. Archaeologist Helga Strand argues that the remains of Norse buildings at L'Anse aux Meadows in Newfoundland show that the sagas' core claim, that Norse sailors reached North America, is true.\n\nText 2\nHistorian Paul Ostby agrees that the site proves Norse sailors reached North America. But he doubts that it confirms the sagas' details, such as the wild grapes that supposedly gave Vinland its name, because the site lies too far north for wild grapes to grow.\n\nBased on the texts, how would Ostby most likely respond to Strand's argument?`,
    options: [
      `By doubting that Norse sailors ever reached North America at all`,
      `By arguing that the site's buildings were made by later settlers rather than by Norse sailors`,
      `By claiming that the site confirms the sagas are accurate in every detail`,
      `By accepting the sagas' central claim but doubting that the site confirms their details`,
    ],
    correctAnswer: 3,
    explanation: `Ostby "agrees that the site proves Norse sailors reached North America," which is Strand's point, but doubts the site confirms details like the wild grapes. He accepts the Norse arrival, so doubting that Norse sailors reached North America and crediting later settlers both contradict him. His doubt about the grapes rules out accuracy "in every detail."`,
    difficulty: 'easy',
    part: 2,
  },
  {
    question: `Text 1\nWhen Belmont College stopped requiring standardized test scores from applicants, the number of applications it received rose by 30 percent. Admissions dean Rita Okonjo says the increase shows that the requirement had been discouraging many qualified students from applying.\n\nText 2\nEconomist Glen Patel notes that during the same years, dozens of colleges dropped their test requirements, and many began accepting a single online application form, making it easier than ever for students to apply to more schools. Patel argues that Belmont's increase may reflect these broader trends rather than the removal of its own requirement.\n\nBased on the texts, how would Patel most likely respond to Okonjo's claim?`,
    options: [
      `By questioning whether the number of applications to Belmont actually increased`,
      `By agreeing that Belmont's test requirement had discouraged many qualified students`,
      `By suggesting that the increase may have causes other than the policy change she credits`,
      `By arguing that colleges should probably start requiring test scores again`,
    ],
    correctAnswer: 2,
    explanation: `Patel accepts the 30 percent rise but argues it "may reflect these broader trends," offering other causes for the increase Okonjo attributes to Belmont's policy. He never doubts that applications rose, so the hinge is her interpretation, not her data. His alternative explanation is not agreement, and Text 2 makes no recommendation about test requirements.`,
    difficulty: 'medium',
    part: 2,
  },
  {
    question: `Text 1\nBiologist Mira Castell placed migrating robins in a round cage lined with paper that recorded their scratch marks. When she reversed the magnetic field around the cage, the birds reversed the direction of their hopping. Castell concludes that robins use Earth's magnetic field to choose their direction of migration.\n\nText 2\nOrnithologist Felipe Arcos does not doubt that robins can sense magnetic fields. But he notes that birds in a small covered cage can see neither the stars nor the setting sun, cues that other studies show migrating birds also use. Caged birds, he argues, may rely on magnetism only because nothing else is available to them.\n\nBased on the texts, how would Arcos most likely respond to Castell's conclusion?`,
    options: [
      `By arguing that her setup may overstate the robins' reliance on magnetism`,
      `By rejecting the idea that robins can detect magnetic fields under any conditions at all`,
      `By agreeing that robins rely on the magnetic field alone whenever they migrate`,
      `By suggesting that robins may navigate by smell rather than by magnetism or sight`,
    ],
    correctAnswer: 0,
    explanation: `Arcos accepts that robins sense magnetism but points out that the caged birds could not see stars or the sun, so the cage "may" make magnetism look more important than it is in the wild. He says he "does not doubt" their magnetic sense, so he does not reject it, and his mention of other cues rules out magnetism alone. Neither text mentions smell.`,
    difficulty: 'medium',
    part: 2,
  },
  {
    question: `Text 1\nLionfish, native to the Pacific and Indian Oceans, have spread through the Caribbean, where they devour young reef fish. Marine biologist Carla Mendes reports that Caribbean lionfish populations have exploded in recent decades, and she recommends that Caribbean nations encourage fishing for lionfish and promote them as food.\n\nText 2\nFisheries scientist Ian Doyle agrees that lionfish threaten Caribbean reefs. But he points out that lionfish also live far deeper than divers and most fishers can reach, so deep populations would keep replenishing shallow reefs. Fishing, he argues, can protect particular reefs but cannot by itself end the invasion.\n\nBased on the texts, how would Doyle most likely respond to Mendes's recommendation?`,
    options: [
      `By disputing her report that lionfish harm young reef fish on Caribbean reefs`,
      `By arguing that promoting lionfish as food would help the fish spread even further`,
      `By claiming that fishing will soon end the lionfish invasion across the Caribbean`,
      `By endorsing it as useful for some reefs but doubting it can end the invasion alone`,
    ],
    correctAnswer: 3,
    explanation: `Doyle says fishing "can protect particular reefs but cannot by itself end the invasion," a limit on the scope of Mendes's recommendation rather than a rejection of it. He agrees that lionfish threaten reefs, so he does not dispute her report. Text 2 never links eating lionfish to their spread, and Doyle's point about deep populations contradicts the claim that fishing will soon end the invasion.`,
    difficulty: 'medium',
    part: 2,
  },

  // ── Part 3 — How Would Text 2 Respond to Text 1? ──
  {
    question: `Text 1\nFor centuries, popular accounts claimed that the pyramids of Giza were built by enslaved people. Archaeologist Nadia Farouk argues that excavations near the pyramids tell a different story: they have uncovered a town where workers lived, ate bread and beef supplied by the state, and received medical care for broken bones.\n\nText 2\nHistorian Karl Weiss agrees that the Giza workers were not slaves in the sense the old accounts imagined. Yet he cautions that many laborers were likely required to work on the pyramids for a period as a duty owed to the state, so their labor was not entirely voluntary either.\n\nBased on the texts, how would Weiss most likely respond to Farouk's argument?`,
    options: [
      `By insisting that the pyramids were built by slave labor, just as the old accounts claimed`,
      `By accepting that they were not slaves but noting their labor was not fully voluntary`,
      `By questioning whether workers actually lived in the town found near the pyramids at Giza`,
      `By agreeing that the workers were voluntary laborers who freely chose to build the pyramids`,
    ],
    correctAnswer: 1,
    explanation: `Weiss "agrees that the Giza workers were not slaves" but adds that their labor was "not entirely voluntary," a qualification of Farouk's argument. His agreement rules out the insistence on slavery, and his point about required labor rules out the chose-freely choice. He never questions the excavated town.`,
    difficulty: 'easy',
    part: 3,
  },
  {
    question: `Text 1\nTeacher Monica Ferris argues that graphic novels belong in middle school English classes. Students who read little on their own, she reports, eagerly read graphic novels, and the books' combination of images and text can build the habit of reading.\n\nText 2\nLiteracy researcher David Kwan welcomes graphic novels as a way to engage reluctant readers. He cautions, though, that students also need regular practice with long passages of text without pictures, since most of what they will read in high school and college is written that way.\n\nBased on the texts, how would Kwan most likely respond to Ferris's argument?`,
    options: [
      `By arguing that graphic novels discourage students from reading long passages in other books`,
      `By claiming that reluctant readers need more practice before reading graphic novels`,
      `By supporting graphic novels but adding that students also need practice with text-only passages`,
      `By agreeing that graphic novels alone can prepare students for the reading they will do in college`,
    ],
    correctAnswer: 2,
    explanation: `Kwan "welcomes graphic novels" for reluctant readers, as Ferris does, but adds that students need "long passages of text without pictures." He never says graphic novels discourage other reading, and he accepts that they engage reluctant readers. His caution rules out the claim that graphic novels alone are enough.`,
    difficulty: 'easy',
    part: 3,
  },
  {
    question: `Text 1\nAlong parts of the Pacific coast, kelp forests have thrived where sea otters returned after the fur trade nearly wiped them out. Ecologist June Takahashi argues that otters protect kelp by eating sea urchins, which otherwise graze kelp down to bare rock, and she recommends reintroducing otters wherever kelp is declining.\n\nText 2\nMarine ecologist Rafael Sousa found that in parts of southern California, kelp has declined mainly because of marine heat waves, which weaken kelp directly. Where warm water is the main problem, he argues, adding otters would help little, though otters remain valuable where urchins are the chief threat to kelp.\n\nBased on the texts, how would Sousa most likely respond to Takahashi's recommendation?`,
    options: [
      `By limiting it to places where urchins are the main threat to kelp`,
      `By rejecting the claim that sea otters protect kelp by eating the sea urchins that graze it`,
      `By agreeing that adding otters would remove the main threat to kelp wherever it is declining`,
      `By suggesting that otters themselves are a main cause of kelp decline in California`,
    ],
    correctAnswer: 0,
    explanation: `Sousa says otters "remain valuable where urchins are the chief threat" but would "help little" where heat waves are the cause, so he narrows the recommendation's scope. He accepts the otter-urchin link, so he does not reject it. Agreeing that otters help "wherever" kelp declines ignores his heat-wave finding, and he never blames otters for the decline.`,
    difficulty: 'medium',
    part: 3,
  },
  {
    question: `Text 1\nEnvironmental scientist Laura Chen calculates that producing a plant-based burger releases far less greenhouse gas than producing a beef burger. Some critics object that plant-based burgers are highly processed, but Chen counters that processing accounts for only a small share of a food's emissions; what matters most is whether the food came from an animal.\n\nText 2\nNutritionist Brian Ellis argues that plant-based burgers are a poor choice for shoppers seeking an environmentally friendly diet, because the burgers are made in factories through many processing steps. Such shoppers, he says, would do better to choose whole foods such as beans and lentils.\n\nBased on the texts, how would Chen most likely respond to Ellis's argument?`,
    options: [
      `By agreeing that heavy processing makes plant-based burgers worse for the climate than beef`,
      `By arguing that beans and lentils produce more greenhouse gas emissions than beef does`,
      `By questioning whether plant-based burgers are actually made in factories`,
      `By pointing out that processing adds relatively little to a food's greenhouse gas emissions`,
    ],
    correctAnswer: 3,
    explanation: `Here Text 1 is the one responding. It already answers critics who object to processing: Chen says processing "accounts for only a small share of a food's emissions," which undercuts Ellis's environmental reason for avoiding plant-based burgers. She says plant-based burgers emit far less than beef, so she would not agree they are worse. Neither text compares beans with beef or doubts that the burgers are made in factories.`,
    difficulty: 'medium',
    part: 3,
  },
  {
    question: `Text 1\nSelf-driving test cars operated by the company Veltra have been involved in fewer crashes per mile than the average human driver. Transportation analyst Gwen Hart argues that these results show self-driving cars are already safer than human drivers and should be allowed on all public roads.\n\nText 2\nSafety engineer Ahmed Barzani notes that Veltra's cars have been tested mainly on dry, well-mapped suburban streets in sunny weather, conditions in which human drivers also rarely crash. The cars' record, he argues, says little about how they would perform in snow, heavy traffic, or unfamiliar areas.\n\nBased on the texts, how would Barzani most likely respond to Hart's argument?`,
    options: [
      `By questioning whether Veltra accurately reported the number of crashes its cars had`,
      `By arguing that the test conditions were too narrow to justify her sweeping conclusion about roads`,
      `By claiming that self-driving cars crash more often than human drivers in all conditions`,
      `By agreeing that the cars' crash record justifies allowing them on all public roads`,
    ],
    correctAnswer: 1,
    explanation: `Barzani says the cars were tested "mainly on dry, well-mapped suburban streets," so their record "says little" about harder conditions; the limited test conditions cannot support Hart's claim about all roads. He never doubts the crash counts. He says the record tells us little, not that the cars do worse everywhere, and his doubts rule out agreement.`,
    difficulty: 'medium',
    part: 3,
  },
  {
    question: `Text 1\nEconomic historian Irene Volk argues that the potato, brought to Europe from the Americas, fueled Europe's population growth in the eighteenth and nineteenth centuries. Volk acknowledges that other changes, such as improved sanitation, also mattered. But she notes that among regions with similar sanitation, population grew fastest in those whose soil and climate suited the potato.\n\nText 2\nHistorian Martin Kessler doubts the potato's importance. He observes that during the same period, Europe's death rates fell as cities improved sanitation and as smallpox inoculation spread, and he argues that these public health measures, not any single crop, explain why Europe's population grew.\n\nBased on the texts, how would Volk most likely respond to Kessler's argument?`,
    options: [
      `By denying that improved sanitation had any effect on Europe's population growth`,
      `By agreeing that public health measures alone explain why Europe's population grew`,
      `By noting that potato-friendly regions grew fastest even when sanitation was comparable`,
      `By arguing that inoculation spread fastest in regions where potatoes were grown`,
    ],
    correctAnswer: 2,
    explanation: `Volk's comparison of regions "with similar sanitation" answers Kessler directly, since public health cannot explain why potato-friendly regions still grew fastest. She "acknowledges" that sanitation mattered, so denying any effect is too strong, and her potato argument rules out agreeing that public health alone explains the growth. Neither text links inoculation to potato regions.`,
    difficulty: 'hard',
    part: 3,
  },

  // ── Part 4 — Agreement Questions ──
  {
    question: `Text 1\nThe deep seafloor holds potato-sized nodules rich in cobalt and nickel, metals used in batteries. Geologist Frank Adler argues that mining the nodules could supply metals for electric vehicles while sparing the forests and communities harmed by mining on land.\n\nText 2\nDeep-sea biologist Sofia Marin does not dispute that the nodules hold valuable metals. But she notes that the nodules form over millions of years and provide the only hard surface on which many seafloor animals, such as certain sponges, can live. Removing them, she argues, would destroy habitats that could take millions of years to recover.\n\nBased on the texts, both Adler and Marin would most likely agree with which statement?`,
    options: [
      `The seafloor nodules contain metals that are useful to industry.`,
      `Mining the nodules would do less environmental harm than mining on land.`,
      `New nodules would form within a few years after mining ended.`,
      `Seafloor animals would quickly move to other surfaces if the metal-rich nodules were removed.`,
    ],
    correctAnswer: 0,
    explanation: `Adler wants the nodules for their cobalt and nickel, and Marin "does not dispute that the nodules hold valuable metals," so both accept that the metals are useful. The less-harm claim is Adler's alone; Marin warns of destroyed habitats. Marin says nodules form over millions of years and that many animals can live only on them, so she rejects the other two statements.`,
    difficulty: 'easy',
    part: 4,
  },
  {
    question: `Text 1\nLiterary historian Grace Ober argues that publishing novels in weekly installments, a common practice in nineteenth-century magazines, shaped how the novels were written. Writers ended each installment with suspense so that readers would buy the next issue, which is why many such novels contain so many cliffhangers.\n\nText 2\nLiterary historian Ken Walsh agrees that installment publication influenced nineteenth-century fiction, but he emphasizes a different effect. Because readers waited a week between installments, writers frequently repeated characters' names and summarized earlier events, helping readers keep track of long, crowded plots.\n\nBased on the texts, both Ober and Walsh would most likely agree with which statement?`,
    options: [
      `Cliffhangers were the most important result of publishing novels in installments.`,
      `Publishing novels in installments affected how those novels were composed.`,
      `Nineteenth-century readers rarely bought the next issue of a magazine.`,
      `Writers who published in installments avoided repeating earlier events.`,
    ],
    correctAnswer: 1,
    explanation: `Ober says installment publishing "shaped how the novels were written," and Walsh "agrees that installment publication influenced nineteenth-century fiction," so both accept the general influence. Walsh emphasizes "a different effect," so he would not call cliffhangers the most important one. Ober says writers wanted readers to buy the next issue, and Walsh says writers repeated earlier events, so both reject the other statements.`,
    difficulty: 'easy',
    part: 4,
  },
  {
    question: `Text 1\nDiamonds grown in laboratories are chemically and physically identical to mined diamonds; even experts need special equipment to tell them apart. Jewelry economist Leah Stone predicts that as production costs fall, lab-grown stones will steadily take sales away from mined diamonds.\n\nText 2\nMarketing professor Arjun Mehta agrees that lab-grown and mined diamonds look the same. But many buyers, he argues, purchase diamonds partly for their rarity and their origin deep in the earth, and these buyers will continue to pay more for mined stones even if lab-grown ones become far cheaper.\n\nBased on the texts, both Stone and Mehta would most likely agree with which statement?`,
    options: [
      `Mined diamonds will steadily lose sales to diamonds grown in laboratories.`,
      `Most buyers care more about a diamond's origin than about its appearance.`,
      `Lab-grown diamonds will become more expensive to produce over time.`,
      `Few people could tell a lab-grown diamond from a mined one just by looking.`,
    ],
    correctAnswer: 3,
    explanation: `Stone notes that "even experts need special equipment" to tell the stones apart, and Mehta "agrees that lab-grown and mined diamonds look the same," so both would accept that people cannot tell them apart by eye. The lost-sales prediction is Stone's, which Mehta resists. Mehta speaks of "many buyers," not most, and Stone expects costs to fall, not rise.`,
    difficulty: 'medium',
    part: 4,
  },
  {
    question: `Text 1\nNew Caledonian crows shape twigs and leaves into hooks to pull insects from crevices. Biologist Owen Pryce argues that this skill is learned: young crows spend years watching adults before their tools work well, and crows in different regions make tools in different local styles.\n\nText 2\nBiologist Elena Sorrell raised young New Caledonian crows that never saw an adult use tools. The crows still began shaping simple tools on their own, though their early tools were crude. Sorrell concludes that a basic tool-making tendency is inborn, while watching others may refine it.\n\nBased on the texts, both Pryce and Sorrell would most likely agree with which statement?`,
    options: [
      `Crows learn to make tools only by watching adults use them.`,
      `Crows in every region make their tools in the same style.`,
      `Young crows' first tools work less well than the tools they make later.`,
      `Tool-making in young crows is entirely inborn and unaffected by experience.`,
    ],
    correctAnswer: 2,
    explanation: `Pryce says young crows need years "before their tools work well," and Sorrell found that her crows' "early tools were crude," so both accept that first tools are less effective. Sorrell's hand-raised crows made tools without watching adults, which rules out "only by watching." Pryce describes regional styles, and Sorrell says watching may refine the skill, so "the same style" in every region and "entirely inborn" both fail.`,
    difficulty: 'medium',
    part: 4,
  },
  {
    question: `Text 1\nConductor Mara Lenz argues that music of the 1700s should be played on instruments like those of its own time, such as violins strung with gut and horns without valves. Composers of that era, she points out, wrote for the softer, warmer sounds of those instruments, and modern instruments alter the balance among the parts that the composers intended.\n\nText 2\nCritic Paul Ferro argues that modern instruments are louder and more reliable, and that today's listeners, accustomed to large concert halls, hear music differently than audiences of the 1700s did. A modern orchestra, he contends, can convey the energy of the music to today's audiences better than a historical reconstruction can.\n\nBased on the texts, both Lenz and Ferro would most likely agree with which statement?`,
    options: [
      `Performers should try to reproduce the sound that audiences of the 1700s heard.`,
      `Modern audiences cannot appreciate music played on older instruments.`,
      `The instruments used in a performance shape how the music is heard.`,
      `Composers of the 1700s would have preferred modern instruments if available.`,
    ],
    correctAnswer: 2,
    explanation: `Lenz says modern instruments "alter the balance" composers intended, and Ferro says modern instruments convey the music's energy better; both assume the choice of instrument changes what listeners hear. Reproducing the original sound is Lenz's goal, not Ferro's. Neither says modern audiences cannot appreciate older instruments, and Text 2 never says what composers would have preferred.`,
    difficulty: 'hard',
    part: 4,
  },

  // ── Part 5 — Difference and Disagreement Questions ──
  {
    question: `Text 1\nEnergy analyst Rosa Klein argues that nuclear power is essential for reducing carbon emissions. Unlike solar panels and wind turbines, she notes, nuclear reactors produce electricity steadily, regardless of the weather or the time of day.\n\nText 2\nEnergy economist Tom Avery points out that new nuclear plants take a decade or more to build and often run far over budget. Solar and wind farms, paired with rapidly improving battery storage, can be built in a year or two, and he argues that they can therefore cut emissions faster and more cheaply.\n\nWhich choice best describes a difference in how Klein and Avery view nuclear power's role in reducing emissions?`,
    options: [
      `Klein worries most about its high cost, while Avery values its steady output.`,
      `Klein sees it as essential, while Avery sees it as slower and costlier.`,
      `Klein thinks its output depends on the weather, while Avery thinks it does not.`,
      `Klein wants to replace it with batteries, while Avery considers new reactors essential.`,
    ],
    correctAnswer: 1,
    explanation: `Klein calls nuclear power "essential," while Avery argues that solar and wind can cut emissions "faster and more cheaply." The cost-versus-steady-output choice and the batteries-versus-reactors choice both swap the authors. Klein says reactors work "regardless of the weather," so she does not think their output depends on it.`,
    difficulty: 'easy',
    part: 5,
  },
  {
    question: `Text 1\nGeneticist Hana Novak argues that dogs were domesticated only once, from a single population of wolves in East Asia. Her main evidence is a set of genetic similarities shared by dogs around the world, which she says would be unlikely if dogs had several separate origins.\n\nText 2\nArchaeologist Ben Lowry notes that some of the oldest dog remains come from sites in both Europe and East Asia, thousands of kilometers apart and of similar age. He argues that wolves were domesticated twice, in separate places, and that the two dog populations later interbred, which would explain the genetic similarities Novak cites.\n\nWhich choice best describes a difference in how Novak and Lowry view the genetic similarities among dogs worldwide?`,
    options: [
      `Novak doubts the evidence that they exist, while Lowry considers them firmly established.`,
      `Novak links them to a single population in Europe, while Lowry links them to one in East Asia.`,
      `Novak thinks they reveal several separate origins, while Lowry thinks they reveal a single origin.`,
      `Novak reads them as a sign of one origin, while Lowry ties them to a merger of two groups.`,
    ],
    correctAnswer: 3,
    explanation: `Both authors accept the genetic similarities; they disagree about what explains them. Novak reads them as evidence of one origin, while Lowry says interbreeding between two separately domesticated populations "would explain" them. The several-versus-one choice swaps the authors, Novak's evidence is the similarities, so she does not doubt them, and neither text ties the similarities to one continent.`,
    difficulty: 'medium',
    part: 5,
  },
  {
    question: `Text 1\nSurveys show that the average age of people attending classical music concerts has risen for decades. Music critic Delia Ross concludes that young people have lost interest in classical music and that orchestras must add popular songs to their programs if they are to survive.\n\nText 2\nSociologist Kwame Asante notes that streaming data show millions of people under thirty listening to classical recordings, especially while studying or working. Young listeners, he argues, enjoy the music but are put off by high ticket prices and the formal atmosphere of concert halls.\n\nBased on the texts, which part of Ross's argument would Asante most likely challenge?`,
    options: [
      `Her inference that young people have lost interest in classical music`,
      `Her report that the average age of classical music concertgoers has risen for decades`,
      `Her assumption that orchestras depend on interested audiences in order to survive`,
      `Her claim that classical recordings are popular with young people under thirty`,
    ],
    correctAnswer: 0,
    explanation: `Asante's streaming data show young people listening to classical music, which challenges Ross's conclusion that they have "lost interest." He explains low attendance by price and atmosphere, so he does not dispute the rising average age. Neither author questions that orchestras need audiences, and the claim about recordings is Asante's, not something Ross said.`,
    difficulty: 'medium',
    part: 5,
  },
  {
    question: `Text 1\nIn some trials of knee surgery, patients who received a sham operation, in which surgeons made incisions but repaired nothing, reported as much pain relief as patients who received the real procedure. Surgeon Lars Eriksen argues that such trials are the only reliable way to learn whether an operation truly works.\n\nText 2\nMedical ethicist Fiona Grady acknowledges that sham-surgery trials can produce valuable evidence. But every sham operation exposes a patient to the risks of anesthesia and infection with no chance of benefit, and she argues that such trials should be used only when no safer study design could answer the question.\n\nWhich choice best describes a difference in how Eriksen and Grady view sham-surgery trials?`,
    options: [
      `Eriksen doubts the value of their evidence, while Grady trusts that evidence fully.`,
      `Eriksen worries mainly about their risks, while Grady worries mainly about their costs.`,
      `Eriksen regards them as indispensable, while Grady regards them as justified only in limited cases.`,
      `Eriksen thinks they should be banned, while Grady thinks every operation requires one.`,
    ],
    correctAnswer: 2,
    explanation: `Eriksen calls sham trials "the only reliable way" to test an operation, while Grady accepts them only "when no safer study design could answer the question." The doubts-versus-trusts choice reverses Eriksen's view, and costs never come up. Eriksen does not want them banned, and Grady wants them limited, not required.`,
    difficulty: 'medium',
    part: 5,
  },
  {
    question: `Text 1\nCities are often several degrees warmer than the surrounding countryside. Urban planner Ivy Mbeki notes that green roofs, which are covered with plants, stay much cooler than dark tar roofs on summer afternoons, and she argues that requiring green roofs on all new buildings would substantially cool city streets.\n\nText 2\nClimate scientist Lukas Varga measured air temperatures at street level in a district where many buildings have green roofs. Although the rooftops themselves stayed cool, the air on the streets several stories below was barely cooler than in nearby districts without green roofs. Shade trees along the sidewalks, he found, cooled streets far more.\n\nBased on the texts, which part of Mbeki's argument would Varga most likely challenge?`,
    options: [
      `Her observation that green roofs stay cooler than dark tar roofs on summer afternoons`,
      `Her prediction that green roofs would noticeably cool the air on city streets`,
      `Her claim that shade trees cool city streets less effectively than green roofs do`,
      `Her assumption that cities tend to be warmer than the countryside around them`,
    ],
    correctAnswer: 1,
    explanation: `Varga found that street-level air near green roofs was "barely cooler," which challenges Mbeki's prediction about cooling city streets. He confirms that the rooftops stayed cool, so he accepts her observation. Mbeki never mentions shade trees, so that choice responds to a claim she did not make, and Text 2 never addresses whether cities are warmer than the countryside.`,
    difficulty: 'hard',
    part: 5,
  },

  // ── Part 6 — Cross-Text Traps ──
  {
    question: `Text 1\nRapa Nui, also called Easter Island, was once covered with palm forests, but by the time Europeans arrived in 1722, the trees were gone. Geographer Helen Roth argues that the islanders themselves destroyed the forest by clearing land for farms and cutting trees to help move their famous stone statues.\n\nText 2\nEcologist Mateo Ibarra notes that palm nuts from the island show gnaw marks from rats, which arrived with the first settlers. The rats ate so many seeds that few new trees could sprout. Ibarra argues that human clearing played a role in the forest's loss but that the rats did much of the damage.\n\nBased on the texts, how would Ibarra most likely respond to Roth's argument?`,
    options: [
      `By arguing that the islanders played no part in the loss of the forest`,
      `By claiming that the forest disappeared only after Europeans arrived`,
      `By agreeing that clearing by the islanders fully explains the forest's loss`,
      `By suggesting that she overlooks another major cause of the forest's loss`,
    ],
    correctAnswer: 3,
    explanation: `Ibarra says human clearing "played a role" but that rats "did much of the damage," so he would say Roth leaves out a major cause. The no-part choice is too strong, since he grants that clearing mattered. Text 1 says the trees were gone before Europeans arrived, and Ibarra's rat evidence rules out agreeing that clearing fully explains the loss.`,
    difficulty: 'medium',
    part: 6,
  },
  {
    question: `Text 1\nFarmers have long added small doses of antibiotics to animal feed to make livestock grow faster. Veterinarian Carl Moss argues that the practice should end, because it breeds bacteria resistant to the drugs, and these bacteria can spread from farms to people.\n\nText 2\nAgricultural economist Jane Pruitt studied farms in a region that banned antibiotics in animal feed. The animals grew somewhat more slowly at first, but after a few years, farmers who improved barn ventilation and hygiene saw growth rates return nearly to their earlier levels, while their costs rose only modestly.\n\nBased on the texts, how would Pruitt most likely respond to Moss's argument?`,
    options: [
      `By suggesting that the practice he opposes could end without lasting harm to farm output`,
      `By disputing his claim that the practice spreads resistant bacteria from farms to people`,
      `By arguing that antibiotics in feed never made livestock grow any faster`,
      `By claiming that the ban permanently and sharply raised farmers' costs`,
    ],
    correctAnswer: 0,
    explanation: `Pruitt's data show that after a ban, growth "return[ed] nearly to their earlier levels" at modest cost, which supports Moss's call to end the practice by easing a practical worry. Text 2 never addresses resistant bacteria, so disputing that claim responds to something Pruitt does not discuss. Animals grew more slowly at first, so antibiotics did speed growth, and costs rose "only modestly," not sharply.`,
    difficulty: 'hard',
    part: 6,
  },
  {
    question: `Text 1\nRadar instruments orbiting Mars detected unusually bright reflections from about a kilometer and a half beneath the planet's south polar ice cap. Planetary scientist Aurelio Conti argues that the reflections reveal a lake of liquid salty water, which would be a promising place to search for microbial life.\n\nText 2\nPlanetary scientist Ruth Okeke notes that the region beneath the ice is likely far colder than the lake hypothesis requires, even for very salty water. She and her colleagues found that certain clay minerals, when frozen, can produce radar reflections as bright as those from liquid water.\n\nBased on the texts, how would Okeke most likely respond to Conti's argument?`,
    options: [
      `By agreeing that the reflections reveal water but doubting that microbes could live in it`,
      `By questioning whether the radar instruments detected any bright reflections at all`,
      `By suggesting that the reflections he cites could have a cause other than liquid water`,
      `By proving that no liquid water has ever existed anywhere on Mars`,
    ],
    correctAnswer: 2,
    explanation: `Okeke offers frozen clay minerals as another source of reflections "as bright as those from liquid water," so she challenges Conti's interpretation of the radar data. The accepts-water-but-doubts-microbes choice has the right shape but the wrong hinge: Okeke questions the water itself. She takes the bright reflections as given, and "proving" that Mars never had water goes far beyond her claim about one region.`,
    difficulty: 'hard',
    part: 6,
  },
  {
    question: `Text 1\nCritic Anna Vries argues that the crumbling castles and family curses of eighteenth-century Gothic novels were more than entertainment. Written as old aristocratic families were losing power, these novels, she contends, expressed their readers' anxieties about a social order in decline.\n\nText 2\nCritic Robert Haines points out that Gothic novels were bought and borrowed in enormous numbers by readers who also devoured adventure stories and romances. To him, this suggests that readers sought the novels chiefly for thrills, and that searching them for hidden political meanings tells us more about modern critics than about the books' first readers.\n\nBased on the texts, how would Haines most likely respond to Vries's argument?`,
    options: [
      `By agreeing that the novels reflected anxieties about the decline of aristocratic families`,
      `By asserting that it credits the novels' readers with concerns they probably did not have`,
      `By arguing that Gothic novels were rarely read by audiences in the eighteenth century`,
      `By noting that Gothic novels were more often borrowed than bought by their readers`,
    ],
    correctAnswer: 1,
    explanation: `Haines says readers "sought the novels chiefly for thrills" and that political readings reveal more about "modern critics," so he would say Vries projects concerns onto the original audience. Agreeing with her reverses his position. He says the novels sold "in enormous numbers," the opposite of rarely read, and he never compares borrowing with buying; that detail would not answer Vries anyway.`,
    difficulty: 'hard',
    part: 6,
  },
  {
    question: `Text 1\nEach year, thousands of volunteers count birds for citizen science projects. Ecologist Maya Gill argues that the resulting data are too unreliable for scientific research, because many volunteers misidentify similar species.\n\nText 2\nStatistician Leon Park acknowledges that individual volunteers make identification errors. But he found that when counts from many volunteers at the same sites are combined, the errors largely cancel out: checked against expert surveys, the combined data tracked population trends almost as accurately as the experts' counts did.\n\nBased on the texts, how would Park most likely respond to Gill's argument?`,
    options: [
      `By noting that thousands of volunteers count birds for research every year`,
      `By denying that volunteers ever misidentify similar species of birds`,
      `By claiming that volunteer counts are more accurate than counts by experts`,
      `By granting that volunteers err but arguing that pooled counts can still serve research`,
    ],
    correctAnswer: 3,
    explanation: `Park "acknowledges" volunteers' errors but shows that combined counts track trends "almost as accurately" as experts', which answers Gill's claim that the data are unusable. The thousands-of-volunteers choice is true but does not respond to her argument. Park admits that errors happen, and "almost as accurately" falls short of more accurate than experts.`,
    difficulty: 'hard',
    part: 6,
  },
  {
    question: `Text 1\nMost scientists attribute the extinction of the dinosaurs 66 million years ago to an asteroid that struck what is now Mexico's Yucatan Peninsula. Paleontologist Sara Quinn argues that the impact alone was enough: its dust and soot blocked sunlight for years, collapsing food chains around the world.\n\nText 2\nGeologist Victor Amadi points out that enormous volcanic eruptions in India, which formed the Deccan Traps, were releasing vast amounts of gas during the same period. Amadi accepts that the impact was catastrophic but argues that the eruptions had already stressed ecosystems, making the extinction more severe than the impact alone would have.\n\nWhich choice best describes a difference in how Quinn and Amadi view the asteroid impact?`,
    options: [
      `Quinn considers it a sufficient explanation for the extinction, while Amadi considers it one of two causes.`,
      `Quinn doubts that it occurred, while Amadi accepts that it was catastrophic.`,
      `Quinn sees it as a minor event, while Amadi sees it as the sole cause of the extinction.`,
      `Quinn believes it triggered the eruptions in India, while Amadi believes the eruptions came first.`,
    ],
    correctAnswer: 0,
    explanation: `Quinn says "the impact alone was enough," while Amadi says the eruptions made the extinction worse "than the impact alone would have," treating the impact as one of two causes. The minor-event choice swaps the authors' views, and Quinn plainly accepts that the impact happened. Text 1 never links the impact to the eruptions, so the trigger half fails even though Amadi's half is roughly right.`,
    difficulty: 'hard',
    part: 6,
  },

  // ── Part 7 — Mixed Practice and Test Strategy ──
  {
    question: `Text 1\nA team of astronomers has reported detecting phosphine, a gas produced on Earth mainly by microbes, in the clouds of Venus. Astronomer Lucia Ferrante argues that because no known nonliving process on Venus could produce the reported amount of phosphine, the gas is worth investigating as a possible sign of life.\n\nText 2\nAstronomer Gregor Hahn reanalyzed the telescope data and found a much weaker signal, one that could have been produced by sulfur dioxide, a common gas in Venus's atmosphere. He argues that before anyone discusses life, the phosphine detection itself must be confirmed by new observations.\n\nBased on the texts, both Ferrante and Hahn would most likely agree with which statement?`,
    options: [
      `Phosphine has been reliably detected through observations of Venus's clouds.`,
      `The reported signal was most likely produced by sulfur dioxide.`,
      `Additional study of the clouds of Venus would be scientifically valuable.`,
      `Microbes are the most likely source of the phosphine on Venus.`,
    ],
    correctAnswer: 2,
    explanation: `Ferrante calls the gas "worth investigating," and Hahn says the detection "must be confirmed by new observations," so both want more study. Hahn doubts the detection is reliable, and he says sulfur dioxide "could have" produced the signal, which is weaker than "most likely." Ferrante calls phosphine only a "possible sign of life," so neither author names microbes as the likely source.`,
    difficulty: 'medium',
    part: 7,
  },
  {
    question: `Text 1\nIn a two-year pilot program in the city of Marlow Falls, 500 residents received a monthly cash payment with no conditions attached. Economist Sadia Rahman reports that recipients were more likely than nonrecipients to find full-time jobs, and she argues that the program should be expanded to all of the city's low-income residents.\n\nText 2\nEconomist Henry Calloway agrees that the pilot's results were encouraging. But he notes that recipients knew the payments would end after two years, which may have pushed them to find jobs quickly. Permanent payments, he argues, might affect work very differently, so a longer trial is needed before any expansion.\n\nBased on the texts, how would Calloway most likely respond to Rahman's argument?`,
    options: [
      `By disputing her report that recipients were more likely to find full-time jobs`,
      `By questioning whether a temporary program shows how a permanent one would work`,
      `By arguing that cash payments always discourage people from seeking work`,
      `By agreeing that the program is ready to be made permanent across the whole city`,
    ],
    correctAnswer: 1,
    explanation: `Calloway calls the results "encouraging" but notes that recipients knew the payments were temporary, so a permanent program "might affect work very differently." He does not dispute the job finding, which he treats as real. "Always discourage" is too strong and contradicts the pilot's results, and his call for a longer trial rules out agreeing to expand now.`,
    difficulty: 'medium',
    part: 7,
  },
  {
    question: `Text 1\nMany residents of the city of Ardmoor call its 1960s concrete civic center ugly and want it torn down. Architectural historian Nell Garrison argues that the building should be preserved: its bold, unadorned forms record that era's optimism about public institutions, and buildings disliked by one generation have often been treasured by the next.\n\nText 2\nCity councilor Ravi Desai does not dispute the building's historical interest. But its concrete is crumbling, its heating system wastes energy, and renovating it would cost twice as much as constructing a new building. Desai argues that historical value must be weighed against a building's usefulness to the public who pays for it.\n\nWhich choice best describes a difference in how Garrison and Desai approach the question of the civic center's future?`,
    options: [
      `Garrison focuses on what the building represents, while Desai puts more emphasis on its condition and cost.`,
      `Garrison considers the building ugly, while Desai considers it historically important.`,
      `Garrison wants the building renovated cheaply, while Desai wants it preserved at any cost.`,
      `Garrison relies on residents' opinions, while Desai dismisses those opinions entirely.`,
    ],
    correctAnswer: 0,
    explanation: `Garrison's case rests on what the building records about its era, while Desai weighs that value against crumbling concrete, wasted energy and high renovation costs. The ugly-versus-important choice misplaces the views: residents call it ugly, and Garrison defends it. Desai worries about cost rather than accepting any cost, and Garrison argues against the residents' opinion rather than relying on it.`,
    difficulty: 'hard',
    part: 7,
  },
  {
    question: `Text 1\nIn the poem "Salt Road" by poet Ilse Moravec, the speaker describes her grandmother's hands as "maps of every harvest." Critic Jonah Pike reads the poem as a celebration of rural labor, noting that its images of fields, bread, and kitchen fires are warm and abundant.\n\nText 2\nCritic Amaya Torres points out that the poem's final stanza describes the fields as "sold, fenced, and silent." For Torres, the warmth of the earlier images makes this ending all the more painful: the poem mourns a way of life that has vanished rather than celebrating one that endures.\n\nBased on the texts, how would Torres most likely respond to Pike's interpretation?`,
    options: [
      `By agreeing that the poem mainly celebrates rural labor and the people who perform it`,
      `By denying that the poem contains warm images of fields, bread, and kitchen fires`,
      `By claiming that the ending matters less than the image of the grandmother's hands`,
      `By arguing that he overlooks how the ending changes the meaning of the warm images`,
    ],
    correctAnswer: 3,
    explanation: `Torres accepts that the early images are warm but says the final stanza turns that warmth into loss, so Pike's reading misses what the ending does. She argues the poem "mourns" rather than celebrates, so she would not agree with Pike. She builds her reading on "the warmth of the earlier images," so she does not deny them, and she treats the ending as central, not as less important than the grandmother's hands.`,
    difficulty: 'hard',
    part: 7,
  },
  {
    question: `Text 1\nDesert ants forage far from their nests across featureless sand, then return in a straight line. Biologist Kurt Hanley argues that the ants judge distance by counting their steps: in his experiments, ants whose legs were lengthened with tiny stilts walked past the nest, while ants with shortened legs stopped short of it.\n\nText 2\nBiologist Mina Kaur agrees that step counting matters, but she found that the ants also use the pattern of light in the sky to keep their heading. When she blocked the ants' view of the sky, they walked the right distance but in the wrong direction.\n\nBased on the texts, both Hanley and Kaur would most likely agree with which statement?`,
    options: [
      `Desert ants find their nests by counting their steps and by no other means.`,
      `Desert ants rely on counting their steps to judge how far they have walked.`,
      `Desert ants judge the direction of their nests by counting their steps.`,
      `Desert ants whose legs were altered walked in the wrong direction.`,
    ],
    correctAnswer: 1,
    explanation: `Hanley's stilt experiment shows ants judging distance by steps, and Kaur "agrees that step counting matters"; her ants still "walked the right distance" without the sky. Kaur's sky-light finding rules out step counting as the only means and shows that direction comes from the sky, not from steps. Hanley's ants with altered legs misjudged distance, not direction.`,
    difficulty: 'hard',
    part: 7,
  },
]

const generate = makeSatCraftExitQuiz(EXIT_POOL, 'sat-cross-text-connections', 'Cross-Text Connections')

/** [corrected, original]: the SAT practice-test forms are frozen with the original wording (tests/lib/sat-form-v*.test.ts). */
const REWORDED_AFTER_FREEZE = ['so "the same style" in every region and "entirely inborn" both fail.', 'so the last two statements fail.'] as const

export const generateExitQuiz = (
  count?: number,
  topicSlug?: string,
  difficulty?: Parameters<typeof generate>[2],
  opts?: { frozenForms?: boolean },
) => {
  const questions = generate(count, topicSlug, difficulty)
  if (!opts?.frozenForms) return questions
  return questions.map((q) => ({ ...q, explanation: q.explanation.replace(...REWORDED_AFTER_FREEZE) }))
}
