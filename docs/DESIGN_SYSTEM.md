# Design system

Direction: modern yet classic, editorial, professional. White and orange dominate; the logo navy anchors the footer and the process band. No gradients, glow, glassmorphism or robot imagery. Motion is limited to hover/focus colour transitions (150 ms) and is disabled under `prefers-reduced-motion`.

## Colour tokens (`web/src/app/globals.css`)
| Token | Hex | Use |
|---|---|---|
| orange-500 | #F97316 | Primary orange (decorative) |
| orange-600 | #EA580C | Corporate orange: rules, markers, highlighted diagram node borders |
| orange-700 | #C2410C | Accessible orange: buttons, links, eyebrow labels (AA on white) |
| orange-50 | #FFF7ED | Conversion bands |
| navy-900 | #1F2D4D | Sampled from the original logo: footer, process band, founder experience line |
| ink | #111827 | Headings and body emphasis |
| body | #4B5563 | Secondary text |
| line | #E5E7EB | Hairlines and grid gaps |
| mist | #F8FAFC | Alternating section background |

## Type
- Display/headlines: **Source Serif 4** (500), tight tracking, sizes 2–4.1rem.
- UI/body: **Manrope**, 16–18px body, 1.75 line height for long text.
- Eyebrows: 12px, bold, 0.14em tracking, uppercase, orange-700.
- Monospace numerals (01, 02…) for sequence labels.

## Components
- Buttons: 48px min height, 4px radius. Primary (orange-700 fill), secondary (ink outline, fills on hover), light.
- Grids: 1px `line` gaps instead of cards (`gap-px bg-line`), 0–4px radius.
- Lists: check-icon lists with bottom hairlines; orange left-rule for problem statements.
- Diagrams: HTML/CSS flow diagrams (`components/Diagrams.tsx`) with numbered nodes; the Manima node is outlined in orange.
- Forms: labels above fields, "(optional)" marked, errors below in red with `aria-invalid`.

## Layout
Container 1240px max, gutters 16/24/40px. Section padding 64–112px. Breakpoints tested: 360, 390, 768, 1024, 1440.

## Logo
`public/images/manima-emblem.png` (header), `manima-logo.png` (full lock-up), `manima-emblem-white.png` (footer). Generated from the original artwork with navy preserved; do not recolour or redraw.
