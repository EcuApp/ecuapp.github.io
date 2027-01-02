# Brief de diseño: primera vista de EcuApp

Status: OWNER APPROVED FOR LOCAL IMPLEMENTATION · IMPLEMENTED LOCALLY · NOT PUBLISHED · Updated: 2027-01-01 · Next step: owner review; publication requires separate authorization

## Surface

- Mode: Persuade.
- Goal and KPI: comprehension; share of first-time viewers who can name what EcuApp offers, how to get it and what technology supports it after five seconds.
- Project rules read: `DESIGN.md`, `IDENTIDAD_ECUAPP.md`, site copy and current screen.
- What the standard settles: existing colors, logo, system typography, CSS-only motion and responsive behavior; the owner approved the new hero composition for local implementation.
- Browser support: Baseline widely available.

## Triage

- Critique: Heavy. The live page was rendered at 360 × 780 and 1280 × 720. Its centered headline says “Software a medida para tu operación” but the first view does not show El Veci as ready-to-use business software or offer a direct product path. The main action is generic contact; the product/network content starts below it.
- Nielsen baseline: 24/36 across nine applicable heuristics; error recovery is N/A because the landing has no input or error state. Match with the real world (2/4), recognition rather than recall (2/4), and help at the decision (2/4) are weakest because the offer and acquisition route are not explicit.
- Cognitive-load failures: 3/8 — the visitor must infer the product route, the main action does not name the offer, and the software proof appears after the opening.
- Persona flags: A first-time buyer cannot tell whether to use El Veci or commission software. A phone visitor sees the offer before the actual business product.
- Findings: P1, unclear product/acquisition path; P2, abstract technical positioning; P2, product proof below the first view. Strengths to keep: EcuApp identity and palette, Mnemosine as owned technology, and the real product imagery.
- Live performance baseline: one browser sample at 360 × 780 measured LCP 3,228 ms and CLS 0.0011. This is a lab observation, not a field percentile or Core Web Vitals verdict.
- Result: Heavy; the hierarchy and scale of the opening need a restyle.

## Intent

- Who exactly: an Ecuadorian business owner or a technical buyer, arriving on a phone or laptop and deciding whether to use El Veci or commission software.
- The verb: choose an offer and take the next step.
- The feel: practical, clear and technically credible.

## Domain

- Concepts and words: business operations, sales, inventory, pre-sale, post-sale, software planning, prediction, modeling, design, AI agents and MCP.
- World: real business workflows alongside software plans, architecture and product screenshots.
- Moments: the opening proposition and proof from a real product.
- Signature: show Mnemosine's planning path as the bridge from an idea to software.

## Defaults any agent would make here

1. Centered headline, glowing gradient and two generic buttons.
2. A large abstract AI network instead of the products being offered.
3. A generic grid of feature cards without a path to buy or inquire.

## Token plan

| Token | Value | Why |
|---|---|---|
| Colors | Paper `#f7f4ea`, ink `#142033`, terracotta `#a94e16`, yellow `#ffeb00`, navy `#07172e` | Existing site palette and brand asset |
| Typefaces | System fallback stacks already declared in `assets/site.css` | No external font files or dependency |
| Type scale ratio and base | 1.25, 16 px body | Clear reading on phones |
| Spacing base and density | 4 px base; 24 px page padding | Fits the existing editorial site |
| Radius and depth strategy | Existing 14–22 px surfaces; borders first, shadows for elevation | Preserve site language |
| Motion | CSS-only transitions; no ambient orbit in the first-view composition; reduced motion removes movement without hiding content | Motion is secondary to the offer |

## Layout concepts

### A — Two clear ways to work with EcuApp

```
360 px                         1280 px
+----------------------+       +----------------------------------+
| Logo  ES  Theme  Menu|       | Logo  El Veci  Desarrollo  WhatsApp|
| Software para        |       | Software para negocios y agentes |
| negocios y agentes   |       | Software con IA y para IA       |
| El Veci + custom     |       | El Veci + custom-development CTAs|
| [Explorar El Veci]   |       | [real Hefesto view] [two routes] |
| [Cotizar a medida]   |       | Mnemosine: idea -> plan -> code  |
| WhatsApp + Mnemosine |       | Mnemosine method and contact     |
+----------------------+       +----------------------------------+
```

Alignment and reading order: left-aligned offer and actions, then real product proof; Mnemosine appears inline as the method, not as a competing product.

### B — Choose by the problem to solve

```
360 px                         1280 px
+----------------------+       +----------------------------------+
| Logo         WhatsApp|       | Logo  Products  Skills   Contact |
| ¿Qué necesitas?      |       | Elige qué necesitas resolver    |
| [Gestionar negocio]  |       | [Gestionar negocio] [Crear algo]|
| [Crear software]     |       | [El Veci image]    [IA + MCP]    |
| Mnemosine plans it   |       | Mnemosine plans before code      |
+----------------------+       +----------------------------------+
```

Alignment and reading order: question first, then two equally weighted routes, then the technology that supports either route.

### C — El Veci showroom first

```
360 px                         1280 px
+----------------------+       +----------------------------------+
| Logo         WhatsApp|       | Logo  Products  Skills   Contact |
| [real El Veci view]  |       | [large real El Veci screenshot]  |
| Software para tu     |       | El Veci: software para negocios |
| negocio + a medida   |       | [Open El Veci] [Cotizar software]|
| Mnemosine planifica  |       | Mnemosine plans before code      |
+----------------------+       +----------------------------------+
```

Alignment and reading order: real business software first, with custom development and Mnemosine as secondary context.

## Engine per option

| Option | Build patterns | Engine | Fallback | Reduced motion | Budget |
|---|---|---|---|---|---|
| A, B, C | None | CSS only | All copy, links and real screenshots work without movement | No entrance or scroll motion; reduced motion disables the ambient orbit | No external runtime; reuse optimized screenshots and measure LCP |

## Check against the defaults

- A replaces the centered headline and abstract network with explicit routes and a real product.
- B makes the visitor's need the first choice; no route depends on AI terminology.
- C leads with the real software rather than EcuApp's process diagram.
- All product and capability statements come from the owner; no sales counts, invented prices or customer claims.

## Implementation and verification

- The approved two-route page is implemented locally and remains unpublished.
- At 360 × 640 and 1280 × 720, the headline, offer, acquisition actions, and Mnemosine label and idea-to-code sequence fit in the first view.
- The page was rendered at 320 × 640, 360 × 640 and 1280 × 720 in light and dark themes. The 320 px view keeps the complete first-view method visible; no horizontal overflow was observed.
- Local Lighthouse audits returned 100 for accessibility, best practices, SEO and agentic browsing in desktop/mobile light and dark modes, with zero failed audits.
- The Mnemosine tabs were exercised: selecting “Base de datos” updates the content and the tabpanel's accessible name.
- `scripts/test-responsive.mjs` could not start because `playwright` is not installed (`ERR_MODULE_NOT_FOUND`). Browser tools supplied the viewport, theme, reduced-motion, visual and tab-interaction checks.
- `check_ui.py --root . --git-diff HEAD --tokens assets/site.css`: P0 0, P1 0, P2 0, P3 12. Remaining P3 findings are the workflow's actual sequence numbers.
- `check_skill_update.py`: installed `ecuapp-design` is 1.6.0 while 1.6.1 is published; another local copy is 1.4.0. No skill copy was updated.
- The owner confirmed `ecuappmail@gmail.com` as the official address; the page, mail links, JSON-LD and validator already match it.
- The five-second comprehension KPI has not been measured with first-time visitors.
