export const apushDepressionWwiiPart6Data = {
  topicSlug: 'apush-depression-wwii',
  sections: [
    {
      id: 'apushdep6-intro',
      type: 'text' as const,
      content: `
# 🇺🇸 The Great Depression & World War II

**Part 6 of 7 — Problem-Solving Workshop**

---

| Section |
|---|
| HIPP for 1920s–1945 documents |
| Document bank: FDR 1st Inaugural, Schechter, court-packing, EO 9066, Truman Hiroshima |
| AP SAQ structure |
| Common AP traps |

> 🔑 Key idea: Documents from 1920–1945 capture the rise of mass-consumer capitalism (1920s), its collapse (1929), the New Deal\'s reconstruction of federal authority (1933+), the constitutional crisis over court-packing (1937), and the moral and constitutional costs of total war (Japanese internment, atomic weapons).
      `
    },
    {
      id: 'apushdep6-content',
      type: 'text' as const,
      content: `
## HIPP for 1920s–1945 Documents

| Letter | Question | 1920–1945 Application |
|---|---|---|
| **H**istorical context | What political/economic moment? | Pre/post Crash 1929? Pre/post First New Deal (1933)? Pre/post court-packing (1937)? Pre/post Pearl Harbor (Dec 1941)? Pre/post Hiroshima (Aug 1945)? |
| **I**ntended audience | Who needed to be persuaded? | Frightened depositors? Republican opposition? Supreme Court? Japanese Americans? Imperial Japan? Soviet Union? |
| **P**urpose | What was the document trying to do? | Restore confidence? Justify a constitutional confrontation? Authorize internment? Demand surrender? |
| **P**oint of view | What position? | FDR? A unanimous or divided Supreme Court? Wartime executive branch? Truman administration? |

## Document Bank

> **1. Franklin D. Roosevelt, First Inaugural Address (March 4, 1933)**
> "So, first of all, let me assert my firm belief that the only thing we have to fear is fear itself — nameless, unreasoning, unjustified terror which paralyzes needed efforts to convert retreat into advance."

- **HIPP:** Inaugural address delivered on March 4, 1933, three and a half years after the October 1929 stock market crash, at the very bottom of the Great Depression (~25% unemployment, banking system collapsed, ~9,000 bank failures since 1929); intended audience is the frightened American public, the banking system (FDR proclaimed a national Bank Holiday on March 6, closing every bank, and Congress passed the Emergency Banking Act on March 9), and the Republican opposition; purpose is to restore public confidence, signal a fundamentally new federal role, and prepare the political ground for the rapid legislative program of the "Hundred Days" (March 9–June 16, 1933); POV is incoming Democratic president articulating the activist federal vision that would define the New Deal and 20th-century American liberalism.
      `
    },
    {
      id: 'apushdep6-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check — Document Sourcing** 🎯`,
      exercise: {
        questions: [
          {
            question: 'Which best identifies the purpose of Roosevelt\'s First Inaugural Address (March 4, 1933)?',
            options: [
              'To defend Hoover\'s voluntary approach and promise to keep federal spending low',
              'To ask Congress for a declaration of war against Japan and Germany',
              'To restore public confidence and build support for emergency federal action',
              'To announce that the federal government would take ownership of all banks'
            ],
            correctAnswer: 2,
            explanation: 'With banks failing across the country, Roosevelt sought to calm fear and prepare the public for the rapid legislation of the Hundred Days. He rejected Hoover\'s approach, war was eight years away, and the Bank Holiday reopened sound private banks rather than nationalizing them.'
          }
        ]
      }
    },
    {
      id: 'apushdep6-content-2',
      type: 'text' as const,
      content: `
> **2. *Schechter Poultry Corp. v. United States* (May 27, 1935, unanimous Court, "Sick Chicken case")**
> Holding: The National Industrial Recovery Act\'s (NIRA, 1933) delegation of legislative power to the executive (to set "codes of fair competition" with industry input) was an unconstitutional violation of the nondelegation doctrine, AND the federal government could not regulate intrastate commerce (slaughter of chickens within New York State).

- **HIPP:** Unanimous Supreme Court decision (May 27, 1935, called "Black Monday" for FDR\'s administration) striking down the central New Deal recovery statute; intended audience is Congress, the executive, and the broader Depression-era political class; purpose is to reassert constitutional limits on federal economic regulation under both the nondelegation doctrine and a narrow reading of the interstate commerce clause; POV is a unanimous Hughes Court, so the ruling cannot be explained only by the conservative "Four Horsemen" (Van Devanter, McReynolds, Sutherland, Butler): liberal justices Brandeis, Cardozo and Stone also joined it, which shows how poorly drafted and sweeping the NIRA was. The same Court, by a 6–3 vote, struck down the Agricultural Adjustment Act (*United States v. Butler* 1936) before its 1937 reversal in the "switch in time that saved nine."
      `
    },
    {
      id: 'apushdep6-content-3',
      type: 'text' as const,
      content: `
> **3. FDR, "Court-Packing" Fireside Chat (March 9, 1937)**
> "We have, therefore, reached the point as a Nation where we must take action to save the Constitution from the Court and the Court from itself."

- **HIPP:** Fireside Chat delivered March 9, 1937, two months after FDR\'s landslide reelection (November 1936, 60.8% of the popular vote and 46 of 48 states) and one month after he proposed the Judicial Procedures Reform Bill (February 5, 1937), which would have allowed the president to appoint a new Supreme Court justice for every sitting justice over age 70.5 (up to 6 new justices); intended audience is the American public, congressional Democrats (many of whom were skeptical), and the conservative Court majority; purpose is to justify the court-packing plan as a necessary response to a Court that had struck down NIRA, the AAA, and other New Deal statutes; POV is FDR at the height of his electoral mandate confronting the only branch of government he could not control; the bill failed in Congress, and the Court upheld a state minimum-wage law in *West Coast Hotel v. Parrish* (March 29, 1937) with Justice Owen Roberts in the majority — the famous "switch in time that saved nine." Complexity point: Roberts had cast his vote in the justices' private conference in December 1936, before the court-packing plan was announced, so historians still debate how much the plan changed the Court.
      `
    },
    {
      id: 'apushdep6-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Concept Check — Document Sourcing** 🎯`,
      exercise: {
        questions: [
          {
            question: 'Which historical context is most useful for sourcing Roosevelt\'s court-packing Fireside Chat of March 9, 1937?',
            options: [
              'It came after Republicans won control of Congress in the 1936 elections',
              'It followed a Court ruling that upheld every major law of the First New Deal',
              'It followed a landslide reelection and Court rulings striking down New Deal laws',
              'It came after Pearl Harbor, when Roosevelt sought wartime powers over the Court'
            ],
            correctAnswer: 2,
            explanation: 'Roosevelt had just won 46 of 48 states, and the Court had struck down the NIRA (1935) and the AAA (1936), so he believed he had a mandate to change the Court. Democrats, not Republicans, won Congress in 1936, and Pearl Harbor came four years later.'
          }
        ]
      }
    },
    {
      id: 'apushdep6-content-4',
      type: 'text' as const,
      content: `
> **4. Executive Order 9066 (February 19, 1942)**
> Authorizing the Secretary of War to designate "military areas" from which "any or all persons may be excluded."

- **HIPP:** Executive order signed by FDR on February 19, 1942, ten weeks after the Japanese attack on Pearl Harbor (December 7, 1941); intended audience is the War Department, U.S. Army Western Defense Command, and the broader public; purpose is to authorize the forced removal of approximately 120,000 Japanese Americans (two-thirds U.S. citizens) from the West Coast to inland concentration camps; POV is wartime executive branch acting under perceived military necessity (and significant West Coast political and economic pressure); the Supreme Court upheld a curfew issued under the order in *Hirabayashi v. United States* (1943) and upheld the exclusion itself in *Korematsu v. United States* (December 1944, 6-3, Justice Black writing for the majority); the Civil Liberties Act of 1988 issued a formal apology and \\$20,000 in reparations to each surviving internee; *Korematsu* was repudiated in dicta by Chief Justice Roberts in *Trump v. Hawaii* (2018).
      `
    },
    {
      id: 'apushdep6-content-5',
      type: 'text' as const,
      content: `
> **5. President Harry Truman, statement announcing the atomic bombing of Hiroshima (August 6, 1945)**
> "Sixteen hours ago an American airplane dropped one bomb on Hiroshima, an important Japanese Army base... It is an atomic bomb. It is a harnessing of the basic power of the universe."

- **HIPP:** Statement issued August 6, 1945, the day the U.S. dropped the "Little Boy" atomic bomb on Hiroshima (~80,000 immediate deaths, ~140,000 by year-end), three days before the August 9 bombing of Nagasaki ("Fat Man," ~40,000 immediate, ~70,000 by year-end), and two days before the Soviet Union declared war on Japan (August 8) and invaded Manchuria; intended audience is the American public, Imperial Japan (specifically the Japanese government), the Soviet Union, and the postwar international order; purpose is to demand Japanese surrender, demonstrate the new weapon\'s power, signal U.S. atomic monopoly to the Soviet Union (an early Cold War move), and justify the bombing as a means of avoiding the projected casualties of a planned U.S. invasion of the Japanese home islands (Operation Downfall, projected for late 1945 and 1946); POV is wartime executive branch; Japan accepted Allied terms on August 15, 1945 (V-J Day; formal surrender September 2, 1945).
      `
    },
    {
      id: 'apushdep6-content-5-check',
      type: 'multiple-choice' as const,
      content: `**Concept Check** 🎯`,
      exercise: {
        questions: [
          {
            question: 'Which purpose of Truman\'s August 6, 1945 statement most directly connects it to the early Cold War?',
            options: [
              'Announcing that the Soviet Union had entered the war against Japan',
              'Showing the Soviets that only the United States had the bomb',
              'Justifying the removal of Japanese Americans from the West Coast',
              'Inviting Japanese leaders to a peace conference at Potsdam'
            ],
            correctAnswer: 1,
            explanation: 'Among the statement\'s purposes was to show the Soviet Union the American atomic monopoly, an early Cold War move. The Soviets declared war on Japan two days later (August 8), the removal of Japanese Americans followed Executive Order 9066 in 1942, and the Potsdam Conference had already ended.'
          }
        ]
      }
    },
    {
      id: 'apushdep6-content-6',
      type: 'text' as const,
      content: `
## AP SAQ Structure

From May 2027 all three SAQs are required and all three are sourced: SAQ 1 uses a secondary text (a historian's argument), SAQ 2 a primary text such as the documents above, and SAQ 3 a primary or secondary non-text source (a photograph, poster, map or chart), each from a different period between 1491 and 2001. A 1929–1945 SAQ typically asks you to:

- **A. Identify** one specific 1920s development, New Deal program, OR WWII-era event
- **B. Explain** how it shaped American politics, economy, society, or international position
- **C. Compare** to a different program/event OR explain a perspective (industrial worker, sharecropper/Dust Bowl migrant, Black Southerner, Japanese American, woman war worker)

## Common AP Traps

| Trap | Why It Costs Points |
|---|---|
| Treating the 1920s as uniformly prosperous | Farm sector was depressed throughout; a 1934 Brookings Institution study found about 60% of families in 1929 earned under \\$2,000 a year, roughly the minimum for basic necessities |
| Treating the New Deal as monolithic | First New Deal (1933, recovery focus) vs. Second New Deal (1935, security/labor focus); progressive vs. conservative wings |
| Ignoring New Deal racial limits | Social Security excluded farmworkers and domestic workers (concentrating Black exclusion); FHA redlining locked in residential segregation; AAA acreage payments often went to white landlords not Black tenants |
| Treating Pearl Harbor as the U.S. entry into WWII | Cash-and-carry (1939), Destroyers-for-Bases (1940), Lend-Lease (March 1941) preceded formal entry |
| Treating atomic bombing as militarily uncontested | Historians debate Soviet-signaling motives, surrender alternatives, racial dimensions, and moral status |
| Quoting documents without HIPP | Required for the complexity point |

> 🔑 Key takeaway: 1920–1945 documents stage the formation of the modern American state — its activist economic role (New Deal), its global military role (WWII), and its constitutional accommodation of executive power (court "switch" 1937, EO 9066 1942, atomic monopoly 1945).
      `
    },
    {
      id: 'apushdep6-input',
      type: 'input-boxes' as const,
      content: `**Term Sprint — match the document/event to its identifier**`,
      exercise: {
        questions: [
          {
            prompt: 'The 1935 federal law that established the right to organize and bargain collectively, creating the National Labor Relations Board.',
            answer: 'Wagner Act',
            acceptableAnswers: ['Wagner Act', 'National Labor Relations Act', 'NLRA'],
            hint: 'Centerpiece of the Second New Deal\'s labor policy.'
          },
          {
            prompt: 'The 1935 federal law that created old-age pensions, unemployment insurance, and aid to dependent children.',
            answer: 'Social Security Act',
            acceptableAnswers: ['Social Security Act', 'Social Security Act of 1935'],
            hint: 'Excluded farmworkers and domestic workers — a major racial limit.'
          },
          {
            prompt: 'The Supreme Court case (1944) upholding the constitutionality of Japanese American internment under EO 9066.',
            answer: 'Korematsu v. United States',
            acceptableAnswers: ['Korematsu v. United States', 'Korematsu v United States', 'Korematsu vs United States', 'Korematsu vs. United States', 'Korematsu'],
            hint: 'Repudiated in dicta by Chief Justice Roberts in *Trump v. Hawaii* (2018).'
          }
        ]
      }
    },
    {
      id: 'apushdep6-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each document to the HIPP element it most directly tests.**`,
      exercise: {
        dropdowns: [
          {
            label: "Knowing FDR\'s First Inaugural was delivered on March 4, 1933, at the bottom of the Depression (25% unemployment, ~9,000 bank failures since 1929) is most useful for: ___",
            options: ['historical context', 'intended audience', 'purpose', 'point of view']
          },
          {
            label: "Knowing EO 9066 was issued to authorize the forced removal of ~120,000 Japanese Americans (two-thirds U.S. citizens) from the West Coast is most useful for: ___",
            options: ['historical context', 'intended audience', 'purpose', 'point of view']
          },
          {
            label: "Knowing the *Schechter* majority was the conservative Hughes Court reasserting pre-New Deal commerce-clause limits is most useful for: ___",
            options: ['historical context', 'intended audience', 'purpose', 'point of view']
          }
        ],
        correctAnswers: ['historical context', 'purpose', 'point of view'],
        hint1: '25% unemployment + 9,000 bank failures situate FDR — that is context.',
        hint2: 'Forced removal of 120,000 Japanese Americans names what EO 9066 was for — that is purpose.',
        hint3: 'Conservative Hughes Court reasserting pre-New Deal limits is the *Schechter* majority\'s POV.',
        explanation: 'HIPP elements: economic moment → context; specific authorization → purpose; institutional identity → POV.'
      }
    },
    {
      id: 'apushdep6-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice — SAQ format**`,
      exercise: {
        questions: [
          {
            question: 'An SAQ asks: "Briefly explain ONE way a Second New Deal program changed the role of the federal government." Which response would earn the point?',
            options: [
              'The Social Security Act of 1935 was one of the most important New Deal laws, and it is still in effect for millions of Americans today',
              'The Social Security Act of 1935 put Washington in charge of old-age pensions, a duty once left mostly to families and charity',
              'The Social Security Act of 1935 gave every worker, including farm and domestic workers, a federal pension paid from income taxes',
              'The Wagner Act of 1935 set a national minimum wage and a 40-hour week, which ended the need for labor unions in most industries'
            ],
            correctAnswer: 1,
            explanation: 'The strongest response names the program and explains the change: a new federal responsibility for economic security. The "most important New Deal laws" answer only identifies the law, the "every worker" answer ignores the exclusion of farm and domestic workers and the payroll-tax funding, and the Wagner Act answer confuses it with the Fair Labor Standards Act of 1938.'
          },
          {
            question: 'Which short answer best demonstrates complexity by qualifying the claim that "the New Deal saved American capitalism"?',
            options: [
              'The New Deal stabilized banking and markets, and its benefits reached all groups equally, so it ended racial inequality in the economy',
              'The New Deal failed to stabilize banking and markets, so most Americans lost their savings again during the recession of 1937 and 1938',
              'The New Deal replaced private banking and markets with government ownership, so capitalism in the United States ended after 1935',
              'The New Deal stabilized banking and markets, but its programs often excluded or underpaid Black workers, so its gains were deeply unequal'
            ],
            correctAnswer: 3,
            explanation: 'This answer accepts the claim about stabilization and then qualifies it with evidence such as Social Security\'s exclusion of farm and domestic workers and segregated relief programs. The other answers make false claims about equal benefits, renewed bank losses, or the end of private enterprise.'
          }
        ]
      }
    }
  ]
}
