# Casey — Corporate engineering refactor
Status: approved; implementation on main authorized. Public name Casey; Kuzi is developer-community identity. Preserve dark palette; corporate light palette. Remaining verification gates apply.
Target: www.gokuzi.online. Baseline: TanStack Start / React 19 / Vercel, Groq, ElevenLabs, Resend. Prior inspected production commit: 7a51d4a8ef0513e709d7b787fe2c6fc4111b4e99. Revalidate baseline before implementation.

## 1. Product mandate
Position Casey as a software engineer with an internal professional valuation of R72,000/month (R864,000/year), serving high-end corporate clients. This is not a public salary claim, tariff, minimum contract value or guaranteed earnings. Sell engineering outcomes, not commodity pages. Prioritize official business correspondence over FAQs. Support decision-makers, technical leaders, procurement and relevant recruitment opportunities. Do not imply an agency, team, certifications, client relationships, SLAs or results without evidence.
Success: a visitor can identify capabilities, assess evidence and initiate an appropriate engagement without using the chatbot. No R1,000 offer, page-count package or low-cost framing remains in public surfaces.

## 2. Information architecture and content
Retain current stack and canonical www domain. Start with existing homepage composition; add dedicated case-study or engagement routes only where substantive content warrants them.
- Nav.tsx: Overview, Capabilities, Selected Work, Expertise, Business Engagement. Primary CTA: Discuss an engagement. Keyboard/mobile navigation and stable anchors.
- Hero.tsx: headline “Engineering digital solutions for real-world business.” Supporting copy: “Full-stack software engineering, intelligent systems and digital infrastructure designed around corporate requirements.” Primary CTA opens engagement; secondary opens selected work. No price or unsupported seniority claims.
- Capabilities.tsx: business applications, systems integration, applied AI and automation, cloud/deployment, security and maintainability. For each, describe problem, deliverable and business relevance; distinguish demonstrated skills from proposed services.
- Expertise.tsx, Skillset.tsx, Infrastructure.tsx, Ecosystem.tsx: consolidate overlapping technology lists into architecture, delivery and operational competency; verify actual skills and usage before publication.
- Projects.tsx: case-study format: context, constraints, Casey's role, architecture, implementation, verified outcomes, evidence links. Label personal prototypes explicitly; never invent metrics or corporate clients. Use approved screenshots and redact sensitive information.
- Journey.tsx, Philosophy.tsx: concise professional biography, engineering principles and verified credentials. Confirm identity naming (Casey vs Kuzi) and approved biography before release.
- Contact.tsx, FloatingContact.tsx: formal enquiry and direct contact alternatives; no intrusive prompts. Retain accessible fallback if AI unavailable.
- index.tsx: sequence hero, capabilities, selected work, expertise/credentials, engagement. Audit unused components before deletion.
- SeoContent.tsx: visible and machine-readable content must agree; no hidden keyword stuffing.

## 3. Design system
Refactor styles.css and shared Section/Reveal components: graphite, slate, white, restrained accent, consistent typography and spacing; support existing light/dark preferences. Establish semantic tokens for surfaces, text, borders, focus and actions. Avoid gratuitous animations, carousels, decorative badges and skill percentages. Respect reduced motion. Responsive layouts from 320px through desktop; no horizontal overflow. Maintain WCAG 2.2 AA target, keyboard focus, contrast, accessible labels, error announcements and logical headings. Verify real devices, including Android. Optimize image dimensions and formats; reserve image space to prevent CLS. Lazy-load noncritical media and AI UI.

## 4. Business engagement workflow
Provide direct email and structured enquiry as primary channels; AI is optional. Categories: corporate project, integration/automation, technical consultation, recruitment, partnership. Required: name, organisation (or explicit independent recruiter), email, category, business objective; optional role, timeline, budget band, relevant constraints. Do not reject legitimate enquiries solely on email domain. Avoid requesting confidential data, credentials or attachments initially.
Flow: choose intent -> enter requirements -> review -> explicit submit -> confirmed delivery or actionable error. Preserve draft on recoverable error; prevent double submission. No implied booking unless a real calendar integration confirms it. Meeting requests are requests, not reservations.
Create shared Zod schema (proposed src/lib/engagement.schema.ts) used by UI and server. Bound lengths and payload bytes, normalize whitespace, validate category, escape email HTML. Extend contact.functions.ts to use structured subject/body, server-owned recipient, verified Resend sender, reply-to visitor, idempotency and abuse controls. Never report sent until provider success. Document delivery failure handling and fallback contact. Add concise privacy notice covering processing, providers, retention and contact rights; review POPIA applicability and cross-border processing with owner. Do not persist sensitive conversation content by default.

## 5. AI liaison
Chatbot.tsx and api/chat.ts: replace price-package prompt and FAQ starter questions with intent actions: Discuss a project, Request consultation, Recruitment, Partnership. Answer concise capability questions from verified content; route to structured engagement promptly. Never quote unapproved prices, promise deadlines, claim credentials or negotiate contracts. No unsolicited voice playback. Preserve Groq streaming and reasoning-part filtering; keep ElevenLabs optional with explicit activation and cancellation.
Replace free-form contact tokens with validated structured state/actions where supported; model output is untrusted and cannot authorize email or execute actions. User reviews and confirms independently of model. Keep direct form operational when Groq or ElevenLabs fail.
Validate complete chat history schema, allowed roles and parts, max messages, aggregate text and body size; reject malformed JSON with 400, oversized payload with 413, abuse with 429, upstream errors with safe messages. Proposed initial caps: 20 messages, 800 characters per user message, 12k aggregate characters, 32 KiB request; tune after testing. Bound output and timeout; no client-controlled model/system prompt. For voice.ts retain 1200-character cap and add request size limit, timeout, rate limiting and safe logging. Avoid speaking hidden tokens or personal details by default.
Use shared durable rate limiter (provider selection pending), separate per-endpoint budgets, trusted proxy identity and privacy-conscious keys. Add provider spend alerts and circuit breakers. Vercel firewall is complementary, not a substitute. Protect contact submission with server validation, honeypot and risk-based challenge if necessary; verify origin where appropriate. Never log secrets or raw enquiry text.

## 6. SEO and brand migration
Update src/lib/seo.ts, routes/index.tsx, routes/__root.tsx, SeoContent.tsx, public/llms.txt, manifest.webmanifest and relevant metadata. Proposed title: Casey | Software Engineering & Corporate Digital Solutions. Confirm public name before publishing. Maintain canonical https://www.gokuzi.online, redirects from alternate host, sitemap and robots consistency. Fix SAME_AS referencing missing CONTACT.github: use only verified profile URLs. Replace external OG preview with approved first-party image. Validate Person/WebSite JSON-LD; avoid unsupported Organization or review claims. Search tracked source and public assets for legacy R1,000, 10 pages, 5 features, cheap/affordable package language, including AI prompt and metadata. Preserve legitimate historical references only if explicitly contextualized. Verify rendered HTML and indexing after launch; no guarantee of rankings.

## 7. Engineering reliability
- package.json / vercel.json: select one package manager compatible with current deployment, commit lockfile, use frozen installs (npm ci if npm selected), pin supported runtime after checking compatibility. Avoid unrelated framework upgrades.
- Add typecheck, unit and integration test scripts; CI runs frozen install, lint, typecheck, tests and production build. Check current TypeScript issues including SEO reference. Add dependency and secret scanning.
- Test engagement schema, sanitization, validation boundaries, duplicate submit, provider failures, prompt injection, malformed chat/voice requests and rate limiting. Mock providers in CI; never send real email or spend API credits during tests.
- Browser E2E: navigation, enquiry review/submit/error, chatbot fallback, voice controls, theme persistence, keyboard, mobile and hydration. Verify service worker retirement and no stale price content.
- Audit security headers/CSP against actual dependencies; introduce report-only policy before enforcing if necessary. Keep keys server-side and separate preview/production credentials. Verify firewall configuration, dependency vulnerabilities and POPIA review.
- Observability: structured redacted errors, request IDs, endpoint latency/error rates, delivery failures and provider costs. Consider privacy-respecting analytics for CTA clicks, enquiry starts, successful submissions and qualified opportunities; no PII in events. Owner approves analytics and retention.
- Performance targets (proposed): p75 LCP <=2.5s, INP <=200ms, CLS <=0.1 where field data exists; lab mobile Lighthouse performance >=90 and accessibility >=95 as diagnostic targets, not substitutes for manual checks. Record baseline and compare equivalent conditions. Avoid regression in bundle size or interaction latency; report measured results.

## 8. Sequenced implementation backlog
| ID | Priority | Work | Dependencies | Acceptance |
|---|---|---|---|---|
| P0 | P0 | Baseline audit, content inventory, build and screenshots | none | Record commit, tests, performance and known failures |
| P1 | P0 | Approve identity, capability claims, evidence and engagement categories | P0 | Owner-approved content inventory |
| P2 | P0 | Lockfile, CI, typecheck and baseline tests | P0 | Reproducible green build or documented blockers |
| P3 | P1 | Brand tokens, navigation, hero, homepage composition | P1,P2 | Responsive accessible preview, no package framing |
| P4 | P1 | Capabilities, case studies, credentials | P1,P3 | Verified evidence and coherent narrative |
| P5 | P0 | Shared engagement schema, server controls, contact UI | P2,P3 | Tested success/error/fallback, no duplicate sends |
| P6 | P0 | AI liaison, voice hardening, abuse controls | P5 | Bounded requests, explicit send confirmation, graceful degradation |
| P7 | P1 | SEO, canonical, metadata, legacy content sweep | P3,P4,P6 | No obsolete public offer; valid metadata |
| P8 | P0 | Security, accessibility, performance and E2E verification | P2-P7 | Evidence against release gates |
| P9 | P0 | Owner preview review, release and rollback readiness | P8 | Explicit approval before production promotion |
Indicative sequence, not a delivery commitment: baseline/foundation; brand and content; engagement and AI; verification and release. Estimate effort after P0 and owner content availability. Keep PRs small and independently reviewable; coordinate schema and UI changes atomically where required.

## 9. Release gates and rollback
Use feature branches and Vercel preview deployments; no merge or production promotion as part of this plan. Before release: approved copy and identity, verified case studies, no old offer in rendered pages or AI, green CI, successful preview enquiry using approved test recipient, safe provider failure, mobile/keyboard validation, measured performance, confirmed canonical/redirects, security and privacy review, owner sign-off. Preview must not send to real prospects or expose production credentials. Record deployment IDs and previous known-good production deployment. If critical contact, hydration, security or routing regression occurs, stop promotion or restore known-good deployment with owner approval; document incident and follow-up. Avoid destructive data migrations; any new persistent store requires separate retention and rollback plan.
After release: inspect logs, delivery and indexing, verify live smoke tests and review qualified enquiries after 30 days. Establish baseline before setting conversion targets; do not equate raw traffic with business success.

## 10. Decisions requiring owner confirmation
Public name Casey versus Kuzi; verified project evidence and publication permissions; corporate engagement scope and recruitment prominence; contact recipient and sender domain; whether calendar integration is desired; privacy/retention policy and analytics consent; rate limiter/provider budget; approved visual assets. R72,000 remains internal unless explicitly directed otherwise. No invented budget threshold, rates, client logos or testimonials.
