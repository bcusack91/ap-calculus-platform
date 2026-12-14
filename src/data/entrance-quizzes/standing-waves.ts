import type { EntranceQuizQuestion } from './moles-molar-mass'
import { shuffleArray } from '@/lib/shuffle-options'

const questions: EntranceQuizQuestion[] = [
  // Part 1: How Standing Waves Form
  {
    id: 'stw-ent-1a',
    question: 'A standing wave forms when:',
    options: ['Two waves of different frequencies travel in the same direction', 'A single wave reaches the end of a string and is absorbed there', 'A wave loses amplitude steadily as it travels along a string', 'Two identical waves travel in opposite directions and overlap'],
    correctIndex: 3,
    explanation: 'A standing wave is the superposition of two identical waves moving in opposite directions, usually a wave and its reflection.',
    partNumber: 1,
    partTitle: 'How Standing Waves Form',
  },
  {
    id: 'stw-ent-1b',
    question: 'The distance between adjacent nodes of a standing wave equals:',
    options: ['Half a wavelength', 'One wavelength', 'A quarter wavelength', 'Two wavelengths'],
    correctIndex: 0,
    explanation: 'Nodes repeat every half wavelength. A node and the nearest antinode are a quarter wavelength apart.',
    partNumber: 1,
    partTitle: 'How Standing Waves Form',
  },

  // Part 2: Strings Fixed at Both Ends
  {
    id: 'stw-ent-2a',
    question: 'A string of length $L$, fixed at both ends, vibrates in its fundamental mode. What is the wavelength?',
    options: ['$L$', '$L/2$', '$2L$', '$4L$'],
    correctIndex: 2,
    explanation: 'The fundamental is one loop, half a wavelength, so $\\frac{\\lambda}{2} = L$ and $\\lambda = 2L$.',
    partNumber: 2,
    partTitle: 'Strings Fixed at Both Ends',
  },
  {
    id: 'stw-ent-2b',
    question: 'A string fixed at both ends has a fundamental frequency of $150\\,\\text{Hz}$. What is its third harmonic?',
    options: ['$300\\,\\text{Hz}$', '$450\\,\\text{Hz}$', '$50\\,\\text{Hz}$', '$150\\,\\text{Hz}$'],
    correctIndex: 1,
    explanation: 'For a string fixed at both ends, $f_n = nf_1$, so $f_3 = 3(150\\,\\text{Hz}) = 450\\,\\text{Hz}$. The fundamental, 150 Hz, is the first harmonic, not the third.',
    partNumber: 2,
    partTitle: 'Strings Fixed at Both Ends',
  },

  // Part 3: What Sets a String's Pitch
  {
    id: 'stw-ent-3a',
    question: 'A guitarist tightens a string, increasing its tension. The pitch of the string becomes:',
    options: ['Higher, because waves travel faster on it', 'Lower, because waves travel slower on it', 'Higher, because its wavelength gets longer', 'Lower, because its wavelength gets shorter'],
    correctIndex: 0,
    explanation: 'More tension means faster waves, and with the wavelength fixed at $2L$, $f = v/\\lambda$ rises. The wavelength is set by the length, which did not change, so it neither grows nor shrinks.',
    partNumber: 3,
    partTitle: 'What Sets a String\'s Pitch',
  },
  {
    id: 'stw-ent-3b',
    question: 'Pressing a string against a fret halves its vibrating length, with the tension unchanged. The fundamental frequency:',
    options: ['Doubles', 'Halves', 'Quadruples', 'Stays the same'],
    correctIndex: 0,
    explanation: 'Halving $L$ halves the wavelength $2L$, and with the same wave speed the frequency doubles.',
    partNumber: 3,
    partTitle: 'What Sets a String\'s Pitch',
  },

  // Part 4: Pipes Open at Both Ends
  {
    id: 'stw-ent-4a',
    question: 'For a standing sound wave in a pipe open at both ends, the open ends are:',
    options: ['Displacement nodes', 'Pressure antinodes', 'Displacement antinodes', 'Points of zero air motion'],
    correctIndex: 2,
    explanation: 'At an open end the air moves freely, so it is a displacement antinode, and the pressure there stays at atmospheric pressure (a pressure node).',
    partNumber: 4,
    partTitle: 'Pipes Open at Both Ends',
  },
  {
    id: 'stw-ent-4b',
    question: 'A pipe open at both ends is $0.68\\,\\text{m}$ long, and sound travels at $340\\,\\text{m/s}$. What is its fundamental frequency?',
    options: ['$500\\,\\text{Hz}$', '$125\\,\\text{Hz}$', '$250\\,\\text{Hz}$', '$1000\\,\\text{Hz}$'],
    correctIndex: 2,
    explanation: 'An open pipe holds half a wavelength in its fundamental: $\\lambda = 2L = 1.36\\,\\text{m}$, so $f_1 = \\frac{340\\,\\text{m/s}}{1.36\\,\\text{m}} = 250\\,\\text{Hz}$.',
    partNumber: 4,
    partTitle: 'Pipes Open at Both Ends',
  },

  // Part 5: Pipes Closed at One End
  {
    id: 'stw-ent-5a',
    question: 'Which harmonics can a pipe closed at one end produce?',
    options: ['Only the even harmonics', 'Only the odd harmonics', 'Every harmonic', 'Only the fundamental'],
    correctIndex: 1,
    explanation: 'A closed pipe needs a node at the closed end and an antinode at the open end, so it holds an odd number of quarter wavelengths: $f_1$, $3f_1$, $5f_1$, and so on.',
    partNumber: 5,
    partTitle: 'Pipes Closed at One End',
  },
  {
    id: 'stw-ent-5b',
    question: 'A pipe closed at one end is $0.50\\,\\text{m}$ long, and sound travels at $340\\,\\text{m/s}$. What is its fundamental frequency?',
    options: ['$170\\,\\text{Hz}$', '$340\\,\\text{Hz}$', '$510\\,\\text{Hz}$', '$680\\,\\text{Hz}$'],
    correctIndex: 0,
    explanation: 'The fundamental fits a quarter wavelength: $\\lambda = 4L = 2.0\\,\\text{m}$, so $f_1 = \\frac{340\\,\\text{m/s}}{2.0\\,\\text{m}} = 170\\,\\text{Hz}$. 510 Hz is the next resonance (the third harmonic), not the fundamental.',
    partNumber: 5,
    partTitle: 'Pipes Closed at One End',
  },

  // Part 6: Resonance
  {
    id: 'stw-ent-6a',
    question: 'Resonance occurs when a system is driven:',
    options: ['With a very large driving force', 'At any frequency for a long time', 'At one of its natural frequencies', 'Above all of its natural frequencies'],
    correctIndex: 2,
    explanation: 'Driving at a natural frequency adds energy in step with the motion each cycle, so the amplitude builds up. A large force at the wrong frequency does not do this.',
    partNumber: 6,
    partTitle: 'Resonance',
  },
  {
    id: 'stw-ent-6b',
    question: 'A tuning fork held over a tube of air sounds loudest at certain air-column lengths. Successive loud lengths are $0.34\\,\\text{m}$ apart. What is the wavelength of the sound?',
    options: ['$0.34\\,\\text{m}$', '$0.17\\,\\text{m}$', '$1.36\\,\\text{m}$', '$0.68\\,\\text{m}$'],
    correctIndex: 3,
    explanation: 'Successive resonances add half a wavelength to the air column, so $\\frac{\\lambda}{2} = 0.34\\,\\text{m}$ and $\\lambda = 0.68\\,\\text{m}$.',
    partNumber: 6,
    partTitle: 'Resonance',
  },

  // Part 7: Synthesis & AP Review
  {
    id: 'stw-ent-7a',
    question: 'A pipe open at both ends sounds its third harmonic. How many displacement nodes are inside the pipe?',
    options: ['2', '4', '3', '6'],
    correctIndex: 2,
    explanation: 'In a pipe open at both ends, the $n$th harmonic has $n$ displacement nodes inside, between antinodes at the two open ends. The third harmonic has 3.',
    partNumber: 7,
    partTitle: 'Synthesis & AP Review',
  },
  {
    id: 'stw-ent-7b',
    question: 'Two adjacent resonant frequencies of a string fixed at both ends are $400\\,\\text{Hz}$ and $500\\,\\text{Hz}$. What is the fundamental frequency?',
    options: ['$450\\,\\text{Hz}$', '$200\\,\\text{Hz}$', '$900\\,\\text{Hz}$', '$100\\,\\text{Hz}$'],
    correctIndex: 3,
    explanation: 'A string fixed at both ends resonates at every multiple of $f_1$, so adjacent resonances differ by $f_1 = 500 - 400 = 100\\,\\text{Hz}$. Averaging or adding the two resonances does not give the fundamental.',
    partNumber: 7,
    partTitle: 'Synthesis & AP Review',
  },
]

export function generateEntranceQuiz(): EntranceQuizQuestion[] {
  return shuffleArray(questions)
}

export function getEntranceQuizParts(): { partNumber: number; partTitle: string }[] {
  return [
    { partNumber: 1, partTitle: 'How Standing Waves Form' },
    { partNumber: 2, partTitle: 'Strings Fixed at Both Ends' },
    { partNumber: 3, partTitle: 'What Sets a String\'s Pitch' },
    { partNumber: 4, partTitle: 'Pipes Open at Both Ends' },
    { partNumber: 5, partTitle: 'Pipes Closed at One End' },
    { partNumber: 6, partTitle: 'Resonance' },
    { partNumber: 7, partTitle: 'Synthesis & AP Review' },
  ]
}
