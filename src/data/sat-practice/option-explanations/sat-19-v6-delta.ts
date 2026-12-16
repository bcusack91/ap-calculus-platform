import type { SatOptionExplanationMap } from './types'

/** Per-option explanations for the pool items new on v6 forms (see ./index.ts). */
const ENTRIES: SatOptionExplanationMap = {
  "q:1908e353b5b9272d": {
    "options": [
      "$36 : 20$",
      "$4 : 5$",
      "$20 : 16$",
      "$5 : 4$"
    ],
    "explanations": [
      "This compares the whole class, $20 + 16 = 36$, with the boys instead of comparing boys with girls.",
      "This is the ratio of girls to boys. The question asks for boys first.",
      "This is the correct comparison but not in simplest form, since 20 and 16 share the factor 4.",
      "Correct. Dividing both parts of $20 : 16$ by 4 gives $5 : 4$."
    ]
  },
  "q:74630072d93e9407": {
    "options": [
      "100",
      "12",
      "60",
      "150"
    ],
    "explanations": [
      "Correct. $\\frac{820 + 5t}{200 + t} = 4.4$ gives $0.6t = 60$, so $t = 100$.",
      "This keeps the group at 200 people, using $5t = 60$, but each new teen also makes the group larger.",
      "This is the shortfall in hours, $880 - 820$, not a number of teens.",
      "This combines $5t$ and $4.4t$ as $0.4t$ instead of $0.6t$."
    ]
  },
  "q:e373e4612a0a4f0c": {
    "options": [
      "$k$",
      "$1-k$",
      "$\\sqrt{1-k^2}$",
      "$\\frac{\\sqrt{1-k^2}}{k}$"
    ],
    "explanations": [
      "Correct. $\\tan B = \\frac{\\cos A}{\\sin A}$, so $\\sin A \\cdot \\tan B = \\cos A = k$.",
      "This subtracts the ratio from 1, as if complementary angles had ratios that add to 1.",
      "This is $\\sin A$ alone, without multiplying by $\\tan B$.",
      "This is $\\tan A$, not the product asked for."
    ]
  },
  "q:36482f8b4a3dfdd6": {
    "options": [
      "Oral testimony about the flood proved more accurate overall than the surveyor's written report.",
      "The two kinds of source are accurate about different things, so neither ranks above the other in general.",
      "Communities preserve accurate memories of floods for many generations, including the year each flood occurred.",
      "The surveyor's report contained no errors of any kind about the flood's depth or its sequence of events."
    ],
    "explanations": [
      "This ranks the two sources, but the text says that 'neither source is simply more accurate.'",
      "Correct. Each source is right where the other is wrong, and the last sentence says neither is 'simply more accurate.'",
      "The oral accounts were wrong about the year by as much as a decade, and the text covers only one flood.",
      "The report 'reversed this profile exactly,' so it was weak on the sequence of events and the depths that the oral accounts had right."
    ]
  },
  "q:940f27c15ed1ff52": {
    "options": [
      "$-6$",
      "$-2$",
      "$2$",
      "$12$"
    ],
    "explanations": [
      "This uses $x = -\\frac{k}{2}$ instead of $x = -\\frac{k}{2(3)}$, leaving out the leading coefficient 3.",
      "Correct. The discriminant is 0 when $k = 12$, and then $3(x + 2)^2 = 0$.",
      "This has the wrong sign: $3x^2 + 12x + 12$ factors as $3(x + 2)^2$, not $3(x - 2)^2$.",
      "This is the value of $k$, not the solution of the equation."
    ]
  },
  "q:58d56ba3cae81e7d": {
    "options": [
      "$12$",
      "$12.5$",
      "$10$",
      "$15$"
    ],
    "explanations": [
      "Correct. The total distance is 60 miles and the total time is 5 hours, so the average speed is $\\frac{60}{5} = 12$.",
      "This averages the two speeds, 10 and 15. The cyclist spends more time at the slower speed, so the average speed is lower.",
      "This is the speed on the way out only.",
      "This is the speed on the way back only."
    ]
  },
  "q:0027186b3190dbef": {
    "options": [
      "Only if both variables increase together",
      "Only if the slope of the line is positive",
      "No, association does not show causation",
      "Yes, because the association is very strong"
    ],
    "explanations": [
      "Variables that rise together are associated, but that does not show that one causes the other.",
      "A positive slope describes the direction of the association, not its cause.",
      "Correct. An observational study can show an association, but not a cause.",
      "A strong association can still come from a third variable or from chance. Strength does not show cause."
    ]
  },
  "q:6e5e0851c1d72eb3": {
    "options": [
      "$24.0\\%$",
      "$27.4\\%$",
      "$30.0\\%$",
      "$72.6\\%$"
    ],
    "explanations": [
      "This counts only the 2 full kilometers, $2 \\times 12\\%$, and leaves out the last 500 meters.",
      "Correct. $0.88^{2.5} \\approx 0.726$ of the pressure remains, so it decreases by about 27.4%.",
      "This multiplies 12% by 2.5, treating the decrease as linear, but each 12% is taken from a smaller pressure.",
      "This is the percent of the pressure that remains, not the percent decrease."
    ]
  },
  "q:75ebdb1d829e8704": {
    "options": [
      "$-\\frac{7}{6}$",
      "$\\frac{7}{6}$",
      "$\\frac{7}{3}$",
      "$\\frac{3}{2}$"
    ],
    "explanations": [
      "This loses a negative sign. Both the sum, $-\\frac{7}{3}$, and the product, $-2$, are negative, so the quotient is positive.",
      "Correct. $\\frac{r_1 + r_2}{r_1 r_2} = \\frac{-7/3}{-2} = \\frac{7}{6}$.",
      "This is the size of the sum of the solutions, without dividing by their product.",
      "This is only one of the two reciprocals. The solutions are $\\frac{2}{3}$ and $-3$, so the reciprocals are $\\frac{3}{2}$ and $-\\frac{1}{3}$."
    ]
  },
  "q:81bb1e71e101bfca": {
    "options": [
      "4.0",
      "8.9",
      "8.0",
      "17.9"
    ],
    "explanations": [
      "This is only the vertical change between the points.",
      "Correct. The changes are 8 and $-4$, so the distance is $\\sqrt{64 + 16} \\approx 8.9$.",
      "This is only the horizontal change between the points.",
      "This uses a slope of 2, the slope of a perpendicular line: $\\sqrt{8^2 + 16^2} \\approx 17.9$."
    ]
  },
  "q:ea986b3fa49c89ce": {
    "options": [
      "They draw a consequence from the evidence while stopping short of claiming the composer did not intend the contrasts.",
      "They demonstrate that the 1897 editor deliberately misrepresented the composer's intentions in the quartets.",
      "They urge performers to abandon the 1897 edition in favor of the autograph scores, which lack markings.",
      "They restate the standard treatments of the composer's late style in more precise and more cautious terms."
    ],
    "explanations": [
      "Correct. 'May be the composer's' leaves that possibility open, while 'is certainly the editor's' states what the evidence shows.",
      "The text never says that the editor meant to mislead anyone.",
      "The sentences describe where the style comes from. They do not tell performers what to do.",
      "The standard treatments credit the contrasts to the composer. These sentences question that view; they do not restate it."
    ]
  },
  "q:ac843f10669b3323": {
    "options": [
      "2",
      "6",
      "8",
      "14"
    ],
    "explanations": [
      "Correct. The chords are 8 and 6 units from the center on the same side, so they are $8 - 6 = 2$ units apart.",
      "This is the distance from the center to the longer chord.",
      "This is the distance from the center to the shorter chord.",
      "This adds the two distances, which would be right only if the chords were on opposite sides of the center."
    ]
  },
  "q:b9689be3623298e7": {
    "options": [
      "$\\frac{24}{243}$",
      "$\\frac{121}{243}$",
      "$\\frac{146}{243}$",
      "$\\frac{219}{243}$"
    ],
    "explanations": [
      "This is the probability that the person chose C.",
      "This counts B and C, $97 + 24 = 121$, the people who did not choose A.",
      "This counts A and C, $122 + 24 = 146$, instead of A and B.",
      "Correct. $122 + 97 = 219$ of the 243 people chose A or B."
    ]
  },
  "q:f3e1eb1ed04ad54a": {
    "options": [
      "0.40",
      "0.20",
      "0.08",
      "0.33"
    ],
    "explanations": [
      "Correct. Of the 100 Grade C items, 40 came from Supplier 2.",
      "This divides by Supplier 2's total of 200, which gives the probability that a Supplier 2 item is Grade C.",
      "This divides by all 500 items, ignoring that the item is known to be Grade C.",
      "This treats the three suppliers as equally likely, but they did not supply equal numbers of Grade C items."
    ]
  },
  "q:2c3b0cb990f72514": {
    "options": [
      "44",
      "51",
      "35",
      "48"
    ],
    "explanations": [
      "Correct. The seven values are already in order, and the fourth is 44.",
      "This is greater than every value in the list, so it cannot be the median.",
      "This is close to the mean of the values, 34.9, not the median.",
      "This is the mean of 47 and 49, two values near the end of the list, not the middle value."
    ]
  },
  "q:11860c7cae78788d": {
    "options": [
      "381",
      "419",
      "476",
      "524"
    ],
    "explanations": [
      "Correct. The remaining volume is $1000 - \\frac{4}{3}\\pi(5)^3 \\approx 476.4$ cubic centimeters, and $476.4(0.8) \\approx 381$ grams.",
      "This is the mass of the sphere that was removed, not of the piece that remains.",
      "This is the volume that remains, in cubic centimeters, before multiplying by the density.",
      "This is the volume of the sphere, not a mass, and it is the wrong piece."
    ]
  },
  "q:2e0f239c5016fea1": {
    "options": [
      "$\\frac{1}{10}$",
      "$\\frac{2}{19}$",
      "$\\frac{1}{20}$",
      "$\\frac{1}{19}$"
    ],
    "explanations": [
      "This counts 10 settings, but $5 \\times 4 = 20$ settings are equally likely.",
      "This uses 19 settings and two correct ones, but there are 20 settings and only one is correct.",
      "Correct. One of the 20 equally likely settings opens the lock.",
      "This leaves one setting out of the total. Nothing has been ruled out before the first try."
    ]
  },
  "q:743ec228fa676f81": {
    "options": [
      "10",
      "5",
      "11",
      "15"
    ],
    "explanations": [
      "Correct. $\\frac{15}{156} \\approx 0.096$, which rounds to 10%.",
      "This is about half of the correct percent. 5% of 156 is only about 8.",
      "This divides 15 by $156 - 15 = 141$ instead of by the grand total.",
      "This is the count in the cell, not its percent of 156."
    ]
  },
  "q:9db2490f30fb08fb": {
    "options": [
      "$-\\frac{1}{2}$",
      "$-2$",
      "$2$",
      "$\\frac{1}{2}$"
    ],
    "explanations": [
      "Correct. Perpendicular slopes are negative reciprocals, and $2 \\cdot \\left(-\\frac{1}{2}\\right) = -1$.",
      "This changes the sign but does not take the reciprocal.",
      "This is the slope of a parallel line.",
      "This takes the reciprocal but does not change the sign."
    ]
  },
  "q:d038abd6efb56ce7": {
    "options": [
      "0.19",
      "0.45",
      "0.59",
      "0.55"
    ],
    "explanations": [
      "This divides the 97 animals by all 500 instead of by the 177 that stayed over 3 years.",
      "This is the probability that the animal is a dog, $\\frac{80}{177}$.",
      "This divides 97 by 165, the total number of cats, instead of by the column total.",
      "Correct. Of the 177 animals there over 3 years, $55 + 42 = 97$ are not dogs, and $\\frac{97}{177} \\approx 0.55$."
    ]
  },
  "q:d38b2345f286d57b": {
    "options": [
      "Songbird dialects are learned rather than inherited, which is why ridge males can sing both versions.",
      "Female songbirds cannot distinguish between the two dialects, whichever valley they come from.",
      "Evidence from ridge birds undercuts the view that these dialects mark population boundaries.",
      "The two valley populations are in fact a single interbreeding population that meets on the ridge."
    ],
    "explanations": [
      "The text never discusses whether the songs are learned or inherited.",
      "The females approach whichever version comes first. That shows they accept both versions, not that they cannot tell them apart.",
      "Correct. The last sentence says the ridge should be a boundary but is 'a place where the boundary does not function.'",
      "This goes too far. The text questions the boundary but does not claim that the two valleys hold a single population."
    ]
  },
  "q:2b13ece64347369b": {
    "options": [
      "By agreeing that bilingual children have smaller vocabularies but arguing the tradeoff is worthwhile.",
      "By observing that the advice rests on a measure that does not capture the child's total vocabulary.",
      "By claiming that bilingual children outperform monolingual children on every language measure, counted either way.",
      "By recommending that vocabulary milestones be abandoned as a developmental benchmark for all children."
    ],
    "explanations": [
      "Text 2 does not agree: counted across both languages, bilingual children know 'as many words as their monolingual peers.'",
      "Correct. For the author of Text 2, the separate-language count describes one language, not the child's whole vocabulary, and the advice was built on that count.",
      "This overstates Text 2, which says 'as many words' and 'often more' for one count only.",
      "Text 2 objects to how one count was used. It does not reject milestones."
    ]
  }
}

export default ENTRIES
