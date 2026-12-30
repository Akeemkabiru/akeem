// DRAFT: wording awaiting final approval. See CONTENT_VERIFICATION.md.

/** Everything the site says about Akeem personally. Edit here; pages follow. */
export const profile = {
  intro:
    "I’m a software engineer and product builder with a background across healthcare, education and fintech.",
  opening:
    "I studied biochemistry, and I work as a software engineer. Computational chemistry is where the two meet, and it’s where I intend to go next.",
  biography: [
    "My professional background includes work across healthcare, education and fintech. The themes I keep coming back to are product engineering, practical problems and software that’s useful to the people it’s for.",
    "My degree covers how molecules behave in living things. Computational chemistry asks related questions with models and code. I haven’t done research in it yet. My first projects are planned for 2027, and this site is where they’ll appear.",
  ],
  path: {
    science: {
      name: "Biochemistry",
      detail: "B.Sc., Obafemi Awolowo University, 2019–2024",
    },
    software: {
      name: "Software engineering",
      detail: "Work across healthcare, education and fintech",
    },
    direction: {
      name: "Computational chemistry",
      detail: "Intended direction. First projects planned for 2027.",
    },
  },
  fields: [
    {
      term: "Healthcare",
      detail: "Records that people in different roles depend on, where a mistake has consequences.",
    },
    {
      term: "Education",
      detail: "Tools that help someone learn, and work a student can’t afford to lose.",
    },
    {
      term: "Fintech",
      detail: "Payments that several systems have to agree on before anyone can be sure.",
    },
  ],
  experience: [
    { term: "Languages", detail: "TypeScript, JavaScript, Golang" },
    { term: "Web and mobile", detail: "React, Next.js, React Native" },
    { term: "Backend and real time", detail: "Node.js, REST APIs, WebSockets" },
    { term: "Integrations", detail: "Paystack, AI services" },
  ],
} as const;
