import type { EntranceQuizQuestion } from './moles-molar-mass'
import { shuffleArray } from '@/lib/shuffle-options'

const questions: EntranceQuizQuestion[] = [
  // Part 1: Sound as a Pressure Wave
  {
    id: 'sw-ent-1a',
    question: 'Sound waves in air are:',
    options: ['Longitudinal mechanical waves', 'Transverse mechanical waves', 'Longitudinal electromagnetic waves', 'Transverse electromagnetic waves'],
    correctIndex: 0,
    explanation: 'Sound is a mechanical wave that needs a medium, and the air oscillates back and forth along the direction the sound travels, so it is longitudinal.',
    partNumber: 1,
    partTitle: 'Sound as a Pressure Wave',
  },
  {
    id: 'sw-ent-1b',
    question: 'The pitch of a sound is determined mainly by its:',
    options: ['Amplitude', 'Frequency', 'Speed', 'Intensity'],
    correctIndex: 1,
    explanation: 'Pitch is how high or low a sound seems, and it follows the frequency. Amplitude and intensity set the loudness.',
    partNumber: 1,
    partTitle: 'Sound as a Pressure Wave',
  },

  // Part 2: The Speed of Sound
  {
    id: 'sw-ent-2a',
    question: 'Sound travels at $340\\,\\text{m/s}$ in air. What is the wavelength of a $170\\,\\text{Hz}$ tone?',
    options: ['$0.50\\,\\text{m}$', '$1.0\\,\\text{m}$', '$2.0\\,\\text{m}$', '$4.0\\,\\text{m}$'],
    correctIndex: 2,
    explanation: '$\\lambda = \\frac{v}{f} = \\frac{340\\,\\text{m/s}}{170\\,\\text{Hz}} = 2.0\\,\\text{m}$.',
    partNumber: 2,
    partTitle: 'The Speed of Sound',
  },
  {
    id: 'sw-ent-2b',
    question: 'Which change increases the speed of sound in the air of a room?',
    options: ['Raising the air temperature', 'Raising the sound\'s frequency', 'Raising the sound\'s volume', 'Using a longer wavelength'],
    correctIndex: 0,
    explanation: 'The speed of sound is set by the medium, and in air it rises with temperature. In a given medium, frequency, volume, and wavelength do not change the speed.',
    partNumber: 2,
    partTitle: 'The Speed of Sound',
  },

  // Part 3: Intensity and Loudness
  {
    id: 'sw-ent-3a',
    question: 'Sound intensity is defined as:',
    options: ['Force per unit area', 'Energy per unit time', 'Energy per unit mass', 'Power per unit area'],
    correctIndex: 3,
    explanation: 'Intensity is the power a wave delivers per unit area, measured in $\\text{W/m}^2$. Force per unit area is pressure, and energy per unit time is power.',
    partNumber: 3,
    partTitle: 'Intensity and Loudness',
  },
  {
    id: 'sw-ent-3b',
    question: 'A small speaker sends sound equally in all directions. The intensity is $0.36\\,\\text{W/m}^2$ at $1.0\\,\\text{m}$. What is the intensity at $3.0\\,\\text{m}$?',
    options: ['$0.12\\,\\text{W/m}^2$', '$0.012\\,\\text{W/m}^2$', '$3.2\\,\\text{W/m}^2$', '$0.040\\,\\text{W/m}^2$'],
    correctIndex: 3,
    explanation: 'Intensity falls as $1/r^2$: tripling the distance divides it by 9, so $\\frac{0.36}{9} = 0.040\\,\\text{W/m}^2$.',
    partNumber: 3,
    partTitle: 'Intensity and Loudness',
  },

  // Part 4: The Doppler Effect: Moving Sources
  {
    id: 'sw-ent-4a',
    question: 'A siren moves toward a stationary listener. Compared with the frequency the siren emits, the frequency the listener hears is:',
    options: ['Lower', 'The same', 'Higher', 'Zero'],
    correctIndex: 2,
    explanation: 'A source moving toward a listener crowds its wavefronts together ahead of it, so the listener receives a shorter wavelength and a higher frequency.',
    partNumber: 4,
    partTitle: 'The Doppler Effect: Moving Sources',
  },
  {
    id: 'sw-ent-4b',
    question: 'For a sound source moving toward a listener, why is the wavelength reaching the listener shorter?',
    options: ['The source moves forward between emitting crests', 'Sound moves faster in the direction the source moves', 'The source pushes the air ahead, squeezing each wave', 'The source vibrates faster while it is moving'],
    correctIndex: 0,
    explanation: 'Each crest leaves at the speed of sound, but the source follows it before emitting the next crest, so the crests ahead are closer together. The speed of sound in the air does not depend on the motion of the source, and the source does not squeeze the waves after they leave it.',
    partNumber: 4,
    partTitle: 'The Doppler Effect: Moving Sources',
  },

  // Part 5: The Doppler Effect: Moving Listeners and Light
  {
    id: 'sw-ent-5a',
    question: 'Light from a distant galaxy is redshifted: its spectral lines appear at longer wavelengths than when emitted. The galaxy is:',
    options: ['Moving toward Earth', 'At rest relative to Earth', 'Moving away from Earth', 'Moving across our line of sight'],
    correctIndex: 2,
    explanation: 'A longer observed wavelength means the source is receding along the line of sight. Motion toward Earth would shorten the wavelength (blueshift).',
    partNumber: 5,
    partTitle: 'The Doppler Effect: Moving Listeners and Light',
  },
  {
    id: 'sw-ent-5b',
    question: 'A listener runs toward a stationary speaker that plays a steady tone. Compared with standing still, what changes for the listener?',
    options: ['The wavelength in the air shrinks', 'The speaker\'s frequency rises', 'Nothing that can be measured', 'The frequency heard rises'],
    correctIndex: 3,
    explanation: 'The listener meets crests more often, so the frequency heard rises. The source is at rest, so the wavelength in the air and the emitted frequency are unchanged.',
    partNumber: 5,
    partTitle: 'The Doppler Effect: Moving Listeners and Light',
  },

  // Part 6: Beats and Sound Quality
  {
    id: 'sw-ent-6a',
    question: 'Tones of $330\\,\\text{Hz}$ and $336\\,\\text{Hz}$ sound together. What is the beat frequency?',
    options: ['$3\\,\\text{Hz}$', '$333\\,\\text{Hz}$', '$666\\,\\text{Hz}$', '$6\\,\\text{Hz}$'],
    correctIndex: 3,
    explanation: 'The beat frequency is the difference of the two frequencies: $336 - 330 = 6\\,\\text{Hz}$.',
    partNumber: 6,
    partTitle: 'Beats and Sound Quality',
  },
  {
    id: 'sw-ent-6b',
    question: 'Two instruments play the same note at the same loudness, yet they sound different. This difference in sound quality is called:',
    options: ['Pitch', 'Timbre', 'Intensity', 'Beats'],
    correctIndex: 1,
    explanation: 'Timbre comes from the mix of harmonics each instrument adds to the same fundamental. Pitch and intensity are the same here, and beats come from two slightly different frequencies.',
    partNumber: 6,
    partTitle: 'Beats and Sound Quality',
  },

  // Part 7: Synthesis & AP Review
  {
    id: 'sw-ent-7a',
    question: 'A sound wave passes from water into air, where it travels more slowly. Its wavelength:',
    options: ['Decreases', 'Increases', 'Stays the same', 'Drops to zero'],
    correctIndex: 0,
    explanation: 'The frequency stays the same across the boundary, so with a lower speed, $\\lambda = v/f$ decreases.',
    partNumber: 7,
    partTitle: 'Synthesis & AP Review',
  },
  {
    id: 'sw-ent-7b',
    question: 'A stationary speaker emits a $500\\,\\text{Hz}$ tone. A listener drives directly away from it at a steady speed. The listener hears a frequency that is:',
    options: ['Above 500 Hz', 'Exactly 500 Hz', 'Below 500 Hz', 'Rising over time'],
    correctIndex: 2,
    explanation: 'Moving away, the listener meets crests less often than if standing still, so the frequency heard is lower and, at a steady speed, constant.',
    partNumber: 7,
    partTitle: 'Synthesis & AP Review',
  },
]

export function generateEntranceQuiz(): EntranceQuizQuestion[] {
  return shuffleArray(questions)
}

export function getEntranceQuizParts(): { partNumber: number; partTitle: string }[] {
  return [
    { partNumber: 1, partTitle: 'Sound as a Pressure Wave' },
    { partNumber: 2, partTitle: 'The Speed of Sound' },
    { partNumber: 3, partTitle: 'Intensity and Loudness' },
    { partNumber: 4, partTitle: 'The Doppler Effect: Moving Sources' },
    { partNumber: 5, partTitle: 'The Doppler Effect: Moving Listeners and Light' },
    { partNumber: 6, partTitle: 'Beats and Sound Quality' },
    { partNumber: 7, partTitle: 'Synthesis & AP Review' },
  ]
}
