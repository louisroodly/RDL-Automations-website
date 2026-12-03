# CLAUDE.md — RDL Automations Website

## Always Do First
- **Invoke the `frontend-design` skill** before writing any frontend code, every session, no exceptions.
- **Read `brand_assets/`** (guidelines, logos, colors, fonts) before designing anything.

## Brand (from `brand_assets/RDL Brand Guidelines.html` v1.0, Dec 1 2026)
Brand rules override the generic guardrails below wherever they conflict.

### What RDL is
- AI automation agency for local service businesses: plumbers, HVAC, the trades.
- The product: when a customer calls and nobody answers, the system texts them back within seconds, captures the job, and books it. A human can always take over.
- Tagline / outcome line: **"Your customers never reach voicemail again."**
- We sell **coverage** (every call answered, every job captured), never replacement. No robots replacing people.
- Must feel: **Established** (a firm that was always going to win), **Strong and quiet** (few words, no hype), **Premium** (black and gold, space around everything, nothing cheap or loud).

### Colors (only these)
| Token | Hex | Role |
|---|---|---|
| RDL Black | `#000000` | Leads. Header, hero, dark sections. Use true #000, not #0a0a0a/#111. |
| White | `#FFFFFF` | Air. Light sections, text on black. |
| RDL Gold | `#BA8515` | Accent only: a line, an orbit, a star, a focus ring, a key CTA. |
- Gold is **never** a background flood and **never** body text.
- Contrast: gold on black = 6.5:1 (fine for text/UI). Gold on white = 3.2:1 (large text 24px+ or decorative lines only).
- Greys for borders and secondary text: derive as white/black at reduced opacity. No new hues.
- **No silver, ever** (it belongs to another brand, The 1% Man). No blues, no gradients into other colors.
- Gradients/grain: only subtle black-on-black depth (e.g. faint gold-tinted radial glow at very low opacity). Nothing loud.

### Typography
- Headlines: **bold, geometric sans-serif**, strong and tight, echoing the squared, extended letterforms of the "RDL" wordmark.
- Labels: **capitals with wide letter-spacing**, like "AUTOMATIONS" under the logo rule. (This is a brand rule; it overrides the frontend-design skill's advice against all-caps labels. Still use them sparingly.)
- Body: clean sans-serif, regular weight. Never script, never decorative fonts.
- Serif: only with the Billion Cut logo (contracts/formal docs). **Not on the website.**
- **Locked for the website:** Archivo (Google Fonts, `font-stretch: 118–125%`, weight 800 headlines / 600 labels) + Hanken Grotesk (body, 400–600).

### Logos (`brand_assets/`)
| File | Use |
|---|---|
| `RDL-logo-reversed.png` (1920×1280, on #000) | Website header and hero, all dark sections |
| `RDL-logo-primary.png` (1920×1280, on #fff) | Light sections of the website |
| `RDL-logo-mark-on-black.png` (1600×1600) | Mark alone on black (compact header, footer) |
| `RDL-logo-mark.png` (1600×1600, on #fff) | Mark alone on white |
| `RDL-favicon-256.png`, `RDL-favicon-64.png` | Favicon / apple-touch-icon |
| `RDL-avatar-1024.png` | Social profiles (not for the site) |
| `RDL-logo-billion.png`, `RDL-logo-mono.png` | Not for the website (boardroom / one-color print) |
- Original PNGs are opaque. For the website use the transparent versions derived from them (exact alpha conversion, visually identical): `RDL-logo-mark-transparent.png`, `RDL-logo-reversed-transparent.png`. They work over any dark surface, including the blurred header. Never put the logo on gold, colored backgrounds, or photos.
- Clear space on all sides ≥ the height of the star. Full logo ≥ 120px wide; mark alone ≥ 24px.
- Never recolor, stretch, rotate, outline, or add icons/robots/words under the logo. Never use versions from elsewhere.

### Voice and copy
- The outcome in one line. Short sentences. Write like the owner is busy and smart.
- Sell jobs captured and calls answered.
- **Never invent results, clients, testimonials, logos, or numbers.** Real numbers only. If a section needs proof we don't have, leave a clearly marked placeholder and ask the user.
- No hype words ("revolutionary", "game-changer", "unlock", "supercharge"), no fake urgency, no countdowns.

## Layout reference
- The current site follows the layout of https://qronos-ai-agent-scheduler-template-v1.21st.app/ (framed page, hatched dividers, two-tone section headings, product-UI mockups, bento grid, rain CTA). Brand colors, fonts and copy rules above still win over the reference.
- Reference slices: `temporary screenshots/ref/`.

## Reference Images
- If a reference image is provided: match layout, spacing, typography, and color exactly. Swap in placeholder content (images via `https://placehold.co/`, generic copy). Do not improve or add to the design.
- If no reference image: design from scratch with high craft, inside the brand guidelines (see guardrails below).
- Screenshot your output, compare against reference, fix mismatches, re-screenshot. Do at least 2 comparison rounds. Stop only when no visible differences remain or the user says so.

## Local Server
- **Always serve on localhost**; never screenshot a `file:///` URL.
- Start: `node serve.mjs` (serves the project root at `http://localhost:3000`). Run it in the background.
- If the server is already running, do not start a second instance.

## Screenshot Workflow
- Puppeteer is installed in this project (`node_modules/`). It uses the Chrome in `C:/Users/louis/.cache/puppeteer/`.
- Desktop: `node screenshot.mjs http://localhost:3000 [label]`
- Mobile (390px): `node screenshot.mjs http://localhost:3000 [label] --mobile`
- Custom width: `--width=1024`
- Wait before capture (for the how-it-works thread animation, ~9s): `--wait=9500`
- Visible screen only: `--viewport`. Scroll first: `--scroll=1150`. Click first (e.g. mobile menu): `--click=#menuBtn`.
- Page JavaScript errors are printed as `PAGE ERROR:`.
- Output: `./temporary screenshots/screenshot-N[-label].png` (auto-incremented, never overwritten).
- Read the PNG with the Read tool to inspect it.
- When comparing, be specific: "heading is 32px but reference shows ~24px", "card gap is 16px but should be 24px".
- Check: spacing/padding, font size/weight/line-height, colors (exact hex), alignment, border-radius, shadows, image sizing.

## Output Defaults
- Single `index.html` file, all styles inline, unless the user says otherwise.
- Tailwind CSS via CDN: `<script src="https://cdn.tailwindcss.com"></script>`, with brand tokens set in `tailwind.config`.
- Placeholder images: `https://placehold.co/WIDTHxHEIGHT`
- Mobile-first responsive.

## Anti-Generic Guardrails
- **Colors:** Only brand palette values. Never default Tailwind palette (indigo-500, blue-600, etc.).
- **Shadows:** No flat `shadow-md`. Use layered, brand-tinted shadows with low opacity.
- **Typography:** Use the brand fonts. If the guidelines give only one family, create hierarchy with weight/size. Tight tracking (`-0.03em`) on large headings, line-height `1.7` on body.
- **Gradients:** Subtle only (see Brand). Layered black radial depth with a faint gold tint and a light SVG noise grain is OK; never a visible gold wash.
- **Animations:** Only animate `transform` and `opacity`. Never `transition-all`. Use spring-style easing. Respect `prefers-reduced-motion`.
- **Interactive states:** Every clickable element needs hover, focus-visible, and active states.
- **Images:** Gradient overlay (`bg-gradient-to-t from-black/60`) plus a black/gold treatment layer with `mix-blend-multiply`. Never place the logo over a photo.
- **Spacing:** Consistent spacing tokens, not random Tailwind steps.
- **Depth:** Layering system (base → elevated → floating), not everything on one plane.

## Hard Rules
- Do not add sections, features, or content not in the reference.
- Do not "improve" a reference design; match it.
- Do not stop after one screenshot pass.
- Do not use `transition-all`.
- Do not use any color outside RDL Black / White / Gold (plus their opacities).
- Do not invent stats, clients, or testimonials.
