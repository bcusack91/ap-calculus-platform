export const apushDepressionWwiiPart7Data = {
  topicSlug: 'apush-depression-wwii',
  sections: [
    {
      id: 'apushdep7-intro',
      type: 'text' as const,
      content: `
# 🇺🇸 The Great Depression & World War II

**Part 7 of 7 — AP Review**

---

| Section |
|---|
| High-yield dates 1920–1945 |
| Comparison: First New Deal (1933) vs. Second New Deal (1935) |
| Sprint terms |
| AP free-response strategy |

> 🔑 Key idea: 1920–1945 saw the boom-and-bust of mass-consumer capitalism, the New Deal\'s creation of the modern American regulatory and welfare state, and the U.S. emergence from World War II as the world\'s preeminent economic and military power and the leader of an emerging Cold War.
      `
    },
    {
      id: 'apushdep7-content',
      type: 'text' as const,
      content: `
## High-Yield Dates 1920–1945

| Year | Event | AP Significance |
|---|---|---|
| 1920 | Harding elected ("return to normalcy"); 19th Amendment ratified | Republican Era begins; women\'s suffrage |
| 1921 | Emergency Quota Act | Restrictionist immigration |
| 1924 | National Origins Act (Immigration Act of 1924) | Sharply restricted Southern/Eastern European and almost all Asian immigration |
| 1925 | *Scopes Trial* (Tennessee) | Cultural conflict (modernism vs. fundamentalism) |
| 1927 | Sacco and Vanzetti executed | Nativist anti-radical execution |
| 1929 (Oct) | Stock Market Crash | Beginning of Great Depression |
| 1930 | Smoot-Hawley Tariff | Worsened global depression |
| 1932 | Bonus Army marches; FDR defeats Hoover | Hoover discredited; New Deal mandate |
| 1933 (Mar) | FDR inaugurated; First New Deal "Hundred Days" begins | Activist federal government |
| 1933 | Emergency Banking Act; CCC; AAA; TVA; NIRA; Glass-Steagall (FDIC); FERA; HOLC | Recovery + relief programs |
| 1934 | Securities Exchange Act (SEC); Indian Reorganization Act | Financial regulation; Indigenous policy reversal |
| 1935 | Schechter strikes down NIRA; Wagner Act (NLRB); Social Security Act; WPA; Second New Deal | Labor + welfare state |
| 1936 | *United States v. Butler* strikes down AAA; FDR landslide reelection | Court conflict; mandate |
| 1937 | Court-packing plan fails; *West Coast Hotel v. Parrish* ("switch in time"); Recession of 1937–38 | Constitutional reset; recession |
| 1938 | Fair Labor Standards Act (minimum wage, 40-hour week, child labor ban) | Final major New Deal labor law |
| 1939 (Sep) | WWII begins in Europe | German invasion of Poland |
| 1939 | Cash-and-Carry begins | U.S. supplies Allies |
| 1940 | Destroyers-for-Bases; FDR wins unprecedented third term; Selective Service Act (peacetime draft) | Pre-entry mobilization |
      `
    },
    {
      id: 'apushdep7-input',
      type: 'input-boxes' as const,
      content: `**Sprint quiz — name the year**`,
      exercise: {
        questions: [
          {
            prompt: 'Year of the Stock Market Crash that began the Great Depression.',
            answer: '1929',
            acceptableAnswers: ['1929'],
            hint: 'October 24 ("Black Thursday") and October 29 ("Black Tuesday").'
          },
          {
            prompt: 'Year of the Wagner Act, Social Security Act, and WPA — the Second New Deal.',
            answer: '1935',
            acceptableAnswers: ['1935'],
            hint: 'Same year *Schechter* struck down NIRA.'
          },
          {
            prompt: 'Year of Pearl Harbor and U.S. entry into WWII.',
            answer: '1941',
            acceptableAnswers: ['1941'],
            hint: 'December 7 — "a date which will live in infamy."'
          }
        ]
      }
    },
    {
      id: 'apushdep7-content-2',
      type: 'text' as const,
      content: `
| Year | Event | AP Significance |
|---|---|---|
| 1941 (Mar) | Lend-Lease Act | Massive aid to Allies |
| 1941 (Aug) | Atlantic Charter (FDR-Churchill) | Anglo-American war aims |
| 1941 (Dec 7) | Pearl Harbor; U.S. enters WWII | "A date which will live in infamy" |
| 1942 (Feb) | Executive Order 9066 → Japanese internment | Civil-liberties violation |
| 1942 (Jun) | Battle of Midway | Pacific turning point |
| 1942 | Manhattan Project officially begins | Atomic-weapons development |
| 1943 | Italy surrenders (Sept); Tehran Conference | Allied coordination |
| 1944 (Jun) | D-Day (Normandy invasion) | European turning point |
| 1944 (Nov–Dec) | FDR fourth term (Nov); *Korematsu* upholds the exclusion order (Dec) | Wartime presidency; civil-liberties failure |
| 1945 (Feb) | Yalta Conference (FDR, Churchill, Stalin) | Postwar planning |
| 1945 (Apr) | FDR dies; Truman becomes president | Transition |
| 1945 (May 8) | V-E Day (Germany surrenders) | European war ends |
| 1945 (Jul) | Potsdam Conference; Trinity test of atomic bomb | Beginning Cold War; bomb ready |
| 1945 (Aug 6) | Hiroshima | First combat use of nuclear weapon |
| 1945 (Aug 8–9) | Soviet Union declares war on Japan (Aug 8) and invades Manchuria; Nagasaki (Aug 9) | Soviet entry; second nuclear weapon |
| 1945 (Aug 14–15) | V-J Day: Japan announces it accepts Allied terms (Aug 14 in the U.S., Aug 15 in Japan) | WWII ends |
| 1945 (Sep 2) | Formal Japanese surrender (USS *Missouri*) | War formally over |

## First New Deal (1933) vs. Second New Deal (1935)

| Issue | First New Deal (1933) | Second New Deal (1935+) |
|---|---|---|
| Focus | Recovery + immediate relief | Economic security + labor rights |
| Key programs | Emergency Banking Act; CCC; AAA; TVA; NIRA; Glass-Steagall (FDIC); FERA; HOLC | Wagner Act (NLRB); Social Security Act; WPA; Rural Electrification; Banking Act of 1935 |
| Approach | Business-government cooperation (NIRA codes); industry self-regulation | Federal regulation of business; protection of workers and the poor |
| Constitutional fate | NIRA struck down (*Schechter* 1935); AAA struck down (*Butler* 1936) | Survived after court-packing fight (*West Coast Hotel* 1937, *NLRB v. Jones & Laughlin* 1937, *Helvering v. Davis* 1937) |
| Political coalition | Broad bipartisan emergency support | Increasing labor + urban + Black + ethnic Democratic coalition |
| Critics | Conservatives: too much federal power; Liberals: too business-friendly | Conservatives: socialism; Huey Long ("Share Our Wealth"); Father Coughlin; Dr. Townsend |
      `
    },
    {
      id: 'apushdep7-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check — Comparison & Date Recall** 🎯`,
      exercise: {
        questions: [
          {
            question: 'Which best contrasts the First New Deal (1933) with the Second New Deal (1935 and after)?',
            options: [
              'The first stressed labor rights and security, and the second leaned on business codes',
              'The first leaned on business codes, and the second stressed labor rights and security',
              'The first relied on state governments, and the second ended all federal relief programs',
              'The first was struck down by Congress, and the second was struck down by the Court'
            ],
            correctAnswer: 1,
            explanation: 'The First New Deal relied on planning with business through the NIRA codes and the AAA, while the Second New Deal produced the Wagner Act, Social Security and the WPA. The answer pairing the First New Deal with labor rights reverses the two, federal relief expanded in 1935, and Congress passed rather than struck down the early programs.'
          }
        ]
      }
    },
    {
      id: 'apushdep7-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each item to its category.**`,
      exercise: {
        dropdowns: [
          {
            label: "CCC, AAA, TVA, NIRA, Glass-Steagall, and HOLC are best categorized as: ___",
            options: ['First New Deal programs (1933)', 'Second New Deal programs (1935+)', 'WWII home-front mobilization', 'Pre-entry foreign-policy steps']
          },
          {
            label: "Wagner Act, Social Security Act, WPA, and Rural Electrification Administration are best categorized as: ___",
            options: ['First New Deal programs (1933)', 'Second New Deal programs (1935+)', 'WWII home-front mobilization', 'Pre-entry foreign-policy steps']
          },
          {
            label: "Cash-and-Carry (1939), Destroyers-for-Bases (1940), Lend-Lease (1941), and Atlantic Charter (1941) are best categorized as: ___",
            options: ['First New Deal programs (1933)', 'Second New Deal programs (1935+)', 'WWII home-front mobilization', 'Pre-entry foreign-policy steps']
          }
        ],
        correctAnswers: ['First New Deal programs (1933)', 'Second New Deal programs (1935+)', 'Pre-entry foreign-policy steps'],
        hint1: 'CCC + AAA + TVA + NIRA + Glass-Steagall + HOLC = First New Deal recovery/relief.',
        hint2: 'Wagner + Social Security + WPA + REA = Second New Deal security/labor/regulation.',
        hint3: 'Cash-and-Carry + Destroyers-for-Bases + Lend-Lease + Atlantic Charter = pre-Pearl Harbor foreign-policy steps.',
        explanation: 'Period sorts into: First New Deal (1933 recovery/relief), Second New Deal (1935+ security/labor/regulation), pre-entry foreign policy (1939-41), home-front mobilization (1942+), and atomic-era endgame (1945).'
      }
    },
    {
      id: 'apushdep7-content-3',
      type: 'text' as const,
      content: `
## Sprint Terms

| Term | Definition |
|---|---|
| **Roaring Twenties** | Mass-consumer capitalism, automobile, radio, jazz, urban culture |
| **Harlem Renaissance** | African American literary/cultural movement (Hughes, Hurston, Du Bois) |
| **Lost Generation** | Disillusioned WWI-era writers (Hemingway, Fitzgerald) |
| **Scopes Trial (1925)** | Tennessee evolution-teaching trial; Bryan vs. Darrow |
| **National Origins Act (1924)** | Quota system favoring Northern/Western Europe; barred most Asians |
| **Sacco and Vanzetti** | Italian immigrant anarchists executed 1927 |
| **Teapot Dome (1922–24)** | Harding administration oil-lease scandal |
| **Stock Market Crash (Oct 1929)** | Beginning of Great Depression |
| **Smoot-Hawley Tariff (1930)** | Raised many duties to near-record levels; foreign retaliation worsened the Depression |
| **Hoovervilles** | Shantytowns; named ironically for Hoover |
| **Bonus Army (1932)** | WWI veterans demanding early bonus payment; dispersed by MacArthur |
| **Bank Holiday (March 1933)** | FDR closed all banks for inspection |
| **Emergency Banking Act (1933)** | Reopened solvent banks; restored confidence |
| **CCC (1933)** | Civilian Conservation Corps; young men in conservation |
| **AAA (1933)** | Agricultural Adjustment Act; paid farmers to reduce production |
| **TVA (1933)** | Tennessee Valley Authority; rural electrification + flood control |
| **NIRA (1933)** | Codes of fair competition; struck down 1935 |
| **Glass-Steagall (1933)** | Separated commercial/investment banking; created FDIC |
| **SEC (1934)** | Securities and Exchange Commission |
| **Indian Reorganization Act (1934)** | Reversed Dawes Act; restored tribal governance |
| **Wagner Act (1935)** | Right to organize; created NLRB |
| **Social Security Act (1935)** | Old-age + unemployment + ADC |
| **WPA (1935)** | Works Progress Administration; jobs program |
| **Huey Long** | Louisiana senator; "Share Our Wealth"; assassinated 1935 |
| **Father Charles Coughlin** | Anti-Semitic radio priest; Depression demagogue |
      `
    },
    {
      id: 'apushdep7-content-4',
      type: 'text' as const,
      content: `
| Term | Definition |
|---|---|
| **Court-packing plan (Feb 1937)** | FDR\'s Judicial Procedures Reform Bill |
| **"Switch in time" (1937)** | Justice Roberts shifts in *West Coast Hotel*; Court upholds New Deal |
| **Fair Labor Standards Act (1938)** | Min wage + 40-hour week + child-labor ban |
| **Cash-and-Carry (1939)** | Allies pay cash, transport themselves |
| **Destroyers-for-Bases (1940)** | 50 destroyers to UK for Caribbean bases |
| **Lend-Lease (March 1941)** | Massive aid to Allies |
| **Atlantic Charter (Aug 1941)** | FDR-Churchill war-aims declaration |
| **Pearl Harbor (Dec 7, 1941)** | Japanese attack on Hawaii |
| **EO 9066 (Feb 1942)** | Authorized Japanese internment |
| **Korematsu v. United States (1944)** | Upheld the exclusion of Japanese Americans from the West Coast |
| **Bracero Program (1942–64)** | Mexican agricultural labor |
| **WAACs/WAVES** | Women in military auxiliaries |
| **Rosie the Riveter** | Women in war industries |
| **Double V Campaign** | Black wartime campaign: victory abroad + at home |
| **A. Philip Randolph** | March on Washington threat (1941) → FDR\'s EO 8802 banning defense-industry discrimination + creating FEPC |
| **Manhattan Project** | Atomic-bomb development; ~\\$2 billion; Oppenheimer + Groves |
| **D-Day (June 6, 1944)** | Allied invasion of Normandy |
| **Yalta (Feb 1945)** | FDR/Churchill/Stalin; postwar Europe |
| **Potsdam (Jul 1945)** | Truman/Stalin/Churchill→Attlee; Cold War tensions emerge |
| **Hiroshima (Aug 6, 1945)** | "Little Boy"; ~140,000 dead by year-end |
| **Nagasaki (Aug 9, 1945)** | "Fat Man"; ~70,000 dead by year-end |
| **V-J Day (Aug 14–15, 1945)** | Japan accepts Allied terms; formal surrender Sept 2 |
      `
    },
    {
      id: 'apushdep7-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Concept Check — Comparison & Date Recall** 🎯`,
      exercise: {
        questions: [
          {
            question: 'Which best describes the relationship among Executive Order 9066 (1942), Korematsu v. United States (1944) and the Civil Liberties Act of 1988?',
            options: [
              'An order authorized removal that the Court struck down and Congress then repealed',
              'An order protected Japanese Americans, which the Court upheld and Congress expanded',
              'An order applied only to noncitizens, and Congress made it permanent in 1988',
              'An order authorized removal that the Court upheld and Congress later apologized for'
            ],
            correctAnswer: 3,
            explanation: 'Executive Order 9066 led to the forced removal of about 120,000 Japanese Americans, Korematsu upheld the exclusion in a 6–3 decision, and the Civil Liberties Act of 1988 apologized and paid reparations to survivors. The Court did not strike the order down, it targeted citizens and noncitizens alike, and nothing in 1988 made it permanent.'
          }
        ]
      }
    },
    {
      id: 'apushdep7-content-5',
      type: 'text' as const,
      content: `
## AP Free-Response Strategy

> ⚡ Sample DBQ-style prompt:
> *"Evaluate the extent to which the New Deal (1933–1939) transformed the relationship between the federal government and the American people."*

**Approach:**

1. **Thesis (defensible claim):** The New Deal (1933–1939) fundamentally transformed the federal-citizen relationship by establishing federal responsibility for economic security (Social Security 1935), labor rights (Wagner Act 1935), banking stability (FDIC 1933, Glass-Steagall 1933), securities regulation (SEC 1934), and minimum labor standards (FLSA 1938) — but the transformation was selective by race, region, and sector (farmworkers and domestic workers excluded from Social Security; FHA redlining; AAA payments to white landlords) and contested constitutionally until the 1937 "switch in time" reset the Court\'s relationship to the activist federal regulatory state.
2. **Contextualization:** Connect to Gilded Age industrialization, Progressive-era reforms (Federal Reserve, FTC, Clayton Act), and the failures of Hoover-era voluntarism (1929–32).
3. **Evidence (specific):** Bank Holiday and Emergency Banking Act (March 1933); CCC, AAA, TVA, NIRA, Glass-Steagall (1933); SEC (1934); Wagner Act, Social Security Act, WPA (1935); FLSA (1938); court-packing plan (1937); *West Coast Hotel v. Parrish* (1937); *NLRB v. Jones & Laughlin* (1937).
4. **Analysis (sourcing):** Use HIPP on at least 3 documents.
5. **Complexity (the elusive 7th point):** Argue that the New Deal\'s racial limits (Social Security exclusions; FHA redlining; segregated CCC; Southern Democratic veto on anti-lynching) and its constitutional contestation (court-packing fight) reveal it as a partial, racially-stratified, and politically negotiated social-democratic settlement — but one whose institutional legacies (Social Security, NLRB, FDIC, SEC, federal regulatory state) define 20th-century American political economy and would be expanded in the Great Society (1964–65).
      `
    },
    {
      id: 'apushdep7-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice — DBQ thesis & complexity**`,
      exercise: {
        questions: [
          {
            question: 'DBQ prompt: "Evaluate the extent to which the New Deal (1933–1939) transformed the relationship between the federal government and the American people." Which thesis is most defensible?',
            options: [
              'The New Deal transformed the relationship in every way, giving all Americans equal benefits and facing no serious constitutional challenge',
              'The New Deal changed almost nothing, because the Supreme Court struck down nearly every program it created before 1939',
              'The New Deal lastingly expanded Washington\'s duty for economic security, but racial exclusions and court battles limited how far it reached',
              'The New Deal included many programs, such as the CCC, the WPA and Social Security, that affected people in different ways'
            ],
            correctAnswer: 2,
            explanation: 'This thesis makes a claim about extent and qualifies it, which also sets up the complexity point. The "transformed the relationship in every way" and "changed almost nothing" theses overstate in opposite directions, and the thesis naming the CCC, the WPA and Social Security lists programs without arguing how much the relationship changed.'
          }
        ]
      }
    },
    {
      id: 'apushdep7-content-6',
      type: 'text' as const,
      content: `
**May 2027 exam format:** all three SAQs are required and all are sourced (SAQ 1 a secondary text, SAQ 2 a primary text, SAQ 3 a primary or secondary non-text source such as a Depression photograph or wartime poster), and there is one required LEQ with a broad prompt that spans several periods. Be ready to connect the New Deal backward to Progressive reform and forward to the Great Society.

> 🔑 Key takeaway: 1920–1945 created the modern American state (regulatory + welfare) and the modern American international position (global military + economic preeminence) — the institutional matrix within which the rest of the 20th century would unfold.
      `
    },
    {
      id: 'apushdep7-applied-2',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice — DBQ thesis & complexity**`,
      exercise: {
        questions: [
          {
            question: 'Which piece of outside evidence would best support an argument that the New Deal strengthened organized labor?',
            options: [
              'The Taft-Hartley Act of 1947 restricted unions, showing that labor had grown steadily stronger through the 1920s',
              'Schechter v. United States (1935) upheld the NIRA, and its industry codes stayed in force for the rest of the decade',
              'NLRB v. Jones & Laughlin Steel (1937) upheld the Wagner Act, and union membership soared as the CIO enrolled steel and auto workers',
              'The Sherman Antitrust Act of 1890 protected unions from court injunctions and became the basis of New Deal labor law'
            ],
            correctAnswer: 2,
            explanation: 'Jones & Laughlin confirmed the Wagner Act\'s protections, and union membership roughly tripled between 1933 and 1940 as the CIO organized mass-production industries. Taft-Hartley came after the war and unions were weak in the 1920s, Schechter struck down the NIRA, and courts used the Sherman Act against unions.'
          }
        ]
      }
    }
  ]
}
