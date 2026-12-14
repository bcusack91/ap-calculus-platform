/**
 * AP Environmental Science Free-Response Questions
 * Built to the May 2027 exam (2026-27 CED clarifications): Section II is three typed FRQs,
 * 10 points each, 70 minutes.
 *   Q1 Design an Investigation
 *   Q2 Analyze and Interpret Quantitative Data
 *   Q3 Analyze an Environmental Problem Doing Calculations
 * Six questions per type (six complete exams), at least two per CED unit:
 *   U1 2, U2 2, U3 2, U4 2, U5 2, U6 2, U7 2, U8 2, U9 2.
 * Every rubric line is worth one point, as on the
 * official scoring guidelines; calculation parts score one point for the setup and one for the
 * answer with units. Point split per part follows src/data/ap-enviro-practice/frqs.ts:
 *   Q1 a 3, b 3, c 1, d 1, e 2   Q2 a 2, b 2, c 2, d 1, e 1, f 2   Q3 a 2, b 2, c 2, d 2, e 1, f 1
 * Units follow the CED: 1 Ecosystems, 2 Biodiversity, 3 Populations, 4 Earth Systems and Resources,
 * 5 Land and Water Use, 6 Energy Resources and Consumption, 7 Atmospheric Pollution,
 * 8 Aquatic and Terrestrial Pollution, 9 Global Change.
 */

import { shuffleArray } from '@/lib/shuffle-options'

export interface FRQRubricItem {
  points: number
  description: string
  keywords: string[]
}

export interface FRQPart {
  label: string
  prompt: string
  maxPoints: number
  rubric: FRQRubricItem[]
  sampleAnswer: string
}

export type APESFRQType = 'design-investigation' | 'quantitative-data' | 'calculations'

/** Exam order, labels, points, and suggested minutes for the three real FRQ types. */
export const APES_FRQ_TYPES: { type: APESFRQType; label: string; short: string; points: number; minutes: number }[] = [
  { type: 'design-investigation', label: 'Design an Investigation', short: 'Q1', points: 10, minutes: 23 },
  { type: 'quantitative-data', label: 'Analyze and Interpret Quantitative Data', short: 'Q2', points: 10, minutes: 23 },
  { type: 'calculations', label: 'Analyze an Environmental Problem Doing Calculations', short: 'Q3', points: 10, minutes: 24 },
]

export interface APESFRQ {
  id: string
  type: APESFRQType
  unit: number
  title: string
  prompt: string
  parts: FRQPart[]
  totalPoints: number
  timeRecommendation: string
  calculatorAllowed: boolean
  dataTableHtml?: string
}

const apesFRQs: APESFRQ[] = [
  // =========================================================================
  // Q1 Design an Investigation 1: rotational vs. continuous grazing (Unit 5)
  // =========================================================================
  {
    id: 'apes-frq-design-1',
    type: 'design-investigation',
    unit: 5,
    title: 'Design an Investigation: Rotational Grazing on a Semi-Arid Rangeland',
    prompt:
      'Cattle ranchers on a semi-arid grassland have noticed bare patches of soil and gullies forming on pastures where cattle graze all season long (continuous grazing). A conservation group claims that rotational grazing, in which the herd is moved among several fenced paddocks so that each paddock rests and regrows between grazing periods, will increase plant ground cover and reduce soil erosion.\n\n' +
      'Researchers have access to 12 pastures of equal size on the same ranch. The pastures have similar soil, slope, and rainfall. They plan a three-year field experiment in which every pasture carries the same number of cattle per hectare (the same stocking rate).',
    totalPoints: 10,
    timeRecommendation: '~23 minutes',
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt:
          'Identify a testable hypothesis for the researchers’ experiment. Then identify the independent variable and the dependent variable.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description:
              'A testable hypothesis that links grazing method to a measurable outcome, e.g., "If pastures are grazed rotationally, then they will have greater plant ground cover (or less soil loss) than pastures grazed continuously."',
            keywords: ['if pastures', 'if the pastures', 'if rotational', 'if the rotational', 'rotational grazing will', 'rotationally grazed pastures will', 'will have more ground cover', 'will have greater ground cover', 'will have less erosion', 'will have less soil'],
          },
          {
            points: 1,
            description: 'Independent variable: the grazing method (rotational vs. continuous grazing).',
            keywords: ['independent variable is the grazing', 'independent variable: grazing', 'independent variable is grazing', 'independent variable is the type of grazing', 'independent variable is whether', 'grazing method', 'type of grazing', 'grazing system', 'grazing treatment'],
          },
          {
            points: 1,
            description:
              'Dependent variable: percent plant ground cover, or the amount of soil erosion (soil lost, sediment collected, gully depth).',
            keywords: ['percent ground cover', 'percent cover', 'ground cover', 'plant cover', 'soil loss', 'soil lost', 'amount of erosion', 'sediment'],
          },
        ],
        sampleAnswer:
          'Hypothesis: If pastures are grazed rotationally instead of continuously, then they will have greater percent plant ground cover and lose less soil to erosion after three years.\n\nIndependent variable: the grazing method (rotational or continuous).\n\nDependent variable: the percent of the ground covered by living plants (and the mass of soil eroded).',
      },
      {
        label: '(b)',
        prompt:
          'Identify ONE variable, other than the stocking rate, that the researchers should keep constant. Identify the control group in this experiment. Then describe a method the researchers could use to measure the dependent variable.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description:
              'A reasonable controlled variable: slope, soil type or texture, rainfall, plant species present, pasture size, breed or size of cattle, length of the study, season of measurement.',
            keywords: ['slope', 'soil type', 'soil texture', 'rainfall', 'precipitation', 'pasture size', 'size of the pasture', 'breed', 'same plant species', 'same season', 'same time of year'],
          },
          {
            points: 1,
            description: 'Control group: the pastures that are grazed continuously (the current practice).',
            keywords: ['continuously grazed', 'continuous grazing pastures', 'pastures grazed continuously', 'pastures with continuous', 'control group is continuous', 'control is continuous', 'stay under continuous', 'remain under continuous'],
          },
          {
            points: 1,
            description:
              'A valid measurement method: random quadrats or line transects to estimate percent ground cover; or sediment traps, erosion pins, or measuring gully depth to quantify soil loss; repeated at the same time each year.',
            keywords: ['quadrat', 'transect', 'sediment trap', 'erosion pin', 'silt fence', 'measure the depth', 'photograph', 'weigh the sediment', 'randomly placed'],
          },
        ],
        sampleAnswer:
          'Controlled variable: the slope of each pasture (or soil texture, rainfall).\n\nControl group: the six pastures that stay under continuous grazing.\n\nMethod: At the same time each year, place ten 1 m × 1 m quadrats at random locations in each pasture and estimate the percent of each quadrat covered by living plants, then average the quadrats for each pasture. Erosion pins driven into the soil can also show how many centimeters of soil are lost each year.',
      },
      {
        label: '(c)',
        prompt:
          'The researchers assign six pastures to each grazing method instead of one pasture to each. Explain why using several pastures for each treatment improves the investigation.',
        maxPoints: 1,
        rubric: [
          {
            points: 1,
            description:
              'Replication: several pastures per treatment reduce the effect of chance or natural variation between individual pastures, so the results are more reliable and an average can be compared.',
            keywords: ['replicat', 'reliab', 'natural variation', 'by chance', 'random variation', 'outlier', 'average', 'sample size', 'more valid'],
          },
        ],
        sampleAnswer:
          'Replication makes the results more reliable. One pasture could differ by chance (a wetter spot, a gopher colony), so comparing the average of six pastures per treatment reduces the effect of natural variation between pastures.',
      },
      {
        label: '(d)',
        prompt: 'Explain how overgrazing can lead to desertification in a semi-arid grassland.',
        maxPoints: 1,
        rubric: [
          {
            points: 1,
            description:
              'Overgrazing removes plant cover faster than it regrows; bare soil is exposed to wind and water erosion and compaction by hooves, so topsoil and its organic matter are lost, the soil holds less water, and the land becomes desert-like and unproductive.',
            keywords: ['erosion', 'erode', 'topsoil', 'bare soil', 'compact', 'roots no longer', 'removes plant cover', 'removes vegetation', 'loses vegetation'],
          },
        ],
        sampleAnswer:
          'When cattle eat plants faster than they can regrow, the roots that hold the soil in place die and the ground is left bare. Wind and rain then erode the topsoil, and hooves compact what remains, so the soil holds less water and fewer plants can grow. Over time the grassland loses its productivity and turns desert-like.',
      },
      {
        label: '(e)',
        prompt:
          'Propose ONE solution, other than rotational grazing, that ranchers could use to restore pastures already damaged by overgrazing. Describe ONE disadvantage of your solution.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description:
              'A valid solution: reduce the stocking rate (fewer cattle per hectare); fence off and rest damaged areas; reseed with native perennial grasses; build check dams or contour barriers to slow runoff in gullies.',
            keywords: ['reduce the number of cattle', 'fewer cattle', 'reduce the stocking', 'lower the stocking', 'reseed', 'replant', 'plant native', 'fence off', 'rest the', 'check dam', 'contour'],
          },
          {
            points: 1,
            description:
              'A matching disadvantage: lower income or meat production for the rancher; the cost of seed, fencing, or labor; restoration takes years; reseeded grass may fail in a drought.',
            keywords: ['cost', 'expensive', 'less income', 'less money', 'lower income', 'less meat', 'less profit', 'takes years', 'takes a long time', 'drought', 'labor'],
          },
        ],
        sampleAnswer:
          'Solution: Reduce the stocking rate and reseed the bare areas with native perennial grasses, whose deep roots hold soil and survive dry periods.\n\nDisadvantage: Fewer cattle means less income for the rancher, and the seed and fencing cost money while the pasture takes several years to recover.',
      },
    ],
  },

  // =========================================================================
  // Q1 Design an Investigation 2: thermal pollution below a power plant (Unit 8)
  // =========================================================================
  {
    id: 'apes-frq-design-2',
    type: 'design-investigation',
    unit: 8,
    title: 'Design an Investigation: Thermal Pollution Below a Power Plant',
    prompt:
      'A coal-fired power plant on a river uses once-through cooling: it withdraws river water, uses it to condense steam, and discharges the warmed water back into the river through an outfall pipe. Anglers report fewer trout downstream of the plant.\n\n' +
      'A class plans to study whether the heated discharge lowers dissolved oxygen and changes the community of aquatic macroinvertebrates. They will sample five sites: 500 m upstream of the outfall, at the outfall, and 500 m, 1 km, and 2 km downstream. At each site they will measure water temperature (°C), dissolved oxygen (mg/L), and the macroinvertebrates caught in a kick net.',
    totalPoints: 10,
    timeRecommendation: '~23 minutes',
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt:
          'Identify a testable hypothesis about the effect of the heated discharge on dissolved oxygen. Then identify the independent variable and the dependent variable in the class’s study.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description:
              'A testable hypothesis, e.g., "If water temperature is higher near the outfall, then dissolved oxygen will be lower there than at the upstream site."',
            keywords: ['if the water', 'if water', 'then dissolved oxygen', 'then the dissolved oxygen', 'dissolved oxygen will be lower', 'dissolved oxygen will decrease', 'less dissolved oxygen', 'lower dissolved oxygen'],
          },
          {
            points: 1,
            description:
              'Independent variable: the location relative to the outfall (distance from the outfall), or the water temperature.',
            keywords: ['independent variable is the distance', 'independent variable is distance', 'independent variable is the location', 'independent variable is the water temperature', 'independent variable is temperature', 'independent variable: the distance', 'independent variable: distance', 'independent variable: the location', 'independent variable: the water temperature', 'independent variable: water temperature', 'distance from the outfall', 'distance of the sampling site', 'distance of each site', 'distance downstream', 'location of the site'],
          },
          {
            points: 1,
            description:
              'Dependent variable: the dissolved oxygen concentration (mg/L), or the macroinvertebrate diversity or count.',
            keywords: ['dependent variable is dissolved', 'dependent variable is the dissolved', 'dependent variable: dissolved', 'dissolved oxygen concentration', 'mg/l', 'number of macroinvertebrates', 'macroinvertebrate diversity', 'number of taxa'],
          },
        ],
        sampleAnswer:
          'Hypothesis: If the water is warmer near the outfall, then dissolved oxygen will be lower at the outfall and just downstream than at the upstream site.\n\nIndependent variable: the distance of the sampling site from the outfall (which sets the water temperature).\n\nDependent variable: the dissolved oxygen concentration in mg/L.',
      },
      {
        label: '(b)',
        prompt:
          'Explain why the class includes a site 500 m upstream of the outfall. Identify ONE variable the class should keep the same when sampling the five sites. Then describe how the class should collect the macroinvertebrate samples so that the sites can be compared fairly.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description:
              'The upstream site is the control or baseline: it shows conditions in the same river without the heated discharge, so differences downstream can be attributed to the discharge.',
            keywords: ['control', 'baseline', 'without the heated', 'unaffected', 'not affected', 'normal conditions'],
          },
          {
            points: 1,
            description:
              'A sampling variable to hold constant: time of day (photosynthesis changes dissolved oxygen through the day), the same day or weather, the same depth, the same equipment or technique, the same habitat type (riffles).',
            keywords: ['time of day', 'same time', 'same day', 'same depth', 'same weather', 'same equipment', 'same kick net', 'same habitat', 'riffle', 'same season'],
          },
          {
            points: 1,
            description:
              'A standardized sampling procedure: kick the same area of streambed for the same length of time at each site (e.g., 1 m² for 60 seconds), repeat several times, then sort, identify, and count the organisms.',
            keywords: ['same area', 'same amount of time', 'same length of time', 'same size area', 'for 60 seconds', 'for 30 seconds', 'for 1 minute', 'for one minute', 'same number of kicks', 'same number of samples'],
          },
        ],
        sampleAnswer:
          'The upstream site is the control. It shows the river’s normal temperature, oxygen, and macroinvertebrates without the heated water, so any differences downstream can be linked to the discharge.\n\nControlled variable: sample all five sites at the same time of day, because photosynthesis raises dissolved oxygen during the afternoon.\n\nMethod: At each site, hold the kick net downstream and disturb a 1 m × 1 m patch of riffle for 60 seconds, three times. Sort the organisms into taxa, identify them with a key, and count them.',
      },
      {
        label: '(c)',
        prompt:
          'Explain why water at the outfall would be expected to contain less dissolved oxygen than water at the upstream site.',
        maxPoints: 1,
        rubric: [
          {
            points: 1,
            description:
              'Gases are less soluble in warmer water, so warm water holds less dissolved oxygen (warmth also raises the respiration and decomposition rates that use up oxygen).',
            keywords: ['solubility', 'less soluble', 'holds less oxygen', 'holds less dissolved', 'hold less oxygen', 'hold less dissolved', 'warmer water holds less', 'warm water holds less'],
          },
        ],
        sampleAnswer:
          'Oxygen is less soluble in warm water than in cold water, so the heated discharge can hold less dissolved oxygen. Warmer water also speeds up the respiration of organisms and decomposers, which uses up more of the oxygen that is present.',
      },
      {
        label: '(d)',
        prompt:
          'Identify ONE macroinvertebrate whose presence indicates high water quality, and explain why its presence is a useful indicator.',
        maxPoints: 1,
        rubric: [
          {
            points: 1,
            description:
              'A pollution-intolerant taxon (stonefly, mayfly, or caddisfly larvae) and the reason: these organisms need high dissolved oxygen and cool water, so they disappear where water quality is poor.',
            keywords: ['stonefl', 'mayfl', 'caddisfl', 'water penny', 'riffle beetle', 'hellgrammite', 'dobsonfl'],
          },
        ],
        sampleAnswer:
          'Stonefly larvae are pollution-intolerant: they need cool water with high dissolved oxygen. Finding many stoneflies at a site indicates good water quality, while their absence near the outfall would suggest oxygen or temperature stress.',
      },
      {
        label: '(e)',
        prompt:
          'Propose ONE change the power plant could make to reduce thermal pollution of the river. Describe ONE disadvantage of the change you proposed.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description:
              'A valid change: install cooling towers or a cooling pond so the water cools before it is returned; switch to a closed-loop (recirculating) cooling system; discharge the water more slowly or mix it with cooler water.',
            keywords: ['cooling tower', 'cooling pond', 'closed-loop', 'closed loop', 'recirculat', 'let the water cool', 'cool the water before'],
          },
          {
            points: 1,
            description:
              'A matching disadvantage: high construction cost; water lost to evaporation from towers or ponds; cooling towers use energy to run fans and pumps; ponds require land.',
            keywords: ['cost', 'expensive', 'evaporat', 'uses energy', 'more energy', 'requires land', 'land area', 'space'],
          },
        ],
        sampleAnswer:
          'Change: Build cooling towers so the heated water releases its heat to the air before it is returned to the river (or recirculated in a closed loop).\n\nDisadvantage: Cooling towers are expensive to build, and they lose large volumes of water to evaporation.',
      },
    ],
  },

  // =========================================================================
  // Q1 Design an Investigation 3: light and primary productivity in a pond (Unit 1)
  // =========================================================================
  {
    id: 'apes-frq-design-3',
    type: 'design-investigation',
    unit: 1,
    title: 'Design an Investigation: Depth and Primary Productivity in a Pond',
    prompt:
      'Students want to find out how depth affects the net primary productivity of the phytoplankton in a pond. They plan to use the light and dark bottle method.\n\n' +
      'The students will collect one large sample of pond water from just below the surface, mix it, and measure its dissolved oxygen concentration (mg/L). They will fill pairs of identical glass bottles with this water. In each pair, one bottle is clear (the light bottle) and one is wrapped completely in aluminum foil so that no light enters (the dark bottle). The sealed pairs will hang in the pond at depths of 0.5 m, 1 m, 2 m, and 3 m for 24 hours. The students will then measure the dissolved oxygen concentration in every bottle again.',
    totalPoints: 10,
    timeRecommendation: '~23 minutes',
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt:
          'Identify a testable hypothesis for the students’ investigation. Then identify the independent variable and the dependent variable.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description:
              'A testable hypothesis that links depth (or light) to productivity or oxygen change, e.g., "If bottles are placed deeper in the pond, then the net primary productivity (the gain in dissolved oxygen in the light bottles) will be lower."',
            keywords: ['if the bottles', 'if bottles', 'if the depth', 'if depth', 'as depth increases', 'deeper bottles will', 'productivity will be lower', 'productivity will decrease', 'productivity will be higher', 'less oxygen will', 'dissolved oxygen will increase less', 'then the net primary productivity', 'then net primary productivity'],
          },
          {
            points: 1,
            description: 'Independent variable: the depth at which the bottles are placed (which sets the amount of light).',
            keywords: ['independent variable is the depth', 'independent variable is depth', 'independent variable: the depth', 'independent variable: depth', 'depth of the bottles', 'depth at which', 'depth in the pond', 'amount of light', 'light intensity'],
          },
          {
            points: 1,
            description:
              'Dependent variable: the change in dissolved oxygen concentration in the light bottles over 24 hours (the net primary productivity).',
            keywords: ['dependent variable is the change in dissolved', 'dependent variable is the dissolved', 'dependent variable is dissolved', 'dependent variable: the change', 'change in dissolved oxygen', 'dissolved oxygen concentration', 'net primary productivity', 'amount of oxygen produced', 'mg/l'],
          },
        ],
        sampleAnswer:
          'Hypothesis: If bottles are hung deeper in the pond, then the net primary productivity will be lower, so the light bottles will gain less dissolved oxygen in 24 hours.\n\nIndependent variable: the depth of the bottles (0.5 m, 1 m, 2 m, or 3 m), which sets how much light the phytoplankton receive.\n\nDependent variable: the change in dissolved oxygen concentration (mg/L) in the light bottles over 24 hours, which measures net primary productivity.',
      },
      {
        label: '(b)',
        prompt:
          'Identify ONE variable the students should keep constant across all the bottles. Explain the purpose of the dark bottles. Then describe how the students should use their dissolved oxygen measurements to determine the net primary productivity at each depth.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description:
              'A reasonable controlled variable: the source of the water (same mixed sample), bottle size or volume of water, length of time in the pond (24 hours), the same day and weather, the same oxygen meter or test method.',
            keywords: ['same water', 'same sample', 'same source', 'same pond water', 'bottle size', 'size of the bottle', 'same volume', 'volume of water', 'same amount of water', 'same amount of time', 'same length of time', '24 hours', 'same day', 'same meter', 'same probe', 'same type of bottle'],
          },
          {
            points: 1,
            description:
              'Dark bottles: with no light there is no photosynthesis, so the drop in dissolved oxygen measures respiration alone. (This lets the students find gross primary productivity by adding respiration to net primary productivity.)',
            keywords: ['respiration', 'no photosynthesis', 'photosynthesis cannot', 'photosynthesis can not', 'without photosynthesis', 'oxygen used', 'oxygen consumed', 'gross primary'],
          },
          {
            points: 1,
            description:
              'Net primary productivity = final dissolved oxygen in the light bottle minus the initial dissolved oxygen, in mg/L per day, found for each depth.',
            keywords: ['final minus initial', 'subtract the initial', 'subtracting the initial', 'final dissolved oxygen minus', 'final light bottle', 'minus the initial', 'final − initial', 'final - initial'],
          },
        ],
        sampleAnswer:
          'Controlled variable: every bottle is the same size and is filled with water from the same mixed sample (and all bottles stay in the pond for the same 24 hours).\n\nDark bottles: No light reaches the dark bottles, so no photosynthesis occurs in them. The drop in dissolved oxygen in a dark bottle shows how much oxygen the organisms used in respiration alone.\n\nNet primary productivity: For each depth, subtract the initial dissolved oxygen from the final dissolved oxygen in the light bottle. Net primary productivity = final light bottle value − initial value, in mg of oxygen per liter per day. (Adding the oxygen lost in the dark bottle gives gross primary productivity.)',
      },
      {
        label: '(c)',
        prompt:
          'After 24 hours, the light bottle at 3 m contains less dissolved oxygen than it did at the start. Explain what this result shows about photosynthesis and respiration in that bottle.',
        maxPoints: 1,
        rubric: [
          {
            points: 1,
            description:
              'At 3 m the rate of respiration was greater than the rate of photosynthesis (net primary productivity was negative), because too little light reaches that depth.',
            keywords: ['respiration was greater', 'respiration is greater', 'respiration exceed', 'more respiration than photosynthesis', 'respiration than photosynthesis', 'less photosynthesis than respiration', 'photosynthesis was less than', 'photosynthesis is less than', 'used more oxygen than', 'more oxygen was used', 'more oxygen was consumed', 'negative'],
          },
        ],
        sampleAnswer:
          'The organisms in that bottle used more oxygen in respiration than the phytoplankton produced by photosynthesis, so net primary productivity was negative. Water absorbs and scatters light, so too little light reaches 3 m for photosynthesis to keep up with respiration.',
      },
      {
        label: '(d)',
        prompt:
          'Explain why net primary productivity, and not gross primary productivity, determines how much energy is available to the primary consumers in the pond.',
        maxPoints: 1,
        rubric: [
          {
            points: 1,
            description:
              'Producers use part of the energy they capture (gross primary productivity) for their own cellular respiration; only the remainder (net primary productivity) is stored as biomass that consumers can eat.',
            keywords: ['own respiration', 'their respiration', 'cellular respiration', 'producers use some', 'producers use part', 'phytoplankton use some', 'phytoplankton use part', 'stored as biomass', 'stored in biomass', 'left over', 'remain'],
          },
        ],
        sampleAnswer:
          'Gross primary productivity is all of the energy the phytoplankton capture by photosynthesis, but they use part of it for their own cellular respiration. Only the energy that is left over, the net primary productivity, is stored as biomass, and that biomass is what primary consumers such as zooplankton can eat.',
      },
      {
        label: '(e)',
        prompt:
          'A farm next to the pond begins to apply more nitrogen and phosphorus fertilizer, and some of it washes into the pond. Make a claim about how the net primary productivity of the surface water would change during the first few weeks. Justify your claim.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description: 'Claim: the net primary productivity of the surface water would increase.',
            keywords: ['increase', 'rise', 'go up', 'higher', 'greater'],
          },
          {
            points: 1,
            description:
              'Justification: nitrogen and phosphorus are limiting nutrients for phytoplankton; adding them lets the phytoplankton grow and reproduce faster (an algal bloom), so more photosynthesis occurs near the surface.',
            keywords: ['limiting nutrient', 'limiting factor', 'limited by', 'algal bloom', 'algae bloom', 'phytoplankton grow', 'phytoplankton growth', 'algae grow', 'algal growth', 'more phytoplankton', 'more algae', 'more photosynthesis'],
          },
        ],
        sampleAnswer:
          'Claim: The net primary productivity of the surface water would increase.\n\nJustification: Nitrogen and phosphorus are limiting nutrients for phytoplankton. When more of these nutrients enter the pond, the phytoplankton near the surface grow and reproduce faster, so more photosynthesis occurs and more energy is stored as biomass.',
      },
    ],
  },

  // =========================================================================
  // Q1 Design an Investigation 4: prescribed fire and prairie plant diversity (Unit 2)
  // =========================================================================
  {
    id: 'apes-frq-design-4',
    type: 'design-investigation',
    unit: 2,
    title: 'Design an Investigation: Prescribed Fire and Plant Species Richness in a Prairie',
    prompt:
      'Fires have been put out quickly in a tallgrass prairie preserve for the past 40 years. During that time, woody shrubs and one tall grass species have spread, and many wildflower species have become rare. The preserve managers claim that a prescribed burn (a planned, controlled fire) every three years will increase the plant species richness of the prairie.\n\n' +
      'The managers have marked 16 plots in the preserve. Each plot is 1 hectare, and the plots have similar soil and slope. They plan a six-year field experiment.',
    totalPoints: 10,
    timeRecommendation: '~23 minutes',
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt:
          'Identify a testable hypothesis for the managers’ experiment. Then identify the independent variable and the dependent variable.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description:
              'A testable hypothesis that links burning to a measurable outcome, e.g., "If plots are burned every three years, then they will have more plant species than plots that are not burned."',
            keywords: ['if plots', 'if the plots', 'if a plot', 'if prairie', 'if the prairie', 'burned plots will', 'plots that are burned will', 'will have more plant species', 'will have more species', 'will have greater species richness', 'will have higher species richness', 'species richness will increase', 'species richness will be'],
          },
          {
            points: 1,
            description: 'Independent variable: whether or not a plot receives prescribed burns (the burn treatment).',
            keywords: ['independent variable is whether', 'independent variable is the burn', 'independent variable is burning', 'independent variable is the prescribed', 'independent variable is prescribed', 'independent variable: whether', 'independent variable: the burn', 'independent variable: burn', 'whether the plot is burned', 'whether a plot is burned', 'whether or not', 'burn treatment', 'burned or not', 'burned or unburned', 'presence of fire', 'presence or absence of fire'],
          },
          {
            points: 1,
            description: 'Dependent variable: plant species richness (the number of plant species found in each plot).',
            keywords: ['species richness', 'number of plant species', 'number of species', 'number of different plant', 'number of different species', 'how many species', 'how many plant species'],
          },
        ],
        sampleAnswer:
          'Hypothesis: If plots are burned every three years, then after six years they will have a greater number of plant species than plots that are not burned.\n\nIndependent variable: whether or not the plot receives prescribed burns.\n\nDependent variable: the plant species richness, measured as the number of plant species found in each plot.',
      },
      {
        label: '(b)',
        prompt:
          'Identify the control group in this experiment. Identify ONE variable, other than plot size, that the managers should keep constant. Then describe a method the managers could use to measure the dependent variable.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description: 'Control group: the plots that are not burned (fire continues to be kept out).',
            keywords: ['not burned', 'unburned', 'never burned', 'no burn', 'no fire', 'without fire', 'without burning', 'without prescribed', 'are not given', 'do not receive'],
          },
          {
            points: 1,
            description:
              'A reasonable controlled variable: soil type, slope, the season in which plots are burned, the time of year when plants are surveyed, no grazing or mowing on any plot, the same survey method and effort in every plot.',
            keywords: ['soil type', 'same soil', 'slope', 'same season', 'same time of year', 'time of year', 'same month', 'grazing', 'mowing', 'same number of quadrats', 'same survey', 'same sampling'],
          },
          {
            points: 1,
            description:
              'A valid measurement method: place quadrats at random locations (or along transects) in each plot, identify and count the plant species present, and repeat at the same time each year.',
            keywords: ['quadrat', 'transect', 'randomly placed', 'random locations', 'identify and count', 'identify each', 'count the number of species', 'count the species', 'field guide'],
          },
        ],
        sampleAnswer:
          'Control group: the eight plots that are not burned.\n\nControlled variable: survey every plot in the same month each summer (or burn all treatment plots in the same season).\n\nMethod: In each plot, place ten 1 m × 1 m quadrats at random locations. Identify every plant species rooted inside each quadrat with a field guide, and record the total number of different species found in the plot. Repeat the survey in the same month every year.',
      },
      {
        label: '(c)',
        prompt:
          'The managers survey the plants in all 16 plots before the first burn. Explain why collecting these data before the treatment begins improves the investigation.',
        maxPoints: 1,
        rubric: [
          {
            points: 1,
            description:
              'The first survey gives baseline data: it shows the species richness of each plot before any burning (and whether the two groups started out similar), so later changes can be attributed to the burns.',
            keywords: ['baseline', 'starting point', 'before and after', 'compare', 'comparison', 'started out', 'start out', 'initial', 'at the start', 'at the beginning'],
          },
        ],
        sampleAnswer:
          'The first survey provides baseline data. It shows how many species each plot had before any burning and whether the burned and unburned groups were similar at the start. The managers can then compare later surveys with the baseline and link any change to the burns.',
      },
      {
        label: '(d)',
        prompt: 'Explain how periodic fire could increase plant species richness in a prairie.',
        maxPoints: 1,
        rubric: [
          {
            points: 1,
            description:
              'Fire kills or sets back woody shrubs and the dominant grass and removes the layer of dead plant litter; this opens space, lets more light reach the soil, and returns nutrients in ash, so less competitive species can germinate and grow.',
            keywords: ['compet', 'dominant', 'shrub', 'woody', 'litter', 'dead plant', 'more light', 'sunlight', 'opens space', 'open space', 'nutrients', 'ash'],
          },
        ],
        sampleAnswer:
          'Fire kills woody shrubs and burns off the thick layer of dead grass. This reduces the advantage of the dominant plants, lets sunlight reach the soil surface, and returns nutrients to the soil as ash. With less competition for light and space, wildflowers and other less competitive species can germinate and grow, so more species share the plot.',
      },
      {
        label: '(e)',
        prompt:
          'Identify ONE ecosystem service that a prairie provides. Then explain how a loss of plant species richness could reduce that service.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description:
              'A valid ecosystem service: habitat and food for pollinators that also pollinate crops (supporting or regulating); carbon storage in deep roots and soil; soil formation and erosion control; water infiltration and flood control; forage for grazing animals (provisioning); recreation or education (cultural).',
            keywords: ['pollinat', 'carbon', 'erosion', 'soil formation', 'holds soil', 'hold soil', 'hold the soil', 'infiltrat', 'flood', 'filter', 'forage', 'grazing', 'recreation', 'tourism', 'habitat', 'education'],
          },
          {
            points: 1,
            description:
              'A matching explanation: e.g., fewer wildflower species means flowers bloom for less of the season, so fewer pollinators are supported; fewer root types and depths hold less soil and store less carbon; a prairie with few species recovers more slowly from drought or disease, so the service is less reliable.',
            keywords: ['fewer flowers', 'fewer wildflowers', 'bloom', 'nectar', 'fewer pollinators', 'root', 'drought', 'disease', 'recover', 'resilien', 'less food', 'less habitat', 'fewer niches', 'less stable'],
          },
        ],
        sampleAnswer:
          'Ecosystem service: A prairie supports bees and other pollinators, which also pollinate crops on nearby farms.\n\nExplanation: Different wildflower species bloom at different times. If many wildflower species are lost, nectar and pollen are available for only part of the growing season, so fewer pollinators survive and less pollination takes place.',
      },
    ],
  },

  // =========================================================================
  // Q1 Design an Investigation 5: soil texture and drainage (Unit 4)
  // =========================================================================
  {
    id: 'apes-frq-design-5',
    type: 'design-investigation',
    unit: 4,
    title: 'Design an Investigation: Soil Texture and Water Drainage',
    prompt:
      'A class wants to find out how soil texture affects how quickly water drains through soil. The class has three dry soil samples: a sandy soil, a loam, and a clay soil.\n\n' +
      'The available equipment includes identical funnels, filter paper, 100 mL graduated cylinders, beakers, a balance, tap water, and stopwatches. The class plans to place soil in a funnel lined with filter paper, set the funnel over a graduated cylinder, pour water onto the soil, and observe the water that drains through.',
    totalPoints: 10,
    timeRecommendation: '~23 minutes',
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt:
          'Identify a testable hypothesis for the class’s investigation. Then identify the independent variable and the dependent variable.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description:
              'A testable hypothesis that links soil texture to drainage, e.g., "If water is poured onto sandy soil, then more water will drain through in 5 minutes than drains through loam or clay."',
            keywords: ['if water is poured', 'if the soil', 'if soil', 'if a soil', 'if the water', 'sandy soil will', 'sand will', 'clay soil will', 'clay will', 'will drain faster', 'will drain the fastest', 'will drain more', 'will drain the most', 'will drain through faster', 'more water will drain', 'will drain slower', 'will drain the slowest', 'will drain more slowly'],
          },
          {
            points: 1,
            description: 'Independent variable: the soil texture (type of soil: sandy, loam, or clay).',
            keywords: ['independent variable is the soil', 'independent variable is soil', 'independent variable is the type of soil', 'independent variable is the texture', 'independent variable: the soil', 'independent variable: soil', 'independent variable: the type of soil', 'soil texture', 'type of soil', 'soil type', 'kind of soil'],
          },
          {
            points: 1,
            description:
              'Dependent variable: the volume of water that drains through the soil in a set time (or the time for a set volume of water to drain through).',
            keywords: ['volume of water', 'drains through', 'volume of water that drains', 'volume of water collected', 'volume of water drained', 'amount of water that drains', 'amount of water collected', 'amount of water drained', 'water that drains through', 'time it takes', 'time for the water', 'time needed', 'drainage rate', 'rate of drainage', 'rate at which water', 'ml of water'],
          },
        ],
        sampleAnswer:
          'Hypothesis: If water is poured onto sandy soil, then a greater volume of water will drain through in 5 minutes than drains through loam or clay.\n\nIndependent variable: the soil texture (sandy soil, loam, or clay soil).\n\nDependent variable: the volume of water, in mL, that drains through the soil in 5 minutes.',
      },
      {
        label: '(b)',
        prompt:
          'Identify ONE variable the class should keep constant for all three soils. Describe how the class should measure the dependent variable. Then describe ONE way the class could make its results more reliable.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description:
              'A reasonable controlled variable: the mass or volume of soil in each funnel, the volume of water poured, how dry the soil is at the start, how firmly the soil is packed, the funnel size and filter paper, the length of time water is collected.',
            keywords: ['mass of soil', 'volume of soil', 'amount of soil', 'same amount of soil', 'volume of water poured', 'amount of water poured', 'same amount of water', 'same volume of water', '100 ml of water', 'dry', 'packed', 'same funnel', 'funnel size', 'filter paper', 'same amount of time', 'same length of time'],
          },
          {
            points: 1,
            description:
              'A valid measurement: collect the water that drips from the funnel in a graduated cylinder and read the volume (mL) after a set time such as 5 minutes; or use a stopwatch to time how long a set volume takes to drain through.',
            keywords: ['graduated cylinder', 'read the volume', 'record the volume', 'measure the volume', 'stopwatch', 'after 5 minutes', 'after five minutes', 'in 5 minutes', 'time how long', 'record the time'],
          },
          {
            points: 1,
            description:
              'Replication: run several trials for each soil (with fresh dry soil each time) and average the results; or have several lab groups repeat the test and combine the data.',
            keywords: ['repeat', 'several trials', 'multiple trials', 'three trials', '3 trials', 'more trials', 'replicat', 'average', 'mean'],
          },
        ],
        sampleAnswer:
          'Controlled variable: use the same mass of dry soil (for example, 100 g) in every funnel and pour the same volume of water (100 mL) onto each one.\n\nMeasuring the dependent variable: Start a stopwatch when the water is poured. Collect the water that drips out of the funnel in a graduated cylinder, and read the volume in mL after exactly 5 minutes.\n\nReliability: Run three trials for each soil, using fresh dry soil each time, and average the three volumes.',
      },
      {
        label: '(c)',
        prompt: 'Explain why water drains through sandy soil faster than it drains through clay soil.',
        maxPoints: 1,
        rubric: [
          {
            points: 1,
            description:
              'Sand particles are much larger than clay particles, so the pore spaces between them are larger and water moves through easily (high permeability); clay has very small pores that hold water and slow its movement.',
            keywords: ['larger particles', 'bigger particles', 'particles are larger', 'particles are bigger', 'particle size', 'pore', 'spaces between', 'gaps between', 'permeab', 'smaller particles', 'particles are smaller', 'tightly packed'],
          },
        ],
        sampleAnswer:
          'Sand particles are much larger than clay particles, so the pore spaces between sand grains are large and water flows through them quickly. Clay particles are tiny and pack closely together, so the pores are very small and water moves through them slowly. Sandy soil has a high permeability and clay has a low permeability.',
      },
      {
        label: '(d)',
        prompt: 'Explain why loam is usually better for growing crops than either sandy soil or clay soil.',
        maxPoints: 1,
        rubric: [
          {
            points: 1,
            description:
              'Loam is a mix of sand, silt, and clay: it holds enough water and nutrients for roots (unlike sand, which drains too fast) while still draining well enough to let air reach the roots (unlike clay, which becomes waterlogged).',
            keywords: ['mix of sand', 'mixture of sand', 'sand, silt', 'sand silt', 'holds water', 'hold water', 'retains water', 'retain water', 'holds enough water', 'water holding', 'water-holding', 'drains well', 'drain well', 'still drain', 'waterlog', 'air', 'nutrients'],
          },
        ],
        sampleAnswer:
          'Loam is a mixture of sand, silt, and clay. It holds enough water and dissolved nutrients for plant roots, which sandy soil cannot do because water drains through it too fast. It also drains well enough to let air reach the roots, which clay soil cannot do because it stays waterlogged.',
      },
      {
        label: '(e)',
        prompt:
          'A farmer grows crops on a sloped field with clay-rich soil. During heavy rain, water runs off the surface and carries topsoil away. Propose ONE practice the farmer could use to reduce soil erosion on this field. Justify how the practice would reduce erosion.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description:
              'A valid practice: contour plowing, terracing, planting cover crops, no-till or reduced tillage, strip cropping, leaving crop residue or mulch on the surface, planting perennial crops or grass waterways.',
            keywords: ['contour', 'terrac', 'cover crop', 'no-till', 'no till', 'reduced till', 'strip crop', 'crop residue', 'mulch', 'perennial', 'grass waterway', 'grassed waterway', 'buffer strip'],
          },
          {
            points: 1,
            description:
              'A matching justification: the practice slows the water running downhill so more soaks in and less soil is carried away; or plant roots hold the soil in place; or plant cover shields the soil from the impact of raindrops.',
            keywords: ['slows', 'slow the', 'slow down', 'roots hold', 'roots anchor', 'hold the soil', 'holds the soil', 'hold soil', 'anchor', 'soak in', 'soaks in', 'infiltrat', 'covers the soil', 'cover the soil', 'protects the soil', 'protect the soil', 'raindrop', 'traps', 'flat'],
          },
        ],
        sampleAnswer:
          'Practice: Contour plowing, in which the farmer plows and plants across the slope, following lines of equal elevation, and not up and down the hill.\n\nJustification: Each furrow acts as a small dam that slows the water running downhill. The slower water has more time to soak into the soil and carries away less topsoil.',
      },
    ],
  },

  // =========================================================================
  // Q1 Design an Investigation 6: acid deposition and seedling growth (Unit 7)
  // =========================================================================
  {
    id: 'apes-frq-design-6',
    type: 'design-investigation',
    unit: 7,
    title: 'Design an Investigation: Acid Deposition and Seedling Growth',
    prompt:
      'Rain that falls on a forested region downwind of several coal-fired power plants has an average pH of 4.3. Students want to find out whether the acidity of the water that plants receive affects the growth of seedlings.\n\n' +
      'The students have 40 identical pots filled with the same potting soil, radish seeds, distilled water, and dilute sulfuric acid. The students will use four watering solutions, with a pH of 5.6 (the pH of unpolluted rain), 4.5, 3.5, and 2.5, and will give each solution to 10 pots. They will prepare each of the four solutions by adding acid to distilled water. They plan to grow the seedlings for 14 days.',
    totalPoints: 10,
    timeRecommendation: '~23 minutes',
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt:
          'Identify a testable hypothesis for the students’ investigation. Then identify the independent variable and the dependent variable.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description:
              'A testable hypothesis that links the pH of the water to seedling growth, e.g., "If seedlings are watered with a solution of lower pH, then they will be shorter after 14 days."',
            keywords: ['if seedlings', 'if the seedlings', 'if radish', 'if the radish', 'if the ph', 'if ph', 'if plants', 'if the plants', 'if the water', 'if seeds', 'if the seeds', 'seedlings will be shorter', 'seedlings will grow less', 'will grow less', 'will be shorter', 'growth will decrease', 'will grow taller', 'lower ph will'],
          },
          {
            points: 1,
            description: 'Independent variable: the pH (acidity) of the watering solution.',
            keywords: ['independent variable is the ph', 'independent variable is ph', 'independent variable is the acidity', 'independent variable: the ph', 'independent variable: ph', 'ph of the water', 'ph of the solution', 'ph of the watering', 'acidity of the water', 'acidity of the solution'],
          },
          {
            points: 1,
            description:
              'Dependent variable: a measure of seedling growth, such as seedling height (cm), dry mass, number of leaves, or the percent of seeds that germinate.',
            keywords: ['height', 'how tall', 'mass of the seedlings', 'dry mass', 'biomass', 'number of leaves', 'percent of seeds', 'germinat', 'seedling growth', 'growth of the seedlings', 'length of the'],
          },
        ],
        sampleAnswer:
          'Hypothesis: If radish seedlings are watered with a solution of lower pH, then they will be shorter after 14 days than seedlings watered with a solution of pH 5.6.\n\nIndependent variable: the pH of the watering solution (5.6, 4.5, 3.5, or 2.5).\n\nDependent variable: the height of the seedlings, in cm, after 14 days.',
      },
      {
        label: '(b)',
        prompt:
          'Identify the control group in this investigation. Identify ONE variable the students should keep constant for all of the pots. Then describe how the students should measure the dependent variable.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description: 'Control group: the pots watered with the pH 5.6 solution (the pH of unpolluted rain).',
            keywords: ['5.6', 'unpolluted rain', 'normal rain'],
          },
          {
            points: 1,
            description:
              'A reasonable controlled variable: the volume of solution given to each pot, how often the pots are watered, the amount of light, the temperature, the number of seeds per pot, the planting depth, the type and amount of soil.',
            keywords: ['volume of water', 'volume of solution', 'amount of water', 'amount of solution', 'same amount of', 'how often', 'light', 'temperature', 'number of seeds', 'seeds per pot', 'depth', 'same soil', 'amount of soil', 'same location', 'same windowsill'],
          },
          {
            points: 1,
            description:
              'A valid measurement: after 14 days, measure each seedling from the soil surface to the tip with a ruler and average the values for each pH group (or dry and weigh the seedlings, or count the percent of seeds that germinated).',
            keywords: ['ruler', 'measure the height', 'measure each seedling', 'from the soil', 'in cm', 'centimeter', 'balance', 'weigh', 'count the number', 'average', 'mean'],
          },
        ],
        sampleAnswer:
          'Control group: the 10 pots watered with the pH 5.6 solution, which matches unpolluted rain.\n\nControlled variable: give every pot the same volume of solution (for example, 20 mL each day) and keep all pots under the same light.\n\nMeasuring the dependent variable: After 14 days, use a ruler to measure the height of each seedling from the soil surface to the tip of the tallest leaf, in cm. Calculate the average height for the 10 pots in each pH group.',
      },
      {
        label: '(c)',
        prompt: 'Explain why rain in an unpolluted area has a pH of about 5.6 and not a neutral pH of 7.',
        maxPoints: 1,
        rubric: [
          {
            points: 1,
            description:
              'Carbon dioxide that is naturally in the atmosphere dissolves in rainwater and forms carbonic acid, a weak acid, which lowers the pH to about 5.6.',
            keywords: ['carbon dioxide', 'co2', 'co₂', 'carbonic acid', 'h2co3', 'h₂co₃'],
          },
        ],
        sampleAnswer:
          'The atmosphere naturally contains carbon dioxide. Carbon dioxide dissolves in rainwater and reacts with it to form carbonic acid, a weak acid, so even unpolluted rain is slightly acidic, with a pH of about 5.6.',
      },
      {
        label: '(d)',
        prompt: 'Explain how burning coal at a power plant leads to acid deposition in a region downwind of the plant.',
        maxPoints: 1,
        rubric: [
          {
            points: 1,
            description:
              'Coal contains sulfur, so burning it releases sulfur dioxide (and nitrogen oxides form in the hot furnace); in the atmosphere these gases react with oxygen and water to form sulfuric acid (and nitric acid), which wind carries downwind and which falls in rain, snow, fog, or dry particles.',
            keywords: ['sulfur dioxide', 'so2', 'so₂', 'sulfuric acid', 'h2so4', 'h₂so₄', 'nitrogen oxide', 'nox', 'nitric acid', 'hno3', 'hno₃'],
          },
        ],
        sampleAnswer:
          'Coal contains sulfur. When coal burns, the sulfur is released as sulfur dioxide gas, and nitrogen oxides also form in the hot furnace. In the atmosphere, these gases react with oxygen and water vapor to form sulfuric acid and nitric acid. Wind carries the acids downwind, where they fall to the ground in rain, snow, fog, or dry particles.',
      },
      {
        label: '(e)',
        prompt:
          'Propose ONE solution that would reduce the acid deposition caused by coal-fired power plants. Describe ONE disadvantage of the solution you proposed.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description:
              'A valid solution: install scrubbers (flue gas desulfurization) to remove sulfur dioxide from the exhaust; burn low-sulfur coal or wash the coal; use fluidized bed combustion with limestone; replace coal plants with natural gas, wind, solar, or nuclear power; a cap-and-trade program for sulfur dioxide; reduce electricity demand through conservation.',
            keywords: ['scrubber', 'desulfur', 'low-sulfur', 'low sulfur', 'wash the coal', 'coal washing', 'fluidized bed', 'limestone', 'natural gas', 'wind', 'solar', 'nuclear', 'renewable', 'cap-and-trade', 'cap and trade', 'conserv', 'efficien'],
          },
          {
            points: 1,
            description:
              'A matching disadvantage: high cost to install and run, which can raise electricity prices; scrubbers produce sludge that needs disposal and use some of the plant’s energy; low-sulfur coal costs more or must be shipped farther; wind and solar are intermittent; natural gas still releases carbon dioxide and leaks methane; nuclear power produces radioactive waste.',
            keywords: ['cost', 'expensive', 'price', 'sludge', 'waste', 'disposal', 'uses energy', 'use energy', 'shipped', 'transport', 'intermittent', 'not always', 'methane', 'carbon dioxide', 'co2', 'radioactive', 'jobs', 'land'],
          },
        ],
        sampleAnswer:
          'Solution: Install scrubbers in the smokestacks. A scrubber sprays a limestone slurry into the exhaust, and the limestone reacts with the sulfur dioxide and removes it before the gas leaves the stack.\n\nDisadvantage: Scrubbers are expensive to install and operate, which can raise the price of electricity, and they produce a sludge that needs disposal.',
      },
    ],
  },

  // =========================================================================
  // Q2 Analyze and Interpret Quantitative Data 1: CO2 and ocean pH (Unit 9)
  // =========================================================================
  {
    id: 'apes-frq-data-1',
    type: 'quantitative-data',
    unit: 9,
    title: 'Quantitative Data: Atmospheric CO₂ and Ocean pH',
    prompt:
      'The table shows the yearly average concentration of carbon dioxide in the atmosphere and the average pH of surface seawater at an open-ocean monitoring station in the Pacific Ocean. Values are rounded and simplified from long-term records at Mauna Loa Observatory (CO₂) and Station ALOHA, Hawaii (pH).',
    dataTableHtml:
      '<table><tr><th>Year</th><th>Atmospheric CO₂ (ppm)</th><th>Surface seawater pH</th></tr><tr><td>1990</td><td>354</td><td>8.11</td></tr><tr><td>2000</td><td>370</td><td>8.09</td></tr><tr><td>2010</td><td>390</td><td>8.07</td></tr><tr><td>2020</td><td>414</td><td>8.05</td></tr></table>',
    totalPoints: 10,
    timeRecommendation: '~23 minutes',
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt:
          'Describe the trend in atmospheric CO₂ concentration from 1990 to 2020. Then calculate the percent increase in atmospheric CO₂ from 1990 to 2020. Show your work.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description:
              'CO₂ increased in every decade, and the amount added per decade grew (16, then 20, then 24 ppm), so the increase is accelerating.',
            keywords: ['increas', 'rose', 'went up', 'grew'],
          },
          {
            points: 1,
            description: 'Percent increase = (414 − 354) / 354 × 100 ≈ 17% (16.9%).',
            keywords: [' 16.9', '=16.9', '(16.9', '16.95', ' 17%', ' 17 %', '=17%', ' 17 percent', 'about 17', '0.169', '60/354', '60 / 354'],
          },
        ],
        sampleAnswer:
          'Atmospheric CO₂ rose every decade, from 354 ppm in 1990 to 414 ppm in 2020, and each decade added at least as much as the one before (16, 20, then 24 ppm), so the rise is speeding up.\n\nPercent increase = (414 − 354) / 354 × 100 = 60 / 354 × 100 ≈ 16.9%, or about 17%.',
      },
      {
        label: '(b)',
        prompt:
          'Describe the relationship between atmospheric CO₂ concentration and surface seawater pH shown in the data. Explain the chemical process that causes this relationship.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description: 'Inverse (negative) relationship: as atmospheric CO₂ increases, seawater pH decreases.',
            keywords: ['inverse', 'negative relationship', 'negative correlation', 'ph decreases', 'ph goes down', 'ph falls', 'ph drops', 'ph decreased', 'lower ph'],
          },
          {
            points: 1,
            description:
              'CO₂ dissolves in seawater and reacts with water to form carbonic acid (H₂CO₃), which releases hydrogen ions (H⁺), lowering pH.',
            keywords: ['carbonic acid', 'h2co3', 'h₂co₃', 'hydrogen ion', 'h+', 'h⁺'],
          },
        ],
        sampleAnswer:
          'The relationship is inverse: as atmospheric CO₂ increased from 354 to 414 ppm, surface pH fell from 8.11 to 8.05.\n\nThe ocean absorbs CO₂ from the air. Dissolved CO₂ reacts with water to form carbonic acid (H₂CO₃), which releases hydrogen ions (H⁺). More hydrogen ions means a lower pH.',
      },
      {
        label: '(c)',
        prompt:
          'Calculate the average change in surface seawater pH per year from 1990 to 2020. Then, assuming this rate continues, calculate the pH of surface seawater in 2050. Show your work.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description: 'Rate = (8.05 − 8.11) / (2020 − 1990) = −0.06 / 30 = −0.002 pH units per year.',
            keywords: ['0.002', '-0.06/30', '0.06/30', '0.06 / 30', '2 x 10^-3', '2 × 10^-3'],
          },
          {
            points: 1,
            description: 'pH in 2050 = 8.05 − (0.002 × 30) = 7.99.',
            keywords: ['7.99'],
          },
        ],
        sampleAnswer:
          'Rate = (8.05 − 8.11) / (2020 − 1990) = −0.06 / 30 = −0.002 pH units per year.\n\npH in 2050 = 8.05 + (−0.002 × 30) = 8.05 − 0.06 = 7.99.',
      },
      {
        label: '(d)',
        prompt: 'Explain how the change in pH shown in the data can harm coral reefs or shellfish.',
        maxPoints: 1,
        rubric: [
          {
            points: 1,
            description:
              'Lower pH reduces the carbonate ions available in seawater, so corals, oysters, clams, and other calcifying organisms struggle to build calcium carbonate shells and skeletons, and existing shells can dissolve.',
            keywords: ['calcium carbonate', 'caco3', 'caco₃', 'carbonate ion', 'carbonate', 'shells dissolve', 'shell to dissolve', 'shells to dissolve', 'build shells', 'build their shells', 'form shells'],
          },
        ],
        sampleAnswer:
          'As pH falls, hydrogen ions combine with carbonate ions, so less carbonate is available. Corals and shellfish need carbonate to build calcium carbonate skeletons and shells, so they grow more slowly, and their existing shells can begin to dissolve.',
      },
      {
        label: '(e)',
        prompt:
          'Sea surface temperatures are also rising. Explain why warmer ocean water would absorb less CO₂ from the atmosphere.',
        maxPoints: 1,
        rubric: [
          {
            points: 1,
            description: 'Gases, including CO₂, are less soluble in warmer water, so warmer seawater can hold less dissolved CO₂.',
            keywords: ['solubility', 'less soluble', 'holds less', 'hold less', 'dissolves less', 'less gas can dissolve', 'less co2 can dissolve'],
          },
        ],
        sampleAnswer:
          'The solubility of a gas falls as water temperature rises. Warmer seawater therefore holds less dissolved CO₂, so the ocean absorbs less of the CO₂ in the atmosphere, leaving more in the air to warm the climate.',
      },
      {
        label: '(f)',
        prompt:
          'Propose ONE solution that would slow the decline in ocean pH, and justify how your solution would work.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description:
              'A solution that reduces CO₂ emissions or removes CO₂: replace fossil-fuel power with renewable energy (solar, wind), a carbon tax or cap-and-trade, energy conservation, reforestation, carbon capture and storage.',
            keywords: ['renewable', 'solar', 'wind', 'carbon tax', 'cap-and-trade', 'cap and trade', 'reforest', 'plant trees', 'carbon capture', 'fewer fossil fuels', 'reduce fossil fuel', 'burn less', 'conserv'],
          },
          {
            points: 1,
            description:
              'Justification: less CO₂ in the atmosphere means less CO₂ dissolves in the ocean, so less carbonic acid forms and pH falls more slowly.',
            keywords: ['less co2', 'less co₂', 'less carbon dioxide', 'less carbonic acid', 'lower co2', 'reduce co2', 'reduces co2', 'reduce the co2', 'less dissolves'],
          },
        ],
        sampleAnswer:
          'Solution: Replace coal- and natural-gas-fired power plants with wind and solar generation.\n\nJustification: Burning fossil fuels is the main source of the added CO₂. With less CO₂ released, atmospheric CO₂ rises more slowly, less CO₂ dissolves into seawater, and less carbonic acid forms, so the ocean’s pH declines more slowly.',
      },
    ],
  },

  // =========================================================================
  // Q2 Analyze and Interpret Quantitative Data 2: zebra mussel invasion (Unit 9)
  // =========================================================================
  {
    id: 'apes-frq-data-2',
    type: 'quantitative-data',
    unit: 9,
    title: 'Quantitative Data: A Zebra Mussel Invasion',
    prompt:
      'Zebra mussels (*Dreissena polymorpha*), small filter-feeding mollusks native to the Black and Caspian Sea region, were first detected in a large North American lake in 1989. Scientists monitored the lake before and after the invasion. The table shows mean summer values from the same set of sampling stations. (The data are hypothetical but follow the pattern reported for invaded lakes.)',
    dataTableHtml:
      '<table><tr><th>Year</th><th>Zebra mussels (individuals/m²)</th><th>Water clarity: Secchi depth (m)</th><th>Chlorophyll <i>a</i> (µg/L)</th><th>Native mussels (individuals/m²)</th></tr><tr><td>1988</td><td>0</td><td>1.5</td><td>12.0</td><td>8.0</td></tr><tr><td>1992</td><td>1,200</td><td>2.4</td><td>7.5</td><td>4.0</td></tr><tr><td>1996</td><td>4,500</td><td>3.3</td><td>4.0</td><td>0.5</td></tr><tr><td>2000</td><td>4,000</td><td>3.2</td><td>4.2</td><td>0.2</td></tr></table>',
    totalPoints: 10,
    timeRecommendation: '~23 minutes',
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt:
          'Describe the trend in zebra mussel density from 1988 to 2000. Then calculate the percent decrease in chlorophyll *a* from 1988 to 1996. Show your work.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description:
              'Density rose from 0 to a peak of 4,500 per m² in 1996, then leveled off or declined slightly to 4,000 per m² in 2000.',
            keywords: ['peak', 'leveled off', 'levelled off', 'level off', 'levels off', 'leveling off', 'stabiliz', 'slightly decreas', 'slight decrease', 'decreased slightly', 'declined slightly', 'dropped slightly', 'then decreased', 'then declined', 'then fell', 'then dropped', 'decreased to 4', 'plateau'],
          },
          {
            points: 1,
            description: 'Percent decrease = (12.0 − 4.0) / 12.0 × 100 ≈ 66.7% (accept 67%).',
            keywords: ['66.7', '66.6', '67%', '67 %', '67 percent', '8/12', '8.0/12', '8 / 12'],
          },
        ],
        sampleAnswer:
          'Zebra mussel density rose rapidly from 0 in 1988 to 1,200 per m² in 1992 and peaked at 4,500 per m² in 1996, then leveled off with a slight decline to 4,000 per m² in 2000.\n\nPercent decrease = (12.0 − 4.0) / 12.0 × 100 = 8.0 / 12.0 × 100 ≈ 66.7%.',
      },
      {
        label: '(b)',
        prompt:
          'Describe the relationship between zebra mussel density and water clarity shown in the data. Explain how zebra mussels cause this change.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description: 'Positive (direct) relationship: as zebra mussel density increases, Secchi depth (water clarity) increases.',
            keywords: ['positive', 'direct relationship', 'clarity increases', 'clarity increased', 'clearer', 'secchi depth increases', 'secchi depth increased', 'secchi depth rose'],
          },
          {
            points: 1,
            description:
              'Zebra mussels are filter feeders: they pump large volumes of water and remove phytoplankton and suspended particles, so light passes deeper.',
            keywords: ['filter', 'remove phytoplankton', 'removes phytoplankton', 'remove algae', 'removes algae', 'eat phytoplankton', 'eat algae', 'eating phytoplankton', 'eating algae', 'suspended particles'],
          },
        ],
        sampleAnswer:
          'The relationship is positive: as zebra mussel density rose from 0 to 4,500 per m², the Secchi depth rose from 1.5 m to 3.3 m.\n\nZebra mussels are filter feeders. Each one filters a large volume of water a day, removing phytoplankton and other suspended particles, so the water becomes clearer. The drop in chlorophyll *a* shows the phytoplankton loss.',
      },
      {
        label: '(c)',
        prompt:
          'Calculate the percent decrease in native mussel density from 1988 to 2000. Show your work. Then explain ONE way zebra mussels could cause this decline.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description: 'Percent decrease = (8.0 − 0.2) / 8.0 × 100 = 97.5%.',
            keywords: ['97.5', '7.8/8', '7.8 / 8'],
          },
          {
            points: 1,
            description:
              'Zebra mussels attach to native mussel shells and smother them or keep them from opening and feeding; and/or they outcompete native mussels for the phytoplankton both eat.',
            keywords: ['attach', 'smother', 'cover their shells', 'compet', 'outcompete', 'same food', 'food source'],
          },
        ],
        sampleAnswer:
          'Percent decrease = (8.0 − 0.2) / 8.0 × 100 = 7.8 / 8.0 × 100 = 97.5%.\n\nZebra mussels attach in clumps to the shells of native mussels, which smothers them and keeps them from opening to feed. They also outcompete native mussels for phytoplankton, the food source both species filter from the water.',
      },
      {
        label: '(d)',
        prompt: 'Identify ONE characteristic of zebra mussels that makes them a successful invasive species.',
        maxPoints: 1,
        rubric: [
          {
            points: 1,
            description:
              'A valid trait: very high reproductive rate (r-selected; one female can release hundreds of thousands to a million eggs a year); free-swimming larvae (veligers) that disperse in currents and ballast water; adults attach to boats and hard surfaces; few natural predators in North America.',
            keywords: ['reproduc', 'r-selected', 'r selected', 'eggs', 'larva', 'veliger', 'no natural predator', 'few natural predator', 'lack of predator', 'no predators', 'attach to boats', 'ballast'],
          },
        ],
        sampleAnswer:
          'Zebra mussels are r-selected: a single female can release hundreds of thousands of eggs a year, and the free-swimming larvae drift to new areas, so the population grows rapidly. They also have few natural predators in North American lakes.',
      },
      {
        label: '(e)',
        prompt:
          'Explain ONE way the change in water clarity shown in the data could change the plant community on the lake bottom.',
        maxPoints: 1,
        rubric: [
          {
            points: 1,
            description:
              'Clearer water lets sunlight reach greater depths, so submerged aquatic plants and bottom-dwelling (benthic) algae can grow deeper and more abundantly.',
            keywords: ['sunlight', 'light can reach', 'light reaches', 'penetrat', 'photosynth', 'more light', 'deeper water'],
          },
        ],
        sampleAnswer:
          'With the Secchi depth doubling, sunlight penetrates deeper into the lake. Submerged aquatic plants and benthic algae can photosynthesize at greater depths, so they grow more abundantly and spread over more of the lake bottom.',
      },
      {
        label: '(f)',
        prompt:
          'Propose ONE method to prevent zebra mussels from spreading to other lakes, and justify how your method would work.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description:
              'A valid method: require boaters to clean, drain, and dry boats and trailers; boat inspection or decontamination stations (hot-water washing); regulations requiring ballast water exchange or treatment; public education.',
            keywords: ['clean, drain', 'clean drain', 'drain and dry', 'inspect', 'decontaminat', 'wash', 'ballast', 'educat'],
          },
          {
            points: 1,
            description:
              'Justification: zebra mussels spread mainly as adults attached to boats and as larvae carried in water (bilges, live wells, ballast), so removing or killing them before a boat enters a new lake stops the introduction.',
            keywords: ['attached to', 'hull', 'cling', 'hitchhik', 'carried in water', 'transported', 'larvae', 'veliger', 'bilge', 'live well', 'kills the', 'removes the mussels', 'removes any mussels', 'before entering'],
          },
        ],
        sampleAnswer:
          'Method: Set up boat inspection and decontamination stations at boat ramps and require boaters to clean, drain, and dry their boats before launching in another lake.\n\nJustification: Zebra mussels spread mainly by hitchhiking on recreational boats, as adults attached to hulls and as larvae carried in bilge water and live wells. Removing attached mussels and draining all water before a boat is moved keeps them from being transported to a new lake.',
      },
    ],
  },

  // =========================================================================
  // Q2 Analyze and Interpret Quantitative Data 3: island biogeography (Unit 2)
  // =========================================================================
  {
    id: 'apes-frq-data-3',
    type: 'quantitative-data',
    unit: 2,
    title: 'Quantitative Data: Bird Species on Islands',
    prompt:
      'Ecologists counted the number of resident land bird species on five islands. All five islands lie at the same latitude, have similar climates and vegetation, and were colonized by birds from the same mainland. The table shows the area of each island, its distance from the mainland, and the number of bird species found. (The data are hypothetical but follow the pattern reported for real island groups.)',
    dataTableHtml:
      '<table><tr><th>Island</th><th>Area (km²)</th><th>Distance from mainland (km)</th><th>Number of bird species</th></tr><tr><td>A</td><td>10</td><td>20</td><td>12</td></tr><tr><td>B</td><td>100</td><td>20</td><td>24</td></tr><tr><td>C</td><td>1,000</td><td>20</td><td>48</td></tr><tr><td>D</td><td>100</td><td>100</td><td>18</td></tr><tr><td>E</td><td>100</td><td>300</td><td>9</td></tr></table>',
    totalPoints: 10,
    timeRecommendation: '~23 minutes',
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt:
          'Use Islands A, B, and C to describe the relationship between island area and the number of bird species. Then calculate the percent increase in the number of bird species from Island A to Island C. Show your work.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description:
              'Positive (direct) relationship: for islands the same distance from the mainland, the number of bird species increases as area increases (it doubles with each tenfold increase in area).',
            keywords: ['positive', 'direct relationship', 'as area increases', 'as the area increases', 'as island area increases', 'larger islands have more', 'bigger islands have more', 'larger the island', 'larger the area', 'more species', 'doubles'],
          },
          {
            points: 1,
            description: 'Percent increase = (48 − 12) / 12 × 100 = 300%.',
            keywords: ['300%', '300 %', '300 percent', '36/12', '36 / 12'],
          },
        ],
        sampleAnswer:
          'The relationship is positive. Islands A, B, and C are all 20 km from the mainland, and the number of bird species rises from 12 to 24 to 48 as area rises from 10 to 100 to 1,000 km². The number of species doubles each time the area becomes ten times larger.\n\nPercent increase = (48 − 12) / 12 × 100 = 36 / 12 × 100 = 300%.',
      },
      {
        label: '(b)',
        prompt:
          'Use Islands B, D, and E to describe the relationship between distance from the mainland and the number of bird species. Explain why this relationship occurs.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description:
              'Inverse (negative) relationship: for islands of equal area, the number of bird species decreases as distance from the mainland increases.',
            keywords: ['inverse', 'negative', 'as distance increases', 'as the distance increases', 'farther islands have fewer', 'farther from the mainland', 'further from the mainland', 'fewer species', 'species decreases', 'species decreased', 'number of species falls', 'number of bird species decreases'],
          },
          {
            points: 1,
            description:
              'Islands far from the mainland have a lower immigration (colonization) rate: fewer birds are able to cross the longer stretch of ocean and found a population, so fewer species arrive.',
            keywords: ['immigration', 'coloniz', 'colonis', 'fewer birds reach', 'fewer species reach', 'harder to reach', 'harder for birds to reach', 'harder for species to reach', 'less likely to reach', 'cannot fly that far', 'can not fly that far', 'fewer arrive', 'dispers'],
          },
        ],
        sampleAnswer:
          'The relationship is inverse. Islands B, D, and E all have an area of 100 km², and the number of bird species falls from 24 to 18 to 9 as distance from the mainland rises from 20 to 100 to 300 km.\n\nNew species reach an island by immigration from the mainland. Fewer birds are able to cross a long stretch of open ocean, so the immigration rate is lower on distant islands, and fewer species arrive and become established there.',
      },
      {
        label: '(c)',
        prompt:
          'Calculate the percent decrease in the number of bird species from Island B to Island E. Show your work. For Islands A, B, and C, the number of bird species changes by the same factor each time the area becomes ten times larger. Use this pattern to predict the number of bird species on an island that has an area of 10,000 km² and is 20 km from the mainland. Show your work.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description: 'Percent decrease = (24 − 9) / 24 × 100 = 62.5%.',
            keywords: ['62.5', '15/24', '15 / 24', '0.625'],
          },
          {
            points: 1,
            description:
              'Each tenfold increase in area doubles the number of species (12, 24, 48), so an island of 10,000 km² would have 48 × 2 = 96 bird species.',
            keywords: ['96'],
          },
        ],
        sampleAnswer:
          'Percent decrease = (24 − 9) / 24 × 100 = 15 / 24 × 100 = 62.5%.\n\nFor Islands A, B, and C, the number of species doubles each time the area becomes ten times larger (12, then 24, then 48). An area of 10,000 km² is ten times the area of Island C, so the predicted number is 48 × 2 = 96 bird species.',
      },
      {
        label: '(d)',
        prompt: 'Explain why a large island can support more species than a small island.',
        maxPoints: 1,
        rubric: [
          {
            points: 1,
            description:
              'A large island has more kinds of habitat and more resources (more niches), and it supports larger populations of each species, which are less likely to go extinct.',
            keywords: ['more habitat', 'more types of habitat', 'more kinds of habitat', 'variety of habitat', 'different habitats', 'habitat diversity', 'more niches', 'more resources', 'larger population', 'bigger population', 'extinction rate', 'less likely to go extinct', 'lower extinction'],
          },
        ],
        sampleAnswer:
          'A large island has more kinds of habitat and more resources, so it offers more niches for different species. It also supports a larger population of each species, and large populations are less likely to die out, so the extinction rate is lower.',
      },
      {
        label: '(e)',
        prompt:
          'Explain why a bird species that lives only on one small island is at a higher risk of extinction than a related species that lives on the mainland.',
        maxPoints: 1,
        rubric: [
          {
            points: 1,
            description:
              'An island species has a small population and a small range, so one event (a storm, a disease, an introduced predator, habitat loss) can affect every individual; it has low genetic diversity; and it often evolved without predators or competitors, so it has no defenses against invasive species.',
            keywords: ['small population', 'small range', 'limited range', 'one event', 'single event', 'genetic diversity', 'invasive', 'introduced', 'no predators', 'without predators', 'no defenses', 'nowhere else', 'cannot move', 'can not move', 'specialist', 'inbreeding'],
          },
        ],
        sampleAnswer:
          'A species that lives only on one small island has a small population and a small range. A single event, such as a hurricane, a disease, or an introduced predator such as rats, can reach every individual, and the birds have nowhere else to go. Many island birds also evolved without predators, so they have few defenses against invasive species.',
      },
      {
        label: '(f)',
        prompt:
          'Roads and farms have divided a large mainland forest into small patches that act as "habitat islands." Propose ONE solution that would help maintain species richness in the forest patches. Justify your solution using the patterns in the data.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description:
              'A valid solution: connect the patches with wildlife corridors (strips of protected or replanted forest, wildlife overpasses or underpasses); or enlarge the patches by replanting forest between them or protecting larger reserves.',
            keywords: ['corridor', 'connect', 'overpass', 'underpass', 'wildlife bridge', 'wildlife crossing', 'replant', 'reforest', 'enlarge', 'larger reserve', 'bigger reserve', 'larger patches', 'expand the'],
          },
          {
            points: 1,
            description:
              'Justification tied to the data: corridors reduce the isolation of each patch, so individuals can move in and recolonize it, as on islands near the mainland, which had more species; or larger patches support larger populations with lower extinction rates, as the larger islands had more species.',
            keywords: ['isolat', 'immigration', 'recoloniz', 'move between', 'travel between', 'closer to the mainland', 'near the mainland', 'like the islands', 'islands near', 'larger islands', 'larger area', 'more area', 'gene flow', 'extinction'],
          },
        ],
        sampleAnswer:
          'Solution: Connect the forest patches with wildlife corridors, which are strips of protected or replanted forest.\n\nJustification: The data show that islands close to the mainland have more species than distant islands of the same size, because more individuals can reach them. A corridor makes each patch less isolated, so animals can move between patches and recolonize a patch where a species has died out. This keeps species richness higher.',
      },
    ],
  },

  // =========================================================================
  // Q2 Analyze and Interpret Quantitative Data 4: reindeer overshoot on an island (Unit 3)
  // =========================================================================
  {
    id: 'apes-frq-data-4',
    type: 'quantitative-data',
    unit: 3,
    title: 'Quantitative Data: A Reindeer Population on an Island',
    prompt:
      'In 1950, 30 reindeer were released on a remote island with an area of 300 km². The island had no predators of reindeer and no hunting. In winter the reindeer fed mostly on lichens, which grow very slowly. Biologists counted the reindeer and measured the percent of the ground covered by lichens in several years. (The data are hypothetical but follow the pattern reported for real island herds.)',
    dataTableHtml:
      '<table><tr><th>Year</th><th>Reindeer population</th><th>Lichen cover (% of ground)</th></tr><tr><td>1950</td><td>30</td><td>45</td></tr><tr><td>1960</td><td>480</td><td>40</td></tr><tr><td>1969</td><td>6,000</td><td>9</td></tr><tr><td>1971</td><td>60</td><td>6</td></tr><tr><td>1977</td><td>45</td><td>8</td></tr></table>',
    totalPoints: 10,
    timeRecommendation: '~23 minutes',
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt:
          'Describe the trend in the reindeer population from 1950 to 1971. Then calculate the percent decrease in the reindeer population from 1969 to 1971. Show your work.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description:
              'The population grew rapidly (exponentially) from 30 in 1950 to a peak of 6,000 in 1969, then crashed to 60 by 1971.',
            keywords: ['crash', 'collapse', 'die-off', 'die off', 'dieback', 'die-back', 'then decreased', 'then declined', 'then fell', 'then dropped', 'then decreases', 'sharply decreased', 'decreased sharply', 'declined sharply', 'dropped sharply', 'fell sharply', 'rapid decrease', 'rapid decline', 'sharp decline', 'sharp decrease', 'sharp drop', 'plummet'],
          },
          {
            points: 1,
            description: 'Percent decrease = (6,000 − 60) / 6,000 × 100 = 99%.',
            keywords: ['99%', '99 %', '99 percent', '5,940/6,000', '5940/6000', '5,940 / 6,000', '5940 / 6000', '0.99'],
          },
        ],
        sampleAnswer:
          'The population grew rapidly, in an exponential pattern, from 30 reindeer in 1950 to 480 in 1960 and a peak of 6,000 in 1969. It then crashed to 60 reindeer by 1971.\n\nPercent decrease = (6,000 − 60) / 6,000 × 100 = 5,940 / 6,000 × 100 = 99%.',
      },
      {
        label: '(b)',
        prompt:
          'Describe the relationship between the reindeer population and lichen cover from 1950 to 1969. Explain why this relationship occurred.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description:
              'Inverse (negative) relationship: as the reindeer population increased from 30 to 6,000, lichen cover decreased from 45% to 9%.',
            keywords: ['inverse', 'negative', 'lichen cover decreased', 'lichen cover decreases', 'lichen cover fell', 'lichen cover dropped', 'lichen cover declined', 'lichen decreased', 'lichens decreased', 'less lichen', 'lichen cover went down'],
          },
          {
            points: 1,
            description:
              'The growing herd ate lichens faster than the slow-growing lichens could regrow (overgrazing), so the food supply was used up.',
            keywords: ['faster than', 'overgraz', 'could not regrow', 'cannot regrow', 'could not grow back', 'grow slowly', 'grows slowly', 'slow-growing', 'slow growing', 'ate more lichen', 'ate the lichen', 'eat the lichen', 'consumed the lichen', 'consumed more'],
          },
        ],
        sampleAnswer:
          'The relationship is inverse: as the reindeer population rose from 30 to 6,000, lichen cover fell from 45% to 9% of the ground.\n\nMore reindeer ate more lichens each winter. Lichens grow very slowly, so the herd removed them faster than they could regrow, and the lichen cover shrank.',
      },
      {
        label: '(c)',
        prompt:
          'Calculate the population density of reindeer on the island in 1969, in reindeer per km². Show your work. Biologists estimate that the island can support 5 reindeer per km² without damage to the lichens. Calculate the carrying capacity of the island, and then calculate the number of reindeer by which the 1969 population exceeded the carrying capacity. Show your work.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description: 'Population density in 1969 = 6,000 reindeer / 300 km² = 20 reindeer per km².',
            keywords: ['20 reindeer', '= 20', '6,000/300', '6000/300', '6,000 / 300', '6000 / 300', '20 per km', '20/km'],
          },
          {
            points: 1,
            description:
              'Carrying capacity = 5 reindeer/km² × 300 km² = 1,500 reindeer; the 1969 population exceeded it by 6,000 − 1,500 = 4,500 reindeer.',
            keywords: ['4,500', '4500'],
          },
        ],
        sampleAnswer:
          'Population density in 1969 = 6,000 reindeer / 300 km² = 20 reindeer per km².\n\nCarrying capacity = 5 reindeer/km² × 300 km² = 1,500 reindeer.\n\nAmount over carrying capacity = 6,000 − 1,500 = 4,500 reindeer.',
      },
      {
        label: '(d)',
        prompt: 'Explain why the reindeer population fell so sharply between 1969 and 1971.',
        maxPoints: 1,
        rubric: [
          {
            points: 1,
            description:
              'The population had overshot the island’s carrying capacity and used up its winter food supply; with too little lichen left, most of the reindeer starved (a dieback).',
            keywords: ['overshot', 'overshoot', 'exceeded the carrying capacity', 'exceeded carrying capacity', 'above the carrying capacity', 'above carrying capacity', 'over the carrying capacity', 'starv', 'not enough food', 'ran out of food', 'lack of food', 'food supply', 'not enough lichen', 'too little lichen', 'dieback', 'die-back', 'die-off'],
          },
        ],
        sampleAnswer:
          'By 1969 the population had overshot the carrying capacity of the island. The reindeer had eaten most of the lichens, so there was not enough winter food for 6,000 animals, and most of the herd starved. This sharp drop after an overshoot is called a dieback.',
      },
      {
        label: '(e)',
        prompt:
          'Identify the food supply as either a density-dependent or a density-independent limiting factor for the reindeer. Justify your answer.',
        maxPoints: 1,
        rubric: [
          {
            points: 1,
            description:
              'Density-dependent: the effect of a limited food supply grows stronger as population density rises, because more reindeer compete for the same lichens and each animal gets less.',
            keywords: ['density-dependent', 'density dependent'],
          },
        ],
        sampleAnswer:
          'The food supply is a density-dependent limiting factor. Its effect becomes stronger as the population density rises: when more reindeer share the same island, each animal gets less lichen and competition for food increases, so more reindeer die or fail to reproduce.',
      },
      {
        label: '(f)',
        prompt:
          'Propose ONE management action that could have prevented the population crash. Justify how your action would have worked.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description:
              'A valid action: allow regulated hunting or culling to hold the herd at or below about 1,500 animals; capture and move reindeer off the island; control reproduction (for example, with contraceptives); introduce or restore a natural predator.',
            keywords: ['hunt', 'cull', 'harvest', 'remove reindeer', 'removing reindeer', 'relocat', 'move some', 'moving some', 'transport', 'contracepti', 'steriliz', 'birth control', 'predator', 'wolves', 'wolf'],
          },
          {
            points: 1,
            description:
              'Justification: the action keeps the population at or below the carrying capacity, so the reindeer eat lichens no faster than the lichens regrow and the food supply is not used up.',
            keywords: ['carrying capacity', 'below 1,500', 'below 1500', 'under 1,500', 'at 1,500', 'regrow', 'grow back', 'recover', 'not be used up', 'not used up', 'not overgraz', 'prevent overgraz', 'enough food', 'enough lichen', 'no faster than'],
          },
        ],
        sampleAnswer:
          'Action: Allow regulated hunting each year to keep the herd at or below about 1,500 reindeer.\n\nJustification: Hunting removes animals at a rate that balances births, so the population stays at or below the carrying capacity of the island. At that size the reindeer eat lichens no faster than the lichens regrow, so the winter food supply lasts and the herd does not starve.',
      },
    ],
  },

  // =========================================================================
  // Q2 Analyze and Interpret Quantitative Data 5: a changing electricity mix (Unit 6)
  // =========================================================================
  {
    id: 'apes-frq-data-5',
    type: 'quantitative-data',
    unit: 6,
    title: 'Quantitative Data: A Changing Electricity Mix',
    prompt:
      'The table shows the electricity generated in Country R from each energy source in three years, in terawatt-hours (TWh). One TWh equals 1 × 10⁹ kWh. (The data are hypothetical.)\n\n' +
      'In Country R, a coal-fired power plant releases 1.0 kg of CO₂ for each kWh of electricity it generates, and a natural gas power plant releases 0.40 kg of CO₂ for each kWh. Assume that the other sources release no CO₂ while generating electricity.',
    dataTableHtml:
      '<table><tr><th>Energy source</th><th>2005 (TWh)</th><th>2015 (TWh)</th><th>2025 (TWh)</th></tr><tr><td>Coal</td><td>250</td><td>200</td><td>100</td></tr><tr><td>Natural gas</td><td>75</td><td>140</td><td>200</td></tr><tr><td>Nuclear</td><td>100</td><td>100</td><td>100</td></tr><tr><td>Hydroelectric</td><td>50</td><td>50</td><td>50</td></tr><tr><td>Wind and solar</td><td>25</td><td>60</td><td>150</td></tr><tr><td>Total</td><td>500</td><td>550</td><td>600</td></tr></table>',
    totalPoints: 10,
    timeRecommendation: '~23 minutes',
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt:
          'Describe the trend in electricity generated from coal from 2005 to 2025. Then calculate the percent decrease in electricity generated from coal from 2005 to 2025. Show your work.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description:
              'Coal generation decreased throughout the period, from 250 TWh to 100 TWh, and it fell faster in the second decade (by 100 TWh) than in the first (by 50 TWh).',
            keywords: ['decreas', 'declin', 'fell', 'dropped', 'went down', 'less coal'],
          },
          {
            points: 1,
            description: 'Percent decrease = (250 − 100) / 250 × 100 = 60%.',
            keywords: ['60%', '60 %', '60 percent', '150/250', '150 / 250', '0.60', '0.6 '],
          },
        ],
        sampleAnswer:
          'Electricity generated from coal decreased throughout the period, from 250 TWh in 2005 to 200 TWh in 2015 and 100 TWh in 2025. The decrease was larger in the second decade (100 TWh) than in the first (50 TWh).\n\nPercent decrease = (250 − 100) / 250 × 100 = 150 / 250 × 100 = 60%.',
      },
      {
        label: '(b)',
        prompt:
          'Calculate the percent of Country R’s total electricity that came from renewable sources (hydroelectric plus wind and solar) in 2005. Then calculate the same percent for 2025. Show your work.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description: '2005: (50 + 25) / 500 × 100 = 15%.',
            keywords: ['15%', '15 %', '15 percent', '75/500', '75 / 500', '0.15'],
          },
          {
            points: 1,
            description: '2025: (50 + 150) / 600 × 100 ≈ 33% (33.3%).',
            keywords: ['33.3', '33%', '33 %', '33 percent', '200/600', '200 / 600', '0.33', 'one third', 'one-third'],
          },
        ],
        sampleAnswer:
          '2005: renewable generation = 50 + 25 = 75 TWh. Percent = 75 / 500 × 100 = 15%.\n\n2025: renewable generation = 50 + 150 = 200 TWh. Percent = 200 / 600 × 100 ≈ 33.3%, or about 33%.',
      },
      {
        label: '(c)',
        prompt:
          'Calculate the total mass of CO₂, in kg, released by electricity generation in Country R in 2005. Then calculate the total mass of CO₂, in kg, released in 2025. Show your work.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description:
              '2005: coal 250 × 10⁹ kWh × 1.0 kg/kWh = 2.5 × 10¹¹ kg; natural gas 75 × 10⁹ kWh × 0.40 kg/kWh = 3.0 × 10¹⁰ kg; total = 2.8 × 10¹¹ kg of CO₂.',
            keywords: ['2.8 x 10^11', '2.8 × 10^11', '2.8 × 10¹¹', '2.8 x 10¹¹', '2.8x10^11', '2.8e11', '280 x 10^9', '280 × 10^9', '280 × 10⁹', '280,000,000,000', '280000000000', '280 billion'],
          },
          {
            points: 1,
            description:
              '2025: coal 100 × 10⁹ kWh × 1.0 kg/kWh = 1.0 × 10¹¹ kg; natural gas 200 × 10⁹ kWh × 0.40 kg/kWh = 8.0 × 10¹⁰ kg; total = 1.8 × 10¹¹ kg of CO₂.',
            keywords: ['1.8 x 10^11', '1.8 × 10^11', '1.8 × 10¹¹', '1.8 x 10¹¹', '1.8x10^11', '1.8e11', '180 x 10^9', '180 × 10^9', '180 × 10⁹', '180,000,000,000', '180000000000', '180 billion'],
          },
        ],
        sampleAnswer:
          '2005:\nCoal: 250 TWh = 250 × 10⁹ kWh. 250 × 10⁹ kWh × 1.0 kg/kWh = 2.5 × 10¹¹ kg.\nNatural gas: 75 × 10⁹ kWh × 0.40 kg/kWh = 3.0 × 10¹⁰ kg.\nTotal = 2.5 × 10¹¹ kg + 0.30 × 10¹¹ kg = 2.8 × 10¹¹ kg of CO₂.\n\n2025:\nCoal: 100 × 10⁹ kWh × 1.0 kg/kWh = 1.0 × 10¹¹ kg.\nNatural gas: 200 × 10⁹ kWh × 0.40 kg/kWh = 8.0 × 10¹⁰ kg.\nTotal = 1.0 × 10¹¹ kg + 0.80 × 10¹¹ kg = 1.8 × 10¹¹ kg of CO₂.',
      },
      {
        label: '(d)',
        prompt:
          'Explain why CO₂ emissions from electricity generation fell between 2005 and 2025 even though Country R generated more electricity in 2025.',
        maxPoints: 1,
        rubric: [
          {
            points: 1,
            description:
              'Coal, which releases the most CO₂ per kWh, was replaced by natural gas, which releases less than half as much per kWh, and by wind and solar, which release none while generating; the lower emissions per kWh outweighed the growth in total generation.',
            keywords: ['replaced', 'instead of coal', 'less coal', 'coal decreased', 'less co2 per', 'less co₂ per', 'less carbon dioxide per', 'lower emissions per', 'emits less', 'releases less', 'release less', 'no co2', 'no co₂', 'no carbon dioxide', 'cleaner'],
          },
        ],
        sampleAnswer:
          'Country R replaced much of its coal generation with natural gas and with wind and solar. Natural gas releases less than half as much CO₂ per kWh as coal, and wind and solar release none while generating. The average CO₂ released per kWh fell by more than the amount of electricity grew, so total emissions fell.',
      },
      {
        label: '(e)',
        prompt:
          'Describe ONE environmental problem, other than the CO₂ released when the fuel is burned, that is caused by the increased use of natural gas.',
        maxPoints: 1,
        rubric: [
          {
            points: 1,
            description:
              'A valid problem: methane, a potent greenhouse gas, leaks from wells, pipelines, and storage; hydraulic fracturing (fracking) uses large volumes of water and can contaminate groundwater with fracking fluid or methane; wastewater disposal can trigger small earthquakes; well pads and pipelines fragment habitat.',
            keywords: ['methane', 'leak', 'frack', 'hydraulic fracturing', 'groundwater', 'contaminat', 'wastewater', 'earthquake', 'water use', 'uses large volumes of water', 'fragment', 'pipeline'],
          },
        ],
        sampleAnswer:
          'Natural gas is mostly methane, and some of it leaks from wells, pipelines, and storage tanks. Methane is a much more potent greenhouse gas than CO₂, so these leaks add to climate change. (Fracking for natural gas can also contaminate groundwater.)',
      },
      {
        label: '(f)',
        prompt:
          'Wind turbines and solar panels generate electricity only when the wind blows or the Sun shines. Propose ONE solution that would allow Country R to rely on wind and solar for a larger share of its electricity. Justify how your solution would work.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description:
              'A valid solution: build energy storage (large batteries, pumped hydroelectric storage, hydrogen made by electrolysis, thermal storage); expand long-distance transmission lines to link wind and solar farms in many regions; use smart grids or pricing that shift demand to times of high output.',
            keywords: ['batter', 'storage', 'store', 'pumped', 'hydrogen', 'transmission', 'power lines', 'grid', 'shift demand', 'time-of-use', 'time of use'],
          },
          {
            points: 1,
            description:
              'A matching justification: surplus electricity generated on windy or sunny days is stored and released when output is low (at night or in calm weather); or a wider grid moves electricity from regions where the wind is blowing or the Sun is shining to regions where it is not; or demand is moved to the hours when supply is high.',
            keywords: ['surplus', 'excess', 'extra electricity', 'extra energy', 'at night', 'not blowing', 'not shining', 'calm', 'cloudy', 'when output is low', 'when needed', 'when demand', 'released later', 'used later', 'use later', 'from regions', 'other regions', 'somewhere else'],
          },
        ],
        sampleAnswer:
          'Solution: Build large battery storage plants (or pumped hydroelectric storage) next to wind and solar farms.\n\nJustification: On windy or sunny days, wind and solar farms can generate more electricity than people are using. Storage captures this surplus and releases it at night or in calm weather, when output is low. The supply then matches demand at all hours, so Country R needs less electricity from coal and natural gas.',
      },
    ],
  },

  // =========================================================================
  // Q2 Analyze and Interpret Quantitative Data 6: mercury in a lake food chain (Unit 8)
  // =========================================================================
  {
    id: 'apes-frq-data-6',
    type: 'quantitative-data',
    unit: 8,
    title: 'Quantitative Data: Mercury in a Lake Food Chain',
    prompt:
      'Scientists measured the concentration of mercury in the water of a lake and in the tissues of organisms from four trophic levels of the lake’s food chain. Most of the mercury in the organisms was in the form of methylmercury. The table shows the average concentrations in parts per million (ppm). (The data are hypothetical but follow the pattern reported for contaminated lakes.)',
    dataTableHtml:
      '<table><tr><th>Sample</th><th>Trophic level</th><th>Mercury concentration (ppm)</th></tr><tr><td>Lake water</td><td>(not an organism)</td><td>0.000001</td></tr><tr><td>Phytoplankton</td><td>Producer</td><td>0.01</td></tr><tr><td>Zooplankton</td><td>Primary consumer</td><td>0.05</td></tr><tr><td>Minnows</td><td>Secondary consumer</td><td>0.25</td></tr><tr><td>Walleye (a large fish)</td><td>Tertiary consumer</td><td>1.25</td></tr></table>',
    totalPoints: 10,
    timeRecommendation: '~23 minutes',
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt:
          'Describe the trend in mercury concentration from phytoplankton to walleye. Then calculate how many times greater the mercury concentration is in walleye than in phytoplankton. Show your work.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description:
              'Mercury concentration increases at each higher trophic level (it is 5 times greater at each step from phytoplankton to walleye).',
            keywords: ['increas', 'higher at each', 'rises', 'rose', 'goes up', 'greater at each', '5 times', 'five times', 'fivefold'],
          },
          {
            points: 1,
            description: '1.25 ppm / 0.01 ppm = 125 times greater.',
            keywords: ['125'],
          },
        ],
        sampleAnswer:
          'Mercury concentration increases at each higher trophic level. It is 5 times greater at each step: 0.01 ppm in phytoplankton, 0.05 ppm in zooplankton, 0.25 ppm in minnows, and 1.25 ppm in walleye.\n\n1.25 ppm / 0.01 ppm = 125. The concentration in walleye is 125 times the concentration in phytoplankton.',
      },
      {
        label: '(b)',
        prompt:
          'Identify the process that causes the pattern shown in the data. Explain why this process occurs with methylmercury.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description: 'The process is biomagnification.',
            keywords: ['biomagnif', 'biological magnification'],
          },
          {
            points: 1,
            description:
              'Methylmercury is persistent and is stored in an organism’s tissues instead of being broken down or excreted (bioaccumulation); each consumer eats many contaminated organisms from the level below over its lifetime and keeps their mercury, so the concentration rises at each trophic level.',
            keywords: ['persist', 'not broken down', 'does not break down', 'not excreted', 'cannot be excreted', 'can not be excreted', 'stored in', 'builds up in', 'build up in', 'accumulat', 'eats many', 'eat many', 'eats a large number', 'eats large numbers', 'many contaminated', 'fat', 'tissue'],
          },
        ],
        sampleAnswer:
          'The process is biomagnification.\n\nMethylmercury is persistent. An organism absorbs it easily and stores it in its tissues, and it is not broken down or excreted quickly, so it builds up in the body. Each consumer eats many organisms from the trophic level below during its life and keeps most of the mercury they contained, so the concentration is higher at each higher trophic level.',
      },
      {
        label: '(c)',
        prompt:
          'A concentration of 1 ppm equals 1 µg of mercury per gram of fish. Calculate the mass of mercury, in µg, in a 120 g serving of walleye from the lake. Show your work. A health agency advises that a person take in no more than 0.1 µg of mercury per kg of body mass per day. Calculate the number of days it would take a 60 kg adult, taking in mercury at exactly this daily limit, to take in the mass of mercury found in the serving of walleye. Show your work.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description: 'Mercury in the serving = 120 g × 1.25 µg/g = 150 µg.',
            keywords: ['150 µg', '150 μg', '150 ug', '150 mcg', '150 microgram', '= 150', '120 x 1.25', '120 × 1.25', '120 * 1.25', '120*1.25'],
          },
          {
            points: 1,
            description: 'Daily limit = 0.1 µg/kg × 60 kg = 6 µg per day; 150 µg / 6 µg per day = 25 days.',
            keywords: ['25 days', '= 25', '150/6', '150 / 6'],
          },
        ],
        sampleAnswer:
          'Walleye contain 1.25 ppm = 1.25 µg of mercury per gram.\n\nMercury in the serving = 120 g × 1.25 µg/g = 150 µg.\n\nDaily limit for a 60 kg adult = 0.1 µg/kg/day × 60 kg = 6 µg per day.\n\nNumber of days = 150 µg / 6 µg per day = 25 days.',
      },
      {
        label: '(d)',
        prompt: 'Identify ONE human activity that is a major source of the mercury that enters lakes.',
        maxPoints: 1,
        rubric: [
          {
            points: 1,
            description:
              'A valid source: burning coal (in power plants or industry); small-scale gold mining that uses mercury; waste incineration; cement production; metal smelting.',
            keywords: ['coal', 'gold mining', 'mining', 'inciner', 'cement', 'smelt', 'burning trash', 'burning waste'],
          },
        ],
        sampleAnswer:
          'Burning coal in power plants is a major source. Coal contains small amounts of mercury, which is released into the air when the coal burns and later falls into lakes with rain and dust.',
      },
      {
        label: '(e)',
        prompt: 'Describe ONE effect of methylmercury on human health.',
        maxPoints: 1,
        rubric: [
          {
            points: 1,
            description:
              'Methylmercury is a neurotoxin: it damages the brain and nervous system (tremors, numbness, loss of coordination, memory and vision problems) and harms brain development in fetuses and young children.',
            keywords: ['neurotoxin', 'nervous system', 'brain', 'nerve', 'neurolog', 'tremor', 'coordination', 'fetus', 'fetal', 'development', 'birth defect', 'kidney'],
          },
        ],
        sampleAnswer:
          'Methylmercury is a neurotoxin. It damages the brain and nervous system, causing tremors, numbness, and loss of coordination. It is most harmful to fetuses and young children, because it interferes with brain development.',
      },
      {
        label: '(f)',
        prompt:
          'Propose ONE solution that would lower the mercury concentration in the lake’s fish over time. Justify how your solution would work.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description:
              'A valid solution: require mercury controls on coal-fired power plants (activated carbon injection, scrubbers, baghouse filters); replace coal plants with wind, solar, or natural gas; ban or limit mercury use in gold mining and in products; collect mercury-containing products (thermometers, fluorescent bulbs) so they are not burned or dumped.',
            keywords: ['activated carbon', 'scrubber', 'filter', 'baghouse', 'emission control', 'emissions control', 'emission standard', 'emission limit', 'replace coal', 'less coal', 'reduce coal', 'instead of coal', 'renewable', 'wind', 'solar', 'natural gas', 'ban', 'regulat', 'recycl', 'collect'],
          },
          {
            points: 1,
            description:
              'Justification: less mercury is released into the air (or water), so less mercury is deposited in the lake and converted by bacteria to methylmercury; less enters the base of the food chain, so less is magnified up to the fish.',
            keywords: ['less mercury', 'reduces the mercury', 'reduce the mercury', 'reduces mercury', 'lowers the mercury', 'removes mercury', 'removes the mercury', 'captures mercury', 'captures the mercury', 'deposit', 'enters the lake', 'enter the lake', 'reaches the lake', 'reach the lake', 'food chain', 'methylmercury'],
          },
        ],
        sampleAnswer:
          'Solution: Require coal-fired power plants to install mercury controls, such as activated carbon injection, which captures mercury from the exhaust gas before it leaves the smokestack.\n\nJustification: Less mercury is released into the air, so less mercury falls into the lake and less is converted to methylmercury by bacteria. With less methylmercury entering the phytoplankton at the base of the food chain, less is passed up and magnified in minnows and walleye.',
      },
    ],
  },

  // =========================================================================
  // Q3 Calculations 1: population growth and irrigation water (Units 3 and 5)
  // =========================================================================
  {
    id: 'apes-frq-calc-1',
    type: 'calculations',
    unit: 3,
    title: 'Calculations: Population Growth and Irrigation Water',
    prompt:
      'In 2025, Country Z has a population of 40 million people, a crude birth rate of 30 births per 1,000 people per year, and a crude death rate of 9 deaths per 1,000 people per year. Net migration is negligible.\n\n' +
      'Country Z withdraws 2.0 × 10¹⁰ m³ of freshwater per year. Of this, 70% is used for agricultural irrigation, all of it currently by flood irrigation. With flood irrigation, 60% of the withdrawn water reaches the crops’ roots; with drip irrigation, 90% does.\n\n' +
      'Show all work for each calculation, including units.',
    totalPoints: 10,
    timeRecommendation: '~24 minutes',
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt: 'Calculate the rate of natural increase (RNI) of Country Z, as a percent.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description: 'Correct setup: (crude birth rate − crude death rate) / 10, i.e., (30 − 9) / 10, or 21 per 1,000 converted to a percent.',
            keywords: ['30 - 9', '30-9', '30 − 9', '21/10', '21 / 10', '21 per 1,000', '21 per 1000', '21/1000', '21/1,000'],
          },
          {
            points: 1,
            description: 'Correct answer: RNI = 2.1%.',
            keywords: ['2.1%', '2.1 %', '2.1 percent', 'rni = 2.1', '= 2.1'],
          },
        ],
        sampleAnswer:
          'RNI = (CBR − CDR) / 10 = (30 − 9) / 10 = 21 / 10 = 2.1% per year.\n\n(21 more people per 1,000 each year is 2.1 per 100, or 2.1%.)',
      },
      {
        label: '(b)',
        prompt: 'Use the rule of 70 to calculate the doubling time of Country Z’s population.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description: 'Correct setup: doubling time = 70 / growth rate (%) = 70 / 2.1.',
            keywords: ['70/2.1', '70 / 2.1', '70 ÷ 2.1'],
          },
          {
            points: 1,
            description: 'Correct answer: about 33 years (33.3).',
            keywords: ['33.3', '33 years', '33 yr', '≈ 33', '= 33'],
          },
        ],
        sampleAnswer: 'Doubling time = 70 / RNI (%) = 70 / 2.1 ≈ 33.3 years, or about 33 years.',
      },
      {
        label: '(c)',
        prompt:
          'Calculate the number of people Country Z will add in one year at its 2025 RNI. Then, assuming the RNI stays constant, calculate the population of Country Z after two doubling times.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description: 'People added in one year = 40,000,000 × 0.021 = 840,000.',
            keywords: ['840,000', '840000', '840 thousand', '8.4 x 10^5', '8.4 × 10^5', '8.4 × 10⁵'],
          },
          {
            points: 1,
            description: 'After two doubling times (about 67 years): 40 million × 2 × 2 = 160 million.',
            keywords: ['160 million', '160,000,000', '160000000', '1.6 x 10^8', '1.6 × 10^8', '1.6 × 10⁸'],
          },
        ],
        sampleAnswer:
          'People added in one year = 40,000,000 × 0.021 = 840,000 people.\n\nAfter one doubling time: 40 million × 2 = 80 million. After two doubling times (about 67 years): 80 million × 2 = 160 million people.',
      },
      {
        label: '(d)',
        prompt:
          'Calculate the volume of water Country Z withdraws each year for irrigation. Then calculate the volume of water, in m³ per year, that Country Z would save by switching all of its irrigation from flood to drip while delivering the same amount of water to crop roots.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description: 'Irrigation withdrawal = 0.70 × 2.0 × 10¹⁰ m³ = 1.4 × 10¹⁰ m³ per year.',
            keywords: ['1.4 x 10^10', '1.4 × 10^10', '1.4 × 10¹⁰', '1.4x10^10', '1.4e10', '14,000,000,000', '14000000000', '14 billion'],
          },
          {
            points: 1,
            description:
              'Water reaching roots = 1.4 × 10¹⁰ × 0.60 = 8.4 × 10⁹ m³; drip withdrawal needed = 8.4 × 10⁹ / 0.90 ≈ 9.3 × 10⁹ m³; savings = 1.4 × 10¹⁰ − 9.3 × 10⁹ ≈ 4.7 × 10⁹ m³ per year.',
            keywords: ['4.7 x 10^9', '4.7 × 10^9', '4.7 × 10⁹', '4.7 x 10⁹', '4.7 x 10 ^9', '4.67', '4.66', '4.7x10^9', '4.7e9', '4,666,666', '4,670,000,000', '4.7 billion'],
          },
        ],
        sampleAnswer:
          'Irrigation withdrawal = 0.70 × (2.0 × 10¹⁰ m³) = 1.4 × 10¹⁰ m³ per year.\n\nWater reaching roots with flood irrigation = 0.60 × (1.4 × 10¹⁰ m³) = 8.4 × 10⁹ m³.\n\nWithdrawal needed with drip to deliver the same water = 8.4 × 10⁹ m³ / 0.90 ≈ 9.3 × 10⁹ m³.\n\nWater saved = 1.4 × 10¹⁰ m³ − 9.3 × 10⁹ m³ ≈ 4.7 × 10⁹ m³ per year.',
      },
      {
        label: '(e)',
        prompt:
          'Explain why Country Z’s population would continue to grow for several decades even if its total fertility rate dropped to replacement level immediately.',
        maxPoints: 1,
        rubric: [
          {
            points: 1,
            description:
              'Population momentum: a young age structure means a large share of people are children who have not yet reached reproductive age; as they become parents, births stay above deaths for decades even at replacement fertility.',
            keywords: ['momentum', 'young age structure', 'young population', 'not yet reached reproductive age', 'reproductive age', 'childbearing age', 'large number of young', 'wide base', 'many children'],
          },
        ],
        sampleAnswer:
          'This is population momentum. With a crude birth rate of 30, Country Z has a young age structure: a large share of its people are children. Even if each woman has only about two children, the large number of young people who will soon reach reproductive age keeps births above deaths for decades, until the age structure evens out.',
      },
      {
        label: '(f)',
        prompt: 'Describe ONE policy Country Z could adopt to lower its crude birth rate.',
        maxPoints: 1,
        rubric: [
          {
            points: 1,
            description:
              'A valid policy with how it lowers births: expand education for girls and women (later marriage, more job opportunities); provide access to family planning and contraception; raise the legal age of marriage; improve women’s employment opportunities; reduce infant mortality so families need fewer births.',
            keywords: ['educat', 'family planning', 'contracepti', 'birth control', 'marriage age', 'age of marriage', 'women’s rights', 'women\'s rights', 'employment for women', 'jobs for women', 'infant mortality'],
          },
        ],
        sampleAnswer:
          'Country Z could expand access to education for girls and women. Women who stay in school longer tend to marry later, enter the workforce, and choose to have fewer children, which lowers the crude birth rate.',
      },
    ],
  },

  // =========================================================================
  // Q3 Calculations 2: dairy CAFO manure and a methane digester (Units 5, 6, 9)
  // =========================================================================
  {
    id: 'apes-frq-calc-2',
    type: 'calculations',
    unit: 5,
    title: 'Calculations: Manure and Methane at a Dairy CAFO',
    prompt:
      'A dairy concentrated animal feeding operation (CAFO) houses 2,500 cows. Each cow produces 68 kg of manure per day, which is stored in an open lagoon. The owner is considering an anaerobic digester that would capture the methane given off by the manure and burn it in a generator to make electricity. Use the following information:\n\n' +
      '- Methane captured: 1.5 m³ per cow per day\n' +
      '- Energy content of methane: 10 kWh per m³\n' +
      '- The generator converts 35% of the methane’s energy into electricity.\n' +
      '- Density of methane: 0.72 kg/m³\n' +
      '- Global warming potential (GWP) of methane: 28 (1 kg of methane has the warming effect of 28 kg of CO₂)\n' +
      '- 1 metric ton = 1,000 kg; 1 year = 365 days\n\n' +
      'Show all work for each calculation, including units.',
    totalPoints: 10,
    timeRecommendation: '~24 minutes',
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt: 'Calculate the mass of manure, in metric tons, that the CAFO produces in one year.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description: 'Correct setup: 2,500 cows × 68 kg/cow/day × 365 days ÷ 1,000 kg/metric ton.',
            keywords: ['2,500 x 68', '2500 x 68', '2,500 × 68', '2500 × 68', '2500 * 68', '2500*68', '170,000 kg', '170000 kg', '170,000 x 365', '170,000 × 365'],
          },
          {
            points: 1,
            description: 'Correct answer: 62,050 metric tons per year (6.2 × 10⁴ metric tons).',
            keywords: ['62,050 metric', '62,050 t', '62050 t', '62,050 ton', '62050 metric', '6.2 x 10^4', '6.2 × 10^4', '6.2 × 10⁴', '6.205 x 10^4', '6.205 × 10^4', '6.2x10^4'],
          },
        ],
        sampleAnswer:
          '2,500 cows × 68 kg/cow/day = 170,000 kg/day.\n\n170,000 kg/day × 365 days/year = 62,050,000 kg/year.\n\n62,050,000 kg ÷ 1,000 kg/metric ton = 62,050 metric tons per year (about 6.2 × 10⁴ metric tons).',
      },
      {
        label: '(b)',
        prompt: 'Calculate the electricity, in kWh per day, that the digester and generator would produce.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description: 'Correct setup: 2,500 cows × 1.5 m³ = 3,750 m³ of methane per day, × 10 kWh/m³ × 0.35.',
            keywords: ['3,750', '3750', '37,500', '37500', 'x 0.35', '× 0.35', '* 0.35', '35%'],
          },
          {
            points: 1,
            description: 'Correct answer: 13,125 kWh per day.',
            keywords: ['13,125', '13125', '1.3 x 10^4', '1.3 × 10^4', '1.31 x 10^4', '1.31 × 10^4'],
          },
        ],
        sampleAnswer:
          'Methane per day = 2,500 cows × 1.5 m³/cow = 3,750 m³.\n\nEnergy in the methane = 3,750 m³ × 10 kWh/m³ = 37,500 kWh.\n\nElectricity = 37,500 kWh × 0.35 = 13,125 kWh per day.',
      },
      {
        label: '(c)',
        prompt:
          'Calculate the mass of methane, in kg, that the digester would capture in one year. Then calculate the warming effect, in kg of CO₂-equivalent, that this methane would have if it escaped from the lagoon into the atmosphere instead.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description: 'Methane mass = 3,750 m³/day × 365 days × 0.72 kg/m³ = 985,500 kg per year (about 9.9 × 10⁵ kg).',
            keywords: ['985,500', '985500', '9.9 x 10^5', '9.9 × 10^5', '9.86 x 10^5', '9.86 × 10^5', '9.855'],
          },
          {
            points: 1,
            description: 'CO₂-equivalent = 985,500 kg × 28 = 27,594,000 kg CO₂e per year (about 2.8 × 10⁷ kg).',
            keywords: ['27,594', '27594', '2.8 x 10^7', '2.8 × 10^7', '2.8 × 10⁷', '2.76', '2.77', '27.6 million', '27.7 million', '27,720,000', '2.7 x 10^7', '2.7 × 10^7'],
          },
        ],
        sampleAnswer:
          'Methane volume per year = 3,750 m³/day × 365 days = 1,368,750 m³.\n\nMethane mass = 1,368,750 m³ × 0.72 kg/m³ = 985,500 kg per year (about 9.9 × 10⁵ kg).\n\nCO₂-equivalent = 985,500 kg × 28 = 27,594,000 kg CO₂e per year (about 2.8 × 10⁷ kg).',
      },
      {
        label: '(d)',
        prompt:
          'Describe ONE environmental problem caused by storing large amounts of manure at a CAFO. Then describe ONE environmental advantage of raising cattle by rotational grazing on pasture instead of in a CAFO.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description:
              'A CAFO manure problem: lagoons leak or overflow in heavy rain, sending nitrogen, phosphorus, and fecal bacteria (E. coli) into streams and groundwater, causing eutrophication or contaminating drinking water; ammonia and methane released to the air.',
            keywords: ['eutrophication', 'runoff', 'overflow', 'leak', 'contaminat', 'e. coli', 'e coli', 'fecal', 'groundwater', 'nitrate', 'algal bloom', 'ammonia'],
          },
          {
            points: 1,
            description:
              'A rotational grazing advantage: manure is spread across the pasture at low density, where it fertilizes the soil instead of concentrating in a lagoon; moving the herd lets plants regrow, protecting soil from overgrazing and erosion; less feed grain is needed.',
            keywords: ['spread', 'fertiliz', 'regrow', 'recover', 'prevents overgrazing', 'avoids overgrazing', 'less overgrazing', 'erosion', 'less feed', 'less grain', 'less concentrated'],
          },
        ],
        sampleAnswer:
          'CAFO problem: Manure lagoons can overflow during heavy rain or leak through their liners, washing nitrogen, phosphorus, and fecal bacteria into nearby streams. The nutrients cause eutrophication and algal blooms, and the bacteria and nitrates can contaminate drinking water.\n\nRotational grazing advantage: Cattle on rotated pasture spread their manure across the land at low density, where it fertilizes the soil instead of piling up in a lagoon. Moving the herd also lets the grass regrow, which prevents overgrazing and erosion.',
      },
      {
        label: '(e)',
        prompt: 'Explain why the routine use of antibiotics in CAFOs is a concern for human health.',
        maxPoints: 1,
        rubric: [
          {
            points: 1,
            description:
              'Routine antibiotic use selects for antibiotic-resistant bacteria, which can spread to people through meat, manure, water, or farm workers, making infections harder to treat.',
            keywords: ['resistan', 'superbug'],
          },
        ],
        sampleAnswer:
          'Giving animals antibiotics routinely kills susceptible bacteria and leaves the resistant ones to survive and reproduce (natural selection). These antibiotic-resistant bacteria can reach people through meat, manure-contaminated water, or farm workers, causing infections that are hard to treat.',
      },
      {
        label: '(f)',
        prompt:
          'Propose ONE solution, other than the anaerobic digester, that would reduce water pollution from the CAFO’s manure.',
        maxPoints: 1,
        rubric: [
          {
            points: 1,
            description:
              'A valid solution: line and cover the lagoon or use a sealed storage tank; a nutrient management plan that applies manure to fields only at rates crops can absorb and not before heavy rain; compost the manure; vegetated buffer strips between fields and streams; reduce herd size.',
            keywords: ['line the lagoon', 'lined', 'liner', 'cover the lagoon', 'storage tank', 'nutrient management', 'compost', 'buffer strip', 'riparian buffer', 'fewer cows', 'reduce the herd', 'before rain', 'agronomic'],
          },
        ],
        sampleAnswer:
          'The CAFO could follow a nutrient management plan: store manure in a lined, covered tank and spread it on fields only at the rate crops can absorb, never before heavy rain, so less nitrogen and phosphorus runs off into streams.',
      },
    ],
  },

  // =========================================================================
  // Q3 Calculations 3: energy flow in a grassland (Unit 1)
  // =========================================================================
  {
    id: 'apes-frq-calc-3',
    type: 'calculations',
    unit: 1,
    title: 'Calculations: Energy Flow in a Grassland',
    prompt:
      'Ecologists measured the flow of energy through a temperate grassland. In this grassland, grasses are eaten by grasshoppers and mice (primary consumers), which are eaten by snakes and hawks (secondary consumers). Use the following information:\n\n' +
      '- Solar energy reaching the grassland: 1,500,000 kcal/m²/year\n' +
      '- Gross primary productivity (GPP) of the grasses: 15,000 kcal/m²/year\n' +
      '- Energy the grasses use for their own cellular respiration: 9,000 kcal/m²/year\n' +
      '- Area of the grassland: 200 hectares (1 hectare = 10,000 m²)\n' +
      '- Energy stored in dry plant biomass: 4 kcal per gram\n' +
      '- 1 kg = 1,000 g\n\n' +
      'Show all work for each calculation, including units.',
    totalPoints: 10,
    timeRecommendation: '~24 minutes',
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt: 'Calculate the net primary productivity (NPP) of the grassland, in kcal/m²/year.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description: 'Correct setup: NPP = GPP − respiration = 15,000 − 9,000.',
            keywords: ['15,000 - 9,000', '15000 - 9000', '15,000 − 9,000', '15000 − 9000', '15,000-9,000', '15000-9000', '− 9,000', '- 9,000', '− 9000', '- 9000', 'gpp - r', 'gpp − r', 'gpp − energy', 'gpp - energy', 'gpp minus'],
          },
          {
            points: 1,
            description: 'Correct answer: NPP = 6,000 kcal/m²/year.',
            keywords: ['6,000 kcal', '6000 kcal', '= 6,000', '= 6000', '6.0 x 10^3', '6.0 × 10^3', '6.0 × 10³'],
          },
        ],
        sampleAnswer:
          'NPP = GPP − energy used in respiration = 15,000 kcal/m²/year − 9,000 kcal/m²/year = 6,000 kcal/m²/year.',
      },
      {
        label: '(b)',
        prompt: 'Calculate the percent of the solar energy reaching the grassland that the grasses convert into gross primary productivity.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description: 'Correct setup: 15,000 / 1,500,000 × 100.',
            keywords: ['15,000 / 1,500,000', '15,000/1,500,000', '15000/1500000', '15000 / 1500000', '15,000 ÷ 1,500,000', '15000 ÷ 1500000', '0.01'],
          },
          {
            points: 1,
            description: 'Correct answer: 1%.',
            keywords: ['1%', '1 %', '1 percent', 'one percent', '1.0%'],
          },
        ],
        sampleAnswer: 'Percent converted = 15,000 kcal/m²/year / 1,500,000 kcal/m²/year × 100 = 0.01 × 100 = 1%.',
      },
      {
        label: '(c)',
        prompt:
          'Assume that 10% of the energy stored as biomass at one trophic level (for the grasses, the net primary productivity) is transferred to and stored at the next trophic level. Calculate the energy stored by the primary consumers, in kcal/m²/year. Then calculate the energy stored by the secondary consumers, in kcal/m²/year.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description: 'Primary consumers: 6,000 kcal/m²/year × 0.10 = 600 kcal/m²/year.',
            keywords: ['600 kcal', '= 600 ', '6,000 x 0.1', '6,000 × 0.1', '6000 x 0.1', '6000 × 0.1', '6000 * 0.1', '6000*0.1'],
          },
          {
            points: 1,
            description: 'Secondary consumers: 600 kcal/m²/year × 0.10 = 60 kcal/m²/year.',
            keywords: ['60 kcal', '= 60 ', '600 x 0.1', '600 × 0.1', '600 * 0.1', '600*0.1'],
          },
        ],
        sampleAnswer:
          'Energy stored by the grasses (NPP) = 6,000 kcal/m²/year.\n\nPrimary consumers: 6,000 kcal/m²/year × 0.10 = 600 kcal/m²/year.\n\nSecondary consumers: 600 kcal/m²/year × 0.10 = 60 kcal/m²/year.',
      },
      {
        label: '(d)',
        prompt:
          'Calculate the total net primary productivity of the entire grassland, in kcal per year. Then calculate the mass of dry plant biomass, in kg, that this net primary productivity represents each year.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description:
              'Area = 200 hectares × 10,000 m²/hectare = 2,000,000 m²; total NPP = 6,000 kcal/m²/year × 2,000,000 m² = 1.2 × 10¹⁰ kcal per year.',
            keywords: ['1.2 x 10^10', '1.2 × 10^10', '1.2 × 10¹⁰', '1.2 x 10¹⁰', '1.2x10^10', '1.2e10', '12,000,000,000', '12000000000', '12 billion'],
          },
          {
            points: 1,
            description:
              'Biomass = 1.2 × 10¹⁰ kcal / 4 kcal/g = 3.0 × 10⁹ g = 3.0 × 10⁶ kg per year (3,000,000 kg).',
            keywords: ['3.0 x 10^6', '3.0 × 10^6', '3.0 × 10⁶', '3 x 10^6', '3 × 10^6', '3 × 10⁶', '3x10^6', '3e6', '3,000,000 kg', '3000000 kg', '3 million kg', '3 million kilograms'],
          },
        ],
        sampleAnswer:
          'Area = 200 hectares × 10,000 m²/hectare = 2,000,000 m².\n\nTotal NPP = 6,000 kcal/m²/year × 2,000,000 m² = 1.2 × 10¹⁰ kcal per year.\n\nBiomass = 1.2 × 10¹⁰ kcal / 4 kcal/g = 3.0 × 10⁹ g.\n\n3.0 × 10⁹ g ÷ 1,000 g/kg = 3.0 × 10⁶ kg of dry plant biomass per year.',
      },
      {
        label: '(e)',
        prompt:
          'Explain why only about 10% of the energy stored at one trophic level is passed on to the next trophic level.',
        maxPoints: 1,
        rubric: [
          {
            points: 1,
            description:
              'Organisms use most of the energy they take in for cellular respiration (movement, growth, keeping warm), and that energy is lost to the surroundings as heat (second law of thermodynamics); some biomass is also never eaten or is not digested and leaves as waste.',
            keywords: ['heat', 'respiration', 'second law', 'metabol', 'not eaten', 'not digested', 'undigested', 'waste', 'feces', 'movement', 'life processes'],
          },
        ],
        sampleAnswer:
          'Organisms use most of the energy they take in for cellular respiration, which powers movement and other life processes, and this energy leaves the food chain as heat (the second law of thermodynamics). Some of the biomass at each level is also never eaten or is not digested. Only the small part that is stored as new biomass can be passed on to the next trophic level.',
      },
      {
        label: '(f)',
        prompt: 'Describe how a long drought would change the net primary productivity of the grassland, and explain why.',
        maxPoints: 1,
        rubric: [
          {
            points: 1,
            description:
              'NPP would decrease: water is needed for photosynthesis and is a limiting factor in grasslands; with little water, plants close their stomata, grow less, or die, so less energy is stored as biomass.',
            keywords: ['npp would decrease', 'productivity would decrease', 'decrease', 'decline', 'fall', 'drop'],
          },
        ],
        sampleAnswer:
          'Net primary productivity would decrease. Water is a reactant in photosynthesis and is a limiting factor in a grassland. During a drought, the grasses close their stomata to save water, so they take in less carbon dioxide and carry out less photosynthesis. Some plants die back, so less energy is stored as plant biomass.',
      },
    ],
  },

  // =========================================================================
  // Q3 Calculations 4: runoff and soil loss in a logged watershed (Unit 4)
  // =========================================================================
  {
    id: 'apes-frq-calc-4',
    type: 'calculations',
    unit: 4,
    title: 'Calculations: Runoff and Soil Loss in a Watershed',
    prompt:
      'A forested watershed drains into a single river. A timber company plans to clear-cut the entire watershed. Hydrologists and soil scientists have collected the following information:\n\n' +
      '- Area of the watershed: 50 km² (1 km² = 1,000,000 m² = 100 hectares)\n' +
      '- Average precipitation: 0.80 m per year\n' +
      '- While the watershed is forested, 25% of the precipitation leaves as surface runoff.\n' +
      '- After clear-cutting, 60% of the precipitation would leave as surface runoff.\n' +
      '- Soil erosion rate after clear-cutting: 13 metric tons per hectare per year\n' +
      '- Rate at which new topsoil forms: 1 metric ton per hectare per year\n' +
      '- Mass of topsoil now present: 1,800 metric tons per hectare\n\n' +
      'Show all work for each calculation, including units.',
    totalPoints: 10,
    timeRecommendation: '~24 minutes',
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt: 'Calculate the volume of precipitation, in m³, that falls on the watershed in one year.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description: 'Correct setup: area in m² × depth = (50 × 1,000,000 m²) × 0.80 m.',
            keywords: ['50,000,000', '50000000', '5.0 x 10^7', '5.0 × 10^7', '5.0 × 10⁷', '5 x 10^7', '5 × 10^7', '5 × 10⁷', 'x 0.80', '× 0.80', '* 0.80', 'x 0.8', '× 0.8', '* 0.8'],
          },
          {
            points: 1,
            description: 'Correct answer: 4.0 × 10⁷ m³ per year (40,000,000 m³).',
            keywords: ['4.0 x 10^7', '4.0 × 10^7', '4.0 × 10⁷', '4 x 10^7', '4 × 10^7', '4 × 10⁷', '4x10^7', '4e7', '40,000,000', '40000000', '40 million'],
          },
        ],
        sampleAnswer:
          'Area = 50 km² × 1,000,000 m²/km² = 5.0 × 10⁷ m².\n\nVolume = area × depth = 5.0 × 10⁷ m² × 0.80 m = 4.0 × 10⁷ m³ per year.',
      },
      {
        label: '(b)',
        prompt: 'Calculate the increase in the volume of surface runoff, in m³ per year, that clear-cutting the watershed would cause.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description:
              'Correct setup: runoff when forested = 0.25 × 4.0 × 10⁷ m³ = 1.0 × 10⁷ m³ and runoff after clear-cutting = 0.60 × 4.0 × 10⁷ m³ = 2.4 × 10⁷ m³ (or 0.35 × 4.0 × 10⁷ m³).',
            keywords: ['1.0 x 10^7', '1.0 × 10^7', '1.0 × 10⁷', '1 x 10^7', '1 × 10^7', '10,000,000', '2.4 x 10^7', '2.4 × 10^7', '2.4 × 10⁷', '24,000,000', '0.35', '35%'],
          },
          {
            points: 1,
            description: 'Correct answer: increase = 2.4 × 10⁷ m³ − 1.0 × 10⁷ m³ = 1.4 × 10⁷ m³ per year (14,000,000 m³).',
            keywords: ['1.4 x 10^7', '1.4 × 10^7', '1.4 × 10⁷', '1.4x10^7', '1.4e7', '14,000,000', '14000000', '14 million'],
          },
        ],
        sampleAnswer:
          'Runoff while forested = 0.25 × 4.0 × 10⁷ m³ = 1.0 × 10⁷ m³ per year.\n\nRunoff after clear-cutting = 0.60 × 4.0 × 10⁷ m³ = 2.4 × 10⁷ m³ per year.\n\nIncrease = 2.4 × 10⁷ m³ − 1.0 × 10⁷ m³ = 1.4 × 10⁷ m³ per year.',
      },
      {
        label: '(c)',
        prompt: 'Calculate the total mass of soil, in metric tons, that would erode from the entire watershed in one year after clear-cutting.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description: 'Correct setup: area = 50 km² × 100 hectares/km² = 5,000 hectares, multiplied by 13 metric tons per hectare per year.',
            keywords: ['5,000 hectares', '5000 hectares', '5,000 ha', '5000 ha', '5,000 x 13', '5,000 × 13', '5000 x 13', '5000 × 13', '5000 * 13', '5000*13', '50 x 100', '50 × 100'],
          },
          {
            points: 1,
            description: 'Correct answer: 65,000 metric tons per year (6.5 × 10⁴ metric tons).',
            keywords: ['65,000', '65000', '6.5 x 10^4', '6.5 × 10^4', '6.5 × 10⁴', '6.5x10^4'],
          },
        ],
        sampleAnswer:
          'Area = 50 km² × 100 hectares/km² = 5,000 hectares.\n\nSoil eroded = 5,000 hectares × 13 metric tons/hectare/year = 65,000 metric tons per year.',
      },
      {
        label: '(d)',
        prompt:
          'Calculate the net rate of topsoil loss after clear-cutting, in metric tons per hectare per year. Then calculate the number of years it would take for all of the topsoil now present to be lost at this net rate.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description: 'Net loss = erosion − formation = 13 − 1 = 12 metric tons per hectare per year.',
            keywords: ['13 - 1', '13 − 1', '13-1', '= 12', '12 metric tons', '12 tons', '12 t/'],
          },
          {
            points: 1,
            description: 'Time = 1,800 metric tons per hectare / 12 metric tons per hectare per year = 150 years.',
            keywords: ['150 years', '150 yr', '= 150', '1,800/12', '1800/12', '1,800 / 12', '1800 / 12'],
          },
        ],
        sampleAnswer:
          'Net rate of loss = erosion rate − formation rate = 13 − 1 = 12 metric tons per hectare per year.\n\nTime = 1,800 metric tons/hectare ÷ 12 metric tons/hectare/year = 150 years.',
      },
      {
        label: '(e)',
        prompt: 'Explain why removing the trees increases the amount of surface runoff from the watershed.',
        maxPoints: 1,
        rubric: [
          {
            points: 1,
            description:
              'Trees intercept rain on their leaves, their roots and leaf litter keep the soil porous so water soaks in, and they return water to the air by transpiration; without trees, more rain strikes bare (often compacted) soil and flows over the surface.',
            keywords: ['intercept', 'canopy', 'leaves catch', 'roots absorb', 'roots take up', 'absorb water', 'absorbs water', 'take up water', 'leaf litter', 'infiltrat', 'soak', 'transpir', 'compact', 'slow the', 'slows the', 'slow down'],
          },
        ],
        sampleAnswer:
          'In a forest, leaves and branches intercept rain, the leaf litter and roots keep the soil loose so that water soaks in, and the trees take up water and release it by transpiration. When the trees are removed, rain falls directly onto bare soil that logging equipment has compacted, so less water infiltrates and more flows over the surface as runoff.',
      },
      {
        label: '(f)',
        prompt: 'Describe ONE way the eroded soil would harm the river that drains the watershed.',
        maxPoints: 1,
        rubric: [
          {
            points: 1,
            description:
              'A valid effect of sediment: it makes the water cloudy (turbid), which blocks sunlight and reduces photosynthesis by aquatic plants and algae; it clogs fish gills; it buries gravel beds where fish spawn and invertebrates live; it carries nutrients that cause eutrophication; it fills the channel or downstream reservoirs.',
            keywords: ['turbid', 'cloudy', 'murky', 'blocks sunlight', 'block sunlight', 'blocks light', 'less light', 'less sunlight', 'photosynth', 'gill', 'spawn', 'buries', 'bury', 'smother', 'eutrophication', 'nutrients', 'fills', 'fill in', 'reservoir', 'sediment'],
          },
        ],
        sampleAnswer:
          'The eroded soil would enter the river as sediment and make the water turbid. Cloudy water blocks sunlight, so aquatic plants and algae carry out less photosynthesis. The sediment can also clog the gills of fish and bury the gravel beds where fish lay their eggs.',
      },
    ],
  },

  // =========================================================================
  // Q3 Calculations 5: household lighting and rooftop solar (Unit 6)
  // =========================================================================
  {
    id: 'apes-frq-calc-5',
    type: 'calculations',
    unit: 6,
    title: 'Calculations: Household Lighting and Rooftop Solar',
    prompt:
      'A household buys all of its electricity from a utility that generates electricity by burning coal. The household wants to lower its electricity use and its CO₂ emissions. Use the following information:\n\n' +
      '- The home has 20 incandescent light bulbs. Each bulb uses 60 W and is on for 4 hours per day.\n' +
      '- An LED bulb that gives the same amount of light uses 10 W.\n' +
      '- Price of electricity from the utility: $0.15 per kWh\n' +
      '- A rooftop solar system with a power rating of 5 kW costs $10,950 to install. In this location it generates as much electricity as it would by running at full power for 4 hours per day.\n' +
      '- The coal-fired power plant releases 0.90 kg of CO₂ for each kWh it generates.\n' +
      '- 1 kW = 1,000 W; 1 year = 365 days\n\n' +
      'Assume that all of the electricity the solar system generates replaces electricity bought from the utility. Show all work for each calculation, including units.',
    totalPoints: 10,
    timeRecommendation: '~24 minutes',
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt: 'Calculate the electricity, in kWh, that the 20 incandescent bulbs use in one year.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description: 'Correct setup: 20 bulbs × 60 W = 1,200 W = 1.2 kW; 1.2 kW × 4 hours/day × 365 days.',
            keywords: ['1,200 w', '1200 w', '1.2 kw', '1.2 x 4', '1.2 × 4', '4.8 kwh', '20 x 60', '20 × 60', '20 * 60', '0.06 kw', '0.060 kw'],
          },
          {
            points: 1,
            description: 'Correct answer: 1,752 kWh per year.',
            keywords: ['1,752', '1752'],
          },
        ],
        sampleAnswer:
          'Power = 20 bulbs × 60 W = 1,200 W = 1.2 kW.\n\nEnergy = 1.2 kW × 4 hours/day × 365 days/year = 1,752 kWh per year.',
      },
      {
        label: '(b)',
        prompt:
          'Calculate the electricity, in kWh, that the household would save in one year by replacing all 20 incandescent bulbs with LED bulbs. Then calculate the money the household would save on electricity in one year from this change.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description:
              'LED use = 20 × 10 W = 0.20 kW × 4 hours/day × 365 days = 292 kWh per year; savings = 1,752 − 292 = 1,460 kWh per year (or 20 × 50 W = 1.0 kW × 4 hours/day × 365 days).',
            keywords: ['1,460', '1460'],
          },
          {
            points: 1,
            description: 'Money saved = 1,460 kWh × $0.15/kWh = $219 per year.',
            keywords: ['$219', '219 dollars', '= 219', '219 per year', '219/year'],
          },
        ],
        sampleAnswer:
          'LED use = 20 bulbs × 10 W = 200 W = 0.20 kW. 0.20 kW × 4 hours/day × 365 days/year = 292 kWh per year.\n\nElectricity saved = 1,752 kWh − 292 kWh = 1,460 kWh per year.\n\nMoney saved = 1,460 kWh × $0.15/kWh = $219 per year.',
      },
      {
        label: '(c)',
        prompt:
          'Calculate the electricity, in kWh, that the rooftop solar system would generate in one year. Then calculate the number of years it would take for the savings on electricity bills to equal the cost of installing the system.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description: 'Solar generation = 5 kW × 4 hours/day × 365 days = 7,300 kWh per year.',
            keywords: ['7,300', '7300'],
          },
          {
            points: 1,
            description: 'Yearly savings = 7,300 kWh × \\$0.15/kWh = \\$1,095; payback time = \\$10,950 / \\$1,095 per year = 10 years.',
            keywords: ['10 years', '10 yr', '= 10', 'ten years', '10,950/1,095', '10950/1095', '10,950 / 1,095', '10950 / 1095'],
          },
        ],
        sampleAnswer:
          'Solar generation = 5 kW × 4 hours/day × 365 days/year = 7,300 kWh per year.\n\nYearly savings = 7,300 kWh × \\$0.15/kWh = \\$1,095 per year.\n\nPayback time = \\$10,950 ÷ \\$1,095 per year = 10 years.',
      },
      {
        label: '(d)',
        prompt:
          'Calculate the mass of CO₂, in kg, that the household would keep out of the atmosphere in one year by making both changes (the LED bulbs and the rooftop solar system).',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description: 'Correct setup: electricity no longer bought from the utility = 1,460 kWh + 7,300 kWh = 8,760 kWh per year, multiplied by 0.90 kg CO₂/kWh.',
            keywords: ['8,760', '8760', '1,460 + 7,300', '1460 + 7300', '1,314', '1314', '6,570', '6570'],
          },
          {
            points: 1,
            description: 'Correct answer: 8,760 kWh × 0.90 kg/kWh = 7,884 kg of CO₂ per year (about 7.9 × 10³ kg).',
            keywords: ['7,884', '7884', '7.9 x 10^3', '7.9 × 10^3', '7.9 × 10³', '7.88 x 10^3', '7.88 × 10^3', '7,900 kg', '7900 kg'],
          },
        ],
        sampleAnswer:
          'Electricity no longer bought from the utility = 1,460 kWh + 7,300 kWh = 8,760 kWh per year.\n\nCO₂ avoided = 8,760 kWh × 0.90 kg/kWh = 7,884 kg of CO₂ per year (about 7.9 × 10³ kg).',
      },
      {
        label: '(e)',
        prompt: 'Explain why an LED bulb uses less electricity than an incandescent bulb to give the same amount of light.',
        maxPoints: 1,
        rubric: [
          {
            points: 1,
            description:
              'An incandescent bulb converts most of its electrical energy into heat and only a small part into light; an LED converts a much larger share of its electrical energy into light, so it is more efficient and wastes less energy as heat.',
            keywords: ['heat', 'efficien', 'wasted', 'wastes less', 'waste less', 'larger share', 'more of the electricity', 'more of the energy', 'more of its energy'],
          },
        ],
        sampleAnswer:
          'An incandescent bulb makes light by heating a filament until it glows, so most of the electrical energy it uses becomes heat and only a small part becomes light. An LED converts a much larger share of its electrical energy directly into light. Because it is more efficient and wastes less energy as heat, it needs less electricity for the same amount of light.',
      },
      {
        label: '(f)',
        prompt: 'Describe ONE environmental disadvantage or limitation of generating electricity with rooftop solar panels.',
        maxPoints: 1,
        rubric: [
          {
            points: 1,
            description:
              'A valid disadvantage: panels generate no electricity at night and less on cloudy days (intermittent), so storage or backup power is needed; making panels requires mining metals and silicon and uses energy and toxic chemicals; old panels become waste that is hard to recycle; batteries used for storage require mined metals such as lithium.',
            keywords: ['night', 'cloud', 'intermittent', 'not always', 'only when the sun', 'storage', 'batter', 'backup', 'mining', 'mined', 'manufactur', 'toxic', 'hazardous', 'waste', 'recycl', 'dispos', 'rare'],
          },
        ],
        sampleAnswer:
          'Solar panels are intermittent: they generate no electricity at night and less on cloudy days, so the household still needs power from the utility or from batteries at those times. (Making the panels also requires mining and refining metals and silicon, which uses energy and produces hazardous waste.)',
      },
    ],
  },

  // =========================================================================
  // Q3 Calculations 6: nitrogen oxides from commuter cars (Unit 7)
  // =========================================================================
  {
    id: 'apes-frq-calc-6',
    type: 'calculations',
    unit: 7,
    title: 'Calculations: Nitrogen Oxides from Commuter Cars',
    prompt:
      'A city has frequent photochemical smog in summer. City planners are studying the nitrogen oxides (NOₓ) released by the cars that people drive to work. Use the following information:\n\n' +
      '- Number of commuters who drive alone in gasoline cars: 400,000\n' +
      '- Average distance each car is driven per workday: 30 km\n' +
      '- Average NOₓ emissions of a gasoline car: 0.20 g per km\n' +
      '- Workdays per year: 250\n' +
      '- 1 kg = 1,000 g; 1 metric ton = 1,000 kg\n\n' +
      'Show all work for each calculation, including units.',
    totalPoints: 10,
    timeRecommendation: '~24 minutes',
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt: 'Calculate the mass of NOₓ, in kg, that the 400,000 cars release in one workday.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description: 'Correct setup: 400,000 cars × 30 km/car × 0.20 g/km (12,000,000 km × 0.20 g/km, or 6 g per car).',
            keywords: ['12,000,000', '12000000', '1.2 x 10^7', '1.2 × 10^7', '1.2 × 10⁷', '400,000 x 30', '400,000 × 30', '400000 x 30', '400000 × 30', '400000 * 30', '30 x 0.2', '30 × 0.2', '30 * 0.2', '6 g', '2,400,000 g', '2400000 g'],
          },
          {
            points: 1,
            description: 'Correct answer: 2,400,000 g = 2,400 kg of NOₓ per workday.',
            keywords: ['2,400 kg', '2400 kg', '2.4 x 10^3', '2.4 × 10^3', '2.4 × 10³', '2,400 kilograms', '2400 kilograms'],
          },
        ],
        sampleAnswer:
          'Distance driven per workday = 400,000 cars × 30 km/car = 12,000,000 km.\n\nNOₓ released = 12,000,000 km × 0.20 g/km = 2,400,000 g.\n\n2,400,000 g ÷ 1,000 g/kg = 2,400 kg of NOₓ per workday.',
      },
      {
        label: '(b)',
        prompt: 'Calculate the mass of NOₓ, in metric tons, that the 400,000 cars release during the workdays of one year.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description: 'Correct setup: 2,400 kg/workday × 250 workdays = 600,000 kg, divided by 1,000 kg per metric ton.',
            keywords: ['2,400 x 250', '2,400 × 250', '2400 x 250', '2400 × 250', '2400 * 250', '2400*250', '600,000 kg', '600000 kg', '6.0 x 10^5', '6.0 × 10^5', '6.0 × 10⁵'],
          },
          {
            points: 1,
            description: 'Correct answer: 600 metric tons of NOₓ per year.',
            keywords: ['600 metric', '600 t', '600 ton', '= 600 metric'],
          },
        ],
        sampleAnswer:
          'NOₓ per year = 2,400 kg/workday × 250 workdays/year = 600,000 kg per year.\n\n600,000 kg ÷ 1,000 kg/metric ton = 600 metric tons of NOₓ per year.',
      },
      {
        label: '(c)',
        prompt:
          'The city plans a new electric bus system. Planners predict that 25% of the 400,000 commuters will stop driving and ride the buses, which release no NOₓ on the road. Calculate the mass of NOₓ, in metric tons per year, that the commuter cars would no longer release. Then calculate the mass of NOₓ, in metric tons per year, that the remaining commuter cars would still release.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description: 'Reduction = 0.25 × 600 metric tons = 150 metric tons per year.',
            keywords: ['150 metric', '150 t', '150 ton', '= 150', '0.25 x 600', '0.25 × 600', '0.25 * 600'],
          },
          {
            points: 1,
            description: 'Remaining emissions = 600 − 150 = 450 metric tons per year (or 0.75 × 600).',
            keywords: ['450 metric', '450 t', '450 ton', '= 450'],
          },
        ],
        sampleAnswer:
          'NOₓ no longer released = 0.25 × 600 metric tons/year = 150 metric tons per year.\n\nNOₓ still released = 600 − 150 = 450 metric tons per year.',
      },
      {
        label: '(d)',
        prompt:
          'Suppose instead that a survey of the 400,000 cars finds that 10% of them are older cars that release 1.2 g of NOₓ per km, while the other 90% release 0.20 g of NOₓ per km. Every car is still driven 30 km per workday. Calculate the mass of NOₓ, in kg, that the older cars release in one workday. Then calculate the percent of the total NOₓ released by all 400,000 cars in one workday that comes from the older cars.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description: 'Older cars: 40,000 cars × 30 km × 1.2 g/km = 1,440,000 g = 1,440 kg of NOₓ per workday.',
            keywords: ['1,440 kg', '1440 kg', '1,440,000', '1440000', '1.44 x 10^3', '1.44 × 10^3', '1.44 × 10³'],
          },
          {
            points: 1,
            description:
              'Other cars: 360,000 cars × 30 km × 0.20 g/km = 2,160,000 g = 2,160 kg; total = 1,440 + 2,160 = 3,600 kg; percent from older cars = 1,440 / 3,600 × 100 = 40%.',
            keywords: ['40%', '40 %', '40 percent', '1,440/3,600', '1440/3600', '1,440 / 3,600', '1440 / 3600'],
          },
        ],
        sampleAnswer:
          'Older cars: 0.10 × 400,000 = 40,000 cars. 40,000 cars × 30 km × 1.2 g/km = 1,440,000 g = 1,440 kg of NOₓ per workday.\n\nOther cars: 0.90 × 400,000 = 360,000 cars. 360,000 cars × 30 km × 0.20 g/km = 2,160,000 g = 2,160 kg of NOₓ per workday.\n\nTotal = 1,440 kg + 2,160 kg = 3,600 kg per workday.\n\nPercent from older cars = 1,440 kg / 3,600 kg × 100 = 40%.',
      },
      {
        label: '(e)',
        prompt: 'Explain how the NOₓ released by cars leads to the formation of ozone in the troposphere.',
        maxPoints: 1,
        rubric: [
          {
            points: 1,
            description:
              'Sunlight splits nitrogen dioxide (NO₂) into nitric oxide (NO) and a free oxygen atom; the oxygen atom combines with an oxygen molecule (O₂) to form ozone (O₃). (Volatile organic compounds react with the NO, so the ozone is not broken down again and builds up.)',
            keywords: ['sunlight', 'uv', 'ultraviolet', 'oxygen atom', 'free oxygen', 'o + o2', 'o + o₂', 'photochemical', 'volatile organic', 'voc'],
          },
        ],
        sampleAnswer:
          'In sunlight, nitrogen dioxide (NO₂) breaks apart into nitric oxide (NO) and a single oxygen atom. The oxygen atom joins an oxygen molecule (O₂) to form ozone (O₃). Volatile organic compounds in the air react with the NO, which keeps the NO from breaking the ozone down again, so ozone builds up near the ground.',
      },
      {
        label: '(f)',
        prompt: 'Explain how a thermal inversion over the city would make the smog worse.',
        maxPoints: 1,
        rubric: [
          {
            points: 1,
            description:
              'In a thermal inversion, a layer of warm air sits above cooler air at the surface; the cool air cannot rise through the warm layer, so pollutants are trapped near the ground and their concentration builds up.',
            keywords: ['trap', 'warm air above', 'warm layer', 'layer of warm air', 'warmer air above', 'cannot rise', 'can not rise', 'unable to rise', 'prevents the air', 'prevents pollutants', 'acts as a lid', 'like a lid', 'cannot disperse', 'can not disperse', 'builds up', 'build up'],
          },
        ],
        sampleAnswer:
          'Normally, warm air near the ground rises and carries pollutants up and away. In a thermal inversion, a layer of warm air sits above the cooler air at the surface and acts as a lid. The cool surface air cannot rise through it, so NOₓ, ozone, and other pollutants stay trapped near the ground and their concentrations build up.',
      },
    ],
  },
]

// ============================================================================
// Accessor functions
// ============================================================================

export const apAPESFRQs: APESFRQ[] = apesFRQs

export function getApAPESFRQs(): APESFRQ[] {
  return apesFRQs
}

export function getAPESFRQsByType(type: APESFRQType): APESFRQ[] {
  return apesFRQs.filter((q) => q.type === type)
}

/** One FRQ of each real type, in exam order (Q1, Q2, Q3): 30 points in 70 minutes. */
export function generateFullExamFRQs(): {
  questions: APESFRQ[]
  totalPoints: number
  totalMinutes: number
} {
  const questions = APES_FRQ_TYPES.map(({ type }) => shuffleArray(getAPESFRQsByType(type))[0])
  return {
    questions,
    totalPoints: questions.reduce((sum, q) => sum + q.totalPoints, 0),
    totalMinutes: 70,
  }
}
