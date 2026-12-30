# Content verification

**Status:** all 53 items answered. Case studies and articles are drafts, so they are left out of production builds. Audit and answers: 30 December 2026.

Quotes show what the site said **at the time of the audit**. **Change made** says what happened since. **OPEN** means a detail still needs your confirmation.

## How claims are sorted

| Label | Meaning |
| --- | --- |
| **From your brief** | You stated it in the project brief. Nobody has checked it independently. |
| **Tested** | A claim about this website, checked against its code or by running it. |
| **Assumption** | Claude wrote it. It may be plausible, but you never said it. |

## What still blocks publishing

**All three case studies**
1. **G1:** written confirmation that each may be named and described.
2. **G2, G4:** your role, employer or client, dates, and each project's status.
3. **R1, S1, M1:** which features you built, contributed to, or the team delivered.

**RivHeal:** languages and production support (R2), decisions (R4), offline behaviour (R5), stack (R8).

**Scoolj:** how "500+" was measured (S2), feedback and exam behaviour (S4, S5), the 22 vulnerabilities (S6), credential verification (S7), stack (S8).

**Monietab:** web or mobile (M3), how state worked (M4), how stuck payments were handled (M5), other technologies (M7).

**Articles:** your review of the science (A1), the wording of your role and Claude's (B1), publication dates (B6).

**Live wording to approve:** homepage and About text (P1, P3) and the contact invitation (P8).

## Added since the audit, for you to approve

The site was extended on 30 December 2026. This wording and these diagrams are Claude's, built from your answers.

| Where | What it says | Please check |
| --- | --- | --- |
| About and homepage (`content/profile.ts`, `opening`) | "I studied biochemistry, and I work as a software engineer. Computational chemistry is where the two meet, and it's where I intend to go next." | Is this how you'd put it? |
| About (`biography`) | "My degree covers how molecules behave in living things… I haven't done research in it yet." | Is this right about your degree, and about research? |
| Homepage and Work, while no case study is public (`fields`) | One line each on what healthcare, education and fintech software involves. No project is named. | Do these reflect work you've done? |
| Work (`app/work/page.tsx`) | "Case studies are in preparation. Each will be published once its details are confirmed and can be shared." | Are you happy to say this publicly? |
| Science (`observations`) | Four short explanations of the particle simulation. | Can you explain each one if asked? |
| Case studies, draft ("Why it's difficult") | General points about software of each kind, labelled as general. | Do you agree with them? |
| Case studies, draft (diagrams) | RivHeal's modules and features, the aim of Scoolj's exam work, and what Monietab connects to. | Is anything missing or wrong? |

## How to publish an entry

Review it first with `npm run preview`, which includes drafts. Then remove `draft: true` from its `metadata`. Articles also need a `published` date. Delete or resolve its `AuthorNote` blocks first.

---

# 1. General

### G1. Permission to publish
- **Where:** `content/work/`, all three case studies
- **Claim:** The projects are named and described publicly.
- **Why:** You asked that nothing confidential be exposed. Employer or client agreements may restrict this.
- **Question:** For each of RivHeal, Scoolj and Monietab, are you allowed to name it and describe these features?
- **Answer:** Not yet confirmed. Keep project names and descriptions in draft until permission is confirmed.
- **Status:** OPEN
- **Change made:** All three case studies are now left out of production builds, and their names no longer appear on any public page.

### G2. Roles, employers and dates
- **Where:** Nowhere. The site states no job titles per project, employers, dates or team sizes.
- **Claim:** None. This is a gap.
- **Why:** Readers will look for it, and it can't be inferred.
- **Question:** For each project: your title, employer or client, start and end dates, team size, and whether it was employment, contract or your own venture?
- **Answer:** Do not infer project-specific employers, roles or dates. To be confirmed individually.
- **Status:** OPEN
- **Change made:** Nothing added. The site still states none.

### G3. Education, qualifications and awards
- **Where:** Nowhere. The site makes no claims about these.
- **Claim:** None. This is a gap.
- **Why:** A computational chemistry direction invites questions about scientific background.
- **Question:** Do you want to list any education or qualifications? If so, the exact names, institutions and dates?
- **Answer:** B.Sc. Biochemistry, Obafemi Awolowo University, 2019–2024. Do not imply a qualification in computational chemistry.
- **Status:** ANSWERED
- **Change made:** Added to the About page and `profile.ts`. No computational chemistry qualification is claimed.

### G4. Current status of each project
- **Where:** `content/work/`, all three files
- **Claim:** Written in the present tense, as if each product is live. No status is shown.
- **Why:** You didn't say whether they are live, in development or closed.
- **Question:** What is the status of each, and is there a public URL?
- **Answer:** Not yet confirmed. Do not describe the projects as live.
- **Status:** OPEN
- **Change made:** Overviews, summaries and outcomes reworded to describe scope, not live behaviour. No status is shown.

### G5. Framing of the work
- **Where:** `app/work/page.tsx`, page introduction
> Three products, each in a field where a mistake costs someone something. These case studies cover what made each one difficult and what I worked on.
- **Why:** "What made each one difficult" is presented as your experience, but Claude wrote the challenges.
- **Question:** Is this fair once you've corrected the challenges in R3, S3 and M3?
- **Answer:** Keep it factual. Do not imply every challenge was personally encountered.
- **Status:** ANSWERED
- **Change made:** Now reads: "Work across healthcare, education and fintech, and what makes software in each of them difficult to get right."

---

# 2. RivHeal

File: `content/work/rivheal.mdx`

### From your brief
- A healthcare management platform covering outpatient workflows, dental clinic operations, pharmacy, laboratory, billing and patient management.
- "Relevant engineering work" includes AI-powered clinical documentation, voice-based clinical notes, support for English and Nigerian languages, offline-first patient registration, role-based access control, workflow improvements and predictive insights for appointment no-shows.

### R1. What you personally did
- **Section:** My contribution
> My engineering work on RivHeal has covered:
- **Why:** Your brief lists these seven items as relevant engineering work. The page says you did all of them.
- **Question:** For each item, did you build it alone, build part of it, or did the team build it? Is each one released, a prototype or planned?
- **Suggested wording:** "I built …", "I contributed to …" or "The team built …", item by item.
- **Answer:** Personal engineering must be separated from product work and the wider team's work. Do not attribute all seven features individually.
- **Status:** OPEN
- **Change made:** Section renamed "The work", with a line saying it covers the wider team. RivHeal feature claims removed from your biography.

### R2. Languages
- **Section:** My contribution, and the `focus` list
> Voice-based clinical notes, with support for English and Nigerian languages
- **Why:** No languages are named, and support could mean anything from a trial to full release.
- **Question:** Which languages, and how well supported?
- **Answer:** AI voice documentation is intended to support English and Nigerian languages. Exact languages and production support to be confirmed.
- **Status:** OPEN
- **Change made:** Now says "intended to support".

### R3. Problem, setting and challenges
- **Sections:** The problem, Product context, Technical challenges
> When each keeps a separate record, the patient ends up carrying information between them, and staff type the same details again and again.

> The connection can drop at any point in the day, and patients keep arriving when it does.

> Clinicians and patients in Nigeria don’t all work in English all the time, so a documentation tool that only understands English leaves out part of the conversation.

> Access has to follow the role, and it has to be enforced beneath the interface as well as in it.
- **Why:** Assumptions. They are general reasoning about clinics, not something you observed or reported. The third implies RivHeal is used in Nigeria.
- **Question:** Were these the real problems? Where is RivHeal used? Is access enforced on the server?
- **Answer:** The modules are correct. Do not present other operational challenges as personally observed.
- **Status:** ANSWERED
- **Change made:** Problem and context moved to development-only notes. Remaining challenges are labelled as general considerations, not findings from RivHeal.

### R4. Engineering decisions
- **Section:** Engineering decisions
> An offline-first form treats the device as the first place a record lives and the network as something that catches up later.

> The model drafts and the clinician decides.

> A likely no-show is useful if it leads someone to call the patient. It shouldn’t quietly change that patient’s care.
- **Why:** Assumptions. The second implies a clinician approval step, which is a patient-safety claim.
- **Question:** Were these actual decisions, and were they yours? Must a clinician approve AI notes before they are saved? What are no-show predictions used for?
- **Answer:** Needs verification. Do not claim clinicians must approve AI notes unless the workflow works that way.
- **Status:** OPEN
- **Change made:** Whole section moved to a development-only note.

### R5. Offline flow
- **Section:** Implementation approach (diagram and the paragraph below it)
> It queues until the connection returns.

> Someone at a front desk needs to know at a glance whether a record is only on this device or safely on the server.
- **Why:** The caption calls it a general pattern, but readers will assume RivHeal works this way.
- **Question:** Does registration store locally, queue and sync like this? Does the interface show sync status?
- **Answer:** Offline-first registration is part of the product work. Storage, queueing, syncing and sync status to be confirmed.
- **Status:** OPEN
- **Change made:** Flow diagram and text moved to a development-only note.

### R6. Outcome
- **Section:** Outcome and impact
> The work gave RivHeal registration that carries on through a lost connection, clinical notes that can be spoken as well as typed, and access that follows each person’s role.
- **Why:** Assumption. It says all three were delivered and work.
- **Question:** Are all three in use? Is there any result you can support and share?
- **Suggested wording if unsure:** "The work focused on offline-first registration, voice-based notes and role-based access."
- **Answer:** Describe the work. Do not claim every feature was delivered and is in production.
- **Status:** ANSWERED
- **Change made:** Outcome claim moved to a development-only note.

### R7. Summary and cover diagram
- **Where:** `summary` metadata, and `components/work/schematics.tsx`
> A healthcare management platform that follows a patient from registration to billing, with AI that helps clinicians document as they work.
- **Why:** The end-to-end journey is inferred from your list of modules. The diagram shows one visit going from registration to outpatient, laboratory, pharmacy and billing.
- **Question:** Does one record really follow the patient through all of these? Is that order realistic?
- **Answer:** Covers multiple workflows. Do not show one patient record moving through a sequence unless the system supports it.
- **Status:** ANSWERED
- **Change made:** Summary now lists the modules. The cover diagram shows six modules of one platform, with no patient and no order.

### R8. Technology stack
- **Where:** `stack` metadata (empty, so not shown)
- **Claim:** None.
- **Why:** You haven't supplied it.
- **Question:** Which technologies did you use, and which may be named publicly?
- **Answer:** Do not invent the stack. Confirm before publishing.
- **Status:** OPEN
- **Change made:** Nothing added.

---

# 3. Scoolj

File: `content/work/scoolj.mdx`

### From your brief
- An education technology platform with AI-powered tutoring, AI writing feedback, student learning experiences and credential verification.
- The AI tutor was adopted by more than 500 university students.
- "Relevant engineering work" includes AI integration, reliable user experiences, credential verification, resilient exam-answer workflows and security improvements.

### S1. What you personally did
- **Section:** My contribution
> My engineering work on Scoolj has covered:
- **Why:** As in R1, the brief lists relevant work and the page credits all of it to you.
- **Question:** For each of the five items, what did you do yourself, and is it released?
- **Answer:** Work involved AI features, credential verification, exam-answer reliability and security. Personal versus team work to be confirmed.
- **Status:** OPEN
- **Change made:** Section renamed "The work", with a line saying it covers the wider team. Scoolj feature claims removed from your biography.

### S2. 500+ students
- **Sections:** Overview, Outcome and impact, and the `summary` metadata (also shown on the homepage and Work page)
> More than 500 university students adopted the AI tutor.
- **Why:** From your brief, but it's the most checkable claim on the site, and "adopted" is vague.
- **Question:** Where does the number come from, and for what period? Does it mean signed up, tried it or used it regularly? May you publish it?
- **Suggested wording:** "More than 500 university students used the AI tutor", if usage is what was measured.
- **Answer:** Adopted by more than 500 UNILAG students. Confirm the measurement and permission. Avoid claiming regular use.
- **Status:** OPEN
- **Change made:** The number is out of all public text and kept in a development-only note until confirmed.

### S3. Problem, setting and challenges
- **Sections:** The problem, Product context, Technical challenges
> Help tends to be scarce exactly when students need it: late in the evening, partway through a problem, the week before a deadline.

> They take time, sometimes fail, and aren’t always good.

> Tabs close, batteries die and connections drop. None of those should cost a student their work.
- **Why:** Assumptions. They are general reasoning, not findings from Scoolj's students.
- **Question:** Were these the problems you faced? Did any come from real incidents or student feedback?
- **Answer:** Do not present late-night study, battery failures or network drops as documented student feedback.
- **Status:** ANSWERED
- **Change made:** Problem and context moved to development-only notes. General points are labelled as general.

### S4. Engineering decisions
- **Section:** Engineering decisions
> Comments that point at a passage leave the student in charge of the revision.

> Keeping an answer and handing it in are separate events.

> “Saved”, “sending” and “submitted” mean different things to someone in an exam, so the interface shouldn’t blur them.
- **Why:** Assumptions. They describe specific product behaviour. The cover diagram also shows feedback beside a marked passage.
- **Question:** Does feedback point at passages, or arrive another way? Are saving and submitting separate? Does the interface show those states? Were these your decisions?
- **Answer:** Passage-level feedback, answer submission and exam status indicators need confirmation.
- **Status:** OPEN
- **Change made:** Section moved to a development-only note. The cover no longer shows feedback tied to a passage.

### S5. Exams and answer flow
- **Sections:** Overview, Implementation approach
> It gives students an AI tutor, feedback on their writing and a place to learn and sit exams, and it lets credentials be verified.

> Work continues from the last saved point.
- **Why:** "A place to sit exams" is inferred from "exam-answer workflows". The save-and-resume flow is a general pattern.
- **Question:** Do students sit exams on Scoolj? What does "resilient" mean in practice: autosave, local storage, retry, or something else?
- **Answer:** Exam-answer workflows exist, and work was done on resilience to network drops. No autosave or local storage claim without verification.
- **Status:** OPEN
- **Change made:** Flow diagram moved to a development-only note. Text says only that answers were made more resilient.

### S6. Outcome
- **Section:** Outcome and impact
> Around it, exam answers became recoverable, credentials became verifiable, and the platform’s security was strengthened.
- **Why:** Assumption. It turns three areas of work into three achieved results.
- **Question:** Is each one true and in use? What were the security improvements, in terms safe to publish?
- **Suggested wording if unsure:** "My work also covered exam-answer recovery, credential verification and security."
- **Answer:** Improvements discussed: resilient exam answers, credential verification, resolving 22 security vulnerabilities. Personal contribution and deployment to be confirmed.
- **Status:** OPEN
- **Change made:** Outcome replaced by a description of scope. The figure of 22 is in a development-only note.

### S7. Credential verification
- **Section:** Technical challenges
> Checking a credential should be simple for an honest visitor and hard to fool for anyone else.
- **Why:** Assumption. It hints at strong protection against forgery without saying how.
- **Question:** What credentials are verified, by whom, and how?
- **Answer:** Designed to verify by ID, QR code or PDF without the document leaving the device. Verify the implementation and wording first.
- **Status:** OPEN
- **Change made:** Your description is in a development-only note.

### S8. Technology stack
- **Where:** `stack` metadata (empty, so not shown)
- **Claim:** None.
- **Why:** You haven't supplied it.
- **Question:** Which technologies and AI models or providers did you use, and which may be named?
- **Answer:** Do not invent technologies or AI providers.
- **Status:** OPEN
- **Change made:** Nothing added.

---

# 4. Monietab

File: `content/work/monietab.mdx`

### From your brief
- A fintech application with payment workflows, Paystack integration, third-party wallet integrations and real-time transaction updates.
- "Relevant engineering work" includes payment state management, WebSocket communication, Zustand, integration with external wallet services, and handling failed and stuck transactions.

### M1. What you personally did
- **Section:** My contribution
> My engineering work on Monietab has covered:
- **Why:** As in R1. Paystack is also listed as a feature in your brief, not as your work.
- **Question:** What did you do yourself on each item? Did you build the Paystack integration? Was your work frontend, backend or both?
- **Answer:** Experience with Paystack, third-party wallet APIs, WebSockets, Zustand, and failed and stuck transactions. Individual ownership to be confirmed.
- **Status:** OPEN
- **Change made:** Section renamed "The work", with a line saying it isn't a claim to have built every part alone.

### M2. Absolute claim in the summary
- **Where:** `summary` metadata (also shown on the homepage and Work page)
> A fintech application for payments and wallets, where every transaction updates in real time and has a way out when it gets stuck.
- **Why:** "Every transaction" and "has a way out" are guarantees you never made.
- **Question:** Is this true of every transaction?
- **Suggested wording:** "A fintech application for payments and wallets, with real-time transaction updates and handling for failed and stuck payments."
- **Answer:** Use the cautious wording.
- **Status:** ANSWERED
- **Change made:** Suggested wording used.

### M3. Problem, setting and challenges
- **Sections:** The problem, Product context, Technical challenges
> For the person paying, the worst result isn’t a failure. It’s not knowing.

> An update sent while a phone was offline is an update nobody saw.

> A stuck one might still succeed, so inviting someone to pay again could charge them twice.
- **Why:** Assumptions. They are general reasoning about payments.
- **Question:** Did you face these problems on Monietab? Is it a mobile app, a web app or both?
- **Answer:** Payment reliability and failed and stuck transactions were part of the work. Product context and platform (web, mobile or both) to be confirmed.
- **Status:** OPEN
- **Change made:** Problem and context moved to a development-only note. General points are labelled as general.

### M4. Engineering decisions
- **Section:** Engineering decisions
> One explicit state for each transaction can’t.

> Keeping it in Zustand means a socket message, a provider callback and a user action all change the same record, and every screen agrees.

> A stuck transaction is shown as what it is, with an explanation and a next step.
- **Why:** Assumptions. Your brief says Zustand was used, not how. The second describes a specific architecture.
- **Question:** Did each transaction have one explicit state? What did Zustand hold? What does a user see when a payment is stuck? Were these your decisions?
- **Answer:** WebSockets and Zustand were used. Do not claim one central transaction record unless true.
- **Status:** OPEN
- **Change made:** Section moved to a development-only note.

### M5. Payment states and double charging
- **Section:** Implementation approach (table), and the cover diagram
> The status is checked again. Nobody is asked to pay twice.

> We haven’t heard back in the time we’d expect.

> The reason is shown, and it’s safe to try again.
- **Why:** Assumptions, and the most serious on this page. They read as financial guarantees. The caption calls the table simplified, but readers will take it as Monietab's behaviour.
- **Question:** What were the real states? How were stuck payments detected and resolved: polling, webhooks, manual review? What prevented duplicate payments?
- **Answer:** No guarantees about duplicate payments or automatic resolution until verified.
- **Status:** OPEN
- **Change made:** State table moved to a development-only note. The cover no longer shows a stuck payment resolving itself.

### M6. Outcome
- **Section:** Outcome and impact
> Monietab’s payments update as they happen, across Paystack and external wallets, and failed or stuck transactions are handled as part of the product instead of as exceptions to it.
- **Why:** Assumption. It says everything was delivered and works across every provider.
- **Question:** Is this live and accurate? Is there a result you can support?
- **Suggested wording if unsure:** "My work covered real-time payment updates, Paystack and wallet integrations, and failed and stuck transactions."
- **Answer:** Describe the work factually.
- **Status:** ANSWERED
- **Change made:** Now describes the scope of the work only.

### M7. Technology stack
- **Where:** `stack` metadata: Zustand, WebSockets, Paystack
- **Claim:** These three are listed as the technology.
- **Why:** From your brief, but it's clearly incomplete.
- **Question:** What else was used, and may the wallet providers be named?
- **Answer:** Zustand, WebSockets, Paystack and third-party wallet APIs. Others to be confirmed.
- **Status:** OPEN
- **Change made:** Third-party wallet APIs added.

---

# 5. Article: "A crystal in the browser"

File: `content/writing/a-crystal-in-the-browser.mdx`

### Tested
- Forces are the exact slope of the potential. Neighbour cells find the same pairs as checking every pair.
- The cold side is an ordered lattice and the hot side isn't. Drawing stops when the simulation is off screen.
- The article says it is "a demonstration, not a piece of research".

### A1. Authorship and expertise
- **Where:** The whole article. Page data names you as the author.
- **Claim:** That you wrote it and understand the simulation it explains.
- **Why:** Claude wrote both the article and the simulation. Publishing under your name implies knowledge of molecular dynamics that you haven't confirmed, and someone may ask you about it.
- **Question:** Have you read it, and could you explain it in an interview? Would you prefer to rewrite it, credit AI assistance, or hold it back?
- **Suggested wording if kept:** "I built this site with AI assistance, including the simulation. This note explains how it works."
- **Answer:** Claude drafted the article and built the simulation. Keep it unpublished until I have reviewed it and can explain the concepts.
- **Status:** OPEN
- **Change made:** Unpublished. A line crediting Claude was added to the draft.

### A2. Wrong on large screens
- **Section:** What it can’t tell you
> It has a few hundred particles.
- **Why:** Tested and not always true: 257 on a phone, 620 on a laptop, 1,389 at 1920×1080 and 3,501 at 2560×1440.
- **Question:** May this be corrected?
- **Suggested wording:** "It has a few hundred to a few thousand particles, depending on your screen."
- **Answer:** Suggested correction accepted.
- **Status:** ANSWERED
- **Change made:** Corrected in the draft.

### A3. Leaves out the random forces
- **Sections:** Introduction, From forces to motion
> Each one follows from the forces on it, worked out several times per frame while you watch.
- **Why:** Incomplete. The simulation also adds friction and random kicks, which the article only explains two sections later.
- **Question:** May this be made precise?
- **Suggested wording:** "Each one follows from the forces on it, plus a little friction and random jostling that sets the temperature."
- **Answer:** Describe forces, friction and random kicks accurately.
- **Status:** ANSWERED
- **Change made:** Corrected in the introduction, the steps and the method name.

### A4. Definition of temperature
- **Section:** Why one side melts
> balanced so that the average speed matches a chosen temperature.
- **Why:** Imprecise. Temperature corresponds to average kinetic energy, not average speed. A chemist would notice.
- **Question:** May this be corrected?
- **Suggested wording:** "balanced so that the average kinetic energy matches a chosen temperature."
- **Answer:** Refer to average kinetic energy.
- **Status:** ANSWERED
- **Change made:** Corrected in the draft.

### A5. Reading list
- **Section:** Further reading
> D. Frenkel and B. Smit, _Understanding Molecular Simulation_, Academic Press.

> M. P. Allen and D. J. Tildesley, _Computer Simulation of Liquids_, Oxford University Press.
- **Why:** Both are real, standard textbooks. Listing them suggests you've read or used them.
- **Question:** Have you read either? Keep, remove or replace?
- **Answer:** Do not imply that I have read either book.
- **Status:** ANSWERED
- **Change made:** Now "Standard textbooks", listed "for reference, not as a personal recommendation".

### A6. Filed as a research note
- **Where:** `category` and `noteType` metadata, and "Research notes" on `/science`
- **Claim:** It appears under the heading "Research notes", labelled "Computational science, explanation".
- **Why:** It's an explainer about a web demo, not research.
- **Question:** Is "Research notes" acceptable for explainers, or would you prefer "Notes" until there is research?
- **Answer:** Use "Notes" or "Computational Science Notes".
- **Status:** ANSWERED
- **Change made:** The section on `/science` is now "Notes".

---

# 6. Article: "How this site is built"

File: `content/writing/how-this-site-is-built.mdx`

### Tested
- A missing title or malformed date stops the build and names the file.
- The Escape key closes the menu without custom code. The simulation stops when you scroll past it.
- The build generates every current page ahead of time.

### B1. Who built the site
- **Where:** The whole article. Page data names you as the author.
- **Claim:** It explains the design and engineering decisions as the author's own.
- **Why:** Claude made most of these decisions and wrote the code and the article, following your brief. As written, a hiring manager would credit them to you.
- **Question:** How do you want to describe your role and the use of AI? Have you reviewed the code well enough to discuss it?
- **Suggested wording:** "I directed this site and built it with an AI coding assistant. These are the decisions behind it."
- **Answer:** Built with Claude as an AI coding assistant, following my direction and requirements. Separate my direction and review from AI implementation.
- **Status:** OPEN
- **Change made:** Now opens by saying you set the direction and reviewed the result, and Claude wrote the code and proposed many decisions. **Please confirm this.**

### B2. "Very little JavaScript"
- **Where:** `description` metadata
> Two typefaces, one accent colour, very little JavaScript, and a content system that refuses to publish mistakes.
- **Why:** Misleading. Pages load about 160 kB of compressed JavaScript, mostly the framework. The system also catches only missing or malformed metadata, not mistakes in general.
- **Question:** May this be corrected?
- **Suggested wording:** "Two typefaces, one accent colour, static pages, and a content system that checks its own metadata."
- **Answer:** Suggested correction accepted.
- **Status:** ANSWERED
- **Change made:** Corrected in the draft.

### B3. Incomplete list of JavaScript features
- **Section:** Mostly HTML
> JavaScript is kept for the parts that need it: the simulation, the mobile menu, the theme switch and a button that copies an email address.
- **Why:** It leaves out the interactive energy curve, the navigation highlight, page-to-page navigation and the framework.
- **Question:** May this be corrected?
- **Suggested wording:** "Beyond the framework itself, JavaScript is kept for the interactive parts, such as the simulation, the energy curve, the menu and the theme switch."
- **Answer:** Include the simulation, energy curve, menu, theme switch and other interactions.
- **Status:** ANSWERED
- **Change made:** Corrected in the draft.

### B4. Confirmation notes
- **Section:** Content that is checked
> Facts that haven’t been confirmed get a visible note during development.
- **Why:** This was false. Before this audit, many unconfirmed statements had no note, including most listed here. Case studies and articles now carry a page-level draft note, but individual claims still don't.
- **Question:** Keep this paragraph once the review is finished, or remove it?
- **Answer:** Describe the verification process accurately.
- **Status:** ANSWERED
- **Change made:** Now says an early version stated unconfirmed things without a note, and a review followed.

### B5. Theme colours
- **Section:** Colours that know both themes
> There’s no second palette to keep in step, and a new colour can’t be added to one theme and forgotten in the other.
- **Why:** Overstated. Some colours are repeated for browser theming, the icon and share images, and nothing enforces the rule.
- **Question:** May this be corrected?
- **Suggested wording:** "Keeping both values on one line makes it hard to update one theme and forget the other."
- **Answer:** Use the more precise wording.
- **Status:** ANSWERED
- **Change made:** Corrected in the draft.

### B6. Publication dates
- **Where:** `published` metadata in both articles
- **Claim:** 30 December 2026.
- **Why:** That's the day they were drafted. They haven't been published.
- **Question:** If you keep them, which date should each show?
- **Answer:** Do not treat the drafting date as the publication date.
- **Status:** OPEN
- **Change made:** Dates removed. An article can't be published without one.

---

# 7. Profile, homepage and contact

File: `content/profile.ts` unless stated

### From your brief
- Your name, email, LinkedIn and GitHub addresses, and "Software Engineer · Product Builder · Computational Science".
- Software engineering, full-stack and frontend work, AI-powered applications, healthcare technology, fintech and education technology.
- A growing interest in computational science, with projects planned for 2027.

### P1. Voice and character
- **Where:** `intro` (homepage), `short` (homepage), `biography`
> I build products for clinics, classrooms and payments, from the interface through to the parts that have to keep working when the network doesn’t.

> I’m a software engineer who likes problems where the details matter to someone: a patient record that has to be right, an exam answer that can’t be lost, a payment that has to resolve one way or the other.

> It asks for things I already care about, such as careful modelling, honest numbers and tools people can trust, and it applies them to how molecules behave.
- **Why:** Assumptions. Claude wrote your motivations and values in the first person.
- **Question:** Do these sound true to you? What would you say instead?
- **Answer:** Direction is reasonable. Personal motivations and values need review before publication.
- **Status:** OPEN
- **Change made:** Personal motivations removed. **Please approve the new short text.**

### P2. Scope of your experience
- **Where:** `biography`
> My work so far has been in three fields where software meets real consequences: healthcare, education and financial technology.

> On RivHeal I’ve worked on clinical documentation, patient registration and access control for a healthcare platform.
- **Why:** The first implies these three fields are your whole career. The second, and the matching lines on Scoolj and Monietab, depend on R1, S1 and M1.
- **Question:** Have you worked in other fields or on other products? How many years have you worked as a software engineer?
- **Answer:** Background includes healthcare, education and fintech. Do not imply these are the only fields.
- **Status:** ANSWERED
- **Change made:** Now "My professional background includes work across healthcare, education and fintech."

### P3. Interests
- **Where:** `interests`
> Interfaces that stay useful on poor connections

> Turning a messy workflow into a product that feels obvious
- **Why:** Assumptions. All four entries were inferred from your projects.
- **Question:** What do you most like working on?
- **Answer:** Themes: product engineering, solving practical problems, building useful software. Confirm wording.
- **Status:** OPEN
- **Change made:** List replaced with those three themes.

### P4. Capabilities
- **Where:** `capabilities`
> Full-stack development with an emphasis on the frontend

> Role-based access control and credential verification
- **Why:** The frontend emphasis is an assumption. The other entries present project features as personal skills.
- **Question:** Is frontend your main strength? Which of the five areas could you discuss in depth?
- **Answer:** TypeScript, JavaScript, React, Next.js, React Native, Node.js, Golang, REST APIs, WebSockets, Paystack and AI integrations. Not all at the same level.
- **Status:** ANSWERED
- **Change made:** Now "Technical experience", listing exactly these, with "My depth varies between these."

### P5. Current focus
- **Where:** `focus`, "Now"
> Software engineering and product development across healthcare, education and fintech.
- **Why:** It implies you're working in all three fields today.
- **Question:** What are you working on now, and for whom?
- **Answer:** Do not imply employment in all three sectors at once.
- **Status:** ANSWERED
- **Change made:** The "Current focus" section is gone. The page says you work as a software engineer, and names no employer.

### P6. Plans
- **Where:** `focus`, "2027" and "Long term"
> First computational chemistry projects, with methods and limitations written up as I go.

> Scientific software and research tools, built with the standards of good product engineering.
- **Why:** The 2027 projects are from your brief. The promise to write them up, and the long-term goal, are assumptions.
- **Question:** Are you happy to commit to these publicly?
- **Answer:** Computational chemistry and drug discovery are future directions, with projects planned for 2027.
- **Status:** ANSWERED
- **Change made:** Reworded as plans. The promise to write everything up is gone.

### P7. Products page
- **Where:** `app/products/page.tsx`
> Things I build independently, from the first idea to the people who use them.

> The first product will appear here when there’s something you can use.
- **Why:** The page lists no products, which is accurate. The introduction still suggests you've already taken products from idea to users on your own.
- **Question:** Have you built an independent product? If not, may this describe a plan?
- **Suggested wording:** "A home for the products I plan to build independently."
- **Answer:** Do not imply independently launched products.
- **Status:** ANSWERED
- **Change made:** Now "A home for the products I plan to build independently."

### P8. Contact invitation
- **Where:** `app/contact/page.tsx`
> Write to me about a product, an engineering problem, or anything in computational chemistry you think I should read.
- **Why:** Assumption about what you want to be contacted about.
- **Question:** Is that right? Are you open to jobs, freelance work or collaboration?
- **Answer:** Open to conversations about software engineering, product development and computational science. Confirm the exact invitation.
- **Status:** OPEN
- **Change made:** Now "I’m open to professional conversations about software engineering, product development and computational science."

---

# 8. Computational science

File: `content/science.ts` unless stated

### Result of the check
No research is presented as completed. The page says so directly, the experiments section is empty, and the homepage says "These are research interests, not completed research." The seven interest names are from your brief.

### C1. Your aim
- **Where:** `statement`
> I want to understand how molecules move, meet and hold on to each other, and to build software that helps answer those questions.
- **Why:** Assumption, written in your voice.
- **Question:** Is this your aim? How would you put it?
- **Answer:** Exploring molecular behaviour, and building software that can help investigate computational chemistry problems.
- **Status:** ANSWERED
- **Change made:** Reworded to match.

### C2. Whether you're learning now
- **Where:** `status`, and "What I’m learning" in `app/about/page.tsx`
> I’m a software engineer learning computational chemistry, and I plan to start building projects here in 2027.
- **Why:** Your brief mentions a learning journey and an intention to develop the field, but not that study has begun.
- **Question:** Have you started? If so, how: courses, books, software, a degree?
- **Suggested wording if not:** "I’m a software engineer with a growing interest in computational chemistry, and I plan to start building projects here in 2027."
- **Answer:** Do not claim a formal programme has started.
- **Status:** ANSWERED
- **Change made:** "Learning" removed. The page now mentions your biochemistry degree and planned 2027 projects.

### C3. Research questions
- **Where:** `interests`, all seven `question` entries
> Why does one molecule bind more tightly than another, in enthalpy and in entropy?

> How can simulation narrow millions of candidate molecules to a few worth testing?
- **Why:** Claude wrote all seven. They describe each field in general but appear as your own research questions.
- **Question:** Which of the seven interest you? Any to change or remove?
- **Answer:** Areas I intend to explore, not established research questions.
- **Status:** ANSWERED
- **Change made:** Section is now "Areas to explore", with a line saying so.

### C4. Promise about future write-ups
- **Where:** `components/science/experiment-list.tsx`
> The first are planned for 2027, and each will be written up in full, including the parts that didn’t work:
- **Why:** The date is from your brief. The commitment isn't.
- **Question:** Do you want to promise this?
- **Suggested wording if not:** "The first are planned for 2027. Each entry can cover:"
- **Answer:** No firm commitment to publish every experiment.
- **Status:** ANSWERED
- **Change made:** Promise removed. Now "An entry can cover:".

### C5. Interactive energy curve
- **Where:** `app/science/page.tsx`, "A place to start"
> This is one of the oldest, the Lennard-Jones potential: how the energy of two particles changes with the distance between them.
- **Why:** The science is standard and the curve was tested. Claude built it, though, and on this page it may look like your scientific work.
- **Question:** Keep it as a teaching figure, label it as a demonstration, or remove it?
- **Suggested wording:** Add "A teaching demonstration, not research."
- **Answer:** Keep it as a teaching demonstration, with the label supplied.
- **Status:** ANSWERED
- **Change made:** Your label is used word for word.
