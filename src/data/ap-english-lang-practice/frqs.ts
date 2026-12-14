import type { SAQItem } from '@/components/FullLengthPracticeExam'

/**
 * AP English Language & Composition — 3 FRQs in 135 minutes (45 min each, plus 15-min reading period).
 *
 *   Q1 Synthesis        — argue a position using 6 provided sources (we describe sources)
 *   Q2 Rhetorical Analysis — analyze rhetorical choices in a passage
 *   Q3 Argument         — defend, challenge, or qualify a claim
 *
 * Each essay is scored out of 6 on the official analytic rubric: Row A Thesis (1 point),
 * Row B Evidence & Commentary (4 cumulative checkboxes mirroring the official level
 * descriptors; check 1..4 in order), Row C Sophistication (1 point).
 */

export const FRQS: SAQItem[] = [
  /* ---------- Q1: SYNTHESIS ---------- */
  {
    type: 'saq',
    topic: 'frq-synthesis',
    stimulus: `**FRQ #1 — Synthesis Essay (suggested time: 40 minutes, plus 15-minute reading period)**

**Topic: Public Libraries in the Digital Age**

Public libraries in the United States have faced sustained pressure to redefine their mission. Some communities have responded by transforming libraries into multi-service "civic hubs" offering Wi-Fi, job training, social-work referrals, and makerspace programs; others have argued that libraries should refocus on books, study space, and the protection of free, unmediated access to information.

**Sources (summaries provided in lieu of full passages):**
- **Source A** — Pew Research Center survey (2023): 73% of Americans aged 16+ used a public library in the past 12 months; 54% used library digital services (e-books, Wi-Fi, online databases).
- **Source B** — Editorial from a small-town newspaper: argues that the local library has become "a daytime shelter and tech-help desk" and is no longer a place where students can study quietly.
- **Source C** — Statement from the American Library Association: defends expanded services as essential to libraries\' historic mission of "equitable access" in an era of declining public infrastructure.
- **Source D** — Bar chart showing municipal funding for libraries: nationally flat in real dollars since 2008, while program offerings have expanded by ~40%.
- **Source E** — Op-ed by a librarian: describes spending more time mediating conflicts and less time on collections work; warns that staff burnout is high.
- **Source F** — Photograph: a brightly lit library room with adults at computers, a child reading, and a sign reading "Tax-Help Wednesdays."

**Prompt:** Carefully read the six sources. Then, in an essay that synthesizes at least three of the sources, develop a defensible position on the extent to which public libraries should expand beyond their traditional role to provide a wider range of community services.`,
    parts: [
      {
        prompt: '**Thesis (1 point):** State a defensible thesis that responds to the prompt by taking a clear position on whether (and to what extent) libraries should expand into broader community services. (Restating the prompt or describing without taking a position earns 0 points.)',
        rubric: '1 pt: thesis is defensible and responsive to the prompt. Acceptable positions: full expansion, partial/qualified expansion, or refocusing on traditional mission. The thesis must be a single arguable claim; mere description or restatement = 0 pts.',
      },
      {
        prompt: '**Evidence & Commentary (4 points):** Select at least 3 sources and use them as evidence. Explain how each source supports your line of reasoning, and accurately attribute each source.',
        rubric: [
          { id: 'b1', label: '1 pt — Evidence from at least two sources, mostly summarized', description: 'Provides evidence from or references at least two of the provided sources, but summarizes it without explaining how it supports the argument. Sources must be attributed, e.g., "(Source A)" or "according to the Pew survey."' },
          { id: 'b2', label: '1 pt — Evidence from at least three sources, with some explanation', description: '(Cumulative: check only if you checked b1.) References at least three of the provided sources and explains how some of the evidence relates to the argument, even if no line of reasoning is established yet or the reasoning is faulty.' },
          { id: 'b3', label: '1 pt — Specific evidence from at least three sources supports all claims in a line of reasoning', description: '(Cumulative: check only if you checked b1–b2.) Every claim in the line of reasoning is supported by specific evidence from at least three sources, and the essay explains how some of that evidence supports the reasoning.' },
          { id: 'b4', label: '1 pt — Commentary consistently explains how the evidence supports the line of reasoning', description: '(Cumulative: check only if you checked b1–b3.) Specific evidence from at least three sources supports every claim, AND the commentary consistently and explicitly explains how each piece of evidence advances the line of reasoning (not just that it agrees with the thesis).' },
        ],
      },
      {
        prompt: '**Sophistication (1 point):** Demonstrate sophistication of thought by qualifying or complicating the argument, situating it in a broader context, articulating implications, or using vivid and persuasive style throughout.',
        rubric: '1 pt awarded for ONE of the following sustained throughout (not in a single sentence): (a) crafting a nuanced argument that engages tensions across sources (e.g., funding flat but services expanding), (b) articulating implications beyond the prompt (e.g., what library mission says about public infrastructure generally), (c) consistently vivid and persuasive prose. NOT awarded for hedging, broad sweeping claims, or formulaic concessions.',
      },
    ],
  },

  /* ---------- Q2: RHETORICAL ANALYSIS ---------- */
  {
    type: 'saq',
    topic: 'frq-rhetorical-analysis',
    stimulus: `**FRQ #2 — Rhetorical Analysis Essay (suggested time: 40 minutes)**

The following passage is from the final pages of the chapter "Hetch Hetchy Valley" in *The Yosemite* (1912) by the naturalist John Muir, a founder of the Sierra Club. The city of San Francisco had asked the federal government for permission to dam Hetch Hetchy, a valley inside Yosemite National Park, and turn it into a reservoir. Muir wrote for a national audience while Congress was still deciding. Read the passage carefully.

> That any one would try to destroy such a place seems incredible; but sad experience shows that there are people good enough and bad enough for anything. The proponents of the dam scheme bring forward a lot of bad arguments to prove that the only righteous thing to do with the people\'s parks is to destroy them bit by bit as they are able. Their arguments are curiously like those of the devil, devised for the destruction of the first garden—so much of the very best Eden fruit going to waste; so much of the best Tuolumne water and Tuolumne scenery going to waste. Few of their statements are even partly true, and all are misleading.
>
> Thus, Hetch Hetchy, they say, is a "low-lying meadow." On the contrary, it is a high-lying natural landscape garden, as the photographic illustrations show.
>
> "It is a common minor feature, like thousands of others." On the contrary it is a very uncommon feature; after Yosemite, the rarest and in many ways the most important in the National Park.
>
> "Damming and submerging it 175 feet deep would enhance its beauty by forming a crystal-clear lake." Landscape gardens, places of recreation and worship, are never made beautiful by destroying and burying them. The beautiful sham lake, forsooth, should be only an eyesore, a dismal blot on the landscape, like many others to be seen in the Sierra. ...
>
> These temple destroyers, devotees of ravaging commercialism, seem to have a perfect contempt for Nature, and, instead of lifting their eyes to the God of the mountains, lift them to the Almighty Dollar.
>
> Dam Hetch Hetchy! As well dam for water-tanks the people\'s cathedrals and churches, for no holier temple has ever been consecrated by the heart of man.
>
> — John Muir, *The Yosemite* (1912), Chapter 16

**Prompt:** In a well-constructed essay, analyze the rhetorical choices Muir makes to convey his message to his audience. In your response you should do the following:
- Respond to the prompt with a defensible thesis that analyzes the writer\'s rhetorical choices.
- Select and use evidence to develop your line of reasoning.
- Explain the relationship between the evidence and your thesis.
- Demonstrate an understanding of the rhetorical situation.`,
    parts: [
      {
        prompt: '**Thesis (1 point):** State a defensible thesis that analyzes the writer\'s rhetorical choices.',
        rubric: '1 pt: responds to the prompt with a defensible thesis that analyzes the writer\'s rhetorical choices. Examples: "Muir quotes the dam\'s supporters and corrects them one claim at a time, then recasts the valley as a temple, so that a dispute about a water supply becomes a question of desecration." Mere description ("Muir uses ethos, pathos, and logos") without linking to purpose = 0 pts.',
      },
      {
        prompt: '**Evidence & Commentary (4 points):** Provide specific evidence from the passage and explain how that evidence supports your thesis. Discuss how the writer\'s rhetorical choices contribute to his purpose.',
        rubric: [
          { id: 'b1', label: '1 pt — Evidence is mostly general and summarized', description: 'Provides evidence that is mostly general and summarizes it, without yet explaining how it supports the argument. (An essay with no relevant evidence earns none of the Row B points.)' },
          { id: 'b2', label: '1 pt — Some specific, relevant evidence, with some explanation', description: '(Cumulative: check only if you checked b1.) Provides some specific, relevant evidence and explains how some of it relates to the argument, even if no line of reasoning is established yet or the reasoning is faulty.' },
          { id: 'b3', label: '1 pt — Specific evidence supports all claims; at least one rhetorical choice explained', description: '(Cumulative: check only if you checked b1–b2.) Specific evidence supports every claim in a line of reasoning, the essay explains how some of the evidence supports that reasoning, AND it explains how at least one rhetorical choice contributes to Muir\'s argument, purpose, or message.\nPossible rhetorical choices to discuss (any 2–3 well-developed):\n• Quote-and-correct structure ("they say ... On the contrary"): puts each claim of the dam\'s supporters on the page and answers it at once, so he appears to have heard the other side and found it false.\n• Repetition of "On the contrary": a parallel frame that makes the corrections feel like a list of errors.\n• Allusion to Eden and the devil ("the destruction of the first garden"): casts the supporters as tempters and the valley as a paradise about to be lost.\n• Religious diction ("temple," "worship," "cathedrals and churches," "consecrated"): moves the valley from the category of resource to the category of sacred place.\n• Loaded labels ("temple destroyers," "ravaging commercialism," "the Almighty Dollar"): sets worship of money against worship of God.\n• Possessive "the people\'s parks" and "the people\'s cathedrals": claims the valley for the whole public, not for one city.\n• Exclamation and analogy in the close ("Dam Hetch Hetchy! As well dam ..."): a short outburst followed by a comparison that makes the plan sound absurd.\n• Tone: indignant and scornful ("forsooth," "sham lake"), in contrast with the factual corrections that come before.' },
          { id: 'b4', label: '1 pt — Consistent commentary; multiple rhetorical choices explained', description: '(Cumulative: check only if you checked b1–b3.) Commentary consistently explains how the evidence supports the line of reasoning, AND explains how multiple rhetorical choices contribute to Muir\'s argument, purpose, or message.' },
        ],
      },
      {
        prompt: '**Sophistication (1 point):** Demonstrate sophistication of thought.',
        rubric: '1 pt awarded for sustained sophistication: (a) explaining the broader rhetorical situation (a naturalist addressing a national public in 1912 while Congress weighed a city\'s need for water, at a time when national parks were a new idea), (b) explaining tensions in his stance (point-by-point factual correction joined to open scorn and religious language; a city\'s real need for water that the passage does not weigh), (c) vivid and persuasive style throughout. Not awarded for hedging or oversimplified concessions.',
      },
    ],
  },

  /* ---------- Q3: ARGUMENT ---------- */
  {
    type: 'saq',
    topic: 'frq-argument',
    stimulus: `**FRQ #3 — Argument Essay (suggested time: 40 minutes)**

The American novelist Marilynne Robinson has written:

> *"The notion that there is no use in talking about anything that cannot be measured is one of the most impoverishing assumptions of our time."*

In a well-written essay, take a position on the extent to which you agree or disagree with Robinson\'s claim about measurement. Use appropriate, specific evidence from your reading, observation, or experience to support your argument.`,
    parts: [
      {
        prompt: '**Thesis (1 point):** State a defensible thesis that responds to the prompt and stakes out a clear position on Robinson\'s claim.',
        rubric: '1 pt: defensible thesis. May agree, disagree, or qualify. Examples: full agreement ("Robinson is right; some of what matters most cannot be quantified"); full disagreement ("Measurement, far from impoverishing, is what allows us to talk seriously about anything at scale"); qualification ("Robinson is right about love and meaning, but the failure to measure has its own costs in policy"). 0 pts: restatement, summary, or no clear position.',
      },
      {
        prompt: '**Evidence & Commentary (4 points):** Provide specific evidence from your reading, observation, or experience and use it to develop a coherent line of reasoning.',
        rubric: [
          { id: 'b1', label: '1 pt — Evidence is mostly general and summarized', description: 'Provides evidence that is mostly general and summarizes it, without yet explaining how it supports the argument. (An essay with no relevant evidence earns none of the Row B points.)' },
          { id: 'b2', label: '1 pt — Some specific, relevant evidence, with some explanation', description: '(Cumulative: check only if you checked b1.) Provides some specific, relevant evidence and explains how some of it relates to the argument, even if no line of reasoning is established yet or the reasoning is faulty.' },
          { id: 'b3', label: '1 pt — Specific evidence supports all claims in a line of reasoning', description: '(Cumulative: check only if you checked b1–b2.) Specific evidence supports every claim in a line of reasoning, and the essay explains how some of that evidence supports the reasoning.\nStrong responses use 2–3 well-developed examples drawn from literature, history, current events, science, or personal observation. Each example should be specific (named persons, works, events, dates where appropriate) and tied explicitly to the thesis.' },
          { id: 'b4', label: '1 pt — Commentary consistently explains how the evidence supports the line of reasoning', description: '(Cumulative: check only if you checked b1–b3.) Specific evidence supports every claim, AND the commentary consistently and explicitly explains how each piece of evidence advances the line of reasoning.\nAvoid: stacked examples without commentary; broad assertions ("Throughout history…"); examples that contradict the writer\'s own thesis without acknowledgment.' },
        ],
      },
      {
        prompt: '**Sophistication (1 point):** Demonstrate sophistication of thought.',
        rubric: '1 pt awarded ONLY for SUSTAINED sophistication, e.g.: (a) addressing tensions or complexities (the cost of measuring AND the cost of not measuring), (b) situating the claim in a broader cultural or epistemological context (the rise of metrics in education, healthcare, social media), (c) consistently vivid and persuasive prose. NOT awarded for a single concessionary sentence or a final qualifying clause tacked on at the end.',
      },
    ],
  },
]
