export const englitCharacterSettingPart5Data = {
  topicSlug: 'englit-character-setting',
  sections: [
    {
      id: 'englitch5-intro',
      type: 'text' as const,
      content: `
# 🏛️ Character and Setting

**Part 5 of 7 — Characters in Relationship, and Setting Inside Character**

---

| Section |
|---------|
| 📖 Reading a Relationship |
| Close Reading: Three People and a Pickle-Dish |
| Close Reading: Silas, Eppie and the Gold |
| Setting Inside Character: Egdon and Starkfield |
| Writing About Relationships and Place |

> 🔑 **Key Concept:** Skill **1.D** asks how details reveal **nuances and complexities in relationships**: mixed feelings, shifts of power, bonds that are several things at once. Skill **2.C** asks how a character relates to a setting. This part joins them, because in novels a relationship often changes a character's place in the world, and a place often decides what two people can be to each other.
`
    },
    {
      id: 'englitch5-signals',
      type: 'text' as const,
      content: `
## 📖 Reading a Relationship

Longer Fiction (Part 2) introduced foils and traced Pip and Joe. Here is a toolkit for reading any relationship in a passage.

| Signal | What to look for | What it can reveal |
|---|---|---|
| **Speech and silence** | Who speaks first, who answers, who says nothing | Power, fear, intimacy |
| **Naming** | What characters call each other: titles, first names, "father" | Closeness, claims, social distance |
| **Objects** | Things given, shared, guarded, broken | What the relationship values, and what it hides |
| **Space** | Who sits where, who enters whose room, who is shut out | Belonging and exclusion |
| **Dependence** | Who needs whom, and whether that changes | Power that can reverse |
| **The unsaid** | What both characters know and neither says | Tension under a calm surface |

### What "nuance" means

A relationship has nuance when it cannot be summed up in one word. "Ethan loves Mattie" is true but flat. "Ethan's love for Mattie can only show itself through borrowed objects in another woman's house" is a nuance, and it is the kind of claim Skill 1.D rewards.
`
    },
    {
      id: 'englitch5-signals-check-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Reading** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `Which claim about a relationship best shows the kind of nuance Skill 1.D rewards?`,
            options: [
              `The sisters' polite dinner talk masks a rivalry that shows only in who gets the last chair.`,
              `The sisters dislike each other intensely, and the dinner scene makes that dislike plain.`,
              `The sisters argue three times in the chapter, each time about a different household chore.`,
              `The older sister is the more developed character, so readers sympathize with her more.`
            ],
            correctAnswer: 0,
            explanation: `The lesson says a relationship has nuance when it cannot be summed up in one word, and this claim reads the unsaid and the use of space beneath a calm surface. Saying the sisters dislike each other is true but flat, like "Ethan loves Mattie."`
          }
        ]
      }
    },
    {
      id: 'englitch5-pickle',
      type: 'text' as const,
      content: `
## Close Reading: Three People and a Pickle-Dish

With Zeena away overnight, Mattie lays a special supper for Ethan, with "his favourite pickles in a dish of gay red glass." The cat knocks the dish to the floor and it breaks. Ethan plans to glue it, but Zeena returns and finds the pieces.

> "I'd like to know who done this," she said, looking sternly from Ethan to Mattie.
>
> There was no answer, and she continued in a trembling voice: "I went to get those powders I'd put away in father's old spectacle-case, top of the china-closet, where I keep the things I set store by, so's folks shan't meddle with them—" Her voice broke, and two small tears hung on her lashless lids and ran slowly down her cheeks. "It takes the stepladder to get at the top shelf, and I put Aunt Philura Maple's pickle-dish up there o' purpose when we was married, and it's never been down since, 'cept for the spring cleaning, and then I always lifted it with my own hands, so's 't it shouldn't get broke." She laid the fragments reverently on the table. "I want to know who done this," she quavered.
>
> — Edith Wharton, *Ethan Frome*, 1911
`
    },
    {
      id: 'englitch5-pickle-2',
      type: 'text' as const,
      content: `
Ethan answers, "The cat done it." Zeena replies that she did not know the cat "was smart enough to pick up the pieces of my pickle-dish and lay 'em edge to edge on the very shelf he knocked 'em off of." Then Mattie speaks: "It wasn't Ethan's fault, Zeena! The cat *did* break the dish; but I got it down from the china-closet, and I'm the one to blame for its getting broken."

| Signal | Detail | Nuance it reveals |
|---|---|---|
| **Object** | A wedding present kept on a top shelf, "never been down since" | Zeena has guarded the dish as she has guarded her marriage: kept, not used |
| **Space** | Mattie took the dish from Zeena's "china-closet, where I keep the things I set store by" | Mattie's warm supper has entered the wife's most private space |
| **Speech** | Ethan's "The cat done it" vs Mattie's "I'm the one to blame" | He evades; she takes the blame. The two lovers differ under pressure |
| **Speech** | Zeena's sarcasm about the "smart" cat | She sees through the lie and lets them know it |
| **Body** | "two small tears ... ran slowly down her cheeks" | Zeena's grief is real; she is not simply the obstacle in a love story |

### The relationship reversed

The novel's frame shows what became of the three after the sledding crash that crippled Ethan and Mattie. Zeena, the invalid, has nursed Mattie for over twenty years. Mrs. Hale, the narrator's landlady, gives the verdict:

> "... the way they are now, I don't see's there's much difference between the Fromes up at the farm and the Fromes down in the graveyard; 'cept that down there they're all quiet, and the women have got to hold their tongues."

The triangle survives, but its terms have turned over: the sick woman is the nurse, the bright girl is the invalid, and all three are shut in one farmhouse kitchen. Dependence, one of the signals above, has reversed completely.
`
    },
    {
      id: 'englitch5-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Check Your Understanding** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `Zeena's account of keeping the pickle-dish, a wedding present, on the top shelf and never using it suggests that the dish stands for`,
            options: [
              `a marriage she has guarded but never truly lived`,
              `her pride in the family's wealth and fine possessions`,
              `a gift she had long intended to pass on to Mattie`,
              `her fear that Ethan will sell the farm's valuables`
            ],
            correctAnswer: 0,
            explanation: `A wedding present preserved unused for years mirrors a marriage that has been kept rather than enjoyed, which is why its breaking by the would-be lovers hurts so much. The Fromes are poor, Zeena never meant the dish for Mattie, and no sale is mentioned.`
          },
          {
            question: `Ethan's reply "The cat done it" and Mattie's confession, set side by side, chiefly reveal`,
            options: [
              `that both are trying to protect the cat from Zeena's temper`,
              `a contrast between his evasion and her readiness to take blame`,
              `that Ethan wants Zeena to suspect Mattie of breaking the dish`,
              `that Mattie fears Zeena's anger far less than Ethan has learned to fear it`
            ],
            correctAnswer: 1,
            explanation: `Ethan offers a half-truth to avoid a reckoning, while Mattie admits she took the dish down, so the scene shows how differently they behave under pressure. No one is protecting the cat, Ethan's lie shields Mattie rather than accusing her, and the passage does not measure their fear.`
          },
          {
            question: `The detail that "two small tears" ran down Zeena's cheeks complicates the scene chiefly by`,
            options: [
              `showing that she has now forgiven both Ethan and Mattie`,
              `revealing that she broke the dish herself to trap them`,
              `suggesting that her long illness is merely a pretense`,
              `making her grief real, so she is not simply a villain`
            ],
            correctAnswer: 3,
            explanation: `Her tears and the "reverently" placed fragments show genuine loss, which keeps the reader from seeing her only as an obstacle. She does not forgive, the cat broke the dish, and the scene says nothing about whether her illness is real.`
          }
        ]
      }
    },
    {
      id: 'englitch5-eppie',
      type: 'text' as const,
      content: `
## Close Reading: Silas, Eppie and the Gold

In Part 2, Silas Marner had shrunk into "a handle or a crooked tube." Then his gold is stolen. Weeks later, on New Year's Eve, a child whose mother has died in the snow toddles into his cottage. Silas, with his weak eyes, sees something on the hearth:

> ... it seemed as if there were gold on the floor in front of the hearth. Gold!—his own gold—brought back to him as mysteriously as it had been taken away! ... He leaned forward at last, and stretched forth his hand; but instead of the hard coin with the familiar resisting outline, his fingers encountered soft warm curls.
>
> — George Eliot, *Silas Marner*, 1861

The relationship that follows is defined against the old one with the coins:

> Unlike the gold which needed nothing, and must be worshipped in close-locked solitude—which was hidden away from the daylight, was deaf to the song of birds, and started to no human tones—Eppie was a creature of endless claims and ever-growing desires, seeking and loving sunshine, and living sounds, and living movements ...

| The gold | Eppie |
|---|---|
| "needed nothing" | "endless claims and ever-growing desires" |
| "close-locked solitude," "hidden away from the daylight" | "seeking and loving sunshine" |
| "kept his thoughts in an ever-repeated circle" | "forced his thoughts onward" |
| "the familiar resisting outline" | "soft warm curls" |
`
    },
    {
      id: 'englitch5-eppie-check-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Reading** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `In the first passage, the contrast between "the hard coin with the familiar resisting outline" and "soft warm curls" chiefly suggests that`,
            options: [
              `Silas's weak eyes have left him unable to tell value from worthlessness`,
              `a living, yielding bond is about to replace a cold and resisting one`,
              `the child is a reward Silas has earned by guarding his gold so carefully`,
              `Silas will be bitterly disappointed to find a child in place of his coins`
            ],
            correctAnswer: 1,
            explanation: `The hard, resisting coin gives way to warm, soft curls, and the lesson's table sets the gold's "close-locked solitude" against Eppie's "endless claims," so the touch marks a new kind of relationship. His weak eyes explain the mistake, but the contrast in texture is about what replaces the gold, not his eyesight.`
          }
        ]
      }
    },
    {
      id: 'englitch5-eppie-2',
      type: 'text' as const,
      content: `
### The relationship changes his place

Eppie's needs send Silas into the village: to church, to neighbors, to their advice. The narrator says that by "seeking what was needful for Eppie" he "had himself come to appropriate the forms of custom and belief which were the mould of Raveloe life." The outsider of Part 3 becomes a member of the community through a child.

### A choice of father is a choice of place

Sixteen years later Godfrey Cass, the squire's son, who is Eppie's real father and never acknowledged her, offers to take her into his wealthy home. Eppie refuses:

> "I can't feel as I've got any father but one," said Eppie, impetuously, while the tears gathered. ... "I wasn't brought up to be a lady, and I can't turn my mind to it. I like the working-folks, and their victuals, and their ways."

Her loyalty to Silas is also loyalty to a class and a place. The relationship and the setting cannot be separated: to keep her father, she keeps the cottage, the "working-folks" and Raveloe.
`
    },
    {
      id: 'englitch5-place',
      type: 'text' as const,
      content: `
## Setting Inside Character: Egdon and Starkfield

In Part 4, Egdon Heath had "a lonely face." Hardy then defines two of his main characters by their feelings about it. Eustacia Vye, restless and longing for a grander life, tells her former lover Wildeve:

> "'Tis my cross, my shame, and will be my death!"
>
> — Thomas Hardy, *The Return of the Native*, 1878

Clym Yeobright, who has come home from Paris, feels the opposite:

> He was permeated with its scenes, with its substance, and with its odours. He might be said to be its product. ... Take all the varying hates felt by Eustacia Vye towards the heath, and translate them into loves, and you have the heart of Clym.

Hardy turns a setting into a measuring stick. Eustacia and Clym become foils (Longer Fiction, Part 2) through their opposite feelings about one place, and when they marry, those opposite feelings share a single home on the heath.

Wharton does something similar with Ethan. Driving beside him through the snow, the narrator thinks:

> He seemed a part of the mute melancholy landscape, an incarnation of its frozen woe, with all that was warm and sentient in him fast bound below the surface ...
>
> — Edith Wharton, *Ethan Frome*, 1911

### Four relationships between a character and a place

| Relationship | Meaning | Example |
|---|---|---|
| **Shaped by** | The place has formed or deformed the character | Silas bent by years at the loom in his isolated cottage |
| **Embodies** | The character seems to be the place in human form | Clym, "its product"; Ethan, "an incarnation of its frozen woe" |
| **Resists** | The character defines herself against the place | Eustacia: "my cross, my shame" |
| **Drawn in through another person** | A relationship changes the character's place in a community | Silas joining "the mould of Raveloe life" through Eppie |

The categories can overlap and shift. Ethan once wanted to be an engineer and "live in towns"; by the frame story he embodies the frozen landscape he hoped to leave. Tracing that movement is a strong line of reasoning for an essay.
`
    },
    {
      id: 'englitch5-dropdown',
      type: 'dropdown-select' as const,
      content: `
**Character and Place** 🔍
      `,
      exercise: {
        dropdowns: [
          {
            label: `Eustacia calls the heath "my cross, my shame." She ___`,
            options: ['resists the place', 'embodies the place', 'is drawn into the place', 'ignores the place']
          },
          {
            label: `Clym "might be said to be its product." He ___`,
            options: ['embodies the place', 'resists the place', 'is drawn into the place', 'ignores the place']
          },
          {
            label: `Through caring for Eppie, Silas comes "to appropriate the forms of custom and belief which were the mould of Raveloe life." He ___`,
            options: ['is drawn into the place', 'resists the place', 'embodies the place', 'ignores the place']
          }
        ],
        correctAnswers: ['resists the place', 'embodies the place', 'is drawn into the place'],
        hint1: 'A cross is a burden someone is forced to carry.',
        hint2: 'A product is made by its source.',
        hint3: 'He adopts the village\'s customs because of a relationship.',
        explanation: 'Eustacia defines herself against the heath, Clym is formed by it, and Silas, once an outsider, enters Raveloe\'s customs through his love for Eppie.'
      }
    },
    {
      id: 'englitch5-writing',
      type: 'text' as const,
      content: `
## Writing About Relationships and Place

A useful frame for Skills 1.D and 2.C together:

> Through [signal: object, speech, space, naming], [author] shows that the relationship between [A] and [B] is [nuance], a bond shaped by [setting], so that [function in the work].

**Model sentence:** Through the broken pickle-dish, a wedding gift Zeena has kept unused on the top shelf of her china-closet, Wharton shows that the bond between Ethan and Mattie can exist only in borrowed corners of another woman's house, so the dish's destruction exposes how little room the farm allows for love.

### Common Misconceptions

- **"A relationship is about who loves whom."** Power, dependence, obligation and class are part of every relationship in these novels.
- **"The rival is the villain."** Zeena's tears and her twenty years of nursing complicate any simple verdict.
- **"Character–setting relationships run one way."** Places shape people, but people also resist places, embody them and are drawn into them by others.
- **"A character who embodies a place is static."** Ethan came to embody Starkfield only after his hopes of leaving were defeated. The embodiment is the result of a change.

> 🔑 **AP Connection:** Q2 prompts often ask how an author portrays a relationship, a character's response to a place, or both. Organize your body paragraphs by **signal** (objects, speech, space) or by **stage** (before, turning point, after) rather than by listing the order of the passage.
`
    },
    {
      id: 'englitch5-quiz2',
      type: 'multiple-choice' as const,
      content: `
**AP-Style Practice** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `The contrast between the gold, which "needed nothing," and Eppie, "a creature of endless claims," suggests that`,
            options: [
              `Silas values Eppie because she can make up for his lost money`,
              `Eppie is a burden that Silas accepts only out of a stern sense of religious duty`,
              `her very demands are what draw Silas back into the life around him`,
              `the gold had been the better companion for a man of his temper`
            ],
            correctAnswer: 2,
            explanation: `Eppie's needs force Silas's "thoughts onward" and lead him into Raveloe's customs, so her claims on him are the cure for his isolation. The narrator presents her as replacing the gold's emptiness, not its value, and the passage treats her claims as a gift rather than a burden or a loss.`
          },
          {
            question: `Eppie's statement "I like the working-folks, and their victuals, and their ways" shows that her choice of father is also`,
            options: [
              `a decision about class and the place she belongs`,
              `a rejection of Raveloe for a life in a larger town`,
              `a sign that she resents her years of poverty`,
              `a plan to raise Silas into a gentleman's rank`
            ],
            correctAnswer: 0,
            explanation: `Staying with Silas means staying among "working-folks" in Raveloe rather than becoming "a lady" in Godfrey's house, so loyalty and belonging are one choice. She is choosing Raveloe, not leaving it, expresses no resentment, and has no wish to change Silas's station.`
          },
          {
            question: `Hardy's sentence "Take all the varying hates felt by Eustacia Vye towards the heath, and translate them into loves, and you have the heart of Clym" chiefly functions to`,
            options: [
              `show that Clym and Eustacia share a deep love for the heath`,
              `suggest that Eustacia will soon come to love the heath`,
              `reveal that Clym secretly hates the home he returns to`,
              `define two characters as opposites through one place`
            ],
            correctAnswer: 3,
            explanation: `The sentence turns Eustacia's hatred into Clym's love, so the heath becomes the measure that makes them foils. They do not share the feeling, the sentence predicts no change in Eustacia, and Clym's love is open, not secret.`
          }
        ]
      }
    }
  ]
}
