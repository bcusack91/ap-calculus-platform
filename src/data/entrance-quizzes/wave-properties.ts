import type { EntranceQuizQuestion } from './moles-molar-mass'
import { shuffleArray } from '@/lib/shuffle-options'

const questions: EntranceQuizQuestion[] = [
  // Part 1: Transverse and Longitudinal Waves
  {
    id: 'wp-ent-1a',
    question: 'In a transverse wave, the particles of the medium move:',
    options: ['Parallel to the direction the wave travels', 'Perpendicular to the direction the wave travels', 'Along with the wave to the far end of the medium', 'In circles around the direction of travel'],
    correctIndex: 1,
    explanation: 'In a transverse wave each piece of the medium oscillates across the direction of travel, like a rope shaken up and down. Oscillation along the direction of travel describes a longitudinal wave, and the medium does not travel with the wave.',
    partNumber: 1,
    partTitle: 'Transverse and Longitudinal Waves',
  },
  {
    id: 'wp-ent-1b',
    question: 'As a mechanical wave travels through a medium, what does it carry from one place to another?',
    options: ['Matter, with no transport of energy at all', 'Matter and energy, in equal amounts', 'Energy, but no net flow of material', 'Neither matter nor energy, only a shape'],
    correctIndex: 2,
    explanation: 'A wave transfers energy while each piece of the medium only oscillates about its own equilibrium position, so the medium is not carried along.',
    partNumber: 1,
    partTitle: 'Transverse and Longitudinal Waves',
  },

  // Part 2: Describing a Periodic Wave
  {
    id: 'wp-ent-2a',
    question: 'A wave has a frequency of $5.0\\,\\text{Hz}$ and a wavelength of $2.0\\,\\text{m}$. What is its speed?',
    options: ['$10\\,\\text{m/s}$', '$2.5\\,\\text{m/s}$', '$0.40\\,\\text{m/s}$', '$7.0\\,\\text{m/s}$'],
    correctIndex: 0,
    explanation: '$v = f\\lambda = (5.0\\,\\text{Hz})(2.0\\,\\text{m}) = 10\\,\\text{m/s}$.',
    partNumber: 2,
    partTitle: 'Describing a Periodic Wave',
  },
  {
    id: 'wp-ent-2b',
    question: 'A source completes 30 oscillations in 6.0 s. What is the period of the wave it produces?',
    options: ['$0.20\\,\\text{s}$', '$5.0\\,\\text{s}$', '$0.50\\,\\text{s}$', '$180\\,\\text{s}$'],
    correctIndex: 0,
    explanation: 'The frequency is $\\frac{30}{6.0\\,\\text{s}} = 5.0\\,\\text{Hz}$, so the period is $T = \\frac{1}{f} = 0.20\\,\\text{s}$.',
    partNumber: 2,
    partTitle: 'Describing a Periodic Wave',
  },

  // Part 3: Reading Wave Graphs
  {
    id: 'wp-ent-3a',
    question: 'On a graph of displacement versus position for a wave at one instant, the horizontal distance between adjacent crests is the:',
    options: ['Period', 'Amplitude', 'Wavelength', 'Frequency'],
    correctIndex: 2,
    explanation: 'A displacement versus position graph is a snapshot of the wave, so the crest-to-crest spacing along the position axis is one wavelength. The period would come from a displacement versus time graph.',
    partNumber: 3,
    partTitle: 'Reading Wave Graphs',
  },
  {
    id: 'wp-ent-3b',
    question: 'On a graph of displacement versus time for one point of a wave, the peaks are $0.50\\,\\text{s}$ apart. What is the frequency of the wave?',
    options: ['$2.0\\,\\text{Hz}$', '$0.50\\,\\text{Hz}$', '$1.0\\,\\text{Hz}$', '$4.0\\,\\text{Hz}$'],
    correctIndex: 0,
    explanation: 'Peaks on a time axis are one period apart, so $T = 0.50\\,\\text{s}$ and $f = \\frac{1}{T} = 2.0\\,\\text{Hz}$.',
    partNumber: 3,
    partTitle: 'Reading Wave Graphs',
  },

  // Part 4: What Sets Wave Speed
  {
    id: 'wp-ent-4a',
    question: 'The speed of a wave on a stretched string is determined by:',
    options: ['The tension and the mass per unit length of the string', 'The frequency at which the end of the string is shaken', 'The amplitude with which the end of the string is shaken', 'The wavelength chosen by the person shaking the string'],
    correctIndex: 0,
    explanation: 'For a string, $v = \\sqrt{F_T/\\mu}$: the medium sets the speed. The source sets the frequency, and the wavelength then adjusts so that $\\lambda = v/f$.',
    partNumber: 4,
    partTitle: 'What Sets Wave Speed',
  },
  {
    id: 'wp-ent-4b',
    question: 'Waves travel at $10\\,\\text{m/s}$ on a string. The tension is made 9 times as large, and nothing else changes. What is the new wave speed?',
    options: ['$90\\,\\text{m/s}$', '$3.3\\,\\text{m/s}$', '$30\\,\\text{m/s}$', '$10\\,\\text{m/s}$'],
    correctIndex: 2,
    explanation: 'Wave speed is proportional to the square root of the tension, so 9 times the tension gives $\\sqrt{9} = 3$ times the speed: $30\\,\\text{m/s}$.',
    partNumber: 4,
    partTitle: 'What Sets Wave Speed',
  },

  // Part 5: Energy, Amplitude, and Intensity
  {
    id: 'wp-ent-5a',
    question: 'For a mechanical wave of a given frequency in a given medium, the energy the wave carries is proportional to:',
    options: ['The amplitude squared', 'The amplitude', 'The square root of the amplitude', 'The amplitude cubed'],
    correctIndex: 0,
    explanation: 'Wave energy grows as amplitude squared, so doubling the amplitude carries 4 times the energy.',
    partNumber: 5,
    partTitle: 'Energy, Amplitude, and Intensity',
  },
  {
    id: 'wp-ent-5b',
    question: 'Sound spreads equally in all directions from a small source. Doubling the distance from the source makes the intensity:',
    options: ['One-half as large', 'Twice as large', 'One-fourth as large', 'The same as before'],
    correctIndex: 2,
    explanation: 'The power spreads over a sphere of area $4\\pi r^2$, so $I \\propto 1/r^2$, and doubling $r$ divides the intensity by 4.',
    partNumber: 5,
    partTitle: 'Energy, Amplitude, and Intensity',
  },

  // Part 6: Boundaries and Superposition
  {
    id: 'wp-ent-6a',
    question: 'A pulse with displacement $+2\\,\\text{cm}$ and a pulse with displacement $-5\\,\\text{cm}$ overlap at one point on a string. What is the displacement at that point?',
    options: ['$+7\\,\\text{cm}$', '$+3\\,\\text{cm}$', '$-3\\,\\text{cm}$', '$-7\\,\\text{cm}$'],
    correctIndex: 2,
    explanation: 'By superposition, overlapping displacements add with their signs: $(+2) + (-5) = -3\\,\\text{cm}$.',
    partNumber: 6,
    partTitle: 'Boundaries and Superposition',
  },
  {
    id: 'wp-ent-6b',
    question: 'A pulse on a rope reflects from an end tied to a light ring that slides freely on a smooth pole. The reflected pulse is:',
    options: ['Inverted, on the opposite side from the incoming pulse', 'Upright, on the same side as the incoming pulse', 'Absent, because the free end absorbs the pulse', 'Inverted, and slower than the incoming pulse'],
    correctIndex: 1,
    explanation: 'A free end overshoots and returns an upright pulse; a fixed end would return an inverted one. The reflected pulse travels on the same rope, so its speed is unchanged.',
    partNumber: 6,
    partTitle: 'Boundaries and Superposition',
  },

  // Part 7: Synthesis & AP Review
  {
    id: 'wp-ent-7a',
    question: 'A periodic wave passes from one medium into another in which it travels more slowly. What happens to its frequency and wavelength?',
    options: ['The frequency decreases and the wavelength is unchanged', 'The frequency is unchanged and the wavelength increases', 'The frequency and the wavelength both decrease', 'The frequency is unchanged and the wavelength decreases'],
    correctIndex: 3,
    explanation: 'The boundary oscillates at the source frequency, so the frequency is unchanged. With a lower speed, $\\lambda = v/f$ is shorter.',
    partNumber: 7,
    partTitle: 'Synthesis & AP Review',
  },
  {
    id: 'wp-ent-7b',
    question: 'A wave on a string travels at $12\\,\\text{m/s}$ with a wavelength of $3.0\\,\\text{m}$. The amplitude is doubled and nothing else changes. What is the new wave speed?',
    options: ['$24\\,\\text{m/s}$', '$17\\,\\text{m/s}$', '$48\\,\\text{m/s}$', '$12\\,\\text{m/s}$'],
    correctIndex: 3,
    explanation: 'Wave speed is set by the medium (tension and mass per length), not by the amplitude, so it stays $12\\,\\text{m/s}$.',
    partNumber: 7,
    partTitle: 'Synthesis & AP Review',
  },
]

export function generateEntranceQuiz(): EntranceQuizQuestion[] {
  return shuffleArray(questions)
}

export function getEntranceQuizParts(): { partNumber: number; partTitle: string }[] {
  return [
    { partNumber: 1, partTitle: 'Transverse and Longitudinal Waves' },
    { partNumber: 2, partTitle: 'Describing a Periodic Wave' },
    { partNumber: 3, partTitle: 'Reading Wave Graphs' },
    { partNumber: 4, partTitle: 'What Sets Wave Speed' },
    { partNumber: 5, partTitle: 'Energy, Amplitude, and Intensity' },
    { partNumber: 6, partTitle: 'Boundaries and Superposition' },
    { partNumber: 7, partTitle: 'Synthesis & AP Review' },
  ]
}
