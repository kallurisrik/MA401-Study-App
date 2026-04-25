const baseTopics = [
  { id: 'heat',        label: 'Heat Equation',      color: '#e05252' },
  { id: 'wave',        label: 'Wave Equation',       color: '#4c9be8' },
  { id: 'laplace',     label: 'Laplace & Poisson',   color: '#3dba7e' },
  { id: 'first-order', label: 'First-Order PDEs',    color: '#e89c3d' },
  { id: 'fourier',     label: 'Fourier Series',      color: '#a86ee8' },
];

const baseProblems = [
  // ── HEAT EQUATION ─────────────────────────────────────────────────────────
  {
    id: 'h1', topic: 'heat', type: 'mc',
    question: 'Which of the following is the 1D heat equation?',
    choices: [
      'uₜ = α uₓₓ',
      'uₜₜ = c² uₓₓ',
      'uₓₓ + uᵧᵧ = 0',
      'uₜ + c uₓ = 0',
    ],
    answer: 0,
    explanation: 'uₜ = α uₓₓ is the heat equation (α > 0 is thermal diffusivity). The second option is the wave equation, the third is Laplace\'s equation, and the fourth is the transport equation.',
  },
  {
    id: 'h2', topic: 'heat', type: 'mc',
    question: 'The steady-state solution of uₜ = uₓₓ on [0, L] with u(0) = 0 and u(L) = 0 satisfies which ODE?',
    choices: ['u″ = 0', 'u″ + λu = 0', 'u′ = 0', 'u″ − u = 0'],
    answer: 0,
    explanation: 'At steady state uₜ = 0, so the PDE reduces to uₓₓ = 0, i.e. u″ = 0. The general solution is u = Ax + B; the boundary conditions force A = B = 0.',
  },
  {
    id: 'h3', topic: 'heat', type: 'show-answer',
    question: 'Solve uₜ = uₓₓ on 0 < x < π, t > 0 with boundary conditions u(0,t) = u(π,t) = 0 and initial condition u(x,0) = f(x) using separation of variables.',
    solution: `Assume u(x,t) = X(x)T(t). Substituting gives:

  T′/T = X″/X = −λ

Spatial eigenvalue problem:
  X″ + λX = 0,  X(0) = X(π) = 0
  → λₙ = n²,  Xₙ(x) = sin(nx),  n = 1, 2, 3, …

Temporal ODE:
  T′ = −n²T  →  Tₙ(t) = e^(−n²t)

General solution (superposition):
  u(x,t) = Σ Bₙ sin(nx) e^(−n²t)
            n=1

Fourier coefficients from initial condition u(x,0) = f(x):
  Bₙ = (2/π) ∫₀^π f(x) sin(nx) dx`,
  },
  {
    id: 'h4', topic: 'heat', type: 'mc',
    question: 'Given uₜ = uₓₓ on (0, π) with Dirichlet BCs and u(x,0) = 3sin(2x) − sin(4x), the solution is:',
    choices: [
      '3e^(−4t) sin(2x) − e^(−16t) sin(4x)',
      '3e^(−2t) sin(2x) − e^(−4t) sin(4x)',
      '3sin(2x − 4t) − sin(4x − 16t)',
      '3e^(4t) sin(2x) − e^(16t) sin(4x)',
    ],
    answer: 0,
    explanation: 'Each mode sin(nx) decays as e^(−n²t). For the n=2 mode the decay is e^(−4t); for n=4 it is e^(−16t). Negative exponents: heat dissipates.',
  },
  {
    id: 'h5', topic: 'heat', type: 'show-answer',
    question: 'State the maximum principle for the heat equation and use it to prove uniqueness for the initial-boundary value problem on [0, L] × [0, T].',
    solution: `Maximum Principle:
Let u satisfy uₜ = α uₓₓ in the rectangle R = (0,L) × (0,T].
Then the maximum (and minimum) of u over the closure of R is
attained on the parabolic boundary:
  Γ = {t = 0} ∪ {x = 0} ∪ {x = L}.

Uniqueness proof:
Suppose u₁ and u₂ both solve the IBVP. Let w = u₁ − u₂.
Then  wₜ = α wₓₓ  in R,  with w = 0 on Γ.

By the maximum principle:  max w ≤ 0  and  min w ≥ 0.
Therefore w ≡ 0, so u₁ = u₂.  □`,
  },

  // ── WAVE EQUATION ─────────────────────────────────────────────────────────
  {
    id: 'w1', topic: 'wave', type: 'mc',
    question: 'D\'Alembert\'s solution to uₜₜ = c²uₓₓ with u(x,0) = f(x) and uₜ(x,0) = g(x) is:',
    choices: [
      'u = ½[f(x+ct) + f(x−ct)] + 1/(2c) ∫_{x−ct}^{x+ct} g(s) ds',
      'u = f(x+ct) + f(x−ct)',
      'u = ½[f(x+ct) − f(x−ct)] + 1/(2c) ∫ g ds',
      'u = f(x) cos(ct) + g(x) sin(ct)/c',
    ],
    answer: 0,
    explanation: 'D\'Alembert\'s formula decomposes the solution into right- and left-traveling waves from the initial displacement, plus the contribution of the initial velocity integrated over the characteristic strip.',
  },
  {
    id: 'w2', topic: 'wave', type: 'mc',
    question: 'The characteristic curves of uₜₜ = c²uₓₓ are families of lines:',
    choices: [
      'x ± ct = const',
      'x ± t/c = const',
      'x = const and t = const',
      'ct ± x² = const',
    ],
    answer: 0,
    explanation: 'Factoring the operator as (∂ₜ − c∂ₓ)(∂ₜ + c∂ₓ)u = 0 gives two families: x − ct = const (right-traveling) and x + ct = const (left-traveling).',
  },
  {
    id: 'w3', topic: 'wave', type: 'show-answer',
    question: 'Use D\'Alembert\'s formula to solve:\n  uₜₜ = uₓₓ  (c = 1)\n  u(x, 0) = sin x,   uₜ(x, 0) = 0',
    solution: `With g ≡ 0, D'Alembert's formula reduces to:
  u(x,t) = ½[f(x+t) + f(x−t)]
          = ½[sin(x+t) + sin(x−t)]

Apply the sum-to-product identity:
  sin(x+t) + sin(x−t) = 2 sin x cos t

Therefore:
  u(x,t) = sin(x) cos(t)

This is a standing wave: the string oscillates in place
with shape sin(x) and frequency 1.`,
  },
  {
    id: 'w4', topic: 'wave', type: 'show-answer',
    question: 'For the wave equation uₜₜ = c²uₓₓ on [0,L] with u(0,t) = u(L,t) = 0, define:\n  E(t) = ½ ∫₀ᴸ (uₜ² + c²uₓ²) dx\nProve E(t) is constant.',
    solution: `Differentiate under the integral:
  E′(t) = ∫₀ᴸ (uₜ uₜₜ + c² uₓ uₓₜ) dx

Substitute uₜₜ = c²uₓₓ:
  = ∫₀ᴸ (c²uₜ uₓₓ + c²uₓ uₓₜ) dx
  = c² ∫₀ᴸ ∂/∂x (uₜ uₓ) dx        [product rule]
  = c² [uₜ(L,t) uₓ(L,t) − uₜ(0,t) uₓ(0,t)]

Since u(0,t) = u(L,t) = 0 for all t, differentiating in t:
  uₜ(0,t) = uₜ(L,t) = 0

Therefore E′(t) = 0, so E(t) = E(0) is conserved.  □`,
  },
  {
    id: 'w5', topic: 'wave', type: 'mc',
    question: 'The general solution of uₜₜ = c²uₓₓ on the whole real line is:',
    choices: [
      'u(x,t) = F(x−ct) + G(x+ct)  for arbitrary C² functions F, G',
      'u(x,t) = F(x) G(t)  for arbitrary F, G',
      'u(x,t) = F(x² − c²t²)  for arbitrary F',
      'u(x,t) = Σ aₙ sin(nπx) e^(−n²t)',
    ],
    answer: 0,
    explanation: 'The change of variables ξ = x−ct, η = x+ct transforms the PDE to u_ξη = 0. Integrating twice gives u = F(ξ) + G(η) = F(x−ct) + G(x+ct).',
  },

  // ── LAPLACE & POISSON ─────────────────────────────────────────────────────
  {
    id: 'l1', topic: 'laplace', type: 'mc',
    question: 'Laplace\'s equation uₓₓ + uᵧᵧ = 0 is classified as:',
    choices: ['Elliptic', 'Parabolic', 'Hyperbolic', 'Mixed type'],
    answer: 0,
    explanation: 'For Au_{xx} + Bu_{xy} + Cu_{yy} = 0, the discriminant is Δ = B² − 4AC. Here A = C = 1, B = 0, so Δ = −4 < 0: elliptic.',
  },
  {
    id: 'l2', topic: 'laplace', type: 'mc',
    question: 'The maximum principle for harmonic functions states that a non-constant harmonic function on a bounded domain:',
    choices: [
      'Attains its max and min only on the boundary',
      'Is always positive in the interior',
      'Has no interior critical points of any kind',
      'Attains its maximum at the centroid',
    ],
    answer: 0,
    explanation: 'Strong maximum principle: if Δu = 0 in Ω and u is not constant, both the maximum and minimum are achieved on ∂Ω, never in the interior.',
  },
  {
    id: 'l3', topic: 'laplace', type: 'mc',
    question: 'If u is harmonic in a disk of radius r centered at x₀, the mean value property states:',
    choices: [
      'u(x₀) equals the average of u on the circle |x − x₀| = r',
      'u(x₀) equals the maximum of u on the circle',
      'u(x₀) = 0',
      'u(x₀) is the average of u on the annulus r/2 < |x−x₀| < r',
    ],
    answer: 0,
    explanation: 'Mean value property: u(x₀) = 1/(2πr) ∮ u dS. This holds for every r in the disk. It is both a consequence and a characterization of harmonicity.',
  },
  {
    id: 'l4', topic: 'laplace', type: 'show-answer',
    question: 'Solve Laplace\'s equation on a rectangle:\n  uₓₓ + uᵧᵧ = 0,  0 < x < a,  0 < y < b\nwith u = 0 on left, right, and bottom sides, and u(x, b) = f(x) on the top.',
    solution: `Separation of variables u(x,y) = X(x)Y(y):

  X″/X = −Y″/Y = −λ

BCs u(0,y) = u(a,y) = 0 give the X eigenvalue problem:
  X″ + λX = 0,  X(0) = X(a) = 0
  → λₙ = (nπ/a)²,  Xₙ = sin(nπx/a)

Y equation with Y(0) = 0:
  Y″ − λₙY = 0  →  Yₙ(y) = sinh(nπy/a)

General solution:
  u(x,y) = Σ Aₙ sin(nπx/a) sinh(nπy/a)

Apply u(x,b) = f(x) and use orthogonality:
  Aₙ = [2/a ∫₀ᵃ f(x) sin(nπx/a) dx] / sinh(nπb/a)`,
  },
  {
    id: 'l5', topic: 'laplace', type: 'show-answer',
    question: 'Prove uniqueness of solutions to the Dirichlet problem:\n  −Δu = f  in Ω,    u = g  on ∂Ω',
    solution: `Suppose u₁ and u₂ are two solutions. Set w = u₁ − u₂.

Then:  Δw = 0  in Ω   and   w = 0  on ∂Ω.

Multiply by w and integrate:
  ∫_Ω w Δw dx = 0

Green's first identity (integration by parts):
  −∫_Ω |∇w|² dx + ∮_{∂Ω} w ∂w/∂n dS = 0

The boundary integral vanishes since w = 0 on ∂Ω:
  ∫_Ω |∇w|² dx = 0

Since the integrand is non-negative:  ∇w = 0  in Ω.
Combined with w = 0 on ∂Ω:  w ≡ 0,  so u₁ = u₂.  □`,
  },

  // ── FIRST-ORDER PDEs ──────────────────────────────────────────────────────
  {
    id: 'f1', topic: 'first-order', type: 'mc',
    question: 'The general solution of the transport equation uₜ + c uₓ = 0 (c constant) is:',
    choices: [
      'u(x,t) = f(x − ct)  for arbitrary f',
      'u(x,t) = f(x + ct)',
      'u(x,t) = f(x) e^(−ct)',
      'u(x,t) = f(x) cos(ct)',
    ],
    answer: 0,
    explanation: 'Characteristics are lines x − ct = const. Along each one, du/dt = uₜ + c uₓ = 0, so u is constant. Hence u(x,t) = u(x−ct, 0) = f(x−ct): a wave traveling right at speed c.',
  },
  {
    id: 'f2', topic: 'first-order', type: 'mc',
    question: 'Along a characteristic of uₜ + c uₓ = 0, what is true?',
    choices: [
      'u is constant',
      'uₓ is constant',
      'uₜ = 0 and uₓ ≠ 0',
      'u = 0',
    ],
    answer: 0,
    explanation: 'Along a characteristic dx/dt = c, the total derivative is du/dt = uₜ + (dx/dt)uₓ = uₜ + cuₓ = 0, so u does not change.',
  },
  {
    id: 'f3', topic: 'first-order', type: 'show-answer',
    question: 'Use the method of characteristics to solve:\n  uₜ + 2uₓ = 0,   u(x, 0) = e^(−x²)',
    solution: `Characteristic ODEs (Lagrange-Charpit system):
  dt/ds = 1,   dx/ds = 2,   du/ds = 0

Integrate from initial point (x₀, 0):
  t = s
  x = x₀ + 2s = x₀ + 2t
  u = u(x₀, 0)  [constant along characteristic]

Eliminate the parameter:
  x₀ = x − 2t

Since u is constant along each characteristic:
  u(x,t) = u(x₀, 0) = e^(−x₀²)

Solution:
  u(x,t) = e^(−(x − 2t)²)

The Gaussian pulse translates to the right at speed 2.`,
  },
  {
    id: 'f4', topic: 'first-order', type: 'mc',
    question: 'The inviscid Burgers equation uₜ + u uₓ = 0 is classified as:',
    choices: [
      'Quasilinear first-order PDE',
      'Linear first-order PDE',
      'Semilinear first-order PDE',
      'Second-order hyperbolic PDE',
    ],
    answer: 0,
    explanation: 'The coefficient of uₓ is u itself (depends on the unknown), making the PDE quasilinear. It is not linear because the coefficient of uₓ is not a function of x and t alone.',
  },
  {
    id: 'f5', topic: 'first-order', type: 'show-answer',
    question: 'Solve the variable-coefficient PDE:\n  uₜ + x uₓ = 0,   u(x, 0) = sin x',
    solution: `Characteristic ODEs:
  dt/ds = 1,   dx/ds = x,   du/ds = 0

From dx/ds = x with x(0) = x₀:
  x(s) = x₀ eˢ

Since t = s, we get  x = x₀ eᵗ,  so  x₀ = x e^(−t).

u is constant along characteristics, so:
  u(x,t) = u(x₀, 0) = sin(x₀)

Solution:
  u(x,t) = sin(x e^(−t))

Note: characteristics x = x₀ eᵗ fan out as t increases.
As t → ∞ the solution flattens toward u = sin(0) = 0 for x near 0.`,
  },

  // ── FOURIER SERIES ────────────────────────────────────────────────────────
  {
    id: 'fs1', topic: 'fourier', type: 'mc',
    question: 'The Fourier sine series coefficients of f on (0, L) are:',
    choices: [
      'bₙ = (2/L) ∫₀ᴸ f(x) sin(nπx/L) dx',
      'bₙ = (1/L) ∫₀ᴸ f(x) sin(nπx/L) dx',
      'bₙ = (2/L) ∫₀ᴸ f(x) cos(nπx/L) dx',
      'bₙ = ∫₀ᴸ f(x) sin(nπx/L) dx',
    ],
    answer: 0,
    explanation: 'The functions sin(nπx/L) are orthogonal on (0,L) with norm² = L/2. Projecting f onto the nth basis vector and dividing by the norm² gives the factor 2/L.',
  },
  {
    id: 'fs2', topic: 'fourier', type: 'mc',
    question: 'Parseval\'s identity for f ~ a₀/2 + Σ[aₙcos(nπx/L) + bₙsin(nπx/L)] states:',
    choices: [
      '(1/L) ∫₋ᴸᴸ |f|² dx  =  a₀²/2 + Σ(aₙ² + bₙ²)',
      '∫₋ᴸᴸ |f|² dx  =  Σ(aₙ² + bₙ²)',
      '(1/L) ∫₋ᴸᴸ f dx  =  a₀',
      'Σ |aₙ|  <  ∞',
    ],
    answer: 0,
    explanation: 'Parseval\'s identity equates the L²-norm of f with the ℓ²-norm of its Fourier coefficients. It follows from completeness of the Fourier basis in L²(−L, L).',
  },
  {
    id: 'fs3', topic: 'fourier', type: 'show-answer',
    question: 'Find the Fourier sine series of f(x) = 1 on 0 < x < π.',
    solution: `Fourier sine series: f(x) ~ Σ bₙ sin(nx)

  bₙ = (2/π) ∫₀^π sin(nx) dx
     = (2/π) [−cos(nx)/n]₀^π
     = (2/nπ)(1 − cos(nπ))
     = (2/nπ)(1 − (−1)ⁿ)

Therefore:
  bₙ = 4/(nπ)  if n is odd
  bₙ = 0       if n is even

Fourier sine series:
  1 ~ (4/π)[sin x + sin(3x)/3 + sin(5x)/5 + ···]

Bonus — Leibniz formula: set x = π/2:
  1 = (4/π)[1 − 1/3 + 1/5 − ···]  →  π/4 = 1 − 1/3 + 1/5 − ···`,
  },
  {
    id: 'fs4', topic: 'fourier', type: 'mc',
    question: 'At a jump discontinuity x₀ of a piecewise smooth function f, the Fourier series converges to:',
    choices: [
      '½ [f(x₀⁺) + f(x₀⁻)]',
      'f(x₀⁺)',
      'f(x₀⁻)',
      '0',
    ],
    answer: 0,
    explanation: 'By the Dirichlet–Jordan theorem, the Fourier series of a piecewise smooth function converges pointwise to the average of its one-sided limits at every point.',
  },
  {
    id: 'fs5', topic: 'fourier', type: 'show-answer',
    question: 'Find the Fourier sine series of f(x) = x on (0, π), then write the solution to:\n  uₜ = uₓₓ,   u(0,t) = u(π,t) = 0,   u(x,0) = x',
    solution: `Step 1 — Fourier sine coefficients of f(x) = x on (0, π):

  bₙ = (2/π) ∫₀^π x sin(nx) dx

Integrate by parts (u = x, dv = sin(nx) dx):
  = (2/π) [−x cos(nx)/n + sin(nx)/n²]₀^π
  = (2/π)(−π cos(nπ)/n)
  = (−1)^(n+1) · 2/n

Step 2 — Solution by superposition:
Each mode sin(nx) decays as e^(−n²t), so:

  u(x,t) = Σ_{n=1}^∞  (−1)^(n+1) (2/n) sin(nx) e^(−n²t)

Check: at t = 0 this is the Fourier sine series of x. ✓`,
  },
];

// ── Auto-load all files from the PROBLEMS folder ──────────────────────────────
// Vite resolves import.meta.glob at build time; each new *.js file is picked up
// automatically on the next hot-reload or build without any manual import.
const problemModules = import.meta.glob('../PROBLEMS/*.js', { eager: true });

const extraTopics = [];
const extraProblems = [];

for (const mod of Object.values(problemModules)) {
  if (mod.topics)   extraTopics.push(...mod.topics);
  if (mod.problems) extraProblems.push(...mod.problems);
}

// Merge: base data first, then anything from PROBLEMS/. Topic ids are deduplicated
// so a PROBLEMS file can safely re-declare an existing topic without creating a duplicate.
const seenTopicIds = new Set(baseTopics.map(t => t.id));
const newTopics = extraTopics.filter(t => !seenTopicIds.has(t.id));

export const topics   = [...baseTopics, ...newTopics];
export const problems = [...baseProblems, ...extraProblems];
