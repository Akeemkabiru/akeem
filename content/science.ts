// DRAFT: contains unverified content, not approved for publication. See CONTENT_VERIFICATION.md.

export interface ResearchInterest {
  name: string;
  question: string;
}

export const science = {
  statement:
    "I’m interested in how molecules behave, and in building software that can help investigate computational chemistry problems.",
  status:
    "This is a direction, not a track record. I’m a software engineer with a degree in biochemistry, and my first computational projects are planned for 2027. Nothing on this page is completed or original research.",
  interests: [
    {
      name: "Computational chemistry",
      question: "Which properties of a molecule can be calculated before anyone makes it?",
    },
    {
      name: "Molecular dynamics",
      question: "What does a system do over time when every atom follows the forces acting on it?",
    },
    {
      name: "Computational drug discovery",
      question: "How can simulation narrow millions of candidate molecules to a few worth testing?",
    },
    {
      name: "Molecular modelling",
      question: "How much detail does a model need before its answers can be trusted?",
    },
    {
      name: "Molecular interactions",
      question: "Which contacts between two molecules matter, and which are incidental?",
    },
    {
      name: "Binding thermodynamics",
      question: "Why does one molecule bind more tightly than another, in enthalpy and in entropy?",
    },
    {
      name: "Solvation and molecular properties",
      question: "What does it cost a molecule to leave water, and how does that shape its behaviour?",
    },
  ] satisfies ResearchInterest[],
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
