# Sedulous SoftTech — v11 (own identity, light + dark by system theme)

Run: `cd client && npm install && npm run dev` (no new dependencies).

## Look
- Fonts: Sora (headings) + DM Sans (body), loaded in `index.html`.
- Colours: logo cyan #12b0e6 accent; dark mode is deep navy (#060a12), light mode is white.
  Theme follows the visitor's system setting (`prefers-color-scheme` in `src/index.css`).
- Content width 1120px (`components/Container.jsx`); every section sits inside it.
- Squared buttons with an arrow box, diamond-bullet labels, smaller corner radii.
- Headings rise word by word with a cyan rule drawn underneath (`components/FillText.jsx`).
- Project cards: brand-toned, gentle fan, numbered, inside a framed stage.

## Home page (19 sections)
Hero → Services (cursor-follow photo) → Why choose us → Projects → CTA → Stats → Bento →
Products & AI → Industries → Engagement models → Client logos → Process → Security & quality →
Technologies → Team → Careers → Blog → Contact → FAQ → Footer

## Before launch
- Add team roles in `team` (`src/data/site.js`).
- Contact form posts to `POST {VITE_API_URL}/api/contact` — add the route in `server/` and set `VITE_API_URL`.

## v10
- Removed the decorative ring in the Services section that made the home page wider than the screen.
- `body { overflow-x: clip }` so no decoration can cause sideways scrolling again.

## v11
- Home link added to the navbar (desktop and mobile).
- Card system (`index.css`, `.card`): cyan glow follows the cursor inside every card and the border lights up
  around the cursor. Position is fed by one pointer listener in `layouts/MainLayout.jsx`.
- `components/Tilt.jsx` — gentle 3D tilt toward the cursor (mouse only, off for reduced motion).
- `components/IconBadge.jsx` — glowing cyan icon badges.
- `components/ParallaxImg.jsx` — large photos drift slightly as you scroll.
- Page transitions: each route fades and rises in.
- Redesigned cards: Why choose us (numbered, tilt), Industries (icon tiles with arrow and cyan underline),
  Stats (gradient numbers, dot texture), Engagement models, product cards.
