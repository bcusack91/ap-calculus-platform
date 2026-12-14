/**
 * AP Human Geography Free-Response Questions
 * Built to the May 2027 exam: Section II is three FRQs in 75 minutes, 7 points each,
 * every question with seven one-point parts, A through G.
 *   Q1 no stimulus
 *   Q2 one stimulus (data, a map, or an image)
 *   Q3 two stimuli
 * Fourteen questions: five no-stimulus, five one-stimulus, and four two-stimuli, with two
 * questions for every unit. Parts use the exam's task verbs (identify,
 * define, describe, explain, compare, explain the degree to which, explain a limitation), and
 * every rubric line is worth one point, as on the official scoring guidelines. Maps, diagrams,
 * graphs, and images are described in text. Units follow the CED: 1 Thinking Geographically, 2 Population and
 * Migration, 3 Cultural Patterns and Processes, 4 Political Patterns and Processes,
 * 5 Agriculture and Rural Land-Use, 6 Cities and Urban Land-Use, 7 Industrial and Economic
 * Development.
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

export type HumanGeoFRQType = 'no-stimulus' | 'one-stimulus' | 'two-stimuli'

/** Exam order, labels, points, and suggested minutes for the three real FRQ types. */
export const HUMAN_GEO_FRQ_TYPES: { type: HumanGeoFRQType; label: string; short: string; points: number; minutes: number }[] = [
  { type: 'no-stimulus', label: 'No Stimulus', short: 'Q1', points: 7, minutes: 25 },
  { type: 'one-stimulus', label: 'One Stimulus', short: 'Q2', points: 7, minutes: 25 },
  { type: 'two-stimuli', label: 'Two Stimuli', short: 'Q3', points: 7, minutes: 25 },
]

export interface HumanGeoFRQ {
  id: string
  type: HumanGeoFRQType
  unit: number
  title: string
  prompt: string
  parts: FRQPart[]
  totalPoints: number
  timeRecommendation: string
  calculatorAllowed: boolean
  dataTableHtml?: string
}

/** Builds a one-point part (every Human Geography FRQ part is worth exactly one point). */
function part(
  label: string,
  prompt: string,
  description: string,
  keywords: string[],
  sampleAnswer: string
): FRQPart {
  return { label, prompt, maxPoints: 1, rubric: [{ points: 1, description, keywords }], sampleAnswer }
}

const humanGeoFRQs: HumanGeoFRQ[] = [
  // =========================================================================
  // Q1 No stimulus 1: the Green Revolution (Unit 5)
  // =========================================================================
  {
    id: 'hg-frq-q1-1',
    type: 'no-stimulus',
    unit: 5,
    title: 'No Stimulus: The Green Revolution',
    prompt:
      'Beginning in the 1940s in Mexico and spreading to South and Southeast Asia in the 1960s, the Green Revolution greatly increased grain yields in many developing countries. Answer parts A through G.',
    totalPoints: 7,
    timeRecommendation: '~25 minutes',
    calculatorAllowed: false,
    parts: [
      part(
        'A',
        'Define the Green Revolution.',
        'The rapid diffusion of new agricultural technology (high-yield seed varieties, synthetic fertilizers and pesticides, irrigation, mechanization) to developing countries from the mid-twentieth century, greatly increasing crop yields.',
        ['high-yield', 'high yield', 'hyv', 'new seed', 'new technolog', 'agricultural technolog', 'increase crop yields', 'increased crop yields', 'increase yields', 'increased yields', 'fertiliz', 'food production', 'increase production', 'increased production'],
        'The Green Revolution was the diffusion of new agricultural technology, especially high-yield varieties of wheat and rice together with synthetic fertilizer, pesticides, and irrigation, to developing countries from the 1940s through the 1970s, which greatly increased grain yields per hectare.'
      ),
      part(
        'B',
        'Describe ONE technology associated with the Green Revolution.',
        'A technology and what it does: high-yield (often dwarf) varieties of wheat and rice that produce more grain per plant; synthetic (chemical) fertilizers; pesticides and herbicides; expanded irrigation (tube wells); mechanization (tractors).',
        ['high-yield', 'high yield', 'hyv', 'dwarf', 'fertiliz', 'pesticide', 'herbicide', 'irrigation', 'tube well', 'tractor', 'mechaniz'],
        'High-yield varieties (HYVs) of wheat and rice were bred to produce more grain per plant and to have short, stiff stalks that do not fall over under a heavy head of grain, as long as they receive enough fertilizer and water.'
      ),
      part(
        'C',
        'Explain how the Green Revolution increased the food supply in South Asia.',
        'Explains the link: HYV seeds plus fertilizer and irrigation raised yields per hectare and allowed double-cropping, so countries such as India and Pakistan produced far more wheat and rice on the same land, reducing famine risk and dependence on food imports.',
        ['more grain per', 'yields per', 'yield per', 'higher yields', 'raised yields', 'increased yields', 'double crop', 'double-crop', 'two crops', 'same amount of land', 'same land', 'self-sufficien', 'less food import'],
        'High-yield wheat and rice, combined with fertilizer and irrigation, produced two to three times more grain per hectare than traditional varieties and matured faster, so farmers in Punjab could grow two crops a year on the same land. India went from relying on food imports in the mid-1960s to near self-sufficiency in grain.'
      ),
      part(
        'D',
        'Explain ONE negative environmental consequence of the Green Revolution.',
        'An environmental consequence with its mechanism: heavy irrigation depletes aquifers (water tables falling in Punjab) or causes soil salinization; fertilizer runoff causes eutrophication; pesticide use harms nontarget species; planting a few HYVs reduces crop genetic diversity (monoculture).',
        ['aquifer', 'groundwater', 'water table', 'salinization', 'salinisation', 'eutrophication', 'runoff', 'pesticide', 'monoculture', 'genetic diversity', 'biodiversity', 'soil degradation'],
        'Green Revolution crops need large amounts of irrigation water. In Punjab, farmers pump groundwater from tube wells faster than rain recharges it, so the water table has fallen sharply and wells must be dug ever deeper, threatening the region’s future water supply.'
      ),
      part(
        'E',
        'Explain ONE negative social or economic consequence of the Green Revolution for small-scale farmers.',
        'A consequence with its mechanism: HYVs require purchased seed, fertilizer, pesticides, and irrigation each season, so poor farmers who cannot afford the inputs fall behind or go into debt; larger farmers buy out smaller ones; mechanization reduces demand for farm labor, pushing rural-to-urban migration.',
        ['debt', 'afford', 'cost of', 'expensive', 'loan', 'buy seed', 'purchase seed', 'larger farmers', 'large farms', 'lose their land', 'consolidat', 'fewer jobs', 'unemploy', 'rural-to-urban', 'migrate to cities'],
        'HYV seeds must be bought every season and only reach high yields with purchased fertilizer, pesticide, and irrigation. Small farmers who borrowed to pay for these inputs often fell into debt when a harvest failed, and many sold their land to larger, wealthier farmers, widening rural inequality.'
      ),
      part(
        'F',
        'Explain the degree to which the Green Revolution supports OR challenges the population theory of Thomas Malthus.',
        'States a degree and explains it: it largely challenges Malthus, because technology made food supply grow faster than population (geometric population growth did not outrun food as he predicted); it partly supports neo-Malthusian concerns because the gains depend on finite water, soil, and fossil-fuel inputs and have slowed.',
        ['contradict', 'disprove', 'refute', 'proved malthus wrong', 'neo-malthus', 'neomalthus', 'faster than population', 'outpace', 'kept pace', 'keep up with', 'kept up with', 'prevented famine', 'avoided famine', 'finite', 'unsustainab'],
        'The Green Revolution largely challenges Malthus. Malthus argued that population grows geometrically while food supply grows only arithmetically, so famine would check population. Instead, new technology increased food production faster than population grew in Mexico, India, and much of Asia. It only partly refutes him, though: neo-Malthusians note that these gains depend on finite groundwater and fertile soil, so the theory still raises concerns for the future.'
      ),
      part(
        'G',
        'Explain ONE reason the Green Revolution had less success in sub-Saharan Africa than in Asia.',
        'A valid reason with explanation: research focused on wheat and rice, not African staples such as cassava, sorghum, millet, and yams; little irrigation infrastructure and mostly rain-fed farming; poor roads and markets raised the cost of fertilizer and seed; diverse soils and climates; limited government funding or credit for farmers.',
        ['cassava', 'sorghum', 'millet', 'yam', 'staple', 'rain-fed', 'rainfed', 'irrigation', 'infrastructure', 'roads', 'credit', 'cost of fertilizer'],
        'Green Revolution research concentrated on wheat and rice, but many farmers in sub-Saharan Africa grow other staples, such as cassava, sorghum, millet, and yams, that received far less breeding attention. Most African farms are also rain-fed rather than irrigated, so they could not provide the steady water the new varieties required.'
      ),
    ],
  },

  // =========================================================================
  // Q1 No stimulus 2: devolution (Unit 4)
  // =========================================================================
  {
    id: 'hg-frq-q1-2',
    type: 'no-stimulus',
    unit: 4,
    title: 'No Stimulus: Devolution and the State',
    prompt:
      'Many states face pressure from regions that want more power to govern themselves. Answer parts A through G.',
    totalPoints: 7,
    timeRecommendation: '~25 minutes',
    calculatorAllowed: false,
    parts: [
      part(
        'A',
        'Define devolution.',
        'The transfer of political power from the central (national) government to regional or local governments.',
        ['transfer', 'from the central', 'from a central', 'from the national', 'to regional', 'to local', 'to subnational', 'to a region', 'to the region'],
        'Devolution is the transfer of political power from a state’s central government to regional or local governments.'
      ),
      part(
        'B',
        'Describe ONE centrifugal force that can lead to demands for devolution.',
        'A force that divides a state, described: ethnic, linguistic, or religious differences concentrated in one region; economic inequality between regions; a history of separate rule; physical distance or barriers from the capital.',
        ['ethnic', 'linguistic', 'language', 'religio', 'economic inequality', 'uneven development', 'wealthier region', 'poorer region', 'history of', 'distance', 'isolat', 'separat'],
        'Ethnic and linguistic differences are a centrifugal force. When a distinct ethnic group that speaks its own language is concentrated in one region, such as Catalans in northeastern Spain, its members may feel a stronger tie to their region than to the state and demand self-government.'
      ),
      part(
        'C',
        'Explain how physical geography can contribute to devolutionary pressures.',
        'Physical features (oceans, mountains, deserts, great distance) separate a region from the capital, which limits interaction and the reach of the central government and helps a separate regional identity develop (e.g., Corsica, Sardinia, Hawaii, Kurdish mountains, Greenland).',
        ['island', 'mountain', 'ocean', 'distance', 'far from', 'isolat', 'separated by', 'remote'],
        'When a region is separated from the core by water or mountains, its people interact less with the rest of the state and the central government has a harder time integrating it. For example, Corsica is an island far from Paris, and its separate history and language have fed demands for autonomy.'
      ),
      part(
        'D',
        'Explain ONE way a state can respond to devolutionary pressures to keep the state together.',
        'A response with how it reduces pressure: grant autonomy or create a federal system with regional parliaments (UK’s Scottish Parliament, 1999; Spain’s autonomous communities); protect minority languages; invest in the region; or, in some states, repress the movement. Must explain why it eases the pressure.',
        ['autonom', 'federal', 'regional parliament', 'scottish parliament', 'regional government', 'self-government', 'official language', 'invest', 'repress', 'military'],
        'A state can grant regional autonomy. The United Kingdom created a Scottish Parliament in 1999 with power over education, health, and other matters, which gave Scots more control over their own affairs and reduced the appeal of full independence; in 2014 Scottish voters rejected independence.'
      ),
      part(
        'E',
        'Explain ONE way economic differences between regions can lead to devolution.',
        'A wealthier region resents subsidizing poorer regions through national taxes and seeks control of its own revenue (Catalonia in Spain, northern Italy, Flanders in Belgium); or a poorer, neglected region demands control over resources and investment.',
        ['wealthier', 'richer', 'tax', 'subsidiz', 'subsidis', 'revenue', 'neglect', 'poorer region', 'resources', 'oil'],
        'A wealthy region may resent that its taxes are used to support poorer parts of the state. Catalonia produces a large share of Spain’s economic output, and many Catalans argue they pay far more in taxes than they receive, which has fueled demands for fiscal control and independence.'
      ),
      part(
        'F',
        'Explain ONE way that membership in a supranational organization, such as the European Union, can encourage devolutionary movements within its member states.',
        'Because the EU provides a common market, free trade, a shared currency, and security, a small region can argue it would be economically viable as an independent state inside the EU; EU regional funding and recognition of regional languages also strengthen regional identity.',
        ['common market', 'single market', 'free trade', 'shared currency', 'eurozone', 'single currency', 'common currency', 'the euro ', 'the euro,', 'the euro.', 'eu member', 'join the eu', 'remain in the eu', 'schengen', 'eu funding', 'viable', 'survive', 'regional fund', 'no longer need', 'would still have access'],
        'The EU gives small regions access to a single market and a shared currency, so a region such as Catalonia or Scotland can argue that it would still have free trade with its neighbors and would not need the larger state to survive economically.'
      ),
      part(
        'G',
        'Explain the degree to which devolution leads to the breakup of states. Use an example in your response.',
        'States a degree (it can, but usually does not) and supports it with examples: devolution ended in the breakup of the Soviet Union (1991) and Yugoslavia (1991–1992) and the separation of South Sudan (2011), but more often states survive by granting autonomy, as in Spain, Belgium, and the UK (Scotland voted to stay in 2014).',
        ['soviet union', 'ussr', 'yugoslavia', 'south sudan', 'czechoslovakia', 'scotland', 'quebec', 'catalonia', 'belgium', 'flanders', 'basque'],
        'Devolution leads to breakup only to a limited degree. In some cases it has: the Soviet Union dissolved into 15 states in 1991, and Yugoslavia broke apart in the early 1990s. More often, granting autonomy holds a state together. Spain’s autonomous communities and the UK’s Scottish Parliament gave regions more power, and Scotland voted to remain in the UK in 2014.'
      ),
    ],
  },

  // =========================================================================
  // Q2 One stimulus 1: demographic data for a developing country (Unit 2)
  // =========================================================================
  {
    id: 'hg-frq-q2-1',
    type: 'one-stimulus',
    unit: 2,
    title: 'One Stimulus: Demographic Indicators for Country A',
    prompt:
      'The table shows demographic indicators for Country A, a low-income country, in a recent year. (The country is hypothetical; the values are typical of countries at a similar level of development.) Use the data to answer parts A through G.',
    dataTableHtml:
      '<table><tr><th>Indicator</th><th>Country A</th></tr><tr><td>Crude birth rate (per 1,000 people)</td><td>36</td></tr><tr><td>Crude death rate (per 1,000 people)</td><td>8</td></tr><tr><td>Total fertility rate (children per woman)</td><td>4.8</td></tr><tr><td>Infant mortality rate (per 1,000 live births)</td><td>48</td></tr><tr><td>Population under age 15</td><td>42%</td></tr><tr><td>Population age 65 and over</td><td>3%</td></tr><tr><td>Female literacy rate</td><td>52%</td></tr><tr><td>Urban population</td><td>38%</td></tr></table>',
    totalPoints: 7,
    timeRecommendation: '~25 minutes',
    calculatorAllowed: false,
    parts: [
      part(
        'A',
        'Using the data, identify the stage of the demographic transition model that best describes Country A.',
        'Stage 2: a high crude birth rate (36) with a much lower crude death rate (8), giving rapid natural increase.',
        ['stage 2', 'stage two', 'second stage', 'stage ii'],
        'Country A is in Stage 2 of the demographic transition model. Its crude birth rate is still high (36 per 1,000) while its crude death rate has already fallen to 8 per 1,000, so the population grows rapidly.'
      ),
      part(
        'B',
        'Using the data, identify Country A’s rate of natural increase as a percentage.',
        'RNI = (36 − 8) / 10 = 2.8%.',
        ['2.8%', '2.8 %', '2.8 percent', '2.8', '28 per 1,000', '28 per 1000', '28 per thousand'],
        'Rate of natural increase = (CBR − CDR) / 10 = (36 − 8) / 10 = 2.8% per year.'
      ),
      part(
        'C',
        'Using the data, explain the relationship between Country A’s female literacy rate and its total fertility rate.',
        'Low female literacy (52%) is associated with a high TFR (4.8): women with less education tend to marry and begin childbearing earlier, have less access to and knowledge of contraception, and have fewer paid work opportunities, so they have more children.',
        ['marry earlier', 'marry younger', 'marry at a younger', 'earlier marriage', 'contracepti', 'family planning', 'birth control', 'fewer job', 'fewer opportunities', 'work outside the home', 'inverse', 'negative relationship', 'less educat', 'more educat'],
        'Only 52% of women in Country A can read, and the TFR is a high 4.8. Women with little schooling tend to marry and start having children at a younger age, know less about family planning, and have fewer opportunities for paid work outside the home, so they have more children. Raising female literacy is closely linked to lower fertility.'
      ),
      part(
        'D',
        'Describe the shape of the population pyramid for Country A, using the data.',
        'A wide base that narrows quickly toward a small top (a triangle or pyramid shape), because 42% of the population is under 15 and only 3% is 65 or older.',
        ['wide base', 'broad base', 'wide at the bottom', 'wider at the bottom', 'triangle', 'triangular', 'narrow top', 'narrow at the top', 'expansive', 'wide at the base', 'large base', 'wider base', 'bottom-heavy', 'bottom heavy', 'narrows'],
        'Country A’s pyramid has a very wide base that narrows quickly to a small top, a triangle shape. The wide base reflects the 42% of people under 15, and the narrow top reflects the 3% who are 65 or older.'
      ),
      part(
        'E',
        'Explain ONE challenge that the age structure shown in the data creates for Country A’s government.',
        'A high youth dependency ratio: the government must fund schools, health care, and vaccinations for a large child population and later create enough jobs and housing as they reach working age, with a relatively small working-age tax base.',
        ['dependency', 'school', 'education', 'jobs', 'employment', 'unemploy', 'health care', 'healthcare', 'housing', 'tax base', 'youth bulge'],
        'With 42% of the population under 15, Country A has a high youth dependency ratio. The government must build and staff enough schools and clinics for a huge number of children while the working-age population that pays taxes is comparatively small, and in ten years it must create jobs for a large wave of young workers.'
      ),
      part(
        'F',
        'Explain ONE policy Country A’s government could adopt to lower its total fertility rate.',
        'A policy with its mechanism: expand schooling for girls and adult literacy for women; provide affordable family planning and contraception; improve maternal and child health so fewer births are needed to reach a desired family size; raise the minimum marriage age; antinatalist incentives.',
        ['educat', 'school', 'literacy', 'family planning', 'contracepti', 'birth control', 'marriage age', 'age of marriage', 'antinatalist', 'infant mortality', 'health care'],
        'Country A could expand education for girls. Girls who stay in school longer marry later, are more likely to work outside the home, and learn about family planning, so they tend to have fewer children, which lowers the TFR over time.'
      ),
      part(
        'G',
        'Explain ONE limitation of using the demographic transition model to predict Country A’s future population change.',
        'The DTM is based on the historical experience of Europe and North America and assumes every country follows the same path; it does not account for migration, government policy (pronatalist or antinatalist), cultural or religious factors, or diseases such as HIV/AIDS, and it gives no timeline for moving between stages.',
        ['europe', 'western', 'eurocentric', 'migration', 'government polic', 'culture', 'cultural', 'religio', 'disease', 'hiv', 'pandemic', 'timeline', 'how long', 'time frame', 'timeframe'],
        'The demographic transition model is based on the history of Europe and North America, where birth rates fell as industrialization progressed. It assumes Country A will follow the same path, but it does not account for cultural or religious values, government policies, migration, or disease, and it gives no timeline, so it cannot say when or whether Country A will move to Stage 3.'
      ),
    ],
  },

  // =========================================================================
  // Q2 One stimulus 2: maquiladoras along the U.S.-Mexico border (Unit 7)
  // =========================================================================
  {
    id: 'hg-frq-q2-2',
    type: 'one-stimulus',
    unit: 7,
    title: 'One Stimulus: Maquiladoras on the U.S.–Mexico Border',
    prompt:
      '**Stimulus (map, described).** A map of Mexico shows the locations of maquiladoras, foreign-owned factories that import parts duty-free, assemble them, and export the finished goods, around the year 2000. Most of the plants form a narrow band of clusters along the U.S.–Mexico border, in cities such as Tijuana, Mexicali, Nogales, Ciudad Juárez, Nuevo Laredo, Reynosa, and Matamoros, each located across the border from a U.S. city. Smaller clusters appear in interior industrial cities such as Monterrey and Guadalajara. Very few plants appear in southern Mexico.\n\n' +
      'Use the map description to answer parts A through G.',
    totalPoints: 7,
    timeRecommendation: '~25 minutes',
    calculatorAllowed: false,
    parts: [
      part(
        'A',
        'Identify the type of economic development zone that maquiladoras represent.',
        'Export processing zone (EPZ), a zone with special tax and tariff rules designed to attract foreign manufacturing for export; a free-trade zone or special economic zone is also accepted.',
        ['export processing zone', 'export-processing zone', 'epz', 'free trade zone', 'free-trade zone', 'special economic zone', 'sez'],
        'Maquiladoras are a type of export processing zone (EPZ): an area where a government offers reduced tariffs and taxes to attract foreign companies that manufacture goods for export.'
      ),
      part(
        'B',
        'Describe the spatial pattern of maquiladoras shown on the map.',
        'Clustered along the U.S.–Mexico border in border cities paired with U.S. cities, with smaller clusters in a few interior industrial cities and very few in the south.',
        ['along the border', 'near the border', 'close to the border', 'clustered', 'concentrated', 'border cities', 'northern mexico', 'north of mexico', 'mexico border', 'u.s. border', 'us border', 'northern border', 'border region', 'border area'],
        'Maquiladoras are clustered in a narrow band along the U.S.–Mexico border, in border cities such as Tijuana and Ciudad Juárez that face U.S. cities. A few smaller clusters lie in interior industrial cities such as Monterrey, and almost none are in southern Mexico.'
      ),
      part(
        'C',
        'Explain ONE reason companies locate maquiladoras in the pattern shown on the map.',
        'Least-cost location: the border sites are close to the U.S. market and to U.S. suppliers, which minimizes transportation costs and time while using lower-wage Mexican labor; border crossings and highways speed shipping (just-in-time delivery).',
        ['transportation cost', 'transport cost', 'shipping cost', 'close to the united states', 'close to the u.s', 'near the united states', 'near the u.s', 'proximity', 'least cost', 'least-cost', 'just-in-time', 'just in time', 'weber', 'close to the us', 'near the us', 'u.s. market', 'us market', 'american market', 'american consumers', 'transportation'],
        'Companies locate at the border to minimize transportation costs. Parts can be trucked in from U.S. suppliers and finished goods trucked back to U.S. consumers within hours, while the plant still uses lower-wage Mexican labor. This is a least-cost location, as Weber’s model predicts.'
      ),
      part(
        'D',
        'Explain how maquiladoras illustrate the new international division of labor.',
        'Corporations based in core countries keep high-skill, high-wage work (design, research, management) at home and move routine, labor-intensive assembly to lower-wage semi-periphery or periphery countries such as Mexico.',
        ['labor-intensive', 'labor intensive', 'low-wage', 'low wage', 'lower wage', 'cheaper labor', 'cheap labor', 'assembly', 'core countr', 'semi-periphery', 'semiperiphery', 'periphery'],
        'In the new international division of labor, companies from core countries such as the United States keep research, design, and management jobs at home and move labor-intensive assembly to semi-periphery countries with lower wages. A maquiladora in Ciudad Juárez assembling televisions for a U.S. or Asian corporation is this kind of assembly work.'
      ),
      part(
        'E',
        'Explain ONE positive economic effect of maquiladoras on Mexico.',
        'Jobs and wages for many Mexican workers; foreign direct investment; foreign currency from exports; a multiplier effect that supports local businesses; transfer of skills and technology.',
        ['jobs', 'employment', 'foreign direct investment', 'fdi', 'investment', 'multiplier', 'export earnings', 'foreign currency', 'skills', 'technology transfer'],
        'Maquiladoras employ more than a million Mexican workers, and those wages are spent at local stores, restaurants, and services, a multiplier effect that adds more jobs in border cities.'
      ),
      part(
        'F',
        'Explain ONE negative effect of maquiladoras on Mexican border cities or workers.',
        'Low wages and poor or unsafe working conditions; weak environmental enforcement leading to air and water pollution; rapid migration to border cities outpacing housing and services, creating informal settlements; vulnerability when plants relocate to lower-wage countries.',
        ['low wage', 'low pay', 'poor working conditions', 'unsafe', 'exploit', 'pollut', 'toxic', 'informal settlement', 'squatter', 'colonias', 'housing shortage', 'relocate', 'move to china', 'moved to china', 'move to asia'],
        'Maquiladora jobs draw migrants from across Mexico to border cities faster than the cities can build housing, water lines, and sewers, so many workers live in informal settlements (colonias) without basic services.'
      ),
      part(
        'G',
        'Explain the degree to which free-trade agreements such as NAFTA (1994) and its replacement, the USMCA (2020), influenced the growth of maquiladoras.',
        'States a degree and explains it: to a large degree, because removing tariffs among the U.S., Mexico, and Canada made Mexican assembly for the U.S. market cheaper and more secure, and the number of maquiladoras and their employment grew rapidly after 1994; but the program began earlier (1965) and growth also depended on wages, the peso, and competition from China.',
        ['tariff', 'trade barrier', '1965', 'border industrialization', 'grew rapidly', 'grew quickly', 'increased rapidly', 'large degree', 'great degree', 'significant degree'],
        'NAFTA influenced maquiladora growth to a large degree. By removing most tariffs among the United States, Mexico, and Canada starting in 1994, it made assembling goods in Mexico for sale in the U.S. cheaper and more predictable, and maquiladora employment grew rapidly through the late 1990s. It was not the only cause, though: the program began in 1965, and growth later slowed when companies moved assembly to lower-wage China.'
      ),
    ],
  },

  // =========================================================================
  // Q3 Two stimuli 1: urbanization data and an informal settlement (Unit 6)
  // =========================================================================
  {
    id: 'hg-frq-q3-1',
    type: 'two-stimuli',
    unit: 6,
    title: 'Two Stimuli: Urbanization and Informal Settlements',
    prompt:
      '**Stimulus 1 (data).** The table shows the percentage of each region’s population living in urban areas in 1970 and 2020. Data are rounded from the United Nations, *World Urbanization Prospects: The 2018 Revision*.\n\n' +
      '**Stimulus 2 (image, described).** A photograph from São Paulo, Brazil, shows a dense neighborhood of self-built brick and concrete homes, many with unfinished upper floors, packed closely together with narrow lanes. Directly beside it, separated by a wall, stands a high-rise luxury apartment tower with a private swimming pool on each balcony.\n\n' +
      'Use both stimuli to answer parts A through G.',
    dataTableHtml:
      '<table><tr><th>Region</th><th>Urban population, 1970 (%)</th><th>Urban population, 2020 (%)</th></tr><tr><td>Northern America</td><td>74</td><td>83</td></tr><tr><td>Europe</td><td>63</td><td>75</td></tr><tr><td>Latin America and the Caribbean</td><td>57</td><td>81</td></tr><tr><td>Asia</td><td>24</td><td>51</td></tr><tr><td>Africa</td><td>23</td><td>43</td></tr><tr><td>World</td><td>37</td><td>56</td></tr></table>',
    totalPoints: 7,
    timeRecommendation: '~25 minutes',
    calculatorAllowed: false,
    parts: [
      part(
        'A',
        'Using Stimulus 1, identify the region with the greatest increase in the percentage of its population living in urban areas from 1970 to 2020.',
        'Asia, an increase of 27 percentage points (24% to 51%).',
        ['asia'],
        'Asia had the greatest increase: from 24% urban in 1970 to 51% in 2020, a rise of 27 percentage points.'
      ),
      part(
        'B',
        'Using Stimulus 1, compare the urbanization of more-developed regions (Northern America and Europe) with that of less-developed regions (Asia and Africa) from 1970 to 2020.',
        'More-developed regions were already mostly urban in 1970 and urbanized slowly (9 to 12 points); Asia and Africa started much less urban but urbanized faster (about 20 to 27 points), though they remain less urban.',
        ['already', 'faster', 'more rapidly', 'more quickly', 'slower', 'more slowly', 'started lower', 'started higher', 'less urban', 'more urban'],
        'Northern America and Europe were already mostly urban in 1970 (74% and 63%) and gained only 9 to 12 percentage points by 2020. Asia started at only 24% urban and Africa at 23%, but both urbanized much faster, gaining 27 and 20 points, although both are still less urban than the more-developed regions.'
      ),
      part(
        'C',
        'Explain ONE push or pull factor that accounts for the rapid urbanization of Asia or Africa shown in Stimulus 1.',
        'A push factor (rural poverty, mechanization of agriculture reducing farm jobs, land shortage from population growth, drought or conflict) or a pull factor (jobs in manufacturing and services, higher wages, schools and health care in cities), with how it moves people from rural to urban areas.',
        ['jobs', 'employment', 'wages', 'factory', 'factories', 'manufactur', 'mechaniz', 'rural poverty', 'land shortage', 'drought', 'conflict', 'education', 'schools', 'health care', 'services'],
        'Pull factor: manufacturing jobs. As factories expanded in Chinese and Southeast Asian cities, they offered steady wages far higher than farm incomes, drawing hundreds of millions of rural migrants to cities.'
      ),
      part(
        'D',
        'Using Stimulus 2, identify the type of neighborhood shown beside the apartment tower.',
        'An informal (squatter) settlement, called a favela in Brazil (also slum, shantytown).',
        ['informal settlement', 'squatter', 'favela', 'slum', 'shantytown', 'shanty town'],
        'The neighborhood is an informal settlement (in Brazil, a favela): housing built by residents themselves, often without legal title to the land or formal city services.'
      ),
      part(
        'E',
        'Explain ONE reason settlements like the one in Stimulus 2 develop in rapidly growing cities such as those in Stimulus 1.',
        'Rural-to-urban migration adds people faster than the formal housing market and city infrastructure can grow, and migrants cannot afford formal housing, so they build their own homes on unclaimed or undesirable land.',
        ['afford', 'housing shortage', 'not enough housing', 'lack of affordable', 'faster than', 'rural-to-urban', 'rural to urban', 'migrants', 'build their own', 'unclaimed land', 'cheap'],
        'Cities like São Paulo grew faster than governments and developers could build affordable housing. Rural migrants who could not afford formal apartments built their own homes on vacant or undesirable land, creating informal settlements.'
      ),
      part(
        'F',
        'Explain ONE challenge that informal settlements create for urban sustainability.',
        'Lack of piped water, sewers, and garbage collection pollutes water and spreads disease; homes on steep slopes or floodplains face landslides and floods; no legal title discourages investment; residents lack services; cities lose tax revenue.',
        ['sewer', 'sanitation', 'clean water', 'piped water', 'garbage', 'waste', 'disease', 'landslide', 'flood', 'title', 'tax', 'electricity', 'infrastructure', 'pollut'],
        'Many informal settlements lack sewers, piped water, and garbage collection. Untreated waste flows into streams and open channels, polluting the water supply and spreading disease, a problem that is hard to fix because the streets were never planned for pipes.'
      ),
      part(
        'G',
        'Explain the degree to which upgrading programs, which add roads, water, sewers, and other services to existing informal settlements, address the challenges of these settlements.',
        'States a degree and explains it: to a moderate or large degree, upgrading brings water, sanitation, transport, and legal title to residents without displacing them (e.g., Rio de Janeiro’s Favela-Bairro program, Medellín’s cable cars); but it is limited because it is costly, does not address the poverty, inequality, and housing shortage that cause new settlements, and can raise rents and displace residents.',
        ['favela-bairro', 'favela bairro', 'medell', 'cable car', 'title', 'without displacing', 'without relocating', 'stay in their', 'root cause', 'does not fix poverty', 'expensive', 'costly', 'displace', 'gentrif', 'limited degree', 'moderate degree', 'large degree', 'great degree'],
        'Upgrading addresses these challenges to a moderate degree. Programs such as Rio de Janeiro’s Favela-Bairro brought paved streets, water, and sewers to existing favelas, improving health and safety while letting residents keep their homes and social networks. However, upgrading is expensive and does not fix the low wages, inequality, and housing shortage that create informal settlements in the first place, so new ones keep forming.'
      ),
    ],
  },

  // =========================================================================
  // Q3 Two stimuli 2: French in Canada (Units 3 and 4)
  // =========================================================================
  {
    id: 'hg-frq-q3-2',
    type: 'two-stimuli',
    unit: 3,
    title: 'Two Stimuli: The French Language in Canada',
    prompt:
      '**Stimulus 1 (map, described).** A choropleth map of Canada shows the approximate percentage of each province’s and territory’s population whose mother tongue (first language learned) is French, based on a recent Canadian census. Quebec is shaded darkest (more than 70%). New Brunswick, which borders Quebec to the southeast, is the next darkest (about 30%). Every other province and territory is shaded lightest (under 5%).\n\n' +
      '**Stimulus 2 (image, described).** A photograph shows a red octagonal stop sign on a street in Quebec City. The sign reads “ARRÊT” and has no English word on it.\n\n' +
      'Use both stimuli to answer parts A through G.',
    totalPoints: 7,
    timeRecommendation: '~25 minutes',
    calculatorAllowed: false,
    parts: [
      part(
        'A',
        'Using Stimulus 1, describe the spatial pattern of French mother-tongue speakers in Canada.',
        'French speakers are concentrated in Quebec and neighboring New Brunswick (in the east, along the St. Lawrence), and form only small minorities everywhere else.',
        ['concentrated in quebec', 'clustered in quebec', 'mostly in quebec', 'majority in quebec', 'quebec and new brunswick', 'in the east', 'eastern canada', 'small minorit', 'few french speakers'],
        'French mother-tongue speakers are concentrated in Quebec, where they are a large majority, and in neighboring New Brunswick in eastern Canada. In every other province and territory they are a small minority of under 5%.'
      ),
      part(
        'B',
        'Explain the historical process that produced the pattern shown in Stimulus 1.',
        'French colonization: France settled New France along the St. Lawrence River (Quebec City, 1608) and Acadia in the Maritimes, so French spread by relocation diffusion; after Britain took Acadia (1713) and the rest of New France (1763), English-speaking settlers dominated the rest of Canada while French persisted in its original core.',
        ['colon', 'new france', 'french settlers', 'settled by the french', 'france settled', 'acadia', 'relocation diffusion', 'st. lawrence', 'saint lawrence', '1763', '1608'],
        'France colonized New France along the St. Lawrence River, founding Quebec City in 1608, and settled Acadia in the Maritimes. French settlers carried their language there by relocation diffusion. After Britain took Acadia (1713) and the rest of New France (1763), most later settlers in the rest of Canada spoke English, so French remained concentrated in its original colonial core.'
      ),
      part(
        'C',
        'Using Stimulus 2, explain how the sign is an example of the cultural landscape.',
        'The cultural landscape is the visible human imprint on the land; the French-only sign shows how the dominant language and the province’s language laws are expressed in public space, marking the area as francophone.',
        ['cultural landscape', 'visible', 'imprint', 'human modification', 'built environment', 'public space', 'marks the', 'marking', 'identity'],
        'The cultural landscape is the visible imprint that a culture leaves on a place. A French-only stop sign shows that French is the dominant public language in Quebec and that the province’s language laws shape what people see on the street, marking the landscape as francophone.'
      ),
      part(
        'D',
        'Explain why the provincial government of Quebec passed language laws, such as the Charter of the French Language (Bill 101, 1977), that produced landscapes like Stimulus 2.',
        'To preserve French culture and identity against assimilation into the English-speaking majority of Canada and North America: the charter confirmed French as the sole official language of Quebec and required French in government, business, signs, and schooling.',
        ['preserve', 'protect', 'assimilat', 'english-speaking majority', 'surrounded by english', 'dominance of english', 'identity', 'survival'],
        'Quebec’s francophones are a small minority in an English-speaking North America. To protect French from assimilation, the Charter of the French Language confirmed French as the sole official language of Quebec and required it in government, business, public signs, and most schooling.'
      ),
      part(
        'E',
        'Explain ONE way globalization threatens minority languages such as French in North America.',
        'English is the global lingua franca of business, science, the internet, and entertainment, so speakers of minority languages face pressure to use English for jobs and media; over generations children may shift to English (language extinction or assimilation).',
        ['lingua franca', 'english dominates', 'dominance of english', 'internet', 'media', 'movies', 'music', 'social media', 'business', 'assimilat', 'shift to english', 'extinct'],
        'English is the lingua franca of global business and the internet. Young Quebecers consume English music, streaming, and social media, and many jobs reward English, so there is steady pressure to use English instead of French in daily life.'
      ),
      part(
        'F',
        'Explain the degree to which language differences have acted as a centrifugal force in Canada.',
        'States a degree and explains it: to a significant degree, because language-based Quebec nationalism produced independence referendums in 1980 and 1995 (the 1995 “No” side won with about 50.6%); but limited, because both failed and federal bilingualism (Official Languages Act, 1969) and provincial autonomy have kept Quebec in Canada.',
        ['referendum', '1980', '1995', 'sovereignty', 'separatis', 'independence', 'parti québécois', 'parti quebecois', 'bloc', 'secession', 'secede', 'sovereign', 'nationalis', 'bilingual'],
        'Language has been a strong centrifugal force, but not one that broke the state. French-speaking nationalism led Quebec to hold independence referendums in 1980 and 1995, and the 1995 vote failed by roughly one percentage point. Both failed, however, and Canada has accommodated Quebec through official bilingualism and wide provincial powers, so the country remains united.'
      ),
      part(
        'G',
        'Explain ONE limitation of Stimulus 1 for understanding where French is used in Canada.',
        'Scale and measure limits: provincial averages hide local concentrations (francophone communities in northern and eastern Ontario, Manitoba’s St. Boniface, Acadian areas); mother tongue does not show bilingual speakers or the language used at home or at work; it shows no change over time.',
        ['scale', 'provincial level', 'province level', 'whole province', 'hides', 'local', 'within provinces', 'ontario', 'bilingual', 'second language', 'spoken at home', 'at work', 'over time', 'mother tongue only'],
        'Stimulus 1 is mapped at the provincial scale, which hides local patterns. Ontario appears to have almost no French speakers, but there are sizable francophone communities in eastern and northern Ontario. It also counts only mother tongue, so it misses the many Canadians who speak French as a second language.'
      ),
    ],
  },

  // =========================================================================
  // Q1 No stimulus 3: geospatial technologies and geographic data (Unit 1)
  // =========================================================================
  {
    id: 'hg-frq-q1-3',
    type: 'no-stimulus',
    unit: 1,
    title: 'No Stimulus: Geospatial Technologies and Geographic Data',
    prompt:
      'Geographers, governments, and businesses collect geographic data in many ways and use geospatial technologies to analyze it. Answer parts A through G.',
    totalPoints: 7,
    timeRecommendation: '~25 minutes',
    calculatorAllowed: false,
    parts: [
      part(
        'A',
        'Define remote sensing.',
        'The collection of information about Earth’s surface from a distance, without physical contact, using sensors on satellites or aircraft (including drones).',
        ['satellite', 'aircraft', 'airplane', 'plane', 'drone', 'aerial', 'from a distance', 'from above', 'without physical contact', 'without direct contact', 'from space'],
        'Remote sensing is the collection of information about Earth’s surface from a distance, using sensors carried on satellites or aircraft, without making physical contact with the place being studied.'
      ),
      part(
        'B',
        'Describe how a geographic information system (GIS) organizes geographic data.',
        'A GIS is a computer system that stores geographic data tied to locations and organizes it in separate layers (for example roads, land use, population) that can be stacked, compared, and mapped together.',
        ['layer', 'overlay', 'stack', 'computer system', 'software', 'stores', 'tied to location', 'linked to location', 'georeferenc', 'coordinates'],
        'A GIS is a computer system that stores data linked to locations on Earth. It organizes the data in layers, such as one layer for roads, one for rivers, and one for population density, and the layers can be stacked on top of one another so that the user can see and analyze how the patterns relate.'
      ),
      part(
        'C',
        'Explain ONE way a local government could use a GIS to prepare for a natural hazard such as a flood.',
        'A use with its reasoning: overlaying a floodplain or elevation layer with layers of homes, roads, hospitals, or population shows which people and buildings are at risk, so the government can plan evacuation routes, place shelters, restrict building, or direct emergency crews.',
        ['overlay', 'layer', 'floodplain', 'flood zone', 'elevation', 'evacuat', 'at risk', 'shelter', 'zoning', 'emergency', 'which homes', 'which neighborhoods', 'vulnerable'],
        'A local government could overlay a layer showing the floodplain on layers showing homes, roads, and hospitals. The combined map shows exactly which neighborhoods and roads would be under water, so officials can plan evacuation routes that stay dry, decide where to open shelters, and limit new building in the areas at greatest risk.'
      ),
      part(
        'D',
        'Explain ONE way a retail company could use geospatial data to decide where to open a new store.',
        'A use with its reasoning: mapping population density, household income, age, traffic counts, or the locations of competitors and existing stores lets the company find a site with enough nearby customers (a large enough market) and little competition, which raises expected sales.',
        ['population density', 'income', 'customers', 'competitor', 'competition', 'traffic', 'market area', 'demographic', 'census', 'existing stores', 'threshold', 'purchasing power'],
        'A retail company could map census data on population density and household income together with the locations of competing stores. Areas that have many households in the company’s target income group but no competitor nearby stand out on the map, and a store placed there is more likely to attract enough customers to be profitable.'
      ),
      part(
        'E',
        'Compare quantitative data, such as a census, with qualitative data, such as interviews, as sources of geographic information.',
        'A comparison that addresses both: quantitative data are numerical counts or measurements that can be mapped and compared statistically across many places, while qualitative data are descriptive (words, observations, opinions) and explain people’s experiences, perceptions, and reasons in depth but usually for fewer people or places and are harder to compare. A similarity (both describe places and can be collected in the field) also earns the point.',
        ['numerical', 'numbers', 'statistic', 'counts', 'measur', 'descriptive', 'opinions', 'perception', 'experiences', 'in depth', 'in-depth', 'why people', 'reasons', 'whereas', 'while', 'both'],
        'Census data are quantitative: they are numbers, such as how many people live in each area and their ages, so they can be mapped and compared across an entire country. Interviews are qualitative: they are descriptive and record what people think and feel in their own words. A census can show that a neighborhood is losing population, while interviews can reveal why residents are leaving, though only for the small number of people interviewed.'
      ),
      part(
        'F',
        'Explain ONE limitation of using census data to understand a community.',
        'A limitation with its reasoning: a census is taken only periodically (often every ten years), so the data become outdated in fast-changing places; some groups (homeless people, undocumented migrants, renters, remote communities) are undercounted; data are reported for areas, which hides variation within them; fixed categories do not capture motives or attitudes.',
        ['every ten years', 'every 10 years', 'decade', 'outdated', 'out of date', 'undercount', 'not counted', 'missed', 'homeless', 'undocumented', 'averages', 'hides', 'aggregat', 'categories', 'does not explain why', 'inaccurate'],
        'A census is usually taken only once every ten years. In a community that is changing quickly, for example one receiving many new migrants, the numbers can be badly out of date within a few years, so planners who rely on them may build too few schools or clinics.'
      ),
      part(
        'G',
        'Explain ONE concern that the collection of location data from personal devices such as smartphones raises for individuals.',
        'A concern with its reasoning: privacy, because GPS-enabled phones and apps record where a person lives, works, worships, and travels, and that record can be sold to advertisers, obtained by governments for surveillance, or stolen, often without the person’s knowledge or consent.',
        ['privacy', 'private', 'surveillance', 'track', 'consent', 'sold', 'sell', 'advertis', 'without their knowledge', 'without knowing', 'hack', 'stolen', 'government monitoring'],
        'The main concern is privacy. A smartphone with GPS records where its owner lives, works, shops, and travels. Apps can collect this record and sell it to advertisers or share it with governments, often without the person clearly agreeing, so individuals can be tracked and profiled in ways they never intended.'
      ),
    ],
  },

  // =========================================================================
  // Q1 No stimulus 4: international migration (Unit 2)
  // =========================================================================
  {
    id: 'hg-frq-q1-4',
    type: 'no-stimulus',
    unit: 2,
    title: 'No Stimulus: International Migration and Its Effects',
    prompt:
      'International migration changes both the countries that migrants leave and the countries that receive them. Answer parts A through G.',
    totalPoints: 7,
    timeRecommendation: '~25 minutes',
    calculatorAllowed: false,
    parts: [
      part(
        'A',
        'Define refugee.',
        'A person who has been forced to leave their home country, crossing an international border, because of war, violence, or persecution (or a well-founded fear of it), and who cannot safely return.',
        ['forced', 'flee', 'fled', 'persecution', 'war', 'conflict', 'violence', 'international border', 'another country', 'cannot return', 'unable to return', 'home country'],
        'A refugee is a person who has been forced to flee their home country and cross an international border because of war, violence, or persecution, and who cannot safely return home.'
      ),
      part(
        'B',
        'Describe ONE difference between a refugee and an internally displaced person.',
        'An internally displaced person has been forced from home but remains inside their own country, while a refugee has crossed an international border into another country (and so can be protected under international refugee law).',
        ['within their own country', 'within their country', 'inside their own country', 'inside their country', 'same country', 'has not crossed', 'have not crossed', 'did not cross', 'does not cross', 'without crossing', 'remains in', 'stays in', 'international border', 'internally'],
        'Both have been forced from their homes, but an internally displaced person has moved to another part of their own country and has not crossed an international border, while a refugee has crossed a border into a different country.'
      ),
      part(
        'C',
        'Explain ONE economic pull factor that attracts voluntary migrants to more-developed countries.',
        'An economic pull factor with its reasoning: more jobs, higher wages, or labor shortages in the destination (for example in agriculture, construction, health care, or technology) let migrants earn far more than at home, which draws them to move.',
        ['higher wages', 'higher pay', 'better pay', 'better wages', 'jobs', 'employment', 'job opportunit', 'labor shortage', 'labour shortage', 'demand for workers', 'demand for labor', 'higher income', 'earn more'],
        'Higher wages are an economic pull factor. A worker can often earn several times more for the same job in a more-developed country than at home, and employers there may face labor shortages in fields such as construction, farming, and health care, so the chance of steady, better-paid work attracts migrants.'
      ),
      part(
        'D',
        'Explain how an intervening obstacle can affect a migrant’s journey.',
        'An intervening obstacle is a physical, political, or economic barrier between origin and destination (a sea, desert, or mountain range; a guarded border, wall, or visa requirement; the cost of travel) that makes migration harder, so it can stop the migrant, delay or reroute the journey, or cause the migrant to settle somewhere short of the intended destination.',
        ['barrier', 'ocean', 'sea', 'desert', 'mountain', 'border', 'wall', 'visa', 'immigration law', 'quota', 'cost', 'prevent', 'stop', 'delay', 'settle somewhere else', 'different destination', 'turn back', 'reroute'],
        'An intervening obstacle is a barrier that lies between a migrant’s origin and intended destination. For example, a migrant from West Africa who hopes to reach Europe must cross the Sahara and the Mediterranean Sea and then pass strict border controls. These obstacles make the trip costly and dangerous, so many migrants are delayed, turn back, or end up settling in a country along the route instead.'
      ),
      part(
        'E',
        'Explain ONE positive economic effect of emigration on migrants’ countries of origin.',
        'A positive effect with its reasoning: remittances (money sent home by migrants) raise household incomes and pay for food, schooling, housing, and small businesses and bring in foreign currency; or emigration lowers unemployment and pressure on jobs and resources; or returning migrants bring back skills and savings.',
        ['remittance', 'send money', 'sends money', 'sent home', 'money home', 'money back', 'foreign currency', 'less unemployment', 'lower unemployment', 'reduces unemployment', 'skills', 'savings', 'return migra'],
        'Migrants send remittances, which are money sent back to family in the home country. Remittances raise household incomes, pay for school fees, better housing, and new small businesses, and are spent in local shops. In countries such as El Salvador and Nepal they equal about one-quarter of the national economy.'
      ),
      part(
        'F',
        'Explain ONE negative effect of emigration on migrants’ countries of origin.',
        'A negative effect with its reasoning: brain drain, the loss of educated and skilled workers (doctors, nurses, engineers) trained at the origin country’s expense, weakens services and slows development; or the loss of young working-age adults leaves an older, dependent population and labor shortages; or families are separated.',
        ['brain drain', 'skilled workers', 'educated', 'doctors', 'nurses', 'engineers', 'working-age', 'working age', 'young adults', 'young people leave', 'labor shortage', 'labour shortage', 'dependency', 'families are separated', 'separated famil'],
        'Emigration can cause brain drain, the loss of highly educated and skilled workers. When doctors and nurses trained in a lower-income country leave for better pay abroad, the home country loses the money it spent on their education and is left with too few health workers, which weakens its health care system and slows development.'
      ),
      part(
        'G',
        'Explain the degree to which immigration can address the challenges of an aging population in a destination country.',
        'States a degree and explains it: to a moderate or large degree, because most immigrants are young working-age adults who fill labor shortages, pay taxes that support pensions and health care, lower the elderly dependency ratio, and may have children; but limited, because immigrants also age, very large and continuing flows would be needed to stop aging, and public or political opposition and restrictive laws limit immigration.',
        ['working-age', 'working age', 'young workers', 'labor shortage', 'labour shortage', 'pay taxes', 'tax base', 'pension', 'dependency ratio', 'immigrants also age', 'migrants also age', 'grow old', 'opposition', 'limited degree', 'moderate degree', 'large degree', 'some degree', 'partly', 'partially'],
        'Immigration addresses the challenges of aging to a moderate degree. Most immigrants are young adults of working age, so they fill jobs that a shrinking workforce cannot, pay taxes that help fund pensions and health care for retirees, and lower the elderly dependency ratio. However, it is only a partial solution. Immigrants grow old too, so a country would need large flows every year to keep its age structure from aging, and public opposition often leads governments to limit how many people may enter.'
      ),
    ],
  },

  // =========================================================================
  // Q1 No stimulus 5: the diffusion of religions (Unit 3)
  // =========================================================================
  {
    id: 'hg-frq-q1-5',
    type: 'no-stimulus',
    unit: 3,
    title: 'No Stimulus: The Diffusion of Religions',
    prompt:
      'Religions differ in how they spread and in how they shape the places where they are practiced. Answer parts A through G.',
    totalPoints: 7,
    timeRecommendation: '~25 minutes',
    calculatorAllowed: false,
    parts: [
      part(
        'A',
        'Define universalizing religion.',
        'A religion that tries to appeal to all people, wherever they live and whatever their culture or ethnicity, and that actively seeks converts (examples: Christianity, Islam, Buddhism, Sikhism).',
        ['all people', 'everyone', 'anyone', 'any person', 'global', 'convert', 'missionar', 'regardless of', 'not tied to', 'open to all', 'appeal'],
        'A universalizing religion is one that tries to appeal to all people, regardless of their culture, ethnicity, or location, and that actively seeks new members through conversion. Christianity, Islam, and Buddhism are examples.'
      ),
      part(
        'B',
        'Describe ONE difference between the spatial distribution of universalizing religions and the spatial distribution of ethnic religions.',
        'Universalizing religions are widely distributed across many regions and continents, far from their hearths, while ethnic religions are clustered or concentrated in one region, usually near the hearth and among one cultural group (for example Hinduism in South Asia).',
        ['widespread', 'widely', 'many regions', 'many countries', 'across the world', 'around the world', 'multiple continents', 'global', 'concentrated', 'clustered', 'near their hearth', 'near the hearth', 'one region', 'one place', 'south asia', 'india'],
        'Universalizing religions are spread widely across many world regions. Christianity, for example, is the largest religion in the Americas, Europe, and sub-Saharan Africa, far from its hearth in Southwest Asia. Ethnic religions are clustered in one region near their hearth. Hinduism, for example, is concentrated in India and Nepal.'
      ),
      part(
        'C',
        'Explain how relocation diffusion has spread ONE specific religion to a new region.',
        'Explains relocation diffusion (people move and carry the religion with them) with a valid case: European colonists and missionaries carried Christianity to the Americas; migrants and indentured workers from India carried Hinduism to places such as Fiji, Trinidad, Mauritius, and Guyana; the Jewish diaspora carried Judaism to Europe and later North America; recent immigrants carried Islam to Western Europe.',
        ['migra', 'moved', 'settlers', 'colonists', 'coloniz', 'missionar', 'diaspora', 'carried', 'brought', 'indentured', 'immigrants', 'relocat'],
        'Relocation diffusion happens when people move and bring their religion with them. Beginning in the 1500s, Spanish and Portuguese colonists and missionaries migrated to Latin America and brought Roman Catholicism, and British and other European settlers brought Protestant churches to North America. As a result, Christianity became the main religion of the Americas, an ocean away from where it began.'
      ),
      part(
        'D',
        'Explain how expansion diffusion has spread ONE specific religion.',
        'Explains expansion diffusion (the religion spreads outward from its hearth through contact while remaining strong there) with a valid case: hierarchical diffusion, as when rulers adopt a faith and it passes down to their subjects (Roman emperors and Christianity in the 300s; Emperor Ashoka and Buddhism), or contagious diffusion, as when a faith spreads person to person among neighbors or along trade routes through traders and merchants (Islam across the Sahara and around the Indian Ocean; Buddhism along the Silk Road). Missionary activity that wins converts is also acceptable here, as is spread through conquest, as long as the response names one specific religion.',
        ['hierarchical', 'contagious', 'emperor', 'ruler', 'king', 'constantine', 'ashoka', 'person to person', 'person-to-person', 'contact', 'trade route', 'outward', 'neighbor', 'elite', 'leaders', 'trade', 'trader', 'merchant', 'missionar', 'convert', 'conquest'],
        'In expansion diffusion a religion spreads outward from its hearth through contact between people while remaining strong where it started. Christianity spread hierarchically in the Roman Empire: the emperor Constantine made it legal in 313 and later emperors made it the official religion, so it passed from the rulers down to the people of the empire. It also spread by contagious diffusion as believers shared it with neighbors from town to town.'
      ),
      part(
        'E',
        'Explain ONE way religion is visible in the cultural landscape.',
        'A visible feature with what it shows: places of worship whose architecture marks the faith (church steeples, mosque minarets and domes, Hindu temples, Buddhist stupas and pagodas, synagogues); cemeteries and other ways of treating the dead; sacred sites and pilgrimage places; religious place names (toponyms). Must connect the feature to the religion’s presence or influence in the place.',
        ['church', 'cathedral', 'steeple', 'mosque', 'minaret', 'temple', 'stupa', 'pagoda', 'synagogue', 'shrine', 'cemeter', 'burial', 'sacred site', 'pilgrimage', 'place name', 'toponym', 'architecture'],
        'Places of worship are the clearest sign of religion in the cultural landscape. In a mostly Muslim city, mosques with domes and tall minarets stand out on the skyline, while in many European towns the tallest building in the center is a Christian church with a steeple. These buildings show which religion is practiced there and how important it has been to the community.'
      ),
      part(
        'F',
        'Explain how syncretism can result when a religion diffuses to a new region. Use an example in your response.',
        'Explains that as a religion arrives it mixes with the existing beliefs and practices of the receiving culture to form a blended tradition, with a valid example: Vodou in Haiti and Santería in Cuba (West African religions blended with Roman Catholicism); Day of the Dead in Mexico (Indigenous traditions blended with Catholic holy days); Buddhism blended with Shinto in Japan.',
        ['blend', 'mix', 'combin', 'merg', 'fus', 'vodou', 'voodoo', 'vodun', 'santer', 'day of the dead', 'candombl', 'shinto', 'indigenous', 'local beliefs', 'existing beliefs', 'traditional beliefs'],
        'Syncretism is the blending of two or more belief systems into a new form. When a religion reaches a new region, people often keep parts of their earlier beliefs and combine them with the new faith. In Haiti, enslaved West Africans were required to practice Roman Catholicism, and they blended Catholic saints and rituals with West African spirits and ceremonies, creating Vodou.'
      ),
      part(
        'G',
        'Explain ONE reason ethnic religions such as Hinduism remain concentrated near their hearths.',
        'A reason with its explanation: ethnic religions do not generally seek converts (no missionaries), and membership comes mainly through birth into the cultural group; their beliefs, holy places, and rituals are tied to specific physical places near the hearth (for example the Ganges River); so they spread mainly when members migrate (relocation diffusion) rather than by expansion.',
        ['do not seek converts', 'does not seek converts', 'not seek', 'no missionar', 'not try to convert', 'born into', 'birth', 'tied to', 'sacred places', 'holy places', 'ganges', 'specific place', 'particular place', 'physical environment', 'only by relocation', 'only through migration', 'ethnic group', 'cultural group'],
        'Ethnic religions do not usually try to convert outsiders. A person is normally a Hindu by being born into a Hindu family, and the religion is closely tied to sacred places in South Asia, such as the Ganges River. Because it has no missionary movement, Hinduism spreads mainly when Hindus migrate, so the large majority of the world’s Hindus still live in India and Nepal.'
      ),
    ],
  },

  // =========================================================================
  // Q2 One stimulus 3: regional data and scale of analysis (Unit 1)
  // =========================================================================
  {
    id: 'hg-frq-q2-3',
    type: 'one-stimulus',
    unit: 1,
    title: 'One Stimulus: Scale of Analysis in Country X',
    prompt:
      'The table shows data for Country X at the national scale and for each of its four regions in a recent year. (The country is hypothetical.) Use the data to answer parts A through G.',
    dataTableHtml:
      '<table><tr><th>Area</th><th>Population (millions)</th><th>Average annual income per person (U.S. dollars)</th><th>Urban population (%)</th></tr><tr><td>Country X (national)</td><td>40</td><td>12,000</td><td>55</td></tr><tr><td>Capital Region</td><td>10</td><td>24,000</td><td>93</td></tr><tr><td>Coastal Region</td><td>12</td><td>13,000</td><td>60</td></tr><tr><td>Interior Region</td><td>10</td><td>6,000</td><td>35</td></tr><tr><td>Northern Region</td><td>8</td><td>3,000</td><td>25</td></tr></table>',
    totalPoints: 7,
    timeRecommendation: '~25 minutes',
    calculatorAllowed: false,
    parts: [
      part(
        'A',
        'Using the data, identify the region of Country X with the highest average annual income per person.',
        'The Capital Region ($24,000).',
        ['capital region', 'capital'],
        'The Capital Region has the highest average annual income per person, $24,000.'
      ),
      part(
        'B',
        'Define scale of analysis.',
        'The level at which data are grouped and examined (the size of the unit of study), such as local, regional, national, or global.',
        ['level', 'local', 'regional', 'national', 'global', 'size of the area', 'size of the unit', 'unit of', 'grouped', 'aggregat', 'organized', 'zoom'],
        'Scale of analysis is the level at which geographic data are grouped and studied, such as the local, regional, national, or global level.'
      ),
      part(
        'C',
        'Using the data, describe the relationship between the percentage of the population that is urban and average income across the four regions of Country X.',
        'A positive (direct) relationship: the more urban the region, the higher its average income (Capital 93% and $24,000, Coastal 60% and $13,000, Interior 35% and $6,000, Northern 25% and $3,000).',
        ['positive', 'direct', 'more urban', 'most urban', 'less urban', 'least urban', 'higher the urban', 'higher the percent', 'as urban', 'increases', 'both increase', 'higher income'],
        'The relationship is positive: the more urban a region is, the higher its average income. The Capital Region is 93% urban and has the highest income ($24,000), while the Northern Region is only 25% urban and has the lowest income ($3,000). The Coastal and Interior Regions fall in between in the same order.'
      ),
      part(
        'D',
        'Using the data, explain why the national figure alone gives a misleading picture of incomes in Country X.',
        'The national average ($12,000) hides large differences between regions: income in the Capital Region ($24,000) is twice the national figure, while the Interior ($6,000) and Northern ($3,000) Regions, with 18 million of the 40 million people, have half or one-quarter of it. Patterns visible at the regional scale disappear at the national scale.',
        ['hides', 'hide', 'masks', 'conceal', 'average', 'variation', 'differences between regions', 'regional differences', 'uneven', 'inequality', 'twice', 'double', 'half', 'one-quarter', 'one quarter', 'a quarter', '18 million', 'not evenly'],
        'The national figure of $12,000 is an average that hides large differences among the regions. The Capital Region’s income of $24,000 is twice the national figure, while the Interior Region ($6,000) has only half of it and the Northern Region ($3,000) only one-quarter. Those two poorer regions hold 18 million of the country’s 40 million people, so a reader who saw only the national number would not know that almost half the population lives far below it.'
      ),
      part(
        'E',
        'Explain ONE reason incomes are likely to be higher in the Capital Region than in the Northern Region.',
        'A valid reason with its reasoning: the capital is the urban core where government jobs, corporate headquarters, banks, universities, and higher-paying secondary and tertiary jobs concentrate (agglomeration), and where investment and infrastructure are focused, while the mostly rural Northern Region depends on lower-paying primary activities such as farming and is farther from markets and services (a core and periphery pattern).',
        ['government jobs', 'headquarters', 'services', 'tertiary', 'manufactur', 'industry', 'investment', 'infrastructure', 'agglomeration', 'core', 'periphery', 'farming', 'agricultur', 'rural', 'urban', 'universit', 'higher-paying', 'higher paying', 'better-paying'],
        'The Capital Region is almost entirely urban and is the core of the country. National government offices, company headquarters, banks, and universities cluster there, and these provide higher-paying service jobs and attract most new investment. The Northern Region is 75% rural, so most of its workers depend on farming and other primary activities that pay much less.'
      ),
      part(
        'F',
        'Explain ONE way the government of Country X could use the regional data in the table to make a decision.',
        'A decision with its reasoning: the data show where need is greatest, so the government could target spending on roads, schools, clinics, or job programs to the Northern and Interior Regions, or offer incentives for businesses to locate there, to reduce regional inequality; or plan housing and transportation for the heavily urban Capital Region.',
        ['target', 'direct', 'spend', 'funding', 'fund', 'invest', 'aid', 'roads', 'schools', 'clinics', 'hospitals', 'infrastructure', 'incentive', 'northern', 'interior', 'poorest', 'lowest income', 'greatest need', 'most need', 'allocate'],
        'The regional data show where incomes are lowest, so the government could use them to decide where to direct development spending. For example, it could send a larger share of the national budget for roads, schools, and health clinics to the Northern and Interior Regions, because the table shows that those regions have far lower incomes than the rest of the country.'
      ),
      part(
        'G',
        'Explain ONE limitation of the regional data in the table for understanding differences in income within Country X.',
        'A limitation with its reasoning: each regional figure is still an average for millions of people, so it hides differences within a region (poor neighborhoods in the Capital Region, wealthy households or towns in the Northern Region, urban and rural gaps), and data at a local scale would be needed to see them; an average can also be pulled up by a small number of very rich people; one year of data shows no change over time.',
        ['still an average', 'averages', 'within a region', 'within each region', 'within the region', 'within regions', 'local scale', 'local level', 'smaller scale', 'city level', 'neighborhood', 'hides', 'hide', 'masks', 'skew', 'very rich', 'wealthy few', 'over time', 'one year'],
        'Each regional figure is still an average for 8 to 12 million people, so it hides differences inside each region. The Capital Region’s $24,000 average does not show that the capital city may contain very poor neighborhoods next to very wealthy ones. To see those differences, a geographer would need data at a more local scale, such as by city or neighborhood.'
      ),
    ],
  },

  // =========================================================================
  // Q2 One stimulus 4: maritime boundaries and the Law of the Sea (Unit 4)
  // =========================================================================
  {
    id: 'hg-frq-q2-4',
    type: 'one-stimulus',
    unit: 4,
    title: 'One Stimulus: Maritime Boundaries and the Law of the Sea',
    prompt:
      '**Stimulus (map, described).** A map shows two hypothetical countries, State A and State B, whose coasts face each other across a sea that is 250 nautical miles wide. Lines drawn parallel to each coast mark three zones for each state: a territorial sea reaching 12 nautical miles from the coast, a contiguous zone reaching 24 nautical miles from the coast, and an exclusive economic zone (EEZ) reaching 200 nautical miles from the coast. In the middle of the sea, the EEZ claimed by State A and the EEZ claimed by State B overlap in a wide band. Inside that band lie a small inhabited island that both states claim and, beside it, an undersea natural gas field.\n\n' +
      'Use the map description to answer parts A through G.',
    totalPoints: 7,
    timeRecommendation: '~25 minutes',
    calculatorAllowed: false,
    parts: [
      part(
        'A',
        'Identify the international agreement that established the maritime zones shown on the map.',
        'The United Nations Convention on the Law of the Sea (UNCLOS), also called the Law of the Sea.',
        ['unclos', 'convention on the law of the sea', 'law of the sea'],
        'The zones were established by the United Nations Convention on the Law of the Sea (UNCLOS).'
      ),
      part(
        'B',
        'Describe the rights that a coastal state has within its territorial sea.',
        'Within 12 nautical miles of its coast, the state has sovereignty, as it does over its land: its laws apply to the water, the seabed, and the airspace above, although foreign ships are allowed innocent passage.',
        ['sovereign', 'full control', 'complete control', 'same as its land', 'same as land', 'like its land', 'its laws', 'own laws', 'enforce', 'innocent passage', 'airspace', 'part of its territory', 'part of the state'],
        'A coastal state has sovereignty over its territorial sea, which reaches 12 nautical miles from its coast. The state’s laws apply there just as they do on land, including in the airspace above and on the seabed below, although foreign ships may pass through peacefully (innocent passage).'
      ),
      part(
        'C',
        'Describe the rights that a coastal state has within its exclusive economic zone.',
        'Out to 200 nautical miles from its coast, the state has the sole right to explore and use the natural resources of the water and the seabed (fish, oil, natural gas, minerals, wind and wave energy), but it does not have full sovereignty: ships and aircraft of other states may pass freely.',
        ['resources', 'fish', 'oil', 'natural gas', 'minerals', 'seabed', 'drill', 'wind', 'explore', 'exploit', 'economic', 'not full sovereignty', 'not sovereign', 'freely', 'free passage', 'freedom of navigation'],
        'Within its exclusive economic zone, which reaches 200 nautical miles from its coast, a state has the sole right to explore and use natural resources such as fish, oil, and natural gas in the water and under the seabed. It does not have full sovereignty there, so ships from other countries may sail through freely.'
      ),
      part(
        'D',
        'Using the map, explain why the exclusive economic zones of State A and State B overlap.',
        'Each state may claim an EEZ of 200 nautical miles, but the coasts are only 250 nautical miles apart, less than the 400 nautical miles needed for two full zones, so the two claims cover the same water in the middle (a band about 150 nautical miles wide).',
        ['250', '400', 'less than', 'only', 'too close', 'not wide enough', 'too narrow', 'closer than', '150', 'both claim', 'not enough room', 'not enough space'],
        'Each state is allowed to claim an EEZ reaching 200 nautical miles from its coast, which would require a sea at least 400 nautical miles wide to keep the zones apart. The sea between State A and State B is only 250 nautical miles wide, so the two 200-mile zones cover the same water in the middle, a band about 150 nautical miles wide.'
      ),
      part(
        'E',
        'Using the map, explain ONE economic reason State A and State B both want control of the small island.',
        'An economic reason with its reasoning. Accept either: (1) owning the island strengthens the owner’s claim to the nearby natural gas field and the surrounding waters and seabed, so the owner could earn the income from the gas (and from fishing); or (2) under the Law of the Sea the inhabited island would generate maritime zones of its own, a territorial sea and an exclusive economic zone, giving the owner the right to the resources in the water and seabed around it.',
        ['its own territorial sea', 'own eez', 'own exclusive economic zone', 'own zones', 'own maritime', 'territorial sea', 'exclusive economic zone', 'zone around', 'eez around', 'waters around', 'extend', 'expand', 'strengthen', 'natural gas', 'gas field', 'resources', 'fishing'],
        'The island lies beside an undersea natural gas field, so the state that owns it would have a much stronger claim to that gas and to the surrounding waters and seabed. An island is land, and because this one is inhabited, its owner could claim a territorial sea and an exclusive economic zone measured from the island’s own coast. Those zones would cover the gas field, so the owner could sell the gas and control fishing there, which is a large economic gain.'
      ),
      part(
        'F',
        'Explain ONE way State A and State B could peacefully resolve the dispute shown on the map.',
        'A peaceful method with how it settles the dispute: negotiate a treaty that draws a boundary, commonly a median (equidistance) line halfway between the two coasts; submit the case to an international court or tribunal (International Court of Justice, International Tribunal for the Law of the Sea, or arbitration) and accept its ruling; or agree to a joint development zone and share the gas revenue.',
        ['median line', 'equidistan', 'halfway', 'midpoint', 'middle line', 'treaty', 'negotiat', 'international court', 'tribunal', 'arbitrat', 'itlos', 'court of justice', 'icj', 'joint development', 'share the', 'split the', 'bilateral agreement'],
        'The two states could negotiate a treaty that draws a median line, a boundary that is the same distance from each coast, and agree that each state controls the resources on its own side. If they cannot agree, they could ask an international court, such as the International Tribunal for the Law of the Sea, to draw the boundary and promise to accept its ruling.'
      ),
      part(
        'G',
        'Explain the degree to which the Law of the Sea has prevented conflicts over maritime boundaries. Use a real-world example in your response.',
        'States a degree and supports it with a real example: to a moderate degree, because the convention gives states shared rules and courts, and many boundaries have been settled peacefully (Norway and Russia in the Barents Sea, 2010; Bangladesh and Myanmar in the Bay of Bengal, decided by the International Tribunal for the Law of the Sea in 2012); but limited, because it has no means of enforcement and powerful states can ignore rulings, as in the South China Sea, where China rejected a 2016 arbitration ruling in favor of the Philippines and disputes over islands and reefs continue (also the East China Sea, the eastern Mediterranean, and the Arctic).',
        ['south china sea', 'china', 'philippines', 'nine-dash', 'nine dash', 'spratly', 'paracel', 'vietnam', 'east china sea', 'senkaku', 'arctic', 'barents', 'norway', 'bangladesh', 'myanmar', 'aegean', 'mediterranean', 'greece', 'turkey', '2016', 'enforce'],
        'The Law of the Sea has prevented conflict only to a moderate degree. It gives states shared rules and courts for settling disputes, and many boundaries have been settled peacefully. For example, Bangladesh and Myanmar accepted an international tribunal’s 2012 ruling on their boundary in the Bay of Bengal. However, the convention cannot force a state to obey. In the South China Sea, China claims most of the sea, and when an arbitration tribunal ruled in favor of the Philippines in 2016, China rejected the ruling. Disputes among China, the Philippines, Vietnam, and other states over islands, fishing, and oil and gas continue there.'
      ),
    ],
  },

  // =========================================================================
  // Q2 One stimulus 5: primate cities and the rank-size rule (Unit 6)
  // =========================================================================
  {
    id: 'hg-frq-q2-5',
    type: 'one-stimulus',
    unit: 6,
    title: 'One Stimulus: City-Size Distributions in Two Countries',
    prompt:
      'The table shows the populations of the four largest cities in Country P and in Country R in a recent year. (Both countries are hypothetical.) Use the data to answer parts A through G.',
    dataTableHtml:
      '<table><tr><th>City rank by population</th><th>Country P (millions of people)</th><th>Country R (millions of people)</th></tr><tr><td>Largest city</td><td>9.0</td><td>8.0</td></tr><tr><td>Second-largest city</td><td>1.2</td><td>4.0</td></tr><tr><td>Third-largest city</td><td>0.8</td><td>2.7</td></tr><tr><td>Fourth-largest city</td><td>0.5</td><td>2.0</td></tr></table>',
    totalPoints: 7,
    timeRecommendation: '~25 minutes',
    calculatorAllowed: false,
    parts: [
      part(
        'A',
        'Using the data, identify the country that has a primate city.',
        'Country P (its largest city, 9.0 million, is more than seven times the size of its second-largest city, 1.2 million).',
        ['country p'],
        'Country P has a primate city. Its largest city has 9.0 million people, more than seven times the 1.2 million in its second-largest city.'
      ),
      part(
        'B',
        'Define primate city.',
        'The largest city in a country when it is more than twice as large as the next-largest city and is disproportionately dominant in the country’s economic, political, and cultural life.',
        ['more than twice', 'more than double', 'at least twice', 'twice as large', 'twice the size', 'much larger than', 'far larger than', 'disproportionate', 'dominat', 'dominan', 'next largest', 'next-largest', 'second largest', 'second-largest'],
        'A primate city is a country’s largest city when it has more than twice the population of the next-largest city and dominates the country’s economy, government, and culture far more than any other city.'
      ),
      part(
        'C',
        'Using the data, describe how the cities of Country R follow the rank-size rule.',
        'Under the rank-size rule the nth-largest city has about 1/n the population of the largest city. In Country R the second city (4.0 million) is one-half of the largest (8.0 million), the third (2.7 million) is about one-third, and the fourth (2.0 million) is one-fourth.',
        ['1/n', 'one-half', 'one half', 'half', '1/2', 'one-third', 'one third', 'a third', '1/3', 'one-fourth', 'one fourth', 'a quarter', 'one-quarter', '1/4', 'nth', 'divided by its rank', 'divided by rank', 'inversely proportional'],
        'The rank-size rule says that the nth-largest city in a country has about 1/n the population of the largest city. Country R fits this pattern: its largest city has 8.0 million people, its second-largest has 4.0 million (one-half), its third-largest has 2.7 million (about one-third), and its fourth-largest has 2.0 million (one-fourth).'
      ),
      part(
        'D',
        'Explain ONE reason a city-size distribution like that of Country P develops.',
        'A valid reason with its reasoning: a colonial power concentrated administration, trade, and transportation in one port or capital, and that advantage continued after independence; a highly centralized government places offices, investment, and infrastructure in the capital; in a lower-income or small country, limited investment and industry cluster in one city, which then attracts most rural-to-urban migrants.',
        ['colonial', 'colony', 'coloniz', 'port', 'capital', 'centraliz', 'unitary', 'investment', 'concentrat', 'migrants', 'rural-to-urban', 'rural to urban', 'infrastructure', 'railroads', 'headquarters', 'jobs'],
        'Many primate cities grew out of colonial rule. A colonial power usually governed and traded through one port or capital city, so the roads, railroads, government offices, and businesses were all concentrated there. After independence that city kept its head start: it still had the most jobs and services, so it attracted most new investment and most migrants from the countryside, and it grew far larger than every other city.'
      ),
      part(
        'E',
        'Explain ONE negative consequence that the city-size distribution of Country P has for people who live outside its largest city.',
        'A consequence with its reasoning: uneven development, because jobs, investment, and higher-order services (specialized hospitals, universities, government offices, international airports) are concentrated in the primate city, so people elsewhere must travel long distances or go without them; other regions lose young and educated workers who migrate to the primate city; smaller cities have less political influence and receive less spending.',
        ['uneven development', 'unequal', 'inequality', 'travel far', 'long distance', 'travel long', 'services', 'hospital', 'universit', 'fewer jobs', 'lack of jobs', 'migrate to', 'move to the', 'brain drain', 'lose young', 'less investment', 'less spending', 'neglect'],
        'Because the largest city dominates Country P, most high-order services, such as specialized hospitals, major universities, and national government offices, are found only there. People in the rest of the country must travel long distances to reach them or do without, and the smaller cities, each with about one million people or fewer, offer fewer good jobs, so development is very uneven.'
      ),
      part(
        'F',
        'Explain how the city-size distribution of Country R affects access to services for people throughout that country.',
        'Country R has several large cities spread through the urban hierarchy, and each is big enough to meet the threshold for higher-order services, so those services are available in several places; more people live within a reasonable distance (range) of them, and services, jobs, and wealth are more evenly distributed.',
        ['several large cities', 'multiple large cities', 'many large cities', 'more than one city', 'threshold', 'range', 'evenly', 'even distribution', 'more equal', 'closer to', 'shorter distance', 'do not have to travel', 'less travel', 'urban hierarchy', 'central place'],
        'Country R has four cities with at least 2 million people, and each is large enough to provide the customers that high-order services need (their threshold). As a result, services such as specialized hospitals and universities can exist in several cities instead of one, so people in different parts of the country live closer to them and access is more even.'
      ),
      part(
        'G',
        'Explain ONE policy that the government of Country P could adopt to reduce the dominance of its largest city.',
        'A policy with how it would work: move the national capital or government ministries to another city (as Nigeria did when it moved its capital from Lagos to Abuja in 1991; Brazil built Brasília in 1960 to spread development inland); invest in infrastructure, universities, and industry in secondary cities (growth poles); offer tax incentives for firms to locate outside the largest city; give more power and funding to regional governments. Must explain that it draws jobs and migrants to other cities.',
        ['move the capital', 'relocate the capital', 'new capital', 'forward capital', 'brasília', 'brasilia', 'abuja', 'growth pole', 'secondary cities', 'other cities', 'smaller cities', 'incentive', 'tax break', 'invest', 'decentraliz', 'infrastructure', 'special economic zone'],
        'Country P could invest in its smaller cities as growth poles. By building highways, universities, and industrial parks in the second- and third-largest cities and offering tax incentives to companies that locate there, the government would create jobs outside the largest city, so more rural migrants and businesses would choose those cities instead. Some countries have gone further and moved their capital, as Nigeria did in 1991 when it moved its capital from Lagos, its largest city, to Abuja. Brazil’s Brasília, opened in 1960, is another planned capital, built to spread development inland.'
      ),
    ],
  },

  // =========================================================================
  // Q3 Two stimuli 3: the von Thünen model and farm data (Unit 5)
  // =========================================================================
  {
    id: 'hg-frq-q3-3',
    type: 'two-stimuli',
    unit: 5,
    title: 'Two Stimuli: The von Thünen Model and Rural Land Use',
    prompt:
      '**Stimulus 1 (diagram, described).** A diagram of the von Thünen model shows a market city at the center of a flat plain, surrounded by four rings of land use. Moving outward from the city, the rings are: (1) dairying and market gardening, (2) forest, (3) grains and field crops, and (4) livestock ranching.\n\n' +
      '**Stimulus 2 (data).** The table shows typical farms at three distances from the center of a large city in Region M. (The region is hypothetical.)\n\n' +
      'Use both stimuli to answer parts A through G.',
    dataTableHtml:
      '<table><tr><th>Distance from city center</th><th>Cost to rent farmland (U.S. dollars per hectare per year)</th><th>Main products</th><th>Average farm size (hectares)</th></tr><tr><td>10 km</td><td>2,000</td><td>Vegetables and milk</td><td>8</td></tr><tr><td>50 km</td><td>600</td><td>Wheat and corn</td><td>150</td></tr><tr><td>150 km</td><td>80</td><td>Beef cattle</td><td>1,200</td></tr></table>',
    totalPoints: 7,
    timeRecommendation: '~25 minutes',
    calculatorAllowed: false,
    parts: [
      part(
        'A',
        'Using Stimulus 1, identify the type of agriculture located closest to the market city.',
        'Dairying and market gardening (also accepted: horticulture, truck farming, or intensive farming of perishable products such as milk, fruits, and vegetables).',
        ['dairy', 'market garden', 'horticulture', 'truck farm', 'milk', 'vegetables', 'fruits and vegetables'],
        'Dairying and market gardening (growing fruits and vegetables) are located in the ring closest to the market city.'
      ),
      part(
        'B',
        'Using Stimulus 2, describe the relationship between distance from the city center and the cost of farmland in Region M.',
        'An inverse (negative) relationship: the cost of farmland falls as distance from the city increases, from $2,000 per hectare at 10 km to $600 at 50 km and $80 at 150 km.',
        ['inverse', 'negative', 'decreases', 'declines', 'falls', 'drops', 'lower', 'cheaper', 'less expensive', 'farther', 'further', 'more expensive closer', 'highest near', 'higher near'],
        'The relationship is inverse: as distance from the city increases, the cost of farmland falls. Land rents for $2,000 per hectare at 10 km, $600 at 50 km, and only $80 at 150 km.'
      ),
      part(
        'C',
        'Explain why the type of agriculture in the first ring of Stimulus 1 is located close to the market.',
        'Milk, fruits, and vegetables are perishable and costly to transport, so they must reach the market quickly; they also earn a high income per unit of land, so these farmers can afford the high land cost near the city (they outbid other farmers).',
        ['perishable', 'spoil', 'rot', 'go bad', 'fresh', 'quickly', 'transportation cost', 'transport cost', 'cost of transport', 'afford', 'high value', 'high profit', 'outbid', 'bid rent', 'bid-rent'],
        'Milk, fruits, and vegetables are perishable, so they spoil if they take too long to reach customers, and in von Thünen’s time they were expensive to move. Farmers who produce them need to be close to the market. These products also earn a lot of money per hectare, so the farmers can afford the high rent for land near the city.'
      ),
      part(
        'D',
        'Using Stimulus 2, explain why average farm size increases with distance from the city center.',
        'Far from the city land is cheap ($80 per hectare at 150 km compared with $2,000 at 10 km), so farmers can afford to use large areas, and the activities found there, such as cattle ranching and grain farming, earn little per hectare and need a lot of land to be profitable; near the city high land costs force farmers to use small plots.',
        ['cheap', 'cheaper', 'less expensive', 'lower rent', 'lower cost', 'low cost', 'afford', 'more land', 'a lot of land', 'large amounts of land', 'grazing', 'ranching', 'expensive near', 'little per hectare', 'low value per', 'extensive'],
        'Land far from the city is cheap, only $80 per hectare at 150 km compared with $2,000 at 10 km, so farmers there can afford to rent very large areas. The products raised far from the city also require it: beef cattle need large areas for grazing and earn little money per hectare, so a ranch must be large (1,200 hectares) to make a profit, while a vegetable and dairy farm on costly land near the city must stay small (8 hectares).'
      ),
      part(
        'E',
        'Using Stimulus 2, compare the farms located 10 km from the city center with the farms located 150 km from the city center in terms of intensive and extensive land use.',
        'A comparison that addresses both: the farms at 10 km are intensive, using large inputs of labor and capital on small plots (8 hectares) of expensive land to get a high output per hectare, while the farms at 150 km are extensive, using few inputs per hectare on very large areas (1,200 hectares) of cheap land with a low output per hectare.',
        ['intensive', 'extensive', 'labor', 'capital', 'inputs', 'per hectare', 'per unit of land', 'small', 'large', 'whereas', 'while'],
        'The farms 10 km from the city are intensive: they are small (8 hectares) and sit on expensive land, so farmers apply a lot of labor and capital to each hectare to produce a high value of vegetables and milk. The farms 150 km away are extensive: they are very large (1,200 hectares) on cheap land, and ranchers use little labor and capital per hectare, so each hectare produces much less.'
      ),
      part(
        'F',
        'Explain ONE way modern transportation or food-storage technology has changed the pattern of agricultural land use predicted in Stimulus 1.',
        'A change with its reasoning: refrigerated trucks, rail cars, ships, and air freight, along with freezing and canning, keep perishable products fresh over long distances, and faster, cheaper transport lowers shipping costs, so dairy, fruits, vegetables, and flowers can be produced far from the market (even in other countries) and the first ring is no longer tied to the edge of the city; fresh meat can also be shipped from distant ranches.',
        ['refrigerat', 'freez', 'frozen', 'cold storage', 'cold chain', 'container', 'air freight', 'airplane', 'plane', 'truck', 'highway', 'railroad', 'rail', 'canning', 'preserv', 'far from', 'long distance', 'other countries', 'global', 'import'],
        'Refrigerated trucks, ships, and airplanes now keep perishable food fresh for days or weeks. Milk, fruits, and vegetables no longer have to be produced at the edge of the city where they are eaten. For example, supermarkets in the northern United States sell fresh vegetables trucked in from California and Mexico, so the first ring of the model has been stretched over thousands of kilometers.'
      ),
      part(
        'G',
        'Explain ONE limitation of the von Thünen model, other than changes in transportation or storage technology, for explaining agricultural land use in the real world.',
        'A limitation with its reasoning that is different from Part F (changes in transportation or storage technology do not earn this point): the model assumes a flat, uniform (isotropic) plain with the same soil and climate everywhere and a single, isolated market city; real regions have varied terrain, soils, and climates, several competing markets, government policies (subsidies, zoning, tariffs), and global trade that links farmers to distant buyers, so land use does not form neat rings. Also accepted: the forest ring is outdated because wood is no longer the main fuel.',
        ['flat', 'isotropic', 'uniform', 'featureless', 'same soil', 'soil', 'climate', 'rainfall', 'terrain', 'mountain', 'single market', 'one market', 'one city', 'multiple markets', 'more than one market', 'several markets', 'isolated', 'government', 'policy', 'policies', 'subsid', 'zoning', 'tariff', 'global trade', 'world market', 'assum', 'forest', 'wood', 'outdated'],
        'The model assumes that the land is a flat, uniform plain with the same soil and climate everywhere and that farmers sell to only one market city. Real regions have mountains and differences in soil and rainfall, so some crops grow well only in certain places no matter how far they are from the city. Real farmers can also sell to several cities or to buyers in other countries, and government policies such as subsidies and zoning change what is profitable. Because of these differences, real land use forms irregular patches instead of neat rings.'
      ),
    ],
  },

  // =========================================================================
  // Q3 Two stimuli 4: measures of development and economic sectors (Unit 7)
  // =========================================================================
  {
    id: 'hg-frq-q3-4',
    type: 'two-stimuli',
    unit: 7,
    title: 'Two Stimuli: Measures of Development and Economic Sectors',
    prompt:
      '**Stimulus 1 (data).** The table shows four development indicators for Countries X, Y, and Z in a recent year. (The countries are hypothetical; the values are typical of countries at three different levels of development.)\n\n' +
      '**Stimulus 2 (graph, described).** A bar graph shows the percentage of each country’s workers employed in each economic sector. Country X: 68% primary, 10% secondary, 22% tertiary. Country Y: 25% primary, 33% secondary, 42% tertiary. Country Z: 2% primary, 19% secondary, 79% tertiary.\n\n' +
      'Use both stimuli to answer parts A through G.',
    dataTableHtml:
      '<table><tr><th>Indicator</th><th>Country X</th><th>Country Y</th><th>Country Z</th></tr><tr><td>Gross national income (GNI) per capita (U.S. dollars)</td><td>2,100</td><td>9,500</td><td>52,000</td></tr><tr><td>Life expectancy at birth (years)</td><td>61</td><td>74</td><td>82</td></tr><tr><td>Mean years of schooling</td><td>4.5</td><td>8.9</td><td>13.1</td></tr><tr><td>Gender Inequality Index (0 = full equality, 1 = greatest inequality)</td><td>0.58</td><td>0.34</td><td>0.06</td></tr></table>',
    totalPoints: 7,
    timeRecommendation: '~25 minutes',
    calculatorAllowed: false,
    parts: [
      part(
        'A',
        'Using Stimulus 1, identify the country with the greatest gender inequality.',
        'Country X (Gender Inequality Index of 0.58, the highest of the three).',
        ['country x'],
        'Country X has the greatest gender inequality. Its Gender Inequality Index is 0.58, the value closest to 1.'
      ),
      part(
        'B',
        'Describe what the Human Development Index (HDI) measures.',
        'A composite measure of a country’s level of development that combines health (life expectancy at birth), education (years of schooling), and standard of living (GNI per capita) into a single score from 0 to 1, with higher scores meaning higher development.',
        ['life expectancy', 'health', 'education', 'schooling', 'income', 'gni', 'standard of living', 'composite', 'combin', '0 to 1', 'between 0 and 1', 'social and economic'],
        'The Human Development Index measures a country’s overall level of development by combining three things into one score between 0 and 1: health, measured by life expectancy at birth; education, measured by years of schooling; and standard of living, measured by GNI per capita. A score closer to 1 means a higher level of development.'
      ),
      part(
        'C',
        'Using Stimulus 2, compare the employment structure of Country X with the employment structure of Country Z.',
        'A comparison that addresses both: most workers in Country X are in the primary sector (68%) and few are in the tertiary sector (22%), while most workers in Country Z are in the tertiary sector (79%) and very few are in the primary sector (2%). Also valid as a similarity: in both, the secondary sector employs fewer than one in five workers (10% and 19%).',
        ['primary', 'tertiary', 'agricultur', 'farming', 'services', '68', '79', '2%', 'whereas', 'one in five', 'fewer than 20', 'less than 20'],
        'Most workers in Country X are in the primary sector (68%), which includes farming, and only 22% are in the tertiary sector. Country Z is the opposite: 79% of its workers are in the tertiary (service) sector and only 2% are in the primary sector.'
      ),
      part(
        'D',
        'Using both stimuli, explain the relationship between employment by economic sector and GNI per capita.',
        'As the share of workers in the primary sector falls and the share in the secondary and especially the tertiary sector rises, GNI per capita rises (X: 68% primary and $2,100; Y: 25% and $9,500; Z: 2% and $52,000), because manufacturing and services add more value and are more productive per worker than low-technology or subsistence farming, so they pay higher wages; mechanized agriculture also frees workers to move into those sectors.',
        ['value added', 'add more value', 'adds more value', 'higher value', 'worth more', 'higher incomes', 'earn more', 'productiv', 'higher wages', 'pay more', 'pays more', 'higher-paying', 'higher paying', 'subsistence', 'low wages', 'low income', 'mechaniz', 'as primary', 'fewer workers in the primary', 'more workers in the tertiary', 'inverse', 'negative relationship', 'positive relationship'],
        'The smaller the share of workers in the primary sector and the larger the share in the tertiary sector, the higher the GNI per capita. Country X has 68% of its workers in the primary sector and a GNI per capita of only $2,100, while Country Z has 2% in the primary sector, 79% in the tertiary sector, and a GNI per capita of $52,000. Workers in manufacturing and services produce goods and services worth more per worker than farmers using simple tools, so they earn higher incomes.'
      ),
      part(
        'E',
        'Using both stimuli, explain why Country Y would be classified as part of the semi-periphery in Wallerstein’s world system theory.',
        'Country Y falls between the periphery (X) and the core (Z) on every indicator: a middle income ($9,500), middle life expectancy and schooling, and a mixed economy that has industrialized (33% secondary, the largest manufacturing share of the three) but still has many primary workers (25%). Semi-periphery countries have both core and periphery traits: they manufacture and export goods, often for core firms, while buying raw materials from the periphery.',
        ['between', 'middle', 'in the middle', 'both core and periphery', 'core and periphery', 'industrializ', 'manufactur', 'secondary sector', '33', '9,500', 'newly industrial', 'emerging', 'mixed', 'characteristics of both'],
        'Country Y sits between the other two countries on every measure. Its GNI per capita of $9,500 is far above Country X, a periphery country, but far below Country Z, a core country, and the same is true for its life expectancy and schooling. Its economy is industrializing: 33% of its workers are in the secondary sector, the highest share of the three, but 25% are still in the primary sector. A country with a mix of core and periphery characteristics and a growing manufacturing base is part of the semi-periphery.'
      ),
      part(
        'F',
        'Explain ONE way that reducing gender inequality could raise the level of economic development in Country X.',
        'A mechanism linking greater equality to development: educating girls and opening paid jobs, credit, and property ownership to women enlarges and improves the skilled labor force, raising productivity and household incomes; educated women tend to have fewer children and invest more in their children’s health and schooling, which lowers the dependency ratio and improves the future workforce; women’s businesses (for example through microloans) add to economic growth.',
        ['workforce', 'labor force', 'labour force', 'more workers', 'educat', 'school', 'literacy', 'jobs', 'employment', 'productiv', 'income', 'microloan', 'microfinance', 'microcredit', 'business', 'fewer children', 'lower fertility', 'own property', 'own land', 'credit'],
        'If more girls in Country X finished school and more women could take paid jobs, the country would have a larger and more skilled workforce. Businesses would have more educated workers to hire, families would earn a second income, and total output would rise, which would raise GNI per capita. Educated women also tend to have fewer children and spend more on each child’s health and schooling, which improves the next generation of workers.'
      ),
      part(
        'G',
        'Explain ONE limitation of using GNI per capita to measure a country’s level of development.',
        'A limitation with its reasoning: it is an average, so it hides how unevenly income is distributed among people and regions; it does not count unpaid work, subsistence farming, or the informal economy, so it understates output in poorer countries; it measures income only and not health, education, gender equality, or quality of life; it ignores environmental costs; unless adjusted for purchasing power it ignores differences in the cost of living.',
        ['average', 'hides', 'inequality', 'unequal', 'distribution', 'distributed', 'informal', 'unpaid', 'subsistence', 'not counted', 'does not measure', 'does not show', 'health', 'education', 'quality of life', 'environment', 'cost of living', 'purchasing power', 'only income', 'only economic'],
        'GNI per capita is an average: it divides a country’s total income by its population, so it says nothing about how that income is shared. A country could have a high GNI per capita because a small group is extremely rich while most people remain poor, so the number can make typical living standards look better than they are.'
      ),
    ],
  },
]

// ============================================================================
// Accessor functions
// ============================================================================

export const apHumanGeoFRQs: HumanGeoFRQ[] = humanGeoFRQs

export function getApHumanGeoFRQs(): HumanGeoFRQ[] {
  return humanGeoFRQs
}

export function getHumanGeoFRQsByType(type: HumanGeoFRQType): HumanGeoFRQ[] {
  return humanGeoFRQs.filter((q) => q.type === type)
}

/** One FRQ of each real type, in exam order (Q1, Q2, Q3): 21 points in 75 minutes. */
export function generateFullExamFRQs(): {
  questions: HumanGeoFRQ[]
  totalPoints: number
  totalMinutes: number
} {
  const questions = HUMAN_GEO_FRQ_TYPES.map(({ type }) => shuffleArray(getHumanGeoFRQsByType(type))[0])
  return {
    questions,
    totalPoints: questions.reduce((sum, q) => sum + q.totalPoints, 0),
    totalMinutes: 75,
  }
}
