export const govBureaucracyPart5Data = {
  topicSlug: 'gov-bureaucracy',
  sections: [
    {
      id: 'govburea5-intro',
      type: 'text' as const,
      content: `
# 🏛️ The Federal Bureaucracy

**Part 5 of 7 — Change Over Time**

---

| Section |
|---|
| Founding-Jacksonian (1789-1881) — Spoils System |
| Pendleton-Progressive (1883-1932) — Merit Civil Service |
| New Deal-Great Society (1933-1969) — Bureaucratic Expansion |
| Reagan-Clinton (1980-2000) — Reform + Reinvention |
| Modern (2001-present) — Post-9/11 + Presidential Control |

> 🔑 Key idea: The federal bureaucracy grew from a small, patronage-based staff into a large professional workforce. As you read, track two questions: how were federal workers chosen (the spoils system versus merit hiring after the Pendleton Act of 1883), and how much policymaking power did Congress delegate to agencies as government took on new tasks in the New Deal, the Great Society and after September 11?
      `
    },
    {
      id: 'govburea5-content',
      type: 'text' as const,
      content: `
## Founding-Jacksonian (1789-1881) — Spoils System

| Period | Key developments |
|---|---|
| **1789-1828** | Small bureaucracy (~few thousand employees); led by 'gentlemen' from elite families; Treasury (Hamilton), War, State, Navy departments |
| **JACKSON 1829-1837** | SPOILS SYSTEM — 'TO THE VICTOR BELONG THE SPOILS' (Sen. Marcy 1832); Jackson rotated ~10-20% of federal workforce; argued democratic accountability + opportunity for common citizens |
| **POST-CIVIL WAR** | Spoils system entrenched; corruption epidemics under Grant + Hayes + Garfield; Whiskey Ring (1875), Crédit Mobilier (1872) scandals |
| **GARFIELD ASSASSINATION 1881** | Disgruntled office-seeker Charles Guiteau shot President Garfield (after being denied a consular position in Paris); Garfield died Sept 1881; spurred civil service reform |

## Pendleton-Progressive (1883-1932) — Merit Civil Service

| Period | Key developments |
|---|---|
| **PENDLETON ACT 1883** | Created BIPARTISAN CIVIL SERVICE COMMISSION; established MERIT PRINCIPLE for federal hiring through competitive examination; initially covered ~10% of federal workforce; expanded by successive presidents to ~90% by 1980s |
| **INTERSTATE COMMERCE COMMISSION (ICC) 1887** | First federal independent regulatory commission — regulated railroad rates; model for future regulatory state |
| **PROGRESSIVE ERA 1900-1920** | Massive bureaucratic expansion: Department of Commerce 1903, Federal Reserve 1913, FTC 1914, Federal Communications Commission predecessor (Radio Act 1927) |
| **SHERMAN ANTITRUST 1890 + CLAYTON ANTITRUST 1914** | Created federal antitrust enforcement |
| **PURE FOOD AND DRUG ACT 1906** | Created FDA predecessor; response to Upton Sinclair's *The Jungle* |
| **BUDGET AND ACCOUNTING ACT 1921** | Created Bureau of the Budget (now OMB) + GAO; established President's Budget process |
| **1920s** | Coolidge-Hoover smaller-government rhetoric; bureaucratic growth slowed but did not reverse |
      `
    },
    {
      id: 'govburea5-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check** 🎯`,
      exercise: {
        questions: [
          {
            question: "Which best describes the SPOILS SYSTEM and the Pendleton Act's reform?",
            options: [
              "Jobs once went to party loyalists, but after Garfield's assassination the 1883 Pendleton Act began merit-based hiring by exam",
              "Jobs once went by merit exam, but after Lincoln's assassination the 1883 Pendleton Act let presidents reward party loyalists",
              "Jobs once went to party loyalists, and the 1883 Pendleton Act extended that practice to every federal post",
              "Jobs were filled by Senate election until the 1939 Hatch Act created the merit system for all federal posts"
            ],
            correctAnswer: 0,
            explanation: 'SPOILS SYSTEM (~1829-1881) — Jackson-era practice of giving federal jobs to political supporters; "TO THE VICTOR BELONG THE SPOILS" (Sen. Marcy 1832); Jackson rotated ~10-20% of workforce. CORRUPTION — Whiskey Ring 1875, Crédit Mobilier 1872 under Grant. CHARLES GUITEAU (disgruntled office-seeker denied Paris consular position) assassinated GARFIELD July 2, 1881; died Sept 19. PENDLETON ACT 1883 (Sen. Pendleton OH-D) — BIPARTISAN CIVIL SERVICE COMMISSION; MERIT via COMPETITIVE EXAMINATION; ~10% initially → ~90% by 1980s (TR aggressively expanded). HATCH ACT 1939 + CSRA 1978 (OPM + MSPB + SES).'
          }
        ]
      }
    },
    {
      id: 'govburea5-input',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Year the PENDLETON ACT created the merit-based federal civil service.",
            answer: '1883',
            acceptableAnswers: ['1883'],
            hint: 'Two years after Garfield assassinated by office-seeker Charles Guiteau.'
          }
        ]
      }
    },
    {
      id: 'govburea5-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each era to its defining bureaucratic transformation.**`,
      exercise: {
        dropdowns: [
          {
            label: "1829-1881 — federal jobs as political rewards under 'to the victor belong the spoils': ___",
            options: ['Spoils System Era', 'Pendleton-Progressive Era', 'New Deal Era', 'Post-9/11 Security Era']
          }
        ],
        correctAnswers: ['Spoils System Era'],
        hint1: 'Spoils System ~1829-1881 — Jackson era; Sen. Marcy 1832 quote; ended after Garfield assassination + Pendleton Act 1883.'
      }
    },
    {
      id: 'govburea5-content-2',
      type: 'text' as const,
      content: `
## New Deal-Great Society (1933-1969) — Bureaucratic Expansion

| Period | Key developments |
|---|---|
| **FDR NEW DEAL 1933-1939** | Massive bureaucratic expansion to address Depression; 'alphabet soup' agencies — TVA, FDIC, NLRB, SEC, FCC, WPA, CCC, REA; NIRA 1933 (struck Schechter 1935), AAA 1933 (struck Butler 1936) |
| **COURT-PACKING + SWITCH 1937** | FDR court-packing plan; Owen Roberts switch in time; West Coast Hotel + NLRB v. Jones & Laughlin upheld New Deal; Wickard v. Filburn 1942 cemented broad federal commerce |
| **WWII** | Massive war agencies (War Production Board, Office of Price Administration, Office of Strategic Services); federal employment peaked at ~3.5M civilian + 12M military by 1945 |
| **NATIONAL SECURITY ACT 1947** | Created DoD (merging War + Navy), CIA, NSC; transformed national-security state |
| **APA 1946** | Codified rulemaking + adjudication procedures; foundation of modern administrative law |
| **TRUMAN-EISENHOWER** | Cold War expansion: AEC (Atomic Energy Commission), NSA, Department of Health Education and Welfare 1953 |
| **NASA 1958** | Response to Sputnik 1957; Space race |
| **JFK-LBJ GREAT SOCIETY 1961-1969** | Civil Rights Act 1964 (created EEOC), Medicare + Medicaid 1965 (within HEW), Head Start, food stamps, HUD 1965, DOT 1966, OEO War on Poverty |
| **VOTING RIGHTS ACT 1965** | Federal voter-registration enforcement; preclearance under Section 5 |

## Reagan-Clinton (1980-2000) — Reform + Reinvention

| Period | Key developments |
|---|---|
| **CSRA 1978 (Carter)** | Created OPM + MSPB + SES; replaced Civil Service Commission |
| **REAGAN 1981-1989** | Anti-bureaucracy rhetoric ('government is the problem'); cut civilian federal workforce; deregulation in airlines (Carter 1978 act), trucking, telecom |
| **CLEAN AIR ACT AMENDMENTS 1990** | Acid rain cap-and-trade; major EPA program |
| **AMERICANS WITH DISABILITIES ACT 1990** | New federal regulatory regime; EEOC + DOJ enforcement |
| **CLINTON 1993-2001** | Reinventing Government (Gore initiative); cut ~377,000 federal employees; welfare reform PRWORA 1996 (TANF block grant); deregulation of telecom (1996 Act) + electricity |
      `
    },
    {
      id: 'govburea5-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Concept Check** 🎯`,
      exercise: {
        questions: [
          {
            question: "Which best describes the bureaucratic expansion during the New Deal era?",
            options: [
              "The New Deal created dozens of agencies like the SEC and NLRB, the largest peacetime growth of federal government",
              "The New Deal shrank the bureaucracy by returning relief and banking programs to the states and to private charities",
              "The New Deal created only temporary agencies, all of which closed when the Depression ended and the war began in 1939",
              "The New Deal moved most federal agencies under the courts, so federal judges supervised relief and regulation programs"
            ],
            correctAnswer: 0,
            explanation: 'NEW DEAL (1933-1939) = LARGEST PEACETIME EXPANSION; ALPHABET SOUP AGENCIES: (1) FDIC 1933, SEC 1934; (2) NLRB 1935; (3) TVA 1933, WPA 1935; (4) AAA 1933 (struck Butler 1936; replaced 1938); (5) REA 1935; (6) CCC 1933; (7) FCC 1934; (8) SSA 1935. CONSTITUTIONAL: SCOTUS initially struck (Schechter 1935 NIRA, Butler 1936 AAA, Carter Coal 1936 BCA); FDR COURT-PACKING 1937; OWEN ROBERTS SWITCH — West Coast Hotel + NLRB v. Jones & Laughlin upheld New Deal; Wickard v. Filburn 1942 cemented broad commerce.'
          }
        ]
      }
    },
    {
      id: 'govburea5-dropdown-2',
      type: 'dropdown-select' as const,
      content: `**Match each era to its defining bureaucratic transformation.**`,
      exercise: {
        dropdowns: [
          {
            label: "1933-1939 — alphabet soup agencies (FDIC, SEC, NLRB, TVA, WPA, FCC, SSA): ___",
            options: ['Spoils System Era', 'Pendleton-Progressive Era', 'New Deal Era', 'Post-9/11 Security Era']
          }
        ],
        correctAnswers: ['New Deal Era'],
        hint1: 'New Deal 1933-1939 — FDR; alphabet soup agencies addressing Great Depression; SCOTUS resistance + court-packing + switch in time.'
      }
    },
    {
      id: 'govburea5-content-3',
      type: 'text' as const,
      content: `
## Modern (2001-Present) — Post-9/11 + Presidential Control

| Period | Key developments |
|---|---|
| **9/11 RESPONSE 2001-2005** | TSA 2001, Patriot Act 2001, DHS 2003 (largest reorganization since 1947); ODNI 2004; massive expansion of intelligence + homeland security bureaucracy |
| **BUSH 43 2001-2009** | Medicare Part D (2003), No Child Left Behind (2002), Iraq War, financial deregulation contributing to 2008 crisis |
| **OBAMA 2009-2017** | ARRA stimulus 2009, Dodd-Frank 2010 (created CFPB + FSOC), ACA 2010 (Healthcare.gov), Clean Power Plan, immigration EOs (DACA 2012, DAPA 2014); regulatory expansion |
| **TRUMP 1.0 2017-2021** | Anti-regulatory agenda; EO 13771 'two-for-one'; cabinet appointments + judicial appointments (Gorsuch, Kavanaugh, Barrett); travel ban; immigration enforcement |
| **BIDEN 2021-2025** | Reversed many predecessor executive orders early in the term; American Rescue Plan 2021, infrastructure 2021 (IIJA), CHIPS 2022, Inflation Reduction Act 2022 (~\\$370B climate + clean energy) |
| **TRUMP 2.0 JAN 2025** | DOGE initiative; agency workforce reductions and restructuring; immigration enforcement; new tariffs; legal challenges to several actions (as of 2025) |

> 🔑 Key takeaway: Each era of bureaucratic change answered a political problem. Patronage gave way to merit hiring after a disappointed office seeker assassinated President Garfield. Economic crisis and new social programs in the New Deal and Great Society produced many new agencies and broad delegated discretion. Later presidents of both parties tried to shrink, reform or redirect agencies, while new threats after 2001 created the Department of Homeland Security. The constant theme is the tension between a professional, expert civil service and elected officials who want agencies to follow their priorities.
      `
    },
    {
      id: 'govburea5-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Term for filling government jobs with political supporters, the practice the merit system replaced.",
            answer: 'patronage',
            acceptableAnswers: ['patronage', 'political patronage', 'spoils system', 'the spoils system', 'spoils'],
            hint: 'EK 2.12.A.2 contrasts the merit system with political ___.'
          },
          {
            prompt: "Term for the group of advisers made up of the heads of the executive departments who help the president carry out a policy agenda.",
            answer: 'Cabinet',
            acceptableAnswers: ['Cabinet', 'the Cabinet', 'cabinet'],
            hint: 'EK 2.4.A.1 — Vice President, ___, and Executive Office of the President.'
          }
        ]
      }
    },
    {
      id: 'govburea5-dropdown-3',
      type: 'dropdown-select' as const,
      content: `**Match each era to its defining bureaucratic transformation.**`,
      exercise: {
        dropdowns: [
          {
            label: "2001-2005 — TSA, DHS, and a vast new homeland-security bureaucracy built after terrorist attacks: ___",
            options: ['Spoils System Era', 'Pendleton-Progressive Era', 'New Deal Era', 'Post-9/11 Security Era']
          }
        ],
        correctAnswers: ['Post-9/11 Security Era'],
        hint1: 'Post-9/11 era — TSA 2001, DHS 2003 (largest reorganization since 1947), ODNI 2004.'
      }
    },
    {
      id: 'govburea5-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice**`,
      exercise: {
        questions: [
          {
            question: "AP comprehensive prompt: How does the post-9/11 creation of DHS (2003) compare with FDR's New Deal bureaucratic expansion as moments of bureaucratic transformation?",
            options: [
              "Each answered a national crisis, but the New Deal built many new agencies while DHS merged existing ones",
              "Each was created by constitutional amendment, while the courts struck down both of them",
              "Neither responded to a crisis, since both grew out of routine budget planning by career staff in the Office of Management and Budget",
              "Each consolidated agencies, but the New Deal cut federal staff while DHS doubled the federal workforce"
            ],
            correctAnswer: 0,
            explanation: 'DHS (2003) vs. New Deal (1933-1939) — major bureaucratic transformations: SIMILARITIES — (1) NATIONAL CRISIS responses (Depression + 9/11); (2) consolidation + expansion; (3) constitutional challenges (New Deal SCOTUS resistance — Schechter, Butler, Carter Coal; DHS civil liberties — surveillance, ICE). DIFFERENCES — (1) New Deal CREATED NEW AGENCIES vs. DHS REORGANIZED 22 EXISTING (TSA new 2001 + FEMA + Coast Guard + Customs + Secret Service + INS→ICE+USCIS+CBP); (2) ECONOMIC/SOCIAL vs. SECURITY/COUNTERTERRORISM/IMMIGRATION/DISASTER; (3) ~50% increase fed employment vs. consolidation only ~180K; (4) modern ADMINISTRATIVE STATE vs. modern NATIONAL SECURITY STATE; (5) New Deal: 1937 switch resolved constitutional issues; DHS: civil liberties challenges PERSIST.'
          },
          {
            question: "On their first days in office, Presidents Biden (2021) and Trump (2025) each signed executive orders reversing dozens of their predecessor's directives to federal agencies. Which concept does this pattern best illustrate?",
            options: [
              "Presidential ideology and authority shape how the bureaucracy carries out an administration's goals",
              "Congressional oversight forces agencies to follow the original intent of the laws Congress passed",
              "Judicial review requires agencies to follow the precedents the Supreme Court set in earlier cases about agencies",
              "The merit system shields career staff from being replaced whenever a new party wins the presidency"
            ],
            correctAnswer: 0,
            explanation: 'EK 2.14.B.1: presidential ideology, authority, and influence affect how executive branch agencies carry out the goals of the administration. Executive orders (EK 2.4.A.2.iv) let each new president redirect agency priorities quickly, which is why policy can swing when party control of the White House changes. Congressional oversight and judicial review are checks from other branches, not the cause of these reversals; the merit system protects career staff, but it does not stop a president from changing agency directives.'
          }
        ]
      }
    }
  ]
}
