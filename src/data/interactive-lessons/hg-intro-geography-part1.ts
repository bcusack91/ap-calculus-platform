export const hgIntroGeographyPart1Data = {
  topicSlug: 'hg-intro-geography',
  sections: [
    {
      id: 'hgintrog1-intro',
      type: 'text' as const,
      content: `
# 🌍 Introduction to Geography

**Part 1 of 7 — Geographic Thinking**

---

| Section |
|---------|
| 📖 What Geographers Do |
| The Spatial Perspective |
| 📌 Five Themes & Tobler's First Law |
| Site vs. Situation |

> 🔑 **Key Concept:** Geography is **not** "memorizing capitals." On the AP exam it is the **systematic analysis of spatial patterns and processes** — *where* things are, *why they are there*, and *what difference it makes*.
      `
    },
    {
      id: 'hgintrog1-themes',
      type: 'text' as const,
      content: `
## 📖 What Geographers Actually Study

The discipline asks four signature questions every time:

| Question | What It Probes | Example |
|----------|----------------|---------|
| **Where** is it? | Location, distribution | Why are tornadoes concentrated in "Tornado Alley"? |
| **Why there**? | Causes of the spatial pattern | Why did Detroit, not Mobile, become the U.S. auto capital? |
| **Why care**? | Consequences for people & environment | What happens to Bangladesh as sea level rises? |
| **How is it changing**? | Process over time | How is the U.S. Sun Belt redistributing population? |

### The Five Themes of Geography (NCGE, 1984)

| Theme | Definition | AP Exam Hook |
|-------|------------|--------------|
| **Location** | Absolute (lat/long, street address) vs. relative (relation to other places) | Memphis: 35°N 90°W (absolute); on the Mississippi 200 mi N of New Orleans (relative) |
| **Place** | Physical + human characteristics that give a location identity | Las Vegas = neon, casinos, desert, water-stressed |
| **Human-Environment Interaction** | How people modify, adapt to, and depend on the environment | Dutch polders, Japanese terraced rice, Phoenix air-conditioning |
| **Movement** | Flows of people, goods, ideas, capital | Remittances from U.S. → Mexico; H1N1 spread along airline routes |
| **Region** | An area unified by one or more characteristics | Corn Belt, Bible Belt, Eurozone |

> ⚠️ **AP Alert:** The CED replaced the Five Themes with seven **course skills**, but the themes still appear in MCQ stems as scaffolding language. Recognize them.
      `
    },
    {
      id: 'hgintrog1-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Concept Check** 🎯
      `,
      exercise: {
        questions: [
          {
            question: "A researcher maps every Walmart in the U.S. and notes that openings move outward from a single Arkansas store along the interstate system. The strongest geographic concept at work is:",
            options: [
              "Movement: an innovation spreading from its original hearth",
              "Place: the distinct identity each town gives its store",
              "Location: the exact coordinates recorded for each store",
              "Human-environment interaction: adapting stores to climate"
            ],
            correctAnswer: 0,
            explanation: "Walmart spread outward from its first store in Rogers, Arkansas, near its Bentonville headquarters, along transport corridors. That is diffusion from a hearth, which the Five Themes place under Movement. Local identity, coordinates and climate adaptation do not describe the spread."
          },
          {
            question: "Which statement gives the relative — not absolute — location of New Orleans?",
            options: [
              "29.95° N, 90.07° W, measured from the Equator and Greenwich",
              "About 600 miles south of St. Louis, near the Gulf",
              "600 Decatur Street in the French Quarter of New Orleans",
              "Grid zone 15R in the Universal Transverse Mercator system"
            ],
            correctAnswer: 1,
            explanation: "Relative location describes a place by its relation to other places, here its distance from St. Louis and its position near the Gulf of Mexico. Latitude and longitude, a street address and a UTM grid zone all fix an absolute position."
          }
        ]
      }
    },
    {
      id: 'hgintrog1-spatial',
      type: 'text' as const,
      content: `
## 📌 The Spatial Perspective & Tobler's First Law

> **All places are related to one another, but places that are close together are more strongly related than places that are far apart.** (Summary of the law the geographer Waldo Tobler stated in 1970)

Tobler's First Law is the foundation of **spatial autocorrelation**: nearby places are usually more similar than far-apart places (housing prices, dialects, disease outbreaks, vegetation).

### Core Spatial Concepts

| Concept | Definition | Real-World Hook |
|---------|------------|-----------------|
| **Distance decay** | Interaction declines as distance increases | You text your roommate hourly, your hometown friend monthly, your study-abroad host yearly |
| **Friction of distance** | Distance imposes a cost (time, money, effort) on interaction | Why FedEx hubs cluster in Memphis (low friction to most U.S. cities) |
| **Time-space convergence** | Improved transport/communication makes distant places "closer" | NYC ↔ London: 6 weeks (1840 sail), 7 hours (today) |
| **Space-time compression** | The lived feeling that the world is shrinking (Harvey, 1989) | Real-time TikTok trends in Manila, Lagos, and Lima within hours |
| **Site** | Internal physical characteristics of a place | Manhattan: bedrock supports skyscrapers, deep harbor |
| **Situation** | Location relative to other places | Manhattan: at the mouth of the Hudson, hub of the U.S. Atlantic seaboard |

> 🔑 **Why This Matters:** When the AP asks "Why did X locate at Y?" your answer must distinguish **site** (the local physical traits) from **situation** (the relational geography). High-scoring FRQs always do both.
      `
    },
    {
      id: 'hgintrog1-input',
      type: 'input-boxes' as const,
      content: `
**Applied Recall (exact-term answers)** ✍️

1) Tobler's First Law states that "near things are more related than distant things." What single term names the phenomenon where interaction *declines* with distance?

2) Two New York City restaurants both occupy roughly the same lot, but one is at the corner of a busy subway exit and the other is on a quiet side street. What term describes a location's relationship to *other* places (transport, hubs, surrounding city)?

3) NYC and London were 6 weeks apart by sail in 1840 and are 7 hours apart by jet today. What term describes this measurable drop in travel time between places as transport improves?

Use the exact term from the lesson.
      `,
      exercise: {
        boxes: 3,
        correctAnswers: ["Distance decay", "Situation", "Time-space convergence"],
        hint1: "Two words. The principle that 'the farther away, the less interaction.'",
        hint2: "The opposite of 'site.' Describes a place's relational geography.",
        hint3: "Two words, the first hyphenated. Measures how travel time between places falls.",
        explanation: "Distance decay — interaction falls with distance. Situation — a place's position relative to other places. Time-space convergence — distance shrinks as transport/communication improves."
      }
    },
    {
      id: 'hgintrog1-dropdown',
      type: 'dropdown-select' as const,
      content: `
**Apply the Themes** 🔍
      `,
      exercise: {
        dropdowns: [
          {
            label: "Mumbai's Dharavi slum residents recycle 80% of the city's plastic, adapting to scarce land and waste services. Best-fit theme: ___",
            options: ["Human-Environment Interaction", "Movement and diffusion of ideas", "Place and its local character", "Absolute and relative location"]
          },
          {
            label: "TikTok dances spread from Atlanta teens to Manila to São Paulo within 48 hours. Best-fit concept: ___",
            options: ["Time-space compression", "Distance decay", "Friction of distance", "Relocation diffusion"]
          },
          {
            label: "Singapore's deep-water harbor, equatorial rainfall, and lack of typhoons make it a natural port. Best-fit concept: ___",
            options: ["Site", "Situation", "Region", "Movement"]
          }
        ],
        correctAnswers: ["Human-Environment Interaction", "Time-space compression", "Site"],
        hint1: "Residents are modifying and adapting to their environment.",
        hint2: "Coined by Harvey to describe the felt shrinking of the world.",
        hint3: "The internal physical traits of a place — not its relation to others.",
        explanation: "Dharavi recycling = adaptation/modification = HEI. Global TikTok trends = time-space compression (Harvey). Singapore's harbor + climate = site characteristics, distinct from its situation as a Strait of Malacca chokepoint."
      }
    },
    {
      id: 'hgintrog1-strategy',
      type: 'text' as const,
      content: `
## ⚡ Common Misconceptions & AP Strategy

### Misconceptions to Avoid
- **"Geography = capitals"**: AP HG is not trivia. It is *spatial reasoning*.
- **Site ≠ Situation**: Site = internal physical (soil, harbor, climate). Situation = relational (near hubs, on a trade route). Confusing these is the #1 FRQ error.
- **Tobler's Law has limits**: Tribal kin networks, religious diasporas, and global financial flows can defeat distance decay (e.g., the Mumbai–Silicon Valley tech corridor).

### AP Strategy Moves
- For "Why is X located at Y?" → write **two sentences**: one for site, one for situation.
- For diffusion questions → identify the **hearth**, the **mechanism** (relocation vs. expansion), and the **type** (contagious / hierarchical / stimulus).
- On stimulus-based MCQs, scan the map for the **scale** (local, regional, global) before reading options — wrong scale = wrong answer.
- Know the idea behind the quotation: interaction and similarity decline with distance (**distance decay**, the CED's term).
      `
    },
    {
      id: 'hgintrog1-applied',
      type: 'multiple-choice' as const,
      content: `
**Applied Scenarios** 🎯
      `,
      exercise: {
        questions: [
          {
            question: "Researchers find that childhood asthma rates are nearly identical on adjoining city blocks but vary widely between blocks 2 miles apart. Which geographic principle is most directly demonstrated?",
            options: [
              "Spatial autocorrelation, as in Tobler's First Law",
              "Time-space convergence through faster transit",
              "Hierarchical diffusion from larger to smaller places",
              "Absolute location of each city block"
            ],
            correctAnswer: 0,
            explanation: "Near things being more similar than far things — and the asthma rates clustering by block — is spatial autocorrelation, the formal expression of Tobler's First Law."
          },
          {
            question: "A start-up chooses Memphis, TN over Birmingham, AL because Memphis sits at the convergence of FedEx's overnight network, I-40/I-55, the Mississippi River, and major rail lines. The decision is best explained by:",
            options: [
              "Memphis's site: its soil, bedrock and local climate",
              "Memphis's situation relative to transport routes",
              "Time-space compression, which shrinks every city's travel times",
              "Distance decay, which weakens Birmingham's pull with distance"
            ],
            correctAnswer: 1,
            explanation: "Site means the local physical traits of a place; situation means its relation to other places and networks. Memphis's advantage comes entirely from its connections to FedEx's hub, the interstates, the river and rail lines, so it is a situation argument."
          }
        ]
      }
    }
  ]
}
