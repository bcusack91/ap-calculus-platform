export const govFederalismPart1Data = {
  topicSlug: 'gov-federalism',
  sections: [
    {
      id: 'govfed1-intro',
      type: 'text' as const,
      content: `
# 🏛️ Federalism

**Part 1 of 7: Core Concepts**

---

| Section |
|---|
| What is federalism? |
| Where federalism lives in the Constitution |
| Enumerated, implied, reserved and concurrent powers |
| Federalist No. 39 (required document) |

> 🔑 Key idea: Federalism divides power between a national government and state governments. Neither level can abolish the other, and both govern people directly. You pay federal and state taxes, and you must obey federal and state laws.
      `
    },
    {
      id: 'govfed1-content',
      type: 'text' as const,
      content: `
## What Is Federalism?

Every country has to decide how much power its regions get. There are three basic answers.

| System | Who holds final authority | Examples |
|---|---|---|
| **Unitary** | The national government. Regions have only the powers it gives them, and it can take those powers back. | France, Japan, United Kingdom |
| **Confederal** | The member states. They lend limited powers to a weak center, which usually cannot tax or police individuals. | United States under the Articles of Confederation (1781 to 1789) |
| **Federal** | Both. A constitution divides power between the two levels. | United States since 1789, Germany, Canada, India |

The United States tried a confederation first. Under the Articles, Congress could ask the states for money but could not tax anyone, so it could not pay its debts or raise an army to put down Shays' Rebellion. The framers wanted a stronger center without erasing the states. Federalism was the compromise.

## Where Federalism Lives in the Constitution

The word "federalism" never appears in the Constitution. Instead, several clauses draw the line between the two levels.

- **Article I, Section 8** lists the powers of Congress, such as taxing, coining money and declaring war.
- **The Necessary and Proper Clause** (the last item in Section 8) lets Congress make laws needed to carry out its listed powers.
- **The Supremacy Clause** (Article VI) makes the Constitution, and the federal laws and treaties made under it, the "supreme Law of the Land." A valid federal law beats a conflicting state law.
- **The Tenth Amendment** says powers not given to the national government, and not denied to the states, "are reserved to the States respectively, or to the people."
- **The Fourteenth Amendment** (1868) forbids states to deny any person due process or equal protection. It lets the national government protect people's rights against their own states.
      `
    },
    {
      id: 'govfed1-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check: What Is Federalism?** 🎯`,
      exercise: {
        questions: [
          {
            question: "Which best contrasts federal, confederal, and unitary systems?",
            options: [
              "Federal systems divide power between levels that both govern citizens directly, confederal systems leave sovereignty with member states, and unitary systems concentrate it nationally",
              "Federal systems concentrate sovereignty in the national government, confederal systems divide it between levels, and unitary systems leave it with the member states",
              "Federal systems let member states leave at will, confederal systems forbid secession, and unitary systems let regional governments veto national laws",
              "Federal systems exist only in presidential democracies, confederal systems only in monarchies, and unitary systems only in parliamentary democracies"
            ],
            correctAnswer: 0,
            explanation: "In a federal system, a constitution splits power and both levels govern people directly. In a confederal system, such as the one under the Articles, the member states keep final authority. In a unitary system, the national government holds it and can change or remove regional powers. The label has nothing to do with whether a country has a president, a parliament or a monarch."
          }
        ]
      }
    },
    {
      id: 'govfed1-content-2',
      type: 'text' as const,
      content: `
## Sorting the Powers

| Kind of power | What it means | Examples |
|---|---|---|
| **Enumerated** | Written in the Constitution for the national government | Declare war, coin money, regulate interstate commerce |
| **Implied** | Not written, but inferred from the Necessary and Proper Clause | Create a national bank |
| **Reserved** | Not given to the national government, so left to the states | Run schools, license drivers, set marriage rules, write most criminal law |
| **Concurrent** | Held by both levels | Tax, borrow, build roads, make and enforce laws, set up courts |

Enumerated and implied powers are **exclusive** when only the national government holds them. No state may declare war or print its own currency.

The Constitution also denies some powers. Neither level may pass a bill of attainder (a law that punishes a person without a trial) or an ex post facto law (one that makes an act a crime after it was done). States may not make treaties or coin money.

## Where the Arguments Start

Implied powers are the hard part. In ***McCulloch v. Maryland*** (1819), a required case, Maryland taxed a branch of the national bank. The Constitution does not mention a bank. The Supreme Court still held that Congress could create one, because a bank was a useful means of carrying out its listed powers to tax, borrow and regulate commerce. It also held that Maryland could not tax the bank, because the Supremacy Clause puts valid federal law above state law.

That ruling set up a debate that has never ended. A broad reading of "necessary and proper" gives Congress more room to act. A strong reading of the Tenth Amendment leaves more to the states. Most federalism questions on the AP Exam are really asking which way an event pushed that balance.
      `
    },
    {
      id: 'govfed1-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Concept Check: Which Clause Applies?** 🎯`,
      exercise: {
        questions: [
          {
            question: "Congress creates a national bank to help it collect taxes and borrow money. A critic objects that the Constitution never mentions a bank. Which part of the Constitution gives Congress its best reply?",
            options: [
              "The Necessary and Proper Clause, because a bank is a means of carrying out powers that are listed",
              "The Tenth Amendment, because powers that are not listed belong to the national government",
              "The Supremacy Clause, because Congress may exercise any power it chooses over the states",
              "The Fourteenth Amendment, because a bank guarantees every person equal protection"
            ],
            correctAnswer: 0,
            explanation: "The Necessary and Proper Clause lets Congress choose useful means for carrying out its enumerated powers, here taxing and borrowing. That was the reasoning in McCulloch v. Maryland. The Tenth Amendment works the other way: it leaves unlisted powers to the states or the people. The Supremacy Clause makes valid federal laws supreme, but it does not create new powers. The Fourteenth Amendment limits what states may do to people."
          }
        ]
      }
    },
    {
      id: 'govfed1-input',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz: Name the Clause or Amendment**`,
      exercise: {
        questions: [
          {
            prompt: "A state law conflicts with a valid federal law, and a judge must follow the federal one. The clause that requires this is the ___ Clause.",
            answer: "Supremacy",
            acceptableAnswers: ["supremacy", "Supremacy", "supremacy clause"],
            hint: "It is in Article VI and calls federal law the \"supreme Law of the Land.\""
          },
          {
            prompt: "A governor argues that running public schools belongs to the states because the Constitution never gives that power to Congress. The governor is relying on the ___ Amendment.",
            answer: "10th",
            acceptableAnswers: ["10th", "tenth", "10", "X", "tenth amendment"],
            hint: "It is the last amendment in the Bill of Rights."
          },
          {
            prompt: "Congress may act in ways the Constitution does not list if the action helps carry out a listed power. The clause behind these implied powers is the ___ Clause.",
            answer: "Necessary and Proper",
            acceptableAnswers: ["Necessary and Proper", "necessary and proper", "necessary and proper clause", "elastic"],
            hint: "It is also called the Elastic Clause. The Court relied on it in McCulloch v. Maryland."
          }
        ]
      }
    },
    {
      id: 'govfed1-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each power to its category.**`,
      exercise: {
        dropdowns: [
          {
            label: "Congress declares war, and the U.S. Mint coins money. These are ___ powers.",
            options: ["enumerated", "reserved", "concurrent", "denied to both governments"]
          },
          {
            label: "A state sets its own rules for marriage and for a driver's license. These are ___ powers.",
            options: ["enumerated", "reserved", "concurrent", "denied to both governments"]
          },
          {
            label: "You pay income tax to the national government and, in most states, to your state as well. Taxing is a ___ power.",
            options: ["enumerated", "reserved", "concurrent", "denied to both governments"]
          }
        ],
        correctAnswers: ["enumerated", "reserved", "concurrent"],
        hint1: "Look for powers written in Article I, Section 8.",
        hint2: "The Constitution does not give these subjects to the national government, so the Tenth Amendment leaves them to the states.",
        hint3: "Both levels use this power at the same time.",
        explanation: "War and coinage are written in Article I, Section 8, so they are enumerated. Marriage rules and driver's licenses are not given to the national government, so they are reserved to the states. Taxing is concurrent because both levels do it. Powers denied to both include passing bills of attainder and ex post facto laws."
      }
    },
    {
      id: 'govfed1-fed39',
      type: 'text' as const,
      content: `
## A Required Document: Federalist No. 39 (1788)

Critics of the Constitution said it would swallow the states. In *Federalist No. 39*, James Madison answered that the new system is "neither a national nor a federal Constitution, but a composition of both." By "federal" he meant a league of states, and by "national" a government of the whole people. He found some of each:

- **Ratification is federal.** The people approve the Constitution state by state, not as one national crowd.
- **Congress is mixed.** The House represents the people. The Senate represents the states as equals.
- **The way laws operate is national.** Federal laws act directly on individuals, not only on state governments.
- **The reach of power is federal.** National power covers "certain enumerated objects only," and the states keep "a residuary and inviolable sovereignty over all other objects."

For the exam, connect Madison's mixed design to two effects. It keeps too much power from collecting in one part of government, and it gives citizens **multiple access points**: if you lose at one level, you can try another.
      `
    },
    {
      id: 'govfed1-check-fed39',
      type: 'multiple-choice' as const,
      content: `**Quick Check: Federalist No. 39**`,
      exercise: {
        questions: [
          {
            question: "A state official claims the Constitution created a purely national government that leaves the states no independent authority. Which response draws most directly on Federalist No. 39?",
            options: [
              "Madison called the system a mix of national and federal features, with the states keeping sovereignty over every object not enumerated",
              "Madison argued that a large republic controls the effects of faction better than a small one, so state authority is no longer needed",
              "Madison argued that the states gave up all of their sovereignty at ratification, so Congress may act on any object it chooses",
              "Madison argued that ambition must counteract ambition among the three branches, so the states play no part in limiting power"
            ],
            correctAnswer: 0,
            explanation: "Madison wrote that the Constitution is \"a composition of both\" national and federal features. National power reaches only enumerated objects, and the states keep \"a residuary and inviolable sovereignty\" over the rest. The argument that a large republic controls faction comes from Federalist No. 10, and \"ambition must be made to counteract ambition\" comes from Federalist No. 51. Neither paper says the states gave up all their authority."
          }
        ]
      }
    },
    {
      id: 'govfed1-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice: Federalism Foundations**`,
      exercise: {
        questions: [
          {
            question: "A state sets its minimum marriage age at 16 with a parent's permission. A national advocacy group asks Congress to set one marriage age for the whole country. Which statement best describes the main obstacle?",
            options: [
              "Marriage rules are a reserved power, so the group may have better luck lobbying state legislatures one by one",
              "Marriage rules are an enumerated power, so Congress must act before any state may set an age",
              "The Supremacy Clause makes a state law void whenever a national organization objects to it",
              "The Tenth Amendment bars federal courts from reviewing any state law on marriage, divorce or custody"
            ],
            correctAnswer: 0,
            explanation: "The Constitution does not give Congress power over marriage, so the Tenth Amendment leaves it to the states, and the state legislature is the natural access point. The Supremacy Clause applies only when a valid federal law conflicts with state law, not when a group objects. State marriage laws can still be reviewed under the Fourteenth Amendment, so it is wrong to say federal courts may never look at them."
          },
          {
            question: "Using its commerce power, Congress requires one safety design for a product sold across the country. A state then requires a different design, and no company can follow both rules. Which principle settles the conflict?",
            options: [
              "The Supremacy Clause, because a valid federal law takes precedence over a conflicting state law",
              "The Tenth Amendment, because safety is a reserved power even for goods sold in many states",
              "The principle of concurrent powers, because a company may choose which of the two rules to follow",
              "Federalist No. 39, because Madison argued that states may suspend federal laws they oppose"
            ],
            correctAnswer: 0,
            explanation: "Products sold nationwide are part of interstate commerce, so the federal rule is a valid use of an enumerated power. When a valid federal law and a state law conflict, the Supremacy Clause gives the federal law precedence. Concurrent power lets both levels act, but it does not let a state rule override a federal one. Madison said the states keep authority over matters outside national power; he did not say they may suspend federal laws."
          }
        ]
      }
    }
  ]
}
