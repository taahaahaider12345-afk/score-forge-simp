export type Formula = {
  id: string;
  title: string;
  expr: string; // LaTeX-style, wrapped in $...$ for inline or $$...$$ for block
  note?: string;
  important?: boolean;
};

export type FormulaTopic = {
  slug: string;
  name: string;
  formulas: Formula[];
};

export type FormulaSubject = {
  slug: "math" | "physics";
  name: string;
  blurb: string;
  topics: FormulaTopic[];
};

const F = (
  id: string,
  title: string,
  expr: string,
  opts: { note?: string; important?: boolean } = {},
): Formula => ({ id, title, expr, ...opts });

export const mathSubject: FormulaSubject = {
  slug: "math",
  name: "Mathematics",
  blurb: "Algebra, trig, calculus, geometry and more — entry test essentials.",
  topics: [
    {
      slug: "algebra",
      name: "Algebra",
      formulas: [
        F("a1", "Square of sum", "$(a+b)^2 = a^2 + 2ab + b^2$", { important: true }),
        F("a2", "Square of difference", "$(a-b)^2 = a^2 - 2ab + b^2$", { important: true }),
        F("a3", "Difference of squares", "$a^2 - b^2 = (a-b)(a+b)$", { important: true }),
        F("a4", "Cube of sum", "$(a+b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$"),
        F("a5", "Cube of difference", "$(a-b)^3 = a^3 - 3a^2b + 3ab^2 - b^3$"),
        F("a6", "Sum of cubes", "$a^3 + b^3 = (a+b)(a^2-ab+b^2)$"),
        F("a7", "Difference of cubes", "$a^3 - b^3 = (a-b)(a^2+ab+b^2)$"),
        F("a8", "Quadratic formula", "$x = \\dfrac{-b \\pm \\sqrt{b^2-4ac}}{2a}$", { important: true }),
        F("a9", "Sum of roots", "$\\alpha + \\beta = -\\dfrac{b}{a}$"),
        F("a10", "Product of roots", "$\\alpha\\beta = \\dfrac{c}{a}$"),
        F("a11", "Discriminant", "$D = b^2 - 4ac$", { note: "D>0 real distinct, D=0 equal, D<0 complex" }),
      ],
    },
    {
      slug: "trigonometry",
      name: "Trigonometry",
      formulas: [
        F("t1", "Pythagorean identity", "$\\sin^2\\theta + \\cos^2\\theta = 1$", { important: true }),
        F("t2", "Tan identity", "$1 + \\tan^2\\theta = \\sec^2\\theta$"),
        F("t3", "Cot identity", "$1 + \\cot^2\\theta = \\csc^2\\theta$"),
        F("t4", "Sine of sum", "$\\sin(A\\pm B) = \\sin A\\cos B \\pm \\cos A\\sin B$"),
        F("t5", "Cosine of sum", "$\\cos(A\\pm B) = \\cos A\\cos B \\mp \\sin A\\sin B$"),
        F("t6", "Tan of sum", "$\\tan(A\\pm B) = \\dfrac{\\tan A \\pm \\tan B}{1 \\mp \\tan A\\tan B}$"),
        F("t7", "Double angle sine", "$\\sin 2\\theta = 2\\sin\\theta\\cos\\theta$", { important: true }),
        F("t8", "Double angle cosine", "$\\cos 2\\theta = \\cos^2\\theta - \\sin^2\\theta = 1 - 2\\sin^2\\theta$"),
        F("t9", "Law of sines", "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$"),
        F("t10", "Law of cosines", "$c^2 = a^2 + b^2 - 2ab\\cos C$"),
      ],
    },
    {
      slug: "differentiation",
      name: "Differentiation",
      formulas: [
        F("d1", "Power rule", "$\\dfrac{d}{dx}x^n = nx^{n-1}$", { important: true }),
        F("d2", "Product rule", "$(uv)' = u'v + uv'$"),
        F("d3", "Quotient rule", "$\\left(\\dfrac{u}{v}\\right)' = \\dfrac{u'v - uv'}{v^2}$"),
        F("d4", "Chain rule", "$\\dfrac{dy}{dx} = \\dfrac{dy}{du}\\cdot\\dfrac{du}{dx}$", { important: true }),
        F("d5", "Sine", "$\\dfrac{d}{dx}\\sin x = \\cos x$"),
        F("d6", "Cosine", "$\\dfrac{d}{dx}\\cos x = -\\sin x$"),
        F("d7", "Tan", "$\\dfrac{d}{dx}\\tan x = \\sec^2 x$"),
        F("d8", "Exponential", "$\\dfrac{d}{dx}e^x = e^x$"),
        F("d9", "Natural log", "$\\dfrac{d}{dx}\\ln x = \\dfrac{1}{x}$"),
      ],
    },
    {
      slug: "integration",
      name: "Integration",
      formulas: [
        F("i1", "Power rule", "$\\int x^n\\,dx = \\dfrac{x^{n+1}}{n+1} + C,\\ n\\neq -1$", { important: true }),
        F("i2", "Reciprocal", "$\\int \\dfrac{1}{x}\\,dx = \\ln|x| + C$"),
        F("i3", "Exponential", "$\\int e^x\\,dx = e^x + C$"),
        F("i4", "Sine", "$\\int \\sin x\\,dx = -\\cos x + C$"),
        F("i5", "Cosine", "$\\int \\cos x\\,dx = \\sin x + C$"),
        F("i6", "Sec squared", "$\\int \\sec^2 x\\,dx = \\tan x + C$"),
        F("i7", "By parts", "$\\int u\\,dv = uv - \\int v\\,du$", { important: true }),
      ],
    },
    {
      slug: "calculus",
      name: "Calculus (Limits)",
      formulas: [
        F("c1", "Standard limit sin", "$\\lim_{x\\to 0}\\dfrac{\\sin x}{x} = 1$", { important: true }),
        F("c2", "1-cos limit", "$\\lim_{x\\to 0}\\dfrac{1-\\cos x}{x^2} = \\dfrac{1}{2}$"),
        F("c3", "Exponential limit", "$\\lim_{x\\to 0}\\dfrac{e^x-1}{x} = 1$"),
        F("c4", "Log limit", "$\\lim_{x\\to 0}\\dfrac{\\ln(1+x)}{x} = 1$"),
        F("c5", "e definition", "$\\lim_{n\\to\\infty}\\left(1+\\dfrac{1}{n}\\right)^n = e$"),
      ],
    },
    {
      slug: "coordinate-geometry",
      name: "Coordinate Geometry",
      formulas: [
        F("cg1", "Distance", "$d = \\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2}$", { important: true }),
        F("cg2", "Midpoint", "$M = \\left(\\dfrac{x_1+x_2}{2},\\dfrac{y_1+y_2}{2}\\right)$"),
        F("cg3", "Slope", "$m = \\dfrac{y_2-y_1}{x_2-x_1}$", { important: true }),
        F("cg4", "Point-slope", "$y - y_1 = m(x - x_1)$"),
        F("cg5", "Slope-intercept", "$y = mx + c$"),
        F("cg6", "General line", "$ax + by + c = 0$"),
        F("cg7", "Distance point to line", "$d = \\dfrac{|ax_0+by_0+c|}{\\sqrt{a^2+b^2}}$"),
        F("cg8", "Parallel lines", "$m_1 = m_2$"),
        F("cg9", "Perpendicular lines", "$m_1 m_2 = -1$"),
      ],
    },
    {
      slug: "conics",
      name: "Conics",
      formulas: [
        F("co1", "Circle", "$(x-h)^2 + (y-k)^2 = r^2$", { important: true }),
        F("co2", "Parabola (right)", "$y^2 = 4ax$"),
        F("co3", "Ellipse", "$\\dfrac{x^2}{a^2} + \\dfrac{y^2}{b^2} = 1$"),
        F("co4", "Hyperbola", "$\\dfrac{x^2}{a^2} - \\dfrac{y^2}{b^2} = 1$"),
        F("co5", "Eccentricity ellipse", "$e = \\sqrt{1 - b^2/a^2}$"),
        F("co6", "Eccentricity hyperbola", "$e = \\sqrt{1 + b^2/a^2}$"),
      ],
    },
    {
      slug: "sequences-series",
      name: "Sequences & Series",
      formulas: [
        F("ss1", "AP nth term", "$a_n = a + (n-1)d$", { important: true }),
        F("ss2", "AP sum", "$S_n = \\dfrac{n}{2}[2a + (n-1)d]$"),
        F("ss3", "GP nth term", "$a_n = ar^{n-1}$"),
        F("ss4", "GP sum", "$S_n = \\dfrac{a(1-r^n)}{1-r},\\ r\\neq 1$"),
        F("ss5", "Infinite GP", "$S_\\infty = \\dfrac{a}{1-r},\\ |r|<1$"),
        F("ss6", "Sum of first n", "$\\sum_{k=1}^{n} k = \\dfrac{n(n+1)}{2}$"),
        F("ss7", "Sum of squares", "$\\sum_{k=1}^{n} k^2 = \\dfrac{n(n+1)(2n+1)}{6}$"),
      ],
    },
    {
      slug: "logarithms",
      name: "Logarithms",
      formulas: [
        F("l1", "Product", "$\\log(ab) = \\log a + \\log b$", { important: true }),
        F("l2", "Quotient", "$\\log(a/b) = \\log a - \\log b$"),
        F("l3", "Power", "$\\log(a^n) = n\\log a$"),
        F("l4", "Change of base", "$\\log_b a = \\dfrac{\\log a}{\\log b}$"),
        F("l5", "Identity", "$\\log_a a = 1,\\ \\log_a 1 = 0$"),
      ],
    },
    {
      slug: "matrices",
      name: "Matrices",
      formulas: [
        F("m1", "2x2 determinant", "$|A| = ad - bc$", { important: true }),
        F("m2", "Inverse 2x2", "$A^{-1} = \\dfrac{1}{|A|}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix}$"),
        F("m3", "Transpose", "$(A^T)^T = A,\\ (AB)^T = B^T A^T$"),
        F("m4", "Det product", "$|AB| = |A||B|$"),
        F("m5", "Singular", "$A^{-1}\\text{ exists} \\iff |A| \\neq 0$"),
      ],
    },
    {
      slug: "probability",
      name: "Probability",
      formulas: [
        F("p1", "Basic", "$P(E) = \\dfrac{n(E)}{n(S)}$", { important: true }),
        F("p2", "Complement", "$P(\\bar{E}) = 1 - P(E)$"),
        F("p3", "Addition", "$P(A\\cup B) = P(A) + P(B) - P(A\\cap B)$"),
        F("p4", "Independent", "$P(A\\cap B) = P(A)P(B)$"),
        F("p5", "Conditional", "$P(A|B) = \\dfrac{P(A\\cap B)}{P(B)}$"),
      ],
    },
    {
      slug: "permutation-combination",
      name: "Permutation & Combination",
      formulas: [
        F("pc1", "Permutations", "$^nP_r = \\dfrac{n!}{(n-r)!}$", { important: true }),
        F("pc2", "Combinations", "$^nC_r = \\dfrac{n!}{r!(n-r)!}$", { important: true }),
        F("pc3", "Symmetry", "$^nC_r = {}^nC_{n-r}$"),
        F("pc4", "Pascal", "$^nC_r + {}^nC_{r-1} = {}^{n+1}C_r$"),
        F("pc5", "Binomial", "$(a+b)^n = \\sum_{r=0}^{n}{}^nC_r a^{n-r}b^r$"),
      ],
    },
    {
      slug: "vectors",
      name: "Vectors",
      formulas: [
        F("v1", "Magnitude", "$|\\vec{a}| = \\sqrt{a_1^2+a_2^2+a_3^2}$", { important: true }),
        F("v2", "Dot product", "$\\vec{a}\\cdot\\vec{b} = |\\vec{a}||\\vec{b}|\\cos\\theta$"),
        F("v3", "Components dot", "$\\vec{a}\\cdot\\vec{b} = a_1b_1+a_2b_2+a_3b_3$"),
        F("v4", "Cross magnitude", "$|\\vec{a}\\times\\vec{b}| = |\\vec{a}||\\vec{b}|\\sin\\theta$"),
        F("v5", "Perpendicular", "$\\vec{a}\\cdot\\vec{b} = 0$"),
        F("v6", "Parallel", "$\\vec{a}\\times\\vec{b} = 0$"),
      ],
    },
    {
      slug: "geometry",
      name: "Geometry",
      formulas: [
        F("g1", "Triangle area", "$A = \\dfrac{1}{2}bh$"),
        F("g2", "Heron's", "$A = \\sqrt{s(s-a)(s-b)(s-c)},\\ s=\\tfrac{a+b+c}{2}$"),
        F("g3", "Circle area", "$A = \\pi r^2$", { important: true }),
        F("g4", "Circle circumference", "$C = 2\\pi r$"),
        F("g5", "Sphere volume", "$V = \\tfrac{4}{3}\\pi r^3$"),
        F("g6", "Cylinder volume", "$V = \\pi r^2 h$"),
        F("g7", "Cone volume", "$V = \\tfrac{1}{3}\\pi r^2 h$"),
      ],
    },
    {
      slug: "functions",
      name: "Functions",
      formulas: [
        F("f1", "Composition", "$(f\\circ g)(x) = f(g(x))$"),
        F("f2", "Inverse", "$f(f^{-1}(x)) = x$"),
        F("f3", "Even", "$f(-x) = f(x)$"),
        F("f4", "Odd", "$f(-x) = -f(x)$"),
        F("f5", "Domain quadratic", "$ax^2+bx+c\\ \\text{defined for all}\\ x\\in\\mathbb{R}$"),
      ],
    },
    {
      slug: "miscellaneous",
      name: "Miscellaneous Entry Test",
      formulas: [
        F("ms1", "Percentage change", "$\\%\\text{ change} = \\dfrac{\\text{new}-\\text{old}}{\\text{old}}\\times 100$"),
        F("ms2", "Simple interest", "$SI = \\dfrac{P\\cdot R\\cdot T}{100}$"),
        F("ms3", "Compound interest", "$A = P\\left(1+\\dfrac{R}{100}\\right)^T$"),
        F("ms4", "Average speed", "$v_{avg} = \\dfrac{2v_1 v_2}{v_1+v_2}$", { note: "Equal distances" }),
        F("ms5", "Work-time", "$\\dfrac{1}{T} = \\dfrac{1}{T_1}+\\dfrac{1}{T_2}$"),
      ],
    },
  ],
};

export const physicsSubject: FormulaSubject = {
  slug: "physics",
  name: "Physics",
  blurb: "Mechanics, waves, electricity, modern physics — fast revision.",
  topics: [
    {
      slug: "kinematics",
      name: "Kinematics",
      formulas: [
        F("k1", "First equation", "$v = u + at$", { important: true }),
        F("k2", "Second equation", "$s = ut + \\tfrac{1}{2}at^2$", { important: true }),
        F("k3", "Third equation", "$v^2 = u^2 + 2as$", { important: true }),
        F("k4", "Average velocity", "$\\bar{v} = \\dfrac{u+v}{2}$"),
        F("k5", "Projectile range", "$R = \\dfrac{u^2\\sin 2\\theta}{g}$"),
        F("k6", "Max height", "$H = \\dfrac{u^2\\sin^2\\theta}{2g}$"),
        F("k7", "Time of flight", "$T = \\dfrac{2u\\sin\\theta}{g}$"),
      ],
    },
    {
      slug: "dynamics",
      name: "Dynamics",
      formulas: [
        F("dy1", "Newton's 2nd", "$F = ma$", { important: true }),
        F("dy2", "Momentum", "$p = mv$"),
        F("dy3", "Impulse", "$J = F\\Delta t = \\Delta p$"),
        F("dy4", "Friction", "$f = \\mu N$"),
        F("dy5", "Weight", "$W = mg$"),
      ],
    },
    {
      slug: "work-energy",
      name: "Work & Energy",
      formulas: [
        F("we1", "Work", "$W = F\\cdot d\\cos\\theta$", { important: true }),
        F("we2", "KE", "$KE = \\tfrac{1}{2}mv^2$", { important: true }),
        F("we3", "PE (gravity)", "$PE = mgh$"),
        F("we4", "Elastic PE", "$U = \\tfrac{1}{2}kx^2$"),
        F("we5", "Power", "$P = \\dfrac{W}{t} = Fv$"),
      ],
    },
    {
      slug: "circular-motion",
      name: "Circular Motion",
      formulas: [
        F("cm1", "Centripetal accel", "$a_c = \\dfrac{v^2}{r} = \\omega^2 r$", { important: true }),
        F("cm2", "Centripetal force", "$F_c = \\dfrac{mv^2}{r}$"),
        F("cm3", "Angular velocity", "$\\omega = \\dfrac{2\\pi}{T} = 2\\pi f$"),
        F("cm4", "Linear-angular", "$v = r\\omega$"),
      ],
    },
    {
      slug: "oscillations",
      name: "Oscillations (SHM)",
      formulas: [
        F("os1", "Displacement", "$x = A\\sin(\\omega t + \\phi)$"),
        F("os2", "Time period (spring)", "$T = 2\\pi\\sqrt{\\dfrac{m}{k}}$", { important: true }),
        F("os3", "Time period (pendulum)", "$T = 2\\pi\\sqrt{\\dfrac{L}{g}}$", { important: true }),
        F("os4", "Max velocity", "$v_{max} = A\\omega$"),
        F("os5", "Total energy", "$E = \\tfrac{1}{2}m\\omega^2 A^2$"),
      ],
    },
    {
      slug: "waves",
      name: "Waves",
      formulas: [
        F("w1", "Wave speed", "$v = f\\lambda$", { important: true }),
        F("w2", "Period-frequency", "$T = \\dfrac{1}{f}$"),
        F("w3", "Doppler (approach)", "$f' = f\\dfrac{v}{v-v_s}$"),
        F("w4", "String wave", "$v = \\sqrt{\\dfrac{T}{\\mu}}$"),
      ],
    },
    {
      slug: "fluid-mechanics",
      name: "Fluid Mechanics",
      formulas: [
        F("fm1", "Pressure", "$P = \\dfrac{F}{A}$"),
        F("fm2", "Hydrostatic", "$P = \\rho g h$", { important: true }),
        F("fm3", "Buoyancy", "$F_b = \\rho_f V g$"),
        F("fm4", "Continuity", "$A_1 v_1 = A_2 v_2$"),
        F("fm5", "Bernoulli", "$P + \\tfrac{1}{2}\\rho v^2 + \\rho g h = \\text{const}$"),
      ],
    },
    {
      slug: "thermodynamics",
      name: "Thermodynamics",
      formulas: [
        F("th1", "Ideal gas", "$PV = nRT$", { important: true }),
        F("th2", "First law", "$\\Delta U = Q - W$"),
        F("th3", "Heat capacity", "$Q = mc\\Delta T$"),
        F("th4", "Efficiency", "$\\eta = 1 - \\dfrac{T_c}{T_h}$"),
        F("th5", "Latent heat", "$Q = mL$"),
      ],
    },
    {
      slug: "electrostatics",
      name: "Electrostatics",
      formulas: [
        F("es1", "Coulomb's law", "$F = k\\dfrac{q_1 q_2}{r^2}$", { important: true }),
        F("es2", "Electric field", "$E = \\dfrac{F}{q} = k\\dfrac{Q}{r^2}$"),
        F("es3", "Potential", "$V = k\\dfrac{Q}{r}$"),
        F("es4", "PE between charges", "$U = k\\dfrac{q_1 q_2}{r}$"),
        F("es5", "Capacitance", "$C = \\dfrac{Q}{V}$"),
        F("es6", "Energy in capacitor", "$U = \\tfrac{1}{2}CV^2$"),
      ],
    },
    {
      slug: "current-electricity",
      name: "Current Electricity",
      formulas: [
        F("ce1", "Ohm's law", "$V = IR$", { important: true }),
        F("ce2", "Power", "$P = VI = I^2R = \\dfrac{V^2}{R}$"),
        F("ce3", "Series R", "$R = R_1 + R_2 + \\cdots$"),
        F("ce4", "Parallel R", "$\\dfrac{1}{R} = \\dfrac{1}{R_1} + \\dfrac{1}{R_2} + \\cdots$"),
        F("ce5", "Charge", "$Q = It$"),
      ],
    },
    {
      slug: "magnetism",
      name: "Magnetism",
      formulas: [
        F("mg1", "Force on charge", "$F = qvB\\sin\\theta$", { important: true }),
        F("mg2", "Force on wire", "$F = BIL\\sin\\theta$"),
        F("mg3", "Field (long wire)", "$B = \\dfrac{\\mu_0 I}{2\\pi r}$"),
        F("mg4", "Solenoid", "$B = \\mu_0 n I$"),
      ],
    },
    {
      slug: "electromagnetism",
      name: "Electromagnetism",
      formulas: [
        F("em1", "Faraday's law", "$\\varepsilon = -\\dfrac{d\\Phi}{dt}$", { important: true }),
        F("em2", "Motional EMF", "$\\varepsilon = BLv$"),
        F("em3", "Transformer", "$\\dfrac{V_s}{V_p} = \\dfrac{N_s}{N_p}$"),
        F("em4", "Inductor energy", "$U = \\tfrac{1}{2}LI^2$"),
      ],
    },
    {
      slug: "optics",
      name: "Optics",
      formulas: [
        F("op1", "Lens/mirror", "$\\dfrac{1}{f} = \\dfrac{1}{v} - \\dfrac{1}{u}$", { important: true }),
        F("op2", "Magnification", "$m = \\dfrac{h_i}{h_o} = -\\dfrac{v}{u}$"),
        F("op3", "Snell's law", "$n_1\\sin\\theta_1 = n_2\\sin\\theta_2$"),
        F("op4", "Refractive index", "$n = \\dfrac{c}{v}$"),
        F("op5", "Critical angle", "$\\sin\\theta_c = \\dfrac{n_2}{n_1}$"),
      ],
    },
    {
      slug: "modern-physics",
      name: "Modern Physics",
      formulas: [
        F("mp1", "Photon energy", "$E = hf = \\dfrac{hc}{\\lambda}$", { important: true }),
        F("mp2", "Photoelectric", "$KE_{max} = hf - \\phi$"),
        F("mp3", "de Broglie", "$\\lambda = \\dfrac{h}{p}$"),
        F("mp4", "Mass-energy", "$E = mc^2$", { important: true }),
        F("mp5", "Bohr radius", "$r_n = n^2 a_0$"),
      ],
    },
    {
      slug: "nuclear-physics",
      name: "Nuclear Physics",
      formulas: [
        F("np1", "Decay law", "$N = N_0 e^{-\\lambda t}$", { important: true }),
        F("np2", "Half-life", "$t_{1/2} = \\dfrac{\\ln 2}{\\lambda}$"),
        F("np3", "Activity", "$A = \\lambda N$"),
        F("np4", "Mass defect", "$\\Delta m = Zm_p + Nm_n - M$"),
      ],
    },
    {
      slug: "electronics",
      name: "Electronics",
      formulas: [
        F("el1", "Diode (ideal)", "$V_D \\approx 0.7\\ \\text{V (Si)}$"),
        F("el2", "Transistor gain", "$\\beta = \\dfrac{I_C}{I_B}$"),
        F("el3", "Voltage gain", "$A_v = -\\dfrac{R_C}{R_E}$"),
      ],
    },
    {
      slug: "measurements",
      name: "Measurements & Errors",
      formulas: [
        F("me1", "Absolute error", "$\\Delta x = |x_{meas} - x_{true}|$"),
        F("me2", "Relative error", "$\\dfrac{\\Delta x}{x}$"),
        F("me3", "% error", "$\\dfrac{\\Delta x}{x}\\times 100$"),
        F("me4", "Sum/diff error", "$\\Delta z = \\Delta x + \\Delta y$"),
        F("me5", "Product error", "$\\dfrac{\\Delta z}{z} = \\dfrac{\\Delta x}{x} + \\dfrac{\\Delta y}{y}$"),
      ],
    },
    {
      slug: "vectors-phys",
      name: "Vectors",
      formulas: [
        F("vp1", "Resultant", "$R = \\sqrt{A^2 + B^2 + 2AB\\cos\\theta}$"),
        F("vp2", "Direction", "$\\tan\\alpha = \\dfrac{B\\sin\\theta}{A + B\\cos\\theta}$"),
        F("vp3", "Components", "$A_x = A\\cos\\theta,\\ A_y = A\\sin\\theta$"),
      ],
    },
    {
      slug: "constants",
      name: "Constants & SI Units",
      formulas: [
        F("co1", "Speed of light", "$c = 3\\times 10^8\\ \\text{m/s}$", { important: true }),
        F("co2", "Planck", "$h = 6.63\\times 10^{-34}\\ \\text{J·s}$"),
        F("co3", "Electron charge", "$e = 1.6\\times 10^{-19}\\ \\text{C}$"),
        F("co4", "Electron mass", "$m_e = 9.11\\times 10^{-31}\\ \\text{kg}$"),
        F("co5", "Gravitational", "$G = 6.67\\times 10^{-11}\\ \\text{N·m}^2/\\text{kg}^2$"),
        F("co6", "g (Earth)", "$g = 9.8\\ \\text{m/s}^2$"),
        F("co7", "Avogadro", "$N_A = 6.022\\times 10^{23}/\\text{mol}$"),
        F("co8", "Coulomb", "$k = 9\\times 10^9\\ \\text{N·m}^2/\\text{C}^2$"),
      ],
    },
  ],
};

export const formulaSubjects: FormulaSubject[] = [mathSubject, physicsSubject];

export function getSubject(slug: string): FormulaSubject | undefined {
  return formulaSubjects.find((s) => s.slug === slug);
}