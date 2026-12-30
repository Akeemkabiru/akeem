// DRAFT: wording awaiting final approval. See CONTENT_VERIFICATION.md.

/** Everything the site says about Akeem personally. Edit here; pages follow. */
export const profile = {
  intro:
    "I’m a software engineer and product builder with a background across healthcare, education and fintech.",
  short:
    "My work is in software engineering and product development, and I’m interested in solving practical problems with useful software.",
  biography: [
    "I’m a software engineer and product builder. My professional background includes work across healthcare, education and fintech.",
    "My degree is in biochemistry. I intend to explore computational chemistry and computational drug discovery, and my first projects are planned for 2027.",
  ],
  education: [
    {
      qualification: "B.Sc. Biochemistry",
      detail: "Obafemi Awolowo University, 2019–2024",
    },
  ],
  interests: ["Product engineering", "Solving practical problems", "Building useful software"],
  experience: [
    { area: "Languages", detail: "TypeScript, JavaScript, Golang" },
    { area: "Web and mobile", detail: "React, Next.js, React Native" },
    { area: "Backend and real time", detail: "Node.js, REST APIs, WebSockets" },
    { area: "Integrations", detail: "Paystack, AI services" },
  ],
  focus: [
    {
      period: "Now",
      detail: "Software engineering and product development.",
    },
    {
      period: "2027",
      detail:
        "First projects planned in computational chemistry and computational drug discovery.",
    },
    {
      period: "Long term",
      detail: "Building software that can help investigate computational chemistry problems.",
    },
  ],
} as const;
