# Design decision: primera vista de EcuApp

Date: 2027-01-01 · Decided by: Owner · Status: APPROVED FOR LOCAL IMPLEMENTATION · Not published

## Decision

The page explains what software EcuApp offers, how to obtain it, and how Mnemosine supports its engineering before the visitor scrolls. The owner approved the two-route composition for local implementation; this approval does not authorize publishing or deployment.

- Goal: comprehension and qualified contact.
- KPI: share of first-time viewers who identify the offer, acquisition path and Mnemosine after five seconds.
- Surface and browser support: Persuade · Baseline widely available.
- Project rules read: `DESIGN.md`, `IDENTIDAD_ECUAPP.md`, current homepage and the `ecuapp-design` decision workflow.
- Inside the standard: palette, logo, real screenshots, system fallbacks, CSS-only motion. The owner approved this composition for local implementation after reviewing the rendered proposal.

## Ranking

| Rank | Option | Reach | Impact | Confidence | Effort | Score | Gates |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | two-routes — Two clear ways to work with EcuApp | 1.0 | 2 | 0.8 | 2.0 | 0.8 | pass |
| 2 | need-first — Choose by the problem to solve | 1.0 | 2 | 0.8 | 3.0 | 0.533 | pass |
| 3 | product-showroom — El Veci showroom first | 1.0 | 1 | 0.8 | 2.0 | 0.4 | pass |

Verdict: CLEAR. `two-routes` scores 1.50× the runner-up at confidence 0.8. No scored option failed a gate: `need-first` ranks lower at equal reach, impact and confidence because it takes more effort; `product-showroom` ranks lower because its expected impact is lower. The unscored `no-change` baseline does not meet the stated first-view requirement.

## Chosen option

`two-routes` is approved and implemented locally. The site remains unpublished.

## Discarded

The other two scored options pass the gates but rank lower, as described above. No-change remains the measured baseline, not a candidate for the requested outcome.

## Judge

Judge: ACCEPTED · round 1/3 · 2027-01-01 · design: experience 4, intuitive 4, look 4, life 3 · by: independent read-only agent.

The judge found no blocking objection. The owner approved local implementation; no publication was authorized.

## Verified

- The live homepage was rendered at 360 × 780 and 1280 × 720; the product path is not explicit in its opening.
- The proposal was rendered at 360 × 640, 1280 × 720, and 320 × 640. The headline, both acquisition actions and Mnemosine method fit in the mobile first view; the 320 px check found no horizontal overflow.
- Real Hefesto screenshot used. The proposal has Spanish/English copy, light/dark themes, a mobile menu, Escape-to-close and a visible skip-link focus state.
- Spanish/English selection and light/dark toggles were exercised. `#software` reaches El Veci; the desktop and mobile `#desarrollo` links reach the custom-software route.
- Measured text contrast in both themes: light minimum 4.70:1, dark minimum 6.66:1 among tested copy/link pairs; mobile body copy is 16 px.
- `walk_screen.mjs` passed at 360 × 640 and 1280 × 720: no overflow; the mobile menu target is 44 × 44 px; Escape closes it; reduced-motion mode has no movement. CSS-only ambient orbit motion respects the existing reduced-motion rules.
- The implemented local page was rendered at 360 × 640 and 1280 × 720. At both widths, the headline, offer, acquisition actions, and Mnemosine label and idea-to-code sequence fit in the first view. At 360 px, document and client widths matched (345 px after the browser scrollbar).
- The implemented page was viewed in light and dark themes at 360 × 640. The menu opened and closed after selecting Contact. The page loaded its real Hefesto screenshot and the browser reported no console errors in the inspected session.
- Final local Lighthouse audits returned 100 for accessibility, best practices, SEO and agentic browsing on desktop and mobile, in both light and dark modes; zero audits failed.
- The 320 × 640 dark-mode render kept the full offer, both acquisition actions and Mnemosine method visible without horizontal overflow. The desktop dark-mode render showed the same first-view content.
- Selecting the Mnemosine “Base de datos” tab changed its heading, image and caption; the tabpanel's accessible name followed the selected tab.
- `check_ui.py --root . --git-diff HEAD --tokens assets/site.css`: P0 0, P1 0, P2 0, P3 12; the remaining P3 findings are actual sequential workflow labels.
- The owner confirmed `ecuappmail@gmail.com`; the contact links and Organization/ContactPoint structured data already use it.
- `scripts/test-responsive.mjs` remains NOT_RUN because the repository has no installed `playwright` package; browser checks used the available browser tools instead.
- A production-like local gzip preview measured LCP 2,020 ms, CLS 0.000, and 7 ms blocked time on the simulated slow phone; all are within the script's budgets. The uncompressed local server measured LCP 3,584 ms and was not representative: production serves `site.css` compressed (26,615 bytes in the browser sample; 25,554 bytes in the local gzip preview).
- One live 360 × 780 browser sample measured LCP 3,228 ms and CLS 0.0011. This is a single lab observation, not field data or a 75th-percentile verdict.
- Independent read-only judge accepted the rendered proposal in round 1: experience 4, intuitive 4, look 4, life 3; no blocking objection.
- `python .../check_ui.py docs/design/prototypes/ecuapp-home-proposal.html --tokens assets/site.css`: P0 0, P1 0, P2 0, P3 0.
- `node scripts/validate-site.mjs`: passed. The 5-second comprehension KPI has not been measured with first-time visitors.

## Standard updated

`DESIGN.md` now records the desktop first-view rule: align the homepage content to the top so the offer, actions and Mnemosine method remain visible together. This preserves the approved two-route composition and does not authorize publication.

## Measure after launch

- Method: `five_second_test`.
- Baseline: not measured; no first-time visitor research is available.
- After launch, ask first-time visitors what EcuApp offers, how to start, and which technology supports it. Report the share that identifies all three, and compare it with the same test before launch.

## Sources

- [project] `IDENTIDAD_ECUAPP.md`, `index.html`, `assets/site.css`, `assets/screens/`, and the owner's product and capability descriptions.
- [paper] Reber and Schwarz, 1999, “Effects of Perceptual Fluency on Judgments of Truth”: https://doi.org/10.1006/ccog.1999.0386
- [paper] Alter and Oppenheimer, 2009, “Uniting the Tribes of Fluency to Form a Metacognitive Nation”: https://doi.org/10.1177/1088868309341564
- [paper] Tversky and Kahneman, 1981, “The Framing of Decisions and the Psychology of Choice”.
- [standard] Google Search Central, structured data: https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data
- [standard] Stanford Guidelines for Web Credibility: https://credibility.stanford.edu/guidelines/index.html
