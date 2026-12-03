# Design system

Direction: modern yet classic, editorial, professional. White and orange dominate; the logo navy anchors the footer and the process band. No gradients, glow, glassmorphism or robot imagery. Motion is calm and purposeful (updated 3 December 2026 at the founders' request), and is all switched off under `prefers-reduced-motion`:
- **Hover and press:** buttons lift 1px with a soft shadow and press in (scale 0.98); arrows nudge right; text links draw an underline from the left; hairline cards tint and show a 2px orange base line, and press in slightly; founder photos zoom 3.5% on hover.
- **Navigation:** the active or hovered nav item gets an underline; dropdown and mobile menus fade and drop in (200 ms).
- **Page:** the hero rises gently on load (transform only, so content is never hidden); sections below the fold fade up as they scroll into view, and grid items stagger. Sections already on screen are never hidden, and nothing is hidden without JavaScript.
- **Premium layout (3 December 2026):** eyebrows carry a short orange rule; section headings 2.1–3rem, page heroes up to 4rem, home hero up to 4.75rem; `.lede` for intro copy; sections `py-24 lg:py-32`. Heroes sit on a faint 56px engineering-paper grid (`.blueprint`), and inner-page heroes have a 4px orange left edge. The home "What we build" panel and the Digital Twin section are navy (`.on-dark`). Cards show an orange top line that draws in on hover, with a serif orange index (`.card-index`). The header gains a soft shadow once the page scrolls.
- **Headings:** words drop in from above behind a clip mask (60 ms apart). Wrap key words in `*asterisks*` in a `SectionHeading` title (or use `<DropText>`) to make them bold (serif 600) with an orange-200 marker that sweeps in underneath. Use one highlight per heading at most. Body copy can use `<strong className="em-strong">` for two or three key phrases.
- **Visuals:** no stock photos or AI/robot art. Product screens are built in HTML/SVG (`components/Mockups.tsx`: Manima Hub and GYM OS; the Digital Twin pump-set screen was removed at the founders' request) and always captioned "Illustrative screen with sample data". Chat and call mockups (`components/ChatMockup.tsx`, scripts in `content/demos.ts`) play once when scrolled into view with typing dots, show a Replay link, and are always labelled "Scripted demonstration". Bars grow, lines draw and numbers count once.
- **FAQ:** answers expand smoothly where the browser supports it.
- **Easing:** `--ease-out` (cubic-bezier(0.22, 1, 0.36, 1)), 150–700 ms. No bounce, parallax, glow or looping animation (the only repeat is the typing dots while a scripted message is "being typed").
- **Quick contact:** WhatsApp, Call and Email on every page; a slim stack on the right edge on desktop with labels that slide out, and a bottom bar on mobile. It steps aside while the cookie banner or mobile menu is open.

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
