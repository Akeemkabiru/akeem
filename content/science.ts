// DRAFT: contains unverified content, not approved for publication. See CONTENT_VERIFICATION.md.

export interface ResearchInterest {
  term: string;
  detail: string;
}

export const science = {
  statement:
    "I’m interested in how molecules behave, and in building software that can help investigate computational chemistry problems.",
  status:
    "This is a direction, not a track record. I’m a software engineer with a degree in biochemistry, and my first computational projects are planned for 2027. Nothing on this page is completed or original research.",
  interests: [
    {
      term: "Computational chemistry",
      detail: "Which properties of a molecule can be calculated before anyone makes it?",
    },
    {
      term: "Molecular dynamics",
      detail: "What does a system do over time when every atom follows the forces acting on it?",
    },
    {
      term: "Computational drug discovery",
      detail: "How can simulation narrow millions of candidate molecules to a few worth testing?",
    },
    {
      term: "Molecular modelling",
      detail: "How much detail does a model need before its answers can be trusted?",
    },
    {
      term: "Molecular interactions",
      detail: "Which contacts between two molecules matter, and which are incidental?",
    },
    {
      term: "Binding thermodynamics",
      detail: "Why does one molecule bind more tightly than another, in enthalpy and in entropy?",
    },
    {
      term: "Solvation and molecular properties",
      detail: "What does it cost a molecule to leave water, and how does that shape its behaviour?",
    },
  ] satisfies ResearchInterest[],
  observations: [
    {
      term: "Cold particles hold a pattern",
      detail: "Attraction wins, and they settle into a triangular lattice, shivering in place.",
    },
    {
      term: "Hot particles break it",
      detail: "They move too fast to be held, so neighbours change constantly.",
    },
    {
      term: "One particle leaves a trail",
      detail: "The red one wanders in the fluid. Turn the temperature down and it gets caught.",
    },
    {
      term: "What it can’t show",
      detail: "Real matter has three dimensions, and nothing here is measured or compared with experiment.",
    },
  ],
  recordFields: [
    "Scientific question",
    "Methodology",
    "Mathematical approach",
    "Tools",
    "Results",
    "Limitations",
    "Source code",
    "References",
  ],
} as const;
