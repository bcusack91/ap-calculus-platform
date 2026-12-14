// Field fixture for the rendering audit (tests/lib/content-style-rules.test.ts).
// `svg` and `alt` never reach a math renderer and a typed answer key is shown
// as plain text, so their raw ^ / _ must NOT be flagged. The caption and an
// answer key that names an MCQ choice ARE rendered, so they must be flagged.
export const probeFields = {
  figure: {
    svg: '<svg xmlns="http://www.w3.org/2000/svg"><text>R_eq = 8</text></svg>',
    alt: 'A circuit with R_eq marked beside the battery.',
    caption: 'The two resistors combine to R_eq = 8 ohms.',
  },
  exercise: {
    question: 'Evaluate $e^{2}$ to three places.',
    correctAnswer: 'e^2',
  },
  mcq: {
    question: 'Which is the equivalent resistance?',
    options: ['R_eq = 8', 'R_eq = 4', 'R_eq = 2', 'R_eq = 16'],
    correctAnswer: 'R_eq = 8',
  },
}
