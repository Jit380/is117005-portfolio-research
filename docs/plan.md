# Portfolio Plan

**Jit Patel · November 29, 2026 · Project lineup revised December 7, 2026. Professional overview revised December 8, 2026.** Target: Forward Deployed Engineer / Applied AI Engineer intern. The first reader is an engineering hiring manager screening for a technical interview. Within one minute, they should be able to name a user problem, explain Jit's contribution and inspect the evidence behind one decision.

## Why these stories belong

The November 12 [FDE internship comparison](https://jit380.github.io/fde-role-research/internships.html) records that [Palantir](https://jobs.lever.co/palantir/4d29249a-d7e8-4c39-880d-3b35d7b2f6f6) described building customer-specific applications and working with stakeholders. [Pace](https://jobs.ashbyhq.com/withpace/24c69367-3dfe-428e-98e6-0a6bf94a00e1) described discovering workflow problems and evaluating AI behavior. The November 16 [local tracker](./jobs) records evaluation and engineering documentation in Addepar's AI internship. These dated observations motivate showing requirements, verification and handoff. The projects below demonstrate those practices at classroom scale. Neither establishes production AI deployment experience.

| Case study | Reader's question and evidence to show |
| --- | --- |
| **EKO white T-shirt** | How do you help a student shopper interpret the demo sizes when no garment has been measured? Jit chose the student audience and quiet-strength message. The AI-assisted research checked three sellers, separated fit evidence from assumptions and connected a finding to the note beside the selector. Show the [learner's decisions](https://github.com/Jit380/is117-brand-studio/blob/feature/brand-001-first-branded-storefront/LEARNING.md), [research and sources](https://jit380.github.io/white-shirt-research/project.html), [implementation and checks](https://github.com/Jit380/is117-brand-studio/pull/4) and [live demo](https://jit380.github.io/is117-brand-studio/). A [peer walkthrough](https://github.com/Jit380/is117-brand-studio/issues/10) confirmed the demo and measurement limits in phone emulation and flagged the need for clearer fit guidance. |
| **AutoClarity group business project** | How can a driver understand a repair they have been quoted, compare prices and find a second opinion? Jit chose the project direction and redirected AI-assisted work from receipt organization toward repair decisions. Show the [case study](https://jit380.github.io/is117005-portfolio-research/portfolio/autoclarity.html), [live demo](https://jit380.github.io/autoclarity/), [research](https://jit380.github.io/autoclarity-research/), [Improve record](https://jit380.github.io/autoclarity-research/improve.html), and merged work for [dashboard ZIP discovery](https://github.com/Jit380/autoclarity/pull/10) and [saved quote comparison](https://github.com/Jit380/autoclarity/pull/9). The [Build record](https://jit380.github.io/autoclarity-research/build.html#contributions-and-ai-quality-control) documents attribution and AI quality control. Independent A/B testing remains open. |

**Repository index:** [T-shirt research](https://github.com/Jit380/white-shirt-research) · [EKO code](https://github.com/Jit380/is117-brand-studio) · [AutoClarity code](https://github.com/Jit380/autoclarity) · [AutoClarity research](https://github.com/Jit380/autoclarity-research) · [portfolio planning](https://github.com/Jit380/is117005-portfolio-research) · [FDE research](https://github.com/Jit380/fde-role-research).

## Layout and stack decision

| Layout considered | What the hiring manager sees | Trade-off |
| --- | --- | --- |
| Two case studies first | Role line, EKO and AutoClarity summaries, then contribution and evidence links for each. Résumé and profile links are visible in the header. | Puts ownership one click from the landing page. Keep each summary to two sentences so it scans on a phone. |
| Résumé timeline first | Education and experience in date order, with projects beneath each entry. | Familiar chronology, but readers have to search entries for code and test evidence. |

**Approved design:** two short case studies with direct evidence links. Use a single column on phones, clear headings, restrained typography and descriptive links. The intended impression is an engineer who can explain what changed and how they checked it.

| Future portfolio stack | Fit for this scope |
| --- | --- |
| HTML/CSS/JS **(approved)** | Two stories, ordinary links and a résumé need little changing state. Semantic HTML supplies navigation, CSS handles reflow and JavaScript can stay optional. EKO already demonstrates this stack. |
| [React](https://react.dev/learn/thinking-in-react) | Components could share card structure and coordinate an interactive project filter. Two stories give that filter little value relative to the build and maintenance cost. |
| [Vue](https://vuejs.org/guide/introduction.html) | Templates and reactive state suit a growing, filterable project collection. Existing VitePress research gives the team familiarity, but this portfolio needs only two evidence paths. |

## Professional overview

The [portfolio homepage](./portfolio/) puts the role and two featured projects first. Each project links to its demonstration, implementation repository, case study, research and verification. About and the coaching panel connect work at CVS and in Passaic volleyball to how Jit explains technical decisions. The skills section links to specific source files, issue records and pull requests. Career Atlas, the Team Guide archive and contact details sit in the footer. The layout takes inspiration from how Keith Williams uses descriptive headings and project summaries while keeping Jit’s purple typography and lotus artwork. [Keith Williams’s website](https://keithwilliams.org/)

| Hosting option | Fit for the portfolio |
| --- | --- |
| [GitHub Pages with a custom domain](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/about-custom-domains-and-github-pages) | A name-based domain such as `jitpatel.dev` would give the portfolio a shorter public address while retaining the existing build and code history. Availability and registration cost need confirmation. A verified domain can use HTTPS. |
| [Cloudflare Pages Free](https://developers.cloudflare.com/pages/platform/limits/) | Supports a static site, custom domains and a free build allowance. A move would require a new deployment and checking the VitePress base path and existing links. |
| [Netlify Free](https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/credit-based-pricing-plans/) | Includes custom domains with SSL and a monthly credit cap. A move would add a deployment account and require checking the same paths. |

Keep the current GitHub Pages address until Jit approves a domain or hosting change. A custom domain on the existing host is the lowest-effort option if a shorter address becomes important.

## Five user stories and acceptance checks

| As a reader, I want to… | Proposed pass condition on the future portfolio |
| --- | --- |
| 1. Identify the internship target so I know whether to keep reading. | From the homepage on a phone, name the role family and one relevant skill in 15 seconds unaided. |
| 2. Trace an EKO decision so I can assess AI quality control. | Within 60 seconds, open an original competitor source, find the resulting size guidance and distinguish the automated checks from the peer walkthrough and its open fit question. |
| 3. Identify Jit’s AutoClarity role and see how the team implemented the new direction. | From the homepage at 375 px, reach the dashboard ZIP discovery PR in at most two link activations. Name Jit’s documented role and describe one team feature the PR verifies. |
| 4. Inspect credentials before shortlisting. | Open the [public résumé](./resume), [GitHub profile](https://github.com/Jit380) and [learner-confirmed LinkedIn profile](https://www.linkedin.com/in/jit-patel-165543437/) in one activation each. Check identity and access signed out. |
| 5. Inspect code without a mouse. | Starting at the address bar, use Tab, Shift+Tab and Enter to reach the EKO, AutoClarity and portfolio repositories. Every link shows focus, opens its named destination and allows return without a trap. |

## React idea applied to EKO

The [assigned React documentary](https://www.youtube.com/watch?v=8pDqJVdNa44) traces the difficulty of keeping Facebook's changing interfaces consistent. A **component** describes a reusable piece of the page: both planned case studies could use one card supplied with a different title, contribution and PR link. **State** is the value that changes during interaction. In EKO, selecting M changes the selected size while the bag count stays zero. Adding the shirt then changes the count to one. A React view could derive the selected control and displayed count from those values instead of manually updating each label. This explains the existing demo through React's model. [Thinking in React](https://react.dev/learn/thinking-in-react)

## Verification before portfolio release

- **Keyboard and phone:** Run stories 1–5 on a phone and at 320 and 375 CSS pixels. Check for clipped links or horizontal scrolling, logical focus order and visible focus in both directions. Record device, failing step and commit. Repeat the same step after a fix.
- **Privacy:** Keep career reflection in Canvas. Before publishing a résumé, review its text and PDF metadata, remove home address, student ID and private contact details, and test the approved public link signed out. Use voluntary task notes without names.
- **Performance:** Run mobile Lighthouse three times on the same deployed homepage, browser version and settings with a cold cache. Record the median Performance score and largest contentful paint with the commit. Proposed targets are 90/100 and 2.5 seconds respectively. If either misses, inspect the largest element and asset sizes, optimize, then repeat. These are future lab checks. [Lighthouse scoring](https://developer.chrome.com/docs/lighthouse/performance/performance-scoring)

## Plan revision after instructor clarification

**Profile alignment.** Use the same name and target line on the website, GitHub profile README and LinkedIn headline: “Seeking a Forward Deployed Engineer / Applied AI Engineer internship.” On the website, lead with EKO’s source checks and AutoClarity’s merged repair discovery and comparison work. Pin those repositories on GitHub and feature the case studies on LinkedIn. Before release, a reviewer should be able to follow all three profiles signed out and identify the same role and one verifiable contribution.

**Accessibility check.** Alongside the phone and keyboard checks, use VoiceOver or NVDA to navigate headings and distinguish both evidence links by their accessible names. At 200% zoom, confirm all actions remain reachable and labels stay readable.

**Google Analytics 4 usage plan.** Count activations of the code-evidence link in each case study with one event, `open_project_evidence`, and a fixed project label (eko or autoclarity). Compare counts to see which evidence readers open. A click alone cannot establish that they understood the contribution. In a future build, create a GA4 web stream and verify one deliberate action produces one event in DebugView. Find aggregate counts by event name in GA4’s Events report. [DebugView instructions](https://support.google.com/analytics/answer/7201382)

**Privacy check before enabling analytics.** Explain the purpose and provider in a short notice and offer an optional analytics choice. Load the Google tag only after opt-in. Test that declining sends no Google Analytics requests, withdrawing stops future collection, and the main task works either way. Use fixed labels and clean URLs. Exclude names, email, form text and order references. Check cookie-consent obligations for the audience before release. [Google’s personal data guidance](https://support.google.com/analytics/answer/6366371) · [EU cookie guidance](https://europa.eu/youreurope/business/growing/digitalising/online-privacy/index_en.htm)

**Document review.** This revision responds to instructor guidance. Jit and the partner should each read one story and its pass condition. Record the partner’s explanation, then link the resulting edit or explain why the wording stays. Ask the partner to retry in [review issue #4](https://github.com/Jit380/is117005-portfolio-research/issues/4). Partner feedback on this revision is pending.

## AI decision log

| Decision | AI recommendation and evidence reviewed | Learner decision |
| --- | --- | --- |
| Reader and role | Prioritize workflow discovery and verification, supported by the Palantir and Pace postings. | Learner specified FDE / Applied AI internships. Hiring-manager reading task is a proposed test. |
| Layout | Lead with two evidence-linked stories. EKO’s fit guidance and AutoClarity’s merged quote workflow give readers concrete decisions to inspect. | Learner explicitly approved two short case studies and direct evidence links before portfolio implementation. |
| Stack | Reuse HTML/CSS/JS. The planned reading tasks use links and static content. | Learner explicitly approved this stack. |
| AutoClarity scope | AI helped explore designs and implement and check the workflow. The original sources and browser checks support specific guidance and behaviors. | Jit redirected the design from organizing receipts to understanding repairs and comparing costs. |
| Proof of impact | Show the source, commit and observed result separately. Existing issues provide engineering evidence. | Timing thresholds and reader comprehension await testing. |

## Peer decisions and retest

| Feedback from mayumizurita | Recorded decision and commit | What to retest |
| --- | --- | --- |
| [#1 Add verified postings](https://github.com/Jit380/is117005-portfolio-research/issues/1) | Accepted. [Five dated entries](https://github.com/Jit380/is117005-portfolio-research/commit/2bb08954) underpin the career evidence. | Open one original posting and distinguish its recorded status from today's availability. |
| [#2 Link careers and projects](https://github.com/Jit380/is117005-portfolio-research/issues/2) | Accepted. [Career-to-project links](https://github.com/Jit380/is117005-portfolio-research/commit/3da3e1b22273df4a18be666e271ccf7e1ad1d956) informed the direct links in both stories. | Follow a career link by keyboard and return from the matching section. |
| [#3 Define completion](https://github.com/Jit380/is117005-portfolio-research/issues/3) | Accepted. [Beginner briefs and checklists](https://github.com/Jit380/is117005-portfolio-research/commit/d0cc6fc8dd47c79e63dce5883a966165b4595071) informed the pass conditions above. | Open the FAQ brief and explain how a beginner knows the work is complete. |

[Classmate review and retest request](https://github.com/Jit380/is117005-portfolio-research/issues/4). Record actual steps, timing, confusion and the revision tested. Existing peer feedback applies to the research pages. Mayumi’s December 6 feedback also prompted direct EKO source links, consistent stylesheet versions and résumé project links. The previous group-role check was superseded by story 3 when AutoClarity became featured. A follow-up on the revised Plan and live portfolio remains open.

The earlier [team guide case study](https://jit380.github.io/is117005-portfolio-research/portfolio/group.html) remains available as a project archive.


## Presentation walkthrough · about three minutes

1. **Home · 20 seconds.** “I'm Jit Patel. I study business and information systems at NJIT, and I'm looking for Forward Deployed Engineering or Applied AI Engineering internships. These two projects show how I go from a customer question to something people can actually try.”
2. **EKO · 45 seconds.** Open the case study, point to the retailer research and show the live size selector. “I chose the student audience and the story-first approach. Checking what competitors actually published showed me that EKO couldn't promise a fit without garment measurements.” Pick a size, add the shirt and review the demo order. Point to the checkout PR and peer walkthrough.
3. **AutoClarity · 60 seconds.** Start with the vehicle explorer, pick a repair and move to pricing. Show the published range and the ZIP discovery entry point. “I chose the project direction. When the AI-assisted version started to feel like a receipt organizer, I steered it back to what a driver needs before paying.” Open the Build record and dashboard PR. Explain how the original FTC guidance informed two questions and what the browser checks covered. Mention that independent customer testing remains open.
4. **Leadership · 25 seconds.** Show the coaching panel. “When a player didn't get my explanation, I had to listen, try a different cue and see if it helped. I use the same approach when I explain a feature or test a change with someone.”
5. **Close · 20 seconds.** Open the career research or evidence section. “I want to keep working at the point where customer needs, software and AI evaluation meet. You can open the demo, code and checks from either case study.”
