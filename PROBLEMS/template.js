// HOW TO ADD NEW PROBLEMS
// ───────────────────────
// 1. Copy this file (or any file in this folder) and rename it, e.g. "my-topic.js"
// 2. Edit the exports below — topics and problems are both optional.
//    - Add a topic only if you need a brand new category.
//    - Problem ids must be unique across ALL files.
// 3. Save. The app picks it up automatically on the next hot-reload (or `npm run dev` restart).

// ── TOPICS (optional) ────────────────────────────────────────────────────────
// Add an entry here only when introducing a topic that doesn't already exist.
// Remove this export entirely if you're adding problems to an existing topic.
export const topics = [
  {
    id: 'example-topic',       // unique slug — must match the `topic` field in your problems
    label: 'Example Topic',    // display name shown on the home screen
    color: '#f0a500',          // accent hex color for the topic card
  },
]

// ── PROBLEMS ─────────────────────────────────────────────────────────────────
export const problems = [

  // ── FORMAT 1: Multiple Choice ──────────────────────────────────────────────
  {
    id: 'ex-mc-1',               // globally unique string id
    topic: 'example-topic',      // must match a topic id (built-in or declared above)
    type: 'mc',

    question: 'Which of the following best describes a linear PDE?',

    choices: [                   // exactly 4 choices, displayed A / B / C / D
      'Coefficients and the unknown appear only to the first power, with no products of u or its derivatives',
      'The equation has constant coefficients',
      'The equation has exactly two independent variables',
      'The highest derivative is second order',
    ],

    answer: 0,                   // 0-based index into choices (0 = choice A is correct)

    explanation:
      'A PDE is linear when it is linear in the unknown u and all its partial derivatives — ' +
      'no products like u·uₓ, no powers like u², and the coefficients may depend on x and t but not on u.',
  },

  // ── FORMAT 2: Show-Answer (free response / derivation) ────────────────────
  {
    id: 'ex-sa-1',
    topic: 'example-topic',
    type: 'show-answer',

    question:
      'Classify the PDE  uₜₜ − 4uₓₓ = 0  and find the general solution.',

    // Use a template literal for multi-line solutions; monospace rendering is applied automatically.
    solution: `Classification:
  For Au_{tt} + Bu_{tx} + Cu_{xx} = 0 with A = 1, B = 0, C = −4:
  Discriminant Δ = B² − 4AC = 0 − 4(1)(−4) = 16 > 0  →  Hyperbolic

General solution:
  Factor the operator: (∂ₜ − 2∂ₓ)(∂ₜ + 2∂ₓ)u = 0

  Change of variables  ξ = x − 2t,  η = x + 2t  →  u_ξη = 0

  Integrate twice:
    u(x,t) = F(x − 2t) + G(x + 2t)

  where F and G are arbitrary C² functions determined by initial/boundary conditions.`,
  },
]
