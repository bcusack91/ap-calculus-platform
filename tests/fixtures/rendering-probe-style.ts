// Style fixture: renders without errors, but every value breaks one of the
// W8 style rules (scripts/lib/content-style-rules.ts). The gate must WARN on
// each kind and still PASS (style findings never fail a merge).
export const probeStyle = {
  unit: 'The car moves at $12\\ m/s^{2}$ for a while.',
  caret: 'Write the number as 3.2 x 10^5 in plain text.',
  unicodeOp: 'Solve $3x − 5 = 10$ for $x$.',
  question: {
    question: 'Which value is largest?',
    options: ['$\\frac{1}{2}$', '3/4', '$\\frac{2}{3}$', '5/8'],
  },
}
