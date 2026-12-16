export const lessonData = {
  topicSlug: 'sat-probability-two-way-tables-advanced',
  sections: [
    {
      id: 'prob-adv-p1-intro',
      type: 'text' as const,
      content: `# Probability & Two-Way Tables: The 700-800 Patterns

**Part 1 of 3 — The Archetypes Hard-Tier Items Are Built From**

Every hard item here turns on one decision: **which pool is the selection made from?** That pool is the denominator. The numerator is the part of the pool with the trait asked about.

The table shows $720$ songs on a playlist by genre and decade.

| | 1970s | 1980s | 1990s | Total |
|---|---|---|---|---|
| Jazz | 65 | 85 | 50 | 200 |
| Rock | 110 | 96 | 114 | 320 |
| Folk | 75 | 59 | 66 | 200 |
| Total | 250 | 240 | 230 | 720 |

### Archetype 1: One Cell, Three Denominators

The cell $96$ (rock songs from the 1980s) answers three different questions:

- "One of the $720$ songs is selected. Probability that it is a rock song from the 1980s": $\\frac{96}{720} \\approx 0.13$.
- "One of the **rock songs** is selected. Probability that it is from the 1980s": $\\frac{96}{320} = 0.30$.
- "One of the **songs from the 1980s** is selected. Probability that it is rock": $\\frac{96}{240} = 0.40$.

The words after "one of the" name the pool. All three values appear among the choices, usually with a margin such as $\\frac{240}{720}$ as the fourth.

### How the Wording Names the Pool

| Wording | Pool |
|---|---|
| "One of the rock songs is selected" | Rock row, $320$ |
| "A song is selected from all $720$ and is found to be rock" | Rock row, $320$ |
| "A song from the 1990s is selected" | 1990s column, $230$ |
| "One of the $720$ songs is selected," nothing else known | Everyone, $720$ |

The grand total is the denominator only when nothing restricts the selection and nothing is learned about the result.

### Worked Example: The Condition Hidden in "Is Found to Be"

**One song is selected at random from all $720$ songs and is found to be a folk song. What is the probability that it is from the 1970s?**

| Step | Work |
|---|---|
| What is known | The song is folk, so the pool shrinks to the Folk row: $200$ |
| Favorable | Folk songs from the 1970s: $75$ |
| Probability | $\\frac{75}{200} = 0.375$ |

**The trap.** "From all $720$ songs" invites $\\frac{75}{720} \\approx 0.10$, but the known fact removes every song that is not folk. The second plant is the reversed conditional, $\\frac{75}{250} = 0.30$: the share of 1970s songs that are folk.

### Worked Example: Read the Denominators First

**One of the jazz songs is selected at random. What is the probability that it is from the 1980s?** The choices are $\\frac{85}{200}$, $\\frac{85}{240}$, $\\frac{85}{720}$ and $\\frac{240}{720}$.

When the choices are unreduced fractions, do not compute. Each denominator states the pool that choice assumes: $200$ is the jazz songs, $240$ is the songs from the 1980s, $720$ is everyone. The selection is from the jazz songs, so the answer is $\\frac{85}{200}$.

**The trap.** $\\frac{85}{240}$ has the right numerator and the other margin. It is the answer when the song is known to be from the 1980s and the genre is in question.

### Worked Example: Close Values, Opposite Directions

**One of the songs from the 1990s is selected at random. What is the probability that it is a jazz song, to the nearest hundredth?**

The pool is the 1990s column, $230$, and $50$ of those songs are jazz: $\\frac{50}{230} \\approx 0.22$.

**The trap.** $\\frac{50}{200} = 0.25$ is the share of jazz songs that are from the 1990s. It is close enough to $0.22$ to feel like a rounding difference, and it is a different question. $\\frac{50}{720} \\approx 0.07$ and $\\frac{200}{720} \\approx 0.28$ are also planted. Ask which trait is **known** (the pool) and which is **uncertain** (the numerator).`
    },
    {
      id: 'prob-adv-p1-q1',
      type: 'quiz' as const,
      question: `The table shows the $400$ trees in a park by species and height.

| | Under 10 m | 10 to 20 m | Over 20 m | Total |
|---|---|---|---|---|
| Oak | 38 | 72 | 50 | 160 |
| Maple | 57 | 60 | 23 | 140 |
| Pine | 28 | 48 | 24 | 100 |
| Total | 123 | 180 | 97 | 400 |

One of the maple trees is selected at random. What is the probability that the selected tree is 10 to 20 meters tall?`,
      options: ['$\\frac{60}{140}$', '$\\frac{60}{180}$', '$\\frac{60}{400}$', '$\\frac{180}{400}$'],
      correctAnswer: 0,
      explanation: `The selection is made from the maple trees, so the pool is the Maple row total, $140$, and $60$ of those trees are 10 to 20 meters tall: $\\frac{60}{140}$. The value $\\frac{60}{180}$ divides by the height column, which answers the reversed question (the share of 10 to 20 meter trees that are maples). $\\frac{60}{400}$ keeps every tree in the pool, and $\\frac{180}{400}$ ignores the species altogether.`
    },
    {
      id: 'prob-adv-p1-q2',
      type: 'quiz' as const,
      question: `The table shows the $400$ trees in a park by species and height.

| | Under 10 m | 10 to 20 m | Over 20 m | Total |
|---|---|---|---|---|
| Oak | 38 | 72 | 50 | 160 |
| Maple | 57 | 60 | 23 | 140 |
| Pine | 28 | 48 | 24 | 100 |
| Total | 123 | 180 | 97 | 400 |

One tree is selected at random from all $400$ trees and is found to be under 10 meters tall. What is the probability that it is a maple, to the nearest hundredth?`,
      options: ['$0.14$', '$0.35$', '$0.41$', '$0.46$'],
      correctAnswer: 3,
      explanation: `Once the tree is known to be under 10 meters tall, the pool is that column, $123$ trees, of which $57$ are maples: $\\frac{57}{123} \\approx 0.46$. The value $0.41$ is $\\frac{57}{140}$, the reversed conditional that divides by the Maple row. $0.14$ is $\\frac{57}{400}$, which ignores what was found out, and $0.35$ is the share of all trees that are maples.`
    },
    {
      id: 'prob-adv-p1-pools',
      type: 'text' as const,
      content: `### Archetype 2: Pools You Have to Build

Hard items restrict the selection with "not" or "or", so the number you need is printed nowhere. The table shows $600$ hikers by trail and experience level.

| | Beginner | Intermediate | Expert | Total |
|---|---|---|---|---|
| Ridge | 40 | 90 | 70 | 200 |
| Lake | 110 | 96 | 34 | 240 |
| Canyon | 50 | 64 | 46 | 160 |
| Total | 200 | 250 | 150 | 600 |

Two places a "not" can sit: in the sentence that describes the **selection** (it changes the pool) or in the **question** (it changes the numerator).

### Example A: "Not" in the Numerator

**One of the intermediate hikers is selected at random. What is the probability that the hiker did not take the Lake trail?**

The pool is the Intermediate column, $250$. The numerator is $90 + 64 = 154$, which is also $250 - 96$. Probability: $\\frac{154}{250} \\approx 0.62$.

**The trap.** $\\frac{96}{250} \\approx 0.38$ drops the word "not". $\\frac{154}{360} \\approx 0.43$ divides by all hikers who were not on the Lake trail, which moves the "not" into the pool.

### Example B: "Not" in the Pool

**One of the hikers who is not a beginner is selected at random. What is the probability that the hiker took the Canyon trail?**

| Step | Work |
|---|---|
| Pool | Not beginners: $600 - 200 = 400$ |
| Favorable | Canyon hikers in that pool: $64 + 46 = 110$ |
| Probability | $\\frac{110}{400} = 0.275$, about $0.28$ |

**The trap.** $\\frac{110}{160} \\approx 0.69$ uses the Canyon row total because it is the nearest printed number. $\\frac{110}{600} \\approx 0.18$ leaves the beginners in the pool.

### Example C: "Or" Joins Two Rows

**One of the hikers who took the Ridge trail or the Canyon trail is selected at random. What is the probability that the hiker is an expert?**

| Step | Work |
|---|---|
| Pool | $200 + 160 = 360$ |
| Favorable | $70 + 46 = 116$ |
| Probability | $\\frac{116}{360} \\approx 0.32$ |

**The trap.** $\\frac{116}{150} \\approx 0.77$ divides by all experts, and $\\frac{116}{600} \\approx 0.19$ divides by everyone. Add the same two rows in the numerator and in the denominator.

### Example D: "Not" on Both Sides

**One of the hikers who did not take the Ridge trail is selected at random. What is the probability that the hiker is not an expert?**

The pool is $600 - 200 = 400$. Count the experts in it and subtract: $34 + 46 = 80$, so $400 - 80 = 320$ are not experts. Probability: $\\frac{320}{400} = 0.80$.

**The trap.** $\\frac{80}{400} = 0.20$ answers for the experts. $\\frac{320}{450} \\approx 0.71$ divides by all hikers who are not experts. Counting the small group and subtracting is faster than adding four cells.`
    },
    {
      id: 'prob-adv-p1-q3',
      type: 'quiz' as const,
      question: `The table shows $500$ bicycle rentals by type of bicycle and length of rental.

| | Hourly | Daily | Weekly | Total |
|---|---|---|---|---|
| Road | 62 | 78 | 40 | 180 |
| Mountain | 48 | 102 | 50 | 200 |
| Electric | 70 | 30 | 20 | 120 |
| Total | 180 | 210 | 110 | 500 |

One of the daily rentals is selected at random. What is the probability that it was not a mountain bicycle, to the nearest hundredth?`,
      options: ['$0.36$', '$0.49$', '$0.51$', '$0.22$'],
      correctAnswer: 2,
      explanation: `The pool is the Daily column, $210$, and the rentals in it that were not mountain bicycles number $78 + 30 = 108$, so the probability is $\\frac{108}{210} \\approx 0.51$. The value $0.49$ is $\\frac{102}{210}$, which drops the word "not". $0.36$ divides $108$ by the $300$ rentals that were not mountain bicycles, and $0.22$ divides it by all $500$ rentals.`
    },
    {
      id: 'prob-adv-p1-q4',
      type: 'quiz' as const,
      question: `The table shows $500$ bicycle rentals by type of bicycle and length of rental.

| | Hourly | Daily | Weekly | Total |
|---|---|---|---|---|
| Road | 62 | 78 | 40 | 180 |
| Mountain | 48 | 102 | 50 | 200 |
| Electric | 70 | 30 | 20 | 120 |
| Total | 180 | 210 | 110 | 500 |

One of the rentals that was not hourly is selected at random. What is the probability that it was an electric bicycle, to the nearest hundredth?`,
      options: ['$0.10$', '$0.16$', '$0.24$', '$0.42$'],
      correctAnswer: 1,
      explanation: `The pool is every rental that was not hourly, $500 - 180 = 320$, and the electric bicycles in it number $30 + 20 = 50$, so the probability is $\\frac{50}{320} \\approx 0.16$. The value $0.42$ is $\\frac{50}{120}$, which divides by the Electric row total, and $0.10$ is $\\frac{50}{500}$, which leaves the hourly rentals in the pool. $0.24$ is the share of all rentals that were electric.`
    },
    {
      id: 'prob-adv-p1-compare',
      type: 'text' as const,
      content: `### Archetype 3: Two Groups, Two Denominators

When one person is selected "from each group," every probability uses its own group's total. The table shows $800$ subscribers by plan and main device.

| | Phone | TV | Laptop | Total |
|---|---|---|---|---|
| Basic | 126 | 54 | 100 | 280 |
| Standard | 108 | 144 | 108 | 360 |
| Premium | 32 | 96 | 32 | 160 |
| Total | 266 | 294 | 240 | 800 |

### Worked Example: More Watchers, Lower Probability

**One Standard subscriber and one Premium subscriber are selected at random. Which is more likely to watch mainly on a TV?**

Standard: $\\frac{144}{360} = 0.40$. Premium: $\\frac{96}{160} = 0.60$. The Premium subscriber is more likely, although Standard has more TV watchers ($144$ against $96$).

### The Trap: One Shared Denominator

Dividing both counts by the TV column total gives $0.49$ and $0.33$, which reverses the conclusion. Those are shares of the TV watchers, and they only rank the raw counts. Dividing both by $800$ ($0.18$ and $0.12$) makes the same error.

A choice may also claim that the probabilities are equal because the counts match the group sizes. Test that claim by dividing. A choice that pairs one correct value with one wrong value is the most dangerous: check **both** numbers before choosing.

### Worked Example: "How Many Times"

**One Basic subscriber and one Premium subscriber are selected at random. The probability that the Basic subscriber watches mainly on a phone is how many times the probability that the Premium subscriber does?**

| Step | Work |
|---|---|
| Basic | $\\frac{126}{280} = 0.45$ |
| Premium | $\\frac{32}{160} = 0.20$ |
| Ratio, first over second | $\\frac{0.45}{0.20} = 2.25$ |

**The trap.** $\\frac{126}{32} \\approx 3.94$ is the ratio of the raw counts, which ignores that the Basic group is larger. $0.44$ is the ratio upside down, and $0.25$ is the difference. "How many times" means divide, with the first-named probability on top.

### Worked Example: Which Group Is Most Likely

**For each plan, a subscriber is selected at random from that plan. For which plan is the probability that the subscriber watches mainly on a laptop the greatest, and what is that probability?**

Basic: $\\frac{100}{280} \\approx 0.36$. Standard: $\\frac{108}{360} = 0.30$. Premium: $\\frac{32}{160} = 0.20$. The answer is Basic, $0.36$.

**The trap.** "Standard, $0.45$" takes the largest count, $108$, over the Laptop column total. "Basic, $0.42$" names the right plan with the column denominator, $\\frac{100}{240}$. The plan and the value must both be right.

### Worked Example: When the Groups Are Columns

**One subscriber is selected at random from those who watch mainly on a phone, and another from those who watch mainly on a TV. What is the probability that each is a Premium subscriber?**

Each pool is now a column. Phone: $\\frac{32}{266} \\approx 0.12$. TV: $\\frac{96}{294} \\approx 0.33$.

**The trap.** $0.20$ and $0.60$ divide by the Premium row total. They are the right numbers for "a Premium subscriber is selected," which is the reversed question.`
    },
    {
      id: 'prob-adv-p1-q5',
      type: 'quiz' as const,
      question: `The table shows $700$ customer support tickets by channel and time to resolve.

| | Same day | 2 to 3 days | Over 3 days | Total |
|---|---|---|---|---|
| Phone | 150 | 70 | 30 | 250 |
| Email | 96 | 144 | 80 | 320 |
| Chat | 78 | 39 | 13 | 130 |
| Total | 324 | 253 | 123 | 700 |

One email ticket is selected at random, and one chat ticket is selected at random. Which statement about the probability that each selected ticket was resolved the same day is true?`,
      options: [
        'The email probability is about 0.30 and the chat probability is about 0.60.',
        'The email probability is about 0.30 and the chat probability is about 0.24.',
        'The email probability is about 0.14 and the chat probability is about 0.11.',
        'The email probability is about 0.60 and the chat probability is about 0.30.'
      ],
      correctAnswer: 0,
      explanation: `Each selection is made inside one channel, so each uses its own row total: email $\\frac{96}{320} = 0.30$ and chat $\\frac{78}{130} = 0.60$. The pair $0.30$ and $0.24$ divides both counts by the Same day column total, $324$, which makes email look more likely only because it has more tickets. The pair $0.14$ and $0.11$ divides both by $700$, and giving email $0.60$ and chat $0.30$ attaches the two correct values to the wrong channels.`
    },
    {
      id: 'prob-adv-p1-q6',
      type: 'quiz' as const,
      question: `The table shows $700$ customer support tickets by channel and time to resolve.

| | Same day | 2 to 3 days | Over 3 days | Total |
|---|---|---|---|---|
| Phone | 150 | 70 | 30 | 250 |
| Email | 96 | 144 | 80 | 320 |
| Chat | 78 | 39 | 13 | 130 |
| Total | 324 | 253 | 123 | 700 |

One email ticket is selected at random, and one phone ticket is selected at random. The probability that the email ticket took over 3 days to resolve is how many times the probability that the phone ticket took over 3 days, to the nearest tenth?`,
      options: ['$0.5$', '$1.3$', '$2.1$', '$2.7$'],
      correctAnswer: 2,
      explanation: `Email: $\\frac{80}{320} = 0.25$. Phone: $\\frac{30}{250} = 0.12$. The ratio is $\\frac{0.25}{0.12} \\approx 2.1$. The value $2.7$ is $\\frac{80}{30}$, the ratio of the raw counts, which ignores that there are more email tickets. $0.5$ is the ratio upside down, and $1.3$ compares the two row totals, $\\frac{320}{250}$.`
    },
    {
      id: 'prob-adv-p1-scale',
      type: 'text' as const,
      content: `### Archetype 4: From the Table to a Larger Population

"Representative" means a rate from the table carries over to a bigger group. The only decision is **which rate**, and the population named in the question decides it. The table shows a sample of $600$ utility customers by region and billing plan.

| | Fixed | Variable | Solar | Total |
|---|---|---|---|---|
| North | 90 | 60 | 30 | 180 |
| Central | 132 | 84 | 24 | 240 |
| South | 63 | 72 | 45 | 180 |
| Total | 285 | 216 | 99 | 600 |

**Case 1: the whole population.** The $600$ customers represent all $30{,}000$ customers. Expected number who are in Central **and** on a Variable plan: $\\frac{84}{600}(30{,}000) = 4{,}200$. One cell over the grand total. Planted: $12{,}000$ (all of Central) and $10{,}800$ (all Variable plans).

**Case 2: one group only.** The $180$ South customers represent the $12{,}600$ customers in South. Expected number on Solar: $\\frac{45}{180}(12{,}600) = 3{,}150$. The rate comes from the South row alone. Planted: $2{,}079$, from the blended Solar rate $\\frac{99}{600}$, and $945$, from $\\frac{45}{600}$.

### Worked Example: A Difference of Two Expected Counts

**Next year $2{,}000$ new customers are expected in North and $2{,}000$ in Central, each choosing a Fixed plan at its region's rate in the table. About how many more Central customers than North customers would choose Fixed?**

| Step | Work |
|---|---|
| North rate and count | $\\frac{90}{180} = 0.50$, so $1{,}000$ |
| Central rate and count | $\\frac{132}{240} = 0.55$, so $1{,}100$ |
| Difference | $100$ |

**The trap.** $140$ comes from $\\frac{132 - 90}{600}(2{,}000)$: subtracting raw counts and scaling by the grand total. $1{,}100$ answers for Central alone.

One more wording: "among all $30{,}000$ customers who are **not on Solar**, how many are in South" asks for a count, so use the joint cells over the grand total: $\\frac{63 + 72}{600}(30{,}000) = 6{,}750$.`
    },
    {
      id: 'prob-adv-p1-q7',
      type: 'quiz' as const,
      question: `A wildlife team tagged $500$ fish in three lakes.

| | Trout | Bass | Perch | Total |
|---|---|---|---|---|
| Lake A | 54 | 81 | 45 | 180 |
| Lake B | 70 | 42 | 28 | 140 |
| Lake C | 36 | 99 | 45 | 180 |
| Total | 160 | 222 | 118 | 500 |

The fish tagged in Lake B are representative of the estimated $6{,}000$ fish in Lake B. Based on the table, about how many of the fish in Lake B would be expected to be trout?`,
      options: ['$1{,}920$', '$3{,}000$', '$840$', '$2{,}625$'],
      correctAnswer: 1,
      explanation: `The population is Lake B only, so the rate comes from the Lake B row: $\\frac{70}{140} = 0.50$, and $0.50(6{,}000) = 3{,}000$. The value $1{,}920$ uses the Trout column rate $\\frac{160}{500}$, which blends all three lakes. $840$ uses $\\frac{70}{500}$, and $2{,}625$ uses $\\frac{70}{160}$, the share of tagged trout that came from Lake B.`
    },
    {
      id: 'prob-adv-p1-q8',
      type: 'quiz' as const,
      question: `A wildlife team tagged $500$ fish in three lakes.

| | Trout | Bass | Perch | Total |
|---|---|---|---|---|
| Lake A | 54 | 81 | 45 | 180 |
| Lake B | 70 | 42 | 28 | 140 |
| Lake C | 36 | 99 | 45 | 180 |
| Total | 160 | 222 | 118 | 500 |

The $500$ tagged fish are representative of all $20{,}000$ fish in the three lakes. Among the fish in the three lakes that are not perch, about how many would be expected to be in Lake C?`,
      options: ['$5{,}400$', '$7{,}068$', '$7{,}200$', '$15{,}280$'],
      correctAnswer: 0,
      explanation: `The tagged fish that are not perch and are in Lake C number $36 + 99 = 135$, so the expected count is $\\frac{135}{500}(20{,}000) = 5{,}400$. The value $7{,}068$ applies the conditional rate $\\frac{135}{382}$ to all $20{,}000$ fish instead of to the fish that are not perch. $7{,}200$ counts every Lake C fish, perch included, and $15{,}280$ stops at the number of fish that are not perch.`
    }
  ]
}
