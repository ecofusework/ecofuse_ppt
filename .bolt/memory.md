# Project memory

## Product intent & audience

- EcoFuse: sustainability startup site giving plastic waste a valuable second life, pitched for NSA 6.0 innovation competition; audience includes mentors, judges, and scientific experts.
- Two clear pathways: EcoFuse Paper (prototype) and EcoFuse Bio-X (research stage). Paper is the flagship/most developed project.
- Site is an extension of an existing website at ecofuse.bolt.host — preserving existing identity, sections, links, and contact info is a standing constraint.

## Brand personality & voice

- Professional, modern, credible sustainability-startup tone suitable for expert evaluation.
- Carefully hedged scientific language: Bio-X must never be described as proven, validated, commercially ready, or scalable; no claims of PHA production, no invented results, partnerships, or performance figures.
- No confidential research details (bacterial names, procedures, conditions, paper details) may be published.
- Potential applications are always framed as possibilities, not established products.

## Visual design & UX direction

- Existing palette: green, blue, and teal sustainability tones; preserve established EcoFuse logo, typography, and layout style.
- Clean information cards, simple 4-stage process diagrams (Flow icons via lucide-react), clear stage badges ("PROTOTYPE STAGE" for Paper, "RESEARCH STAGE · UNDER INVESTIGATION" for Bio-X).
- Subtle reveal animations and transitions; reusable animation patterns already exist in the codebase.
- Responsive across desktop/tablet/mobile; smooth-scrolling navigation (desktop, mobile, footer) to section anchors.
- Explicitly avoid: prototype photographs, fake/stock prototype images, empty image frames or placeholders, overcrowded layouts, decorative excess, unsupported claims. Paper remains visually prominent; Bio-X gets its own distinct identity.

## Decisions, constraints & rationale

- Stack: Vite + React, JSX, Tailwind CSS, lucide-react icons; avoid installing extra UI/icon/theme packages unless necessary (per `.bolt/prompt`).
- NSA 6.0 pitch is served as the actual uploaded PDF (in public assets, copied into build output) via embedded responsive viewer plus View Presentation / Download PDF / Open in New Tab buttons — never recreated as a site slideshow, never placeholder links.
- Bio-X cards: Our Research Direction, Why PHA?, Our Current Stage — all framed as research/feasibility only.
- Paper section: description, four-stage process flow (collect clean LDPE → clean/prepare → heat + compression → reusable sheets), prototype observations (continuous flexible sheets formed, water resistance observed, legible with suitable pens/markers, durability/strength/printing tests pending), and potential applications (classroom materials, menus/labels, field guides, reusable info sheets).
- Comparison section contrasts Paper (prototype, physical evidence, next: testing/validation) vs Bio-X (research, direction under investigation, next: feasibility + expert validation).
- Build and type-check pass verified; PDF asset confirmed in production output.
- No automatic publish/deploy — user reviews preview first.

## Open questions & assumptions

- Assumed the uploaded PDF in the project is the latest version (EcoFuse-Giving-Plastic-Waste-a-Valuable-Second-Life(1).pdf); confirm if a newer one is added.
- Awaiting user review of the preview before any deployment; content changes may follow.
- Exact wording of any future scientific claims should continue to be reviewed against the confidentiality/claim constraints above.