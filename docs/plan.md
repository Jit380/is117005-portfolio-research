# Portfolio Plan

**Jit Patel · November 29, 2026.** Target: Forward Deployed Engineer / Applied AI Engineer intern. The first reader is an engineering hiring manager screening for a technical interview. Within one minute, they should be able to name a user problem, explain Jit's contribution and inspect the evidence behind one decision.

## Why these stories belong

The November 12 [FDE internship comparison](https://jit380.github.io/fde-role-research/internships.html) records that [Palantir](https://jobs.lever.co/palantir/4d29249a-d7e8-4c39-880d-3b35d7b2f6f6) described building customer-specific applications and working with stakeholders. [Pace](https://jobs.ashbyhq.com/withpace/24c69367-3dfe-428e-98e6-0a6bf94a00e1) described discovering workflow problems and evaluating AI behavior. The November 16 [local tracker](./jobs) records evaluation and engineering documentation in Addepar's AI internship. These dated observations motivate showing requirements, verification and handoff. The projects below demonstrate those practices at classroom scale. Neither establishes production AI deployment experience.

| Case study | Reader's question and evidence to show |
| --- | --- |
| **EKO white T-shirt** | How do you help a student shopper interpret the demo sizes when no garment has been measured? Jit chose the student audience and quiet-strength message. The AI-assisted research checked three sellers, separated fit evidence from assumptions and connected a finding to the note beside the selector. Show the [learner's decisions](https://github.com/Jit380/is117-brand-studio/blob/feature/brand-001-first-branded-storefront/LEARNING.md), [research and sources](https://jit380.github.io/white-shirt-research/project.html), [implementation and checks](https://github.com/Jit380/is117-brand-studio/pull/4) and [live demo](https://jit380.github.io/is117-brand-studio/). A classmate's sizing walkthrough is pending. |
| **Group brand-archetype guide** | How can classmates find a brand personality and apply it to design? The [team README](https://github.com/Jit380/archetype_design_persusion) assigns Jit project lead and brand archetypes, Jay persuasion, Pranjal modernism and Lekha postmodernism. Jit's [merged guide and images](https://github.com/Jit380/archetype_design_persusion/pull/9) and [Hero guide completion](https://github.com/Jit380/archetype_design_persusion/pull/11) show his deliverables. Ask readers to open the Hero guide and identify one visual choice and its reason. Reader comprehension awaits testing. ForgeLab feedback was a separate reviewer contribution. |

**Repository index:** [T-shirt research](https://github.com/Jit380/white-shirt-research) · [EKO code](https://github.com/Jit380/is117-brand-studio) · [group project](https://github.com/Jit380/archetype_design_persusion) · [portfolio planning](https://github.com/Jit380/is117005-portfolio-research) · [FDE research](https://github.com/Jit380/fde-role-research).

## Layout and stack decision

| Layout considered | What the hiring manager sees | Trade-off |
| --- | --- | --- |
| Two case studies first | Role line, EKO and group summaries, then a contribution and evidence link for each. Résumé and profiles sit in the header. | Puts ownership one click from the landing page. Keep each summary to two sentences so it scans on a phone. |
| Résumé timeline first | Education and experience in date order, with projects beneath each entry. | Familiar chronology, but readers have to search entries for code and test evidence. |

**Approved design:** two short case studies with direct evidence links. Use a single column on phones, clear headings, restrained typography and descriptive links. The intended impression is an engineer who can explain what changed and how they checked it.

| Future portfolio stack | Fit for this scope |
| --- | --- |
| HTML/CSS/JS **(approved)** | Two stories, ordinary links and a résumé need little changing state. Semantic HTML supplies navigation, CSS handles reflow and JavaScript can stay optional. EKO already demonstrates this stack. |
| [React](https://react.dev/learn/thinking-in-react) | Components could share card structure and coordinate an interactive project filter. Two stories give that filter little value relative to the build and maintenance cost. |
| [Vue](https://vuejs.org/guide/introduction.html) | Templates and reactive state suit a growing, filterable project collection. Existing VitePress research gives the team familiarity, but this portfolio needs only two evidence paths. |

## Five user stories and acceptance checks

| As a reader, I want to… | Proposed pass condition on the future portfolio |
| --- | --- |
| 1. Identify the internship target so I know whether to keep reading. | From the homepage on a phone, name the role family and one relevant skill in 15 seconds unaided. |
| 2. Trace an EKO decision so I can assess AI quality control. | Within 60 seconds, open an original competitor source, find the resulting size guidance and distinguish a passed engineering check from the pending user test. |
| 3. Separate Jit's group work from teammates' work. | From the homepage at 375 px, reach Jit's merged group PR in at most two link activations and correctly name one contribution. |
| 4. Inspect credentials before shortlisting. | Open the public résumé, [verified GitHub profile](https://github.com/Jit380) and learner-confirmed LinkedIn in one activation each. Check identity and access signed out. Public résumé and LinkedIn destinations await confirmation. |
| 5. Inspect code without a mouse. | Starting at the address bar, use Tab, Shift+Tab and Enter to reach the T-shirt, group and portfolio repositories. Every link shows focus, opens its named destination and allows return without a trap. |

## React idea applied to EKO

The [assigned React documentary](https://www.youtube.com/watch?v=8pDqJVdNa44) traces the difficulty of keeping Facebook's changing interfaces consistent. A **component** describes a reusable piece of the page: both planned case studies could use one card supplied with a different title, contribution and PR link. **State** is the value that changes during interaction. In EKO, selecting M changes the selected size while the bag count stays zero. Adding the shirt then changes the count to one. A React view could derive the selected control and displayed count from those values instead of manually updating each label. This explains the existing demo through React's model. [Thinking in React](https://react.dev/learn/thinking-in-react)

## Verification before portfolio release

- **Keyboard and phone:** Run stories 1–5 on a phone and at 320 and 375 CSS pixels. Check for clipped links or horizontal scrolling, logical focus order and visible focus in both directions. Record device, failing step and commit. Repeat the same step after a fix.
- **Privacy:** Keep career reflection in Canvas. Before publishing a résumé, review its text and PDF metadata, remove home address, student ID and private contact details, and test the approved public link signed out. Use voluntary task notes without names. The plan calls for no visitor tracking.
- **Performance:** Run mobile Lighthouse three times on the same deployed homepage, browser version and settings with a cold cache. Record the median Performance score and largest contentful paint with the commit. Proposed targets are 90/100 and 2.5 seconds respectively. If either misses, inspect the largest element and asset sizes, optimize, then repeat. These are future lab checks. [Lighthouse scoring](https://developer.chrome.com/docs/lighthouse/performance/performance-scoring)

## AI decision log

| Decision | AI recommendation and evidence reviewed | Learner decision |
| --- | --- | --- |
| Reader and role | Prioritize workflow discovery and verification, supported by the Palantir and Pace postings. | Learner specified FDE / Applied AI internships. Hiring-manager reading task is a proposed test. |
| Layout | Lead with two evidence-linked stories. The EKO change and group PR give a reviewer inspectable outcomes. | Learner explicitly approved two short case studies and direct evidence links before portfolio implementation. |
| Stack | Reuse HTML/CSS/JS. The planned reading tasks use links and static content. | Learner explicitly approved this stack. |
| Proof of impact | Show the source, commit and observed result separately. Existing issues provide engineering evidence. | Timing thresholds and reader comprehension await testing. |

## Peer decisions and retest

| Feedback from mayumizurita | Recorded decision and commit | What to retest |
| --- | --- | --- |
| [#1 Add verified postings](https://github.com/Jit380/is117005-portfolio-research/issues/1) | Accepted. [Five dated entries](https://github.com/Jit380/is117005-portfolio-research/commit/2bb08954) underpin the career evidence. | Open one original posting and distinguish its recorded status from today's availability. |
| [#2 Link careers and projects](https://github.com/Jit380/is117005-portfolio-research/issues/2) | Accepted. [Career-to-project links](https://github.com/Jit380/is117005-portfolio-research/commit/3da3e1b22273df4a18be666e271ccf7e1ad1d956) informed the direct links in both stories. | Follow a career link by keyboard and return from the matching section. |
| [#3 Define completion](https://github.com/Jit380/is117005-portfolio-research/issues/3) | Accepted. [Beginner briefs and checklists](https://github.com/Jit380/is117005-portfolio-research/commit/d0cc6fc8dd47c79e63dce5883a966165b4595071) informed the pass conditions above. | Open the FAQ brief and explain how a beginner knows the work is complete. |

[Classmate review and retest request](https://github.com/Jit380/is117005-portfolio-research/issues/4). Record actual steps, timing, confusion and the revision tested. Existing peer feedback applies to the research pages. A fresh Plan review and later portfolio test are pending.
