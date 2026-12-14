export const mcatSocioGroupsPart2Data = {
  topicSlug: 'mcat-sociology-groups-interaction-mcat',
  sections: [
    {
      id: 'grp2-intro',
      type: 'text' as const,
      content: `# Groups, Roles & Social Influence

**Part 2 of 2 — How Groups Bend Individuals: Conformity, Obedience & Group Decision Pathologies**

### Two Reasons People Conform

- **Normative social influence**: conforming to be LIKED/accepted — you know the group is wrong and comply anyway (public compliance, private disagreement).
- **Informational social influence**: conforming because you believe the group KNOWS better — in ambiguous situations others become your data (private acceptance, genuine belief change).

The classic line-judgment experiments (Asch) demonstrate the normative kind at full strength: with an UNAMBIGUOUS perceptual task, a substantial fraction of subjects publicly agreed with a unanimous wrong majority. The tested moderators:

- Conformity rises with group size, up to a plateau at about 3-4 confederates.
- Unanimity is critical: a single dissenter, even an incorrect one, collapses conformity.
- Private (written) responding nearly eliminates it, proving the influence was normative.

### Obedience — Authority as the Variable

The shock-learner experiments (Milgram) shifted the question from peer pressure to hierarchy: a majority of ordinary subjects delivered what they believed were dangerous shocks when a legitimate-seeming experimenter accepted responsibility and insisted. Obedience FELL when:

- the authority's legitimacy or proximity decreased (orders by phone, no lab coat, rundown office);
- the victim's suffering became closer or more visible;
- defiant peers modeled refusal.

The sociological reading: obedience is a property of the SITUATION'S authority structure far more than of individual character — subjects entered an "agentic state," treating themselves as instruments of another's will.`
    },
    {
      id: 'grp2-quiz1',
      type: 'multiple-choice' as const,
      content: `**Social Influence & Group Decisions** 🎯`,
      exercise: {
        questions: [
          {
            question: `In a line-judgment task with an obviously correct answer, a subject conforms to a unanimous wrong majority on public trials but answers correctly when responding in writing. Her public conformity reflected:`,
            options: [`Informational influence: she doubted her eyes`, `Deindividuation within the anonymous majority`, `Obedience to the experimenter's authority`, `Normative social influence, to avoid disapproval`],
            correctAnswer: 3,
            yield: 'ULTRA_HIGH',
            explanation: `The task was unambiguous and her private (written) answers stayed correct, so the group never changed her belief — she changed only her public behavior to avoid standing alone. That is normative influence's definition. Informational influence requires ambiguity and produces private acceptance; no authority figure issued orders, and her self-awareness was fully intact.`
          },
          {
            question: `Newcomers to an unfamiliar lab copy the safety habits they see colleagues using, and keep those habits even when working alone. This is best explained by:`,
            options: [`Informational influence, yielding private acceptance`, `Normative influence, yielding only public compliance`, `Obedience to a legitimate authority's orders`, `Group polarization of a shared initial lean`],
            correctAnswer: 0,
            yield: 'HIGH',
            explanation: `In an ambiguous situation others become data, so informational influence changes private belief, which is why the habits persist when no one is watching. Normative influence yields public compliance that fades in private. No one gave orders, so this is not obedience, and polarization describes discussion making a shared view more extreme.`
          }
        ]
      }
    },
    {
      id: 'grp2-intro-2',
      type: 'text' as const,
      content: `### Compliance Without Authority — the Foot in the Door

Between conformity and obedience sit compliance techniques: **foot-in-the-door** (small request first, large request later succeeds via self-perception consistency), **door-in-the-face** (large refused request makes the moderate follow-up look reasonable), and **lowballing** (commitment first, costs revealed after). Identify each by the SEQUENCE of requests.

### Presence Effects — The Audience in Your Nervous System

- **Social facilitation**: the mere presence of others improves performance on EASY/well-learned tasks and worsens it on HARD/novel tasks — arousal strengthens the dominant response, which is correct for practiced skills and wrong for unmastered ones. One principle, two directions: that asymmetry IS the exam question.
- **Social loafing**: individuals exert less effort when contributions are pooled and unidentifiable (rope-pulling teams). Antidotes follow from the mechanism: make individual output identifiable, raise task meaning, shrink the group.
- Facilitation vs. loafing discriminator: is the individual IDENTIFIABLE in front of others (facilitation conditions) or SUBMERGED in a pooled product (loafing conditions)?

### Deindividuation — The Self Dissolved

In crowds, anonymity + arousal + diffused responsibility can suspend self-awareness and internal standards: **deindividuation**, the mechanism behind mob behavior and online pile-ons (anonymity without physical crowds). It removes the self-monitoring that normally checks norm violations — linking directly to riots (collective behavior) and to why uniforms/masks change behavior.

### Group Decision Pathologies — The Confusable Pair

- **Groupthink**: cohesive, insulated groups under directive leadership suppress dissent to protect unanimity — symptoms include illusions of invulnerability, self-censorship, "mindguards" (members who shield the leader or group from doubts and contrary information), and stereotyping outsiders. OUTPUT: a defective decision everyone doubts privately. Remedies: devil's advocates, outside opinions, leaders withholding preferences.
- **Group polarization**: discussion among like-minded people shifts the group AVERAGE toward a more EXTREME version of its initial lean (risky or cautious). Mechanisms: hearing new arguments for the shared side (informational) and one-upping the valued position (normative).
- Discriminator: groupthink is about suppressed dissent producing a bad consensus; polarization is about shared leanings AMPLIFYING. A jury that started slightly punitive and ends extremely punitive polarized; a cabinet that privately doubted but publicly approved a doomed plan groupthought.`
    },
    {
      id: 'grp2-quiz1-2',
      type: 'multiple-choice' as const,
      content: `**Quick check: Compliance Without Authority: the Foot in the Door** 🎯`,
      exercise: {
        questions: [
          {
            question: `A charity first asks homeowners to display a small window sticker supporting a cause; two weeks later it asks the same homeowners to install a large lawn sign, and they agree at far higher rates than controls. The technique and its usual mechanism are:`,
            options: [`Foot-in-the-door, working through self-perception`, `Door-in-the-face, working through reciprocal concessions`, `Lowballing, working through commitment to an initial deal`, `Normative influence, working through group pressure`],
            correctAnswer: 0,
            yield: 'MEDIUM',
            explanation: `Small-request-first-then-large is foot-in-the-door; the standard mechanism is self-perception and consistency — the first compliance updates identity ("I'm someone who supports this"), and the larger request cashes in on that identity. Door-in-the-face runs in the opposite order (large refused, then moderate), and lowballing reveals hidden costs after commitment.`
          },
          {
            question: `A jury whose members individually favored moderately high damages awards, after deliberating together, unanimously awards damages far above ANY member's initial figure — with no evidence of suppressed disagreement. This outcome exemplifies:`,
            options: [`Groupthink, because the verdict was unanimous`, `Social loafing, as members deferred to the loudest juror`, `Group polarization, amplifying the shared initial lean`, `The bystander effect, as responsibility was diffused`],
            correctAnswer: 2,
            yield: 'ULTRA_HIGH',
            explanation: `Everyone leaned the same way beforehand, and deliberation amplified that lean via new same-side arguments and normative one-upping — polarization's exact signature. Groupthink requires suppressed private dissent producing a defective consensus, which the stem explicitly rules out; unanimity alone never diagnoses groupthink. No effort-pooling or helping situation is involved.`
          }
        ]
      }
    },
    {
      id: 'grp2-worked',
      type: 'text' as const,
      content: `### Worked Example — One Hospital Committee, Five Mechanisms

**Problem 1.** Researchers observe a hospital quality-improvement committee. The chair announces her preferred policy first; two members later say they had objections but stayed silent "to keep the peace"; one reassures the chair that "everyone is on board." The policy fails badly.

- **(a)** Which group decision pathology does this show?
- **(b)** Which of its symptoms appear, and in which details?
- **(c)** What remedy would most directly prevent it?

**(a) Groupthink.** A cohesive group suppressed dissent to protect unanimity, and the output was a defective decision members privately doubted.

**(b) The symptom cluster.** Directive leadership (the chair states her preference first), self-censorship ("stayed silent"), and a mindguard (the member reassuring the chair).

**(c) The remedy.** The remedy question writes itself: have the chair withhold her view and assign a devil's advocate.

**Problem 2.** A subcommittee of six members who all mildly favored stricter infection protocols meets separately; it returns demanding protocols far stricter than any individual member initially endorsed.

- **(a)** Which phenomenon does this show?
- **(b)** Was there dissent to suppress, and why does that matter for the label?
- **(c)** What drives the shift during discussion?

**(a) Group polarization.** A shared initial lean was made MORE extreme by discussion among the like-minded. The shift itself is the pathology.

**(b) No dissent.** Everyone already leaned the same way, so nothing was suppressed. If an answer choice says "groupthink," check: was there dissent to suppress? Here, no.

**(c) Two mechanisms.** Hearing new arguments for the shared side (informational) and one-upping the valued position (normative).

**Problem 3.** During a full-capacity crisis, an attending's verbal orders were followed even when two nurses privately judged one order unsafe; both said "he was the attending, and he said he'd take responsibility."

- **(a)** Which form of social influence is this?
- **(b)** Which phrase shows how the nurses justified complying?
- **(c)** Is this conformity? Why or why not?

**(a) Obedience.** The nurses complied with a legitimate authority's orders.

**(b) Responsibility transfer.** "He'd take responsibility" is the agentic state's signature: the nurses treated themselves as instruments of the attending's will.

**(c) Not conformity.** The nurses responded to hierarchy, not to peer consensus.`
    },
    {
      id: 'grp2-quiz1-3',
      type: 'multiple-choice' as const,
      content: `**Quick check: Worked Example: One Hospital Committee, Five Mechanisms** 🎯`,
      exercise: {
        questions: [
          {
            question: `A choir member sings noticeably quieter in a 60-person ensemble where microphones cannot isolate voices, but at full effort during solo auditions. The intervention MOST directly targeted at this mechanism would be:`,
            options: [`Adding more singers to diffuse the workload further`, `Recording and reviewing each singer's own channel`, `Having an audience watch rehearsals to increase arousal`, `Encouraging the group to bond so members like each other more`],
            correctAnswer: 1,
            yield: 'HIGH',
            explanation: `Quieter effort when output is pooled and anonymous is social loafing, and its mechanism is unidentifiability of individual contribution — so the direct fix is making each contribution traceable. Adding singers worsens loafing; audiences engage facilitation (a different presence effect that would help only well-learned singing); cohesion helps somewhat but does not target the identifiability mechanism.`
          },
          {
            question: `A panel whose members all mildly favored a cautious drug label meets and recommends a far more restrictive label; no member ever objected along the way. This illustrates:`,
            options: [`Groupthink suppressing members' private dissent`, `Group polarization of a shared initial lean`, `Obedience to the panel chair's stated wishes`, `Social loafing by unidentifiable members`],
            correctAnswer: 1,
            yield: 'HIGH',
            explanation: `Discussion among like-minded members made their shared lean more extreme, which is group polarization. Groupthink requires dissent to suppress, and here there was none. No authority gave orders, and loafing concerns reduced effort on pooled tasks, not the direction of a decision.`
          }
        ]
      }
    },
    {
      id: 'grp2-worked-2',
      type: 'text' as const,
      content: `**Problem 4.** On group audit shifts where individual chart-review counts are not recorded, per-person review output drops 30 percent relative to solo shifts; publishing individual counts eliminates the drop.

- **(a)** Which presence effect explains the drop?
- **(b)** What does the effect of publishing counts reveal about the mechanism?
- **(c)** What other fixes follow from that mechanism?

**(a) Social loafing.** Individuals exert less effort when contributions are pooled and unidentifiable.

**(b) Diagnosed by its cure.** Identifiability restores effort, confirming that pooled, anonymous output was the mechanism rather than fatigue or skill.

**(c) Other antidotes.** Raise the task's meaning or shrink the group; like published counts, both make each person's contribution more visible or more valued.

**Problem 5.** A resident performing a well-practiced suturing technique performs faster and cleaner when observed by evaluators, but a resident attempting a newly learned technique performs markedly worse under the same observation.

- **(a)** Which presence effect explains both results?
- **(b)** Why does the same audience help one resident and hurt the other?
- **(c)** Can an answer saying audiences simply help, or simply hurt, be right?

**(a) Social facilitation.** Both residents are identifiable in front of observers — facilitation conditions, not loafing conditions.

**(b) The dominant response.** Observation improves the DOMINANT (practiced) response and impairs the non-dominant (novel) one — facilitation's two-sided law.

**(c) Never.** Any answer treating "audiences help" or "audiences hurt" as a one-directional rule is wrong by construction.

**Problem 6.** A consultant lists three interventions: add one dissenter to a unanimous majority; have the leader withhold her preference; separate like-minded deliberators.

- **(a)** Which mechanism does adding one dissenter target?
- **(b)** Which does leader silence target?
- **(c)** Which does separating like-minded deliberators target?

**(a) One dissenter.** Conformity: a single dissenter collapses it (Asch's unanimity result).

**(b) Leader silence.** Groupthink: it removes the directive leadership that invites self-censorship.

**(c) Separation.** Polarization: no like-minded discussion, no amplified lean. The MCAT rarely names these mechanisms; it gives finding-shaped descriptions and asks for the label, the mechanism, or the intervention.`
    },
    {
      id: 'grp2-quiz1-4',
      type: 'multiple-choice' as const,
      content: `**Quick check: Problem 4** 🎯`,
      exercise: {
        questions: [
          {
            question: `In the obedience experiments, which modification produced the LARGEST drop in subjects' willingness to continue?`,
            options: [`Moving the experiment to a prestigious university`, `Seeing two peer participants defy the experimenter`, `Increasing the payment offered to subjects`, `Having the experimenter emphasize that he bore full responsibility`],
            correctAnswer: 1,
            yield: 'HIGH',
            explanation: `Defiant peers collapsed obedience more than almost any other variation — rebellion, like conformity, is socially licensed; models of refusal break the authority's monopoly on defining the situation. Prestige and explicit responsibility-taking INCREASE obedience (they strengthen legitimacy and the agentic state), and payment was never a meaningful lever.`
          },
          {
            question: `A pianist plays a long-mastered piece better in front of an audience but stumbles on a piece learned last week. Which statement best explains both results?`,
            options: [`An audience impairs performance on any difficult music`, `Pooled effort lowers motivation when output is anonymous`, `An audience raises anxiety only for well-practiced pieces`, `An audience strengthens whichever response is dominant`],
            correctAnswer: 3,
            yield: 'HIGH',
            explanation: `Social facilitation improves the dominant, well-practiced response and impairs a non-dominant, newly learned one, so the same audience helps one piece and hurts the other. A one-directional rule (audiences only help or only hurt) cannot explain both results. The pianist is identifiable, so loafing conditions do not apply.`
          }
        ]
      }
    },
    {
      id: 'grp2-summary',
      type: 'text' as const,
      content: `### Key Takeaways — Part 2

- **Normative vs. informational.** Normative conformity seeks acceptance (public only); informational seeks accuracy under ambiguity.
- **Obedience is situational.** The authority's legitimacy and proximity plus responsibility transfer drive it; defiant peers are the strongest antidote.
- **Presence effects.** Observers strengthen the dominant response; pooled effort invites loafing; anonymity plus arousal deindividuates.
- **Groupthink vs. polarization.** Groupthink silences dissent into a bad consensus; polarization amplifies a shared lean.

**Common traps**

- **Unanimity means groupthink.** A unanimous verdict never diagnoses groupthink alone; dissent must have existed and been silenced.
- **Audiences always help.** Observers improve practiced tasks but impair novel ones; any one-direction rule is wrong.
- **Mixing up request order.** Foot-in-the-door runs small then large; door-in-the-face runs large-and-refused, then moderate.
- **Asch as informational.** The lines were unambiguous and conformity nearly vanished with written answers, so it was normative.

**Next up:** the *Social Interaction, Organizations & Discrimination* lesson — Goffman's dramaturgy, emotional labor, social networks and Weber's bureaucracy, then stereotypes, prejudice and discrimination and how to read interaction experiments.`
    }
  ]
};
