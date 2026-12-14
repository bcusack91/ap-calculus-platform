export const mcatPsychDisordersPart3Data = {
  topicSlug: 'mcat-psychology-behavior-disorders-mcat',
  sections: [
    {
      id: 'dis3-intro',
      type: 'text' as const,
      content: `# Psychological Disorders

**Part 3 of 4 — Personality, Dissociative, Somatic & Neurocognitive Disorders**

### Personality Disorders (enduring, inflexible, pervasive patterns from early adulthood)

Personality disorders are enduring, inflexible patterns, present from early adulthood and stable across situations. They are **ego-syntonic** (experienced as "just how I am") — a key contrast with the ego-dystonic distress of anxiety disorders — and are grouped in three clusters:

- **Cluster A — odd/eccentric** (social detachment, suspicion): **paranoid** (pervasive distrust); **schizoid** (genuine indifference to relationships, flat); **schizotypal** (eccentric beliefs, magical thinking, perceptual oddities — schizophrenia-spectrum but no frank psychosis)

- **Cluster B — dramatic/erratic** (emotion dysregulation, self-focus): **antisocial** (violation of others' rights, deceit, lack of remorse; ≥ 18 with conduct disorder history before 15); **borderline** (unstable relationships/self-image/affect, abandonment terror, **splitting** — all-good/all-bad, self-harm risk); **histrionic** (attention-seeking emotionality); **narcissistic** (grandiosity, need for admiration, fragile self-esteem beneath)

- **Cluster C — anxious/fearful** (anxiety-driven rigidity): **avoidant** (desires closeness but fears rejection — contrast schizoid's indifference); **dependent** (submissive clinging, cannot decide alone); **obsessive-compulsive personality disorder (OCPD)** (perfectionism and control as a worldview)

**OCD vs. OCPD** — a guaranteed item: OCD has intrusive obsessions and anxiety-driven rituals the person finds alien (ego-dystonic); OCPD is a lifelong, ego-syntonic perfectionism with NO true obsessions or compulsions — the person endorses the standards, others suffer them.`
    },
    {
      id: 'dis3-quiz1',
      type: 'multiple-choice' as const,
      content: `**Clusters, Dissociation & Neurocognitive Disorders** 🎯`,
      exercise: {
        questions: [
          {
            question: `A 30-year-old lifelong loner dresses eccentrically, believes he can sense "energy fields" that guide his decisions, reports occasional fleeting sensations of a presence nearby, but has never had frank hallucinations or fixed delusions and maintains reality testing. The best classification is:`,
            options: [`Schizophrenia, given his magical beliefs and perceptual disturbances`, `Schizoid personality disorder, given his lifelong social detachment`, `Obsessive-compulsive disorder, given his ritualized decision-making`, `Schizotypal personality disorder, with cognitive oddities short of psychosis`],
            correctAnswer: 3,
            yield: 'MEDIUM',
            explanation: `Odd beliefs, unusual perceptual experiences, and social discomfort forming a stable personality pattern — without meeting psychosis criteria — define schizotypal personality disorder, the schizophrenia-spectrum member of Cluster A. Schizoid presents with indifference and flatness but WITHOUT the cognitive-perceptual oddities; schizophrenia requires frank delusions/hallucinations with functional collapse and duration criteria he does not meet.`
          },
          {
            question: `An accountant is proud of standards so exacting that projects stall and colleagues quit; he sees no problem — others are simply careless. Unlike a patient with OCD, he lacks:`,
            options: [`Ego-dystonic obsessions and the compulsions that relieve them`, `Any measurable impact of his traits on his occupational functioning`, `Membership in the anxious-fearful Cluster C of personality disorders`, `Any capacity for insight into his thoughts, motives, or behavior at all`],
            correctAnswer: 0,
            yield: 'HIGH',
            explanation: `The OCD/OCPD divide runs on two rails: symptom form (true obsessions and neutralizing rituals vs pervasive perfectionism and control) and the patient's stance (distressing and alien vs embraced as correct). His pattern harms functioning — via others' suffering and stalled work — so the claim of no occupational impact is false; OCPD is indeed Cluster C, and global lack of insight overstates the case.`
          }
        ]
      }
    },
    {
      id: 'dis3-intro-2',
      type: 'text' as const,
      content: `### Dissociative Disorders (disrupted integration of memory, identity, perception)

- **Dissociative identity disorder**: ≥ 2 distinct personality states with recurrent gaps in recall; strongly associated with severe early trauma; controversial but tested descriptively
- **Dissociative amnesia**: inability to recall important autobiographical information, usually trauma-linked, beyond ordinary forgetting — may include **fugue** (sudden travel with identity confusion)
- **Depersonalization/derealization disorder**: recurrent detachment from self (observing oneself from outside) or surroundings (world feels unreal), with **intact reality testing** — the person knows the experience is "not real," which separates it from psychosis

### Somatic Symptom & Related Disorders (distress expressed through the body)

- **Somatic symptom disorder**: ≥ 1 distressing physical symptom PLUS excessive thoughts/anxiety/time devoted to it — the symptom may or may not have medical explanation; the DISORDER lies in the disproportionate response
- **Illness anxiety disorder**: preoccupation with HAVING a serious disease with minimal or no somatic symptoms
- **Conversion disorder (functional neurological symptom disorder)**: neurological deficits (paralysis, blindness, seizures) incompatible with recognized pathology — deficits are NOT consciously produced
- Contrast: **factitious disorder** (classified in this same DSM-5 chapter, but symptoms are intentionally produced) = intentional symptom production for the sick ROLE; **malingering** = intentional production for EXTERNAL gain (not a mental disorder)

### Neurocognitive Disorders (the biological-psychology bridge)

| | **Alzheimer's disease** | **Parkinson's disease** |
|--|------------------------|-------------------------|
| Pathology | **Amyloid-beta plaques**, **neurofibrillary tau tangles**, cortical/hippocampal atrophy, **acetylcholine** deficit | **Substantia nigra** degeneration → striatal **dopamine** deficit; **Lewy bodies** (alpha-synuclein) |
| Presentation | Insidious memory loss (anterograde first) → language, visuospatial, executive decline | Motor triad: **resting tremor, rigidity, bradykinesia**; postural instability; dementia may develop late |
| Treatment logic | Cholinesterase inhibitors (symptomatic) | **L-DOPA** (dopamine precursor crossing the blood-brain barrier) |

**Delirium** vs. dementia: delirium is ACUTE, fluctuating, with impaired attention/arousal and usually a medical precipitant (infection, drugs) — reversible; dementia is chronic, progressive, with attention relatively spared early.

<!-- yield:low -->
- Depression in the elderly ("pseudodementia") can mimic dementia but shows quick, low-effort "I don't know" responses (people with dementia tend to try hard and confabulate) and improves with mood treatment.
<!-- /yield -->`
    },
    {
      id: 'dis3-quiz1-2',
      type: 'multiple-choice' as const,
      content: `**Quick check: Dissociative Disorders (disrupted integration of memory, identity, perception)** 🎯`,
      exercise: {
        questions: [
          {
            question: `After a disaster, a woman is found in another city, unaware of how she traveled there and unable to recall her name or history; medical workup is negative. Weeks later her autobiographical memory returns. This episode is best described as:`,
            options: [`Korsakoff syndrome from thiamine deficiency after the disaster`, `Anterograde amnesia from hippocampal injury sustained in the disaster`, `Dissociative amnesia with fugue, precipitated by the trauma`, `Malingering, feigning memory loss to escape the aftermath`],
            correctAnswer: 2,
            yield: 'MEDIUM',
            explanation: `Sudden, selective loss of autobiographical identity after trauma, unexplained travel, negative workup, and later full recovery compose dissociative amnesia with fugue. Organic amnesias (Korsakoff, hippocampal) impair NEW learning and do not selectively erase identity while sparing skills — nor do they remit wholesale. Malingering requires evidence of intentional production for external gain, which nothing here supports.`
          },
          {
            question: `An 82-year-old with three years of slowly worsening memory from Alzheimer's disease becomes drowsy and inattentive two days after starting a new sleep medication, and her lucidity now waxes and wanes through the day. The best account of this new change is:`,
            options: [`Expected progression of her Alzheimer's disease over these two days`, `Delirium on top of dementia, given acute, fluctuating inattention`, `Normal age-related forgetfulness made worse by poor sleep`, `A conversion disorder triggered by the change in medication`],
            correctAnswer: 1,
            yield: 'MEDIUM',
            explanation: `Delirium is defined by rapid onset, fluctuation, and a primary disturbance of ATTENTION and arousal, typically precipitated by drugs, infection, or metabolic insult, and it can sit on top of an existing dementia, which raises the risk. Alzheimer's progresses over months to years with attention relatively preserved early, so a two-day change is not its expected progression. Ordinary forgetfulness does not produce drowsiness and fluctuating attention, and conversion disorder involves neurological deficits incompatible with anatomy, not a fluctuating confusional state. The fix is to find and remove the cause, here most likely the new drug.`
          }
        ]
      }
    },
    {
      id: 'dis3-worked',
      type: 'text' as const,
      content: `### Worked Example — A Differential-Sorting Passage, Fully Read

**Problem 1.** Patient 1, 74, hospitalized with pneumonia: by night two she is agitated, sees IV tubing as snakes, drifts in and out, and cannot hold attention; "sharp as a tack" last week. Patient 2, 71: two years of worsening memory, now lost on familiar routes; alert and attentive.

- **(a)** What is Patient 1's diagnosis, and how is it treated?
- **(b)** What is Patient 2's diagnosis, and what is its most likely cause?
- **(c)** Both have memory trouble. Which axis separates them fastest?

**(a) Delirium.** Abrupt onset, a FLUCTUATING course, impaired attention and arousal, visual misperceptions and a medical precipitant (infection) make delirium: a reversible emergency, treated by finding the cause.

**(b) Alzheimer's dementia.** An insidious two-year decline with intact attention is a major neurocognitive disorder. Anterograde-first memory loss with spatial disorientation makes Alzheimer's the leading cause (hippocampus first, plaques and tangles, cholinergic deficit).

**(c) Attention.** The attention axis, not memory, is the fastest delirium/dementia discriminator: impaired in Patient 1, spared in Patient 2.

**Problem 2.** Patient 3, 29, has sudden left-arm paralysis after witnessing a violent assault. Reflexes, imaging, and nerve conduction are normal, the "paralyzed" arm steers away from her face when dropped, and she seems strikingly untroubled.

- **(a)** Which diagnosis fits?
- **(b)** Why not malingering or factitious disorder?
- **(c)** Should her calm indifference drive the diagnosis?

**(a) Conversion disorder.** Normal studies plus a finding no lesion explains (the dropped arm steering clear of her face) make functional neurological symptom disorder (conversion disorder). It often follows a stressor, but DSM-5 does not require one. The deficit is not consciously feigned.

**(b) No sign of intent.** No external incentive is evident, ruling out malingering, and she is not fabricating symptoms to occupy the sick role, ruling out factitious disorder.

**(c) No.** The calm indifference is a classically described but nonspecific feature. Do not diagnose on it alone.`
    },
    {
      id: 'dis3-quiz1-3',
      type: 'multiple-choice' as const,
      content: `**Quick check: Worked Example: A Differential-Sorting Passage, Fully Read** 🎯`,
      exercise: {
        questions: [
          {
            question: `Match the pathology to the disease: amyloid-beta plaques and tau neurofibrillary tangles with early hippocampal atrophy versus Lewy bodies with degeneration of the substantia nigra. Respectively, these describe:`,
            options: [`Parkinson's disease, then Alzheimer's disease`, `Alzheimer's disease, then Parkinson's disease`, `Delirium, then Korsakoff syndrome`, `Conversion disorder, then schizotypal personality disorder`],
            correctAnswer: 1,
            yield: 'HIGH',
            explanation: `Plaques, tangles, hippocampal-first atrophy, and cholinergic loss define Alzheimer's (hence cholinesterase inhibitors and anterograde-first memory failure); nigral degeneration with alpha-synuclein Lewy bodies and striatal dopamine deficit defines Parkinson's (hence L-DOPA and the motor triad). Keeping the transmitter-structure-treatment triplets paired is the highest-yield neurocognitive fact set on the exam.`
          },
          {
            question: `After witnessing a serious car crash, a woman suddenly cannot see. Eye exams, imaging and reflexes are normal, she gains nothing from being ill, and she is not producing symptoms on purpose. Which diagnosis fits best?`,
            options: [`Malingering`, `Factitious disorder`, `Conversion disorder`, `Illness anxiety disorder`],
            correctAnswer: 2,
            yield: 'HIGH',
            explanation: `A neurological symptom with normal studies that is not consciously produced fits conversion disorder (functional neurological symptom disorder), which often follows a stressor. Malingering requires an external incentive, and factitious disorder involves deliberately producing symptoms to occupy the sick role. Illness anxiety disorder is worry about having an illness, not a loss of function.`
          }
        ]
      }
    },
    {
      id: 'dis3-worked-2',
      type: 'text' as const,
      content: `**Problem 3.** Patient 4, 68, has a pill-rolling tremor at rest, cogwheel rigidity, slowed gait with reduced arm swing, and intact cognition.

- **(a)** Which disease is this, and what is its pathology?
- **(b)** What treatment follows?
- **(c)** How do antipsychotics connect to this picture?

**(a) Parkinson's disease.** Resting tremor + rigidity + bradykinesia is the Parkinson triad: substantia nigra dopaminergic loss with Lewy bodies.

**(b) L-DOPA.** It replaces the missing dopamine precursor.

**(c) A mirror across one transmitter.** D2-blocking antipsychotics produce this same picture pharmacologically (Part 2's nigrostriatal pathway), and excess dopamine therapy can produce psychotic symptoms.

**Problem 4.** The passage adds two staff members, both lifelong loners. One prefers solitude and feels nothing is missing. The other longs for friends but skips every gathering, sure he would be mocked.

- **(a)** Which personality disorder fits each?
- **(b)** Which cluster holds each?
- **(c)** What separates both from the four patients' disorders?

**(a) Schizoid, then avoidant.** The first is genuinely indifferent to relationships: schizoid. The second wants closeness but fears rejection: avoidant. The behavior is the same; the motive decides.

**(b) Cluster A, then Cluster C.** Schizoid sits with the odd/eccentric disorders (Cluster A); avoidant sits with the anxious/fearful ones (Cluster C).

**(c) Course.** Their patterns are lifelong and trait-like, from early adulthood. Each patient's disorder is a change from an earlier baseline, acute (delirium, conversion) or late-life (Alzheimer's, Parkinson's).`
    },
    {
      id: 'dis3-summary',
      type: 'text' as const,
      content: `### Key Takeaways — Part 3

- **Personality clusters.** A odd (paranoid, schizoid, schizotypal); B dramatic (antisocial, borderline, histrionic, narcissistic); C anxious (avoidant, dependent, OCPD).
- **Dissociative disorders.** DID (2+ identities, recall gaps), dissociative amnesia (possibly with fugue), depersonalization with reality testing intact.
- **The somatic family.** Somatic symptom disorder is an excessive response; illness anxiety is disease fear with few symptoms.
- **Neurocognitive pairs.** Alzheimer's: plaques, tangles, ACh loss; Parkinson's: nigral dopamine loss, Lewy bodies, L-DOPA.

**Common traps**

- **OCD vs. OCPD.** OCPD has no true obsessions or rituals; it is ego-syntonic perfectionism, unlike ego-dystonic OCD.
- **Schizoid vs. avoidant.** Schizoid people are indifferent to relationships; avoidant people want them but fear rejection.
- **Delirium as dementia.** Acute onset, fluctuation and impaired attention mark delirium; memory trouble occurs in both.
- **Conversion as faking.** Conversion deficits are not conscious; factitious seeks the sick role, malingering external gain.

<!-- yield:low -->
**Low-yield extras**

- Depressive "pseudodementia" in the elderly mimics dementia but gives quick, low-effort "I don't know" answers and lifts with mood treatment.
<!-- /yield -->`
    }
  ]
};
