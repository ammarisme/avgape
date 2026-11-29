# Avgape — Agent Instructions

## Project Overview

**Avgape** is a recruitment/hiring platform. It connects candidates with companies
through a clean, minimal web experience. The product includes a main landing page
and a dedicated product page for "Init Screen AI" — an AI-based candidate screening tool.

## Stack

- **Pure static HTML/CSS/JS** — no framework, no build step, no bundler
- **Fonts:** DM Sans + Manrope via Google Fonts
- **Styling:** Vanilla CSS (`styles.css`) — no Tailwind, no CSS-in-JS
- **Scripting:** Vanilla JS (`script.js`) — no React, no Vue, no jQuery

## File Structure

```
avgape/
├── index.html          # Main landing page (hero form, product teaser, footer)
├── product.html        # Init Screen AI product detail page
├── script.js           # Shared JS (tab switching, form handling, file upload UX)
├── styles.css          # All styles (design tokens, layout, components)
├── .env                # Environment variables (never commit, never read aloud)
├── .gitignore
└── .agents/
    └── skills/
        └── agy-session/
            └── SKILL.md
```

## Conventions & Rules

- **Do NOT** introduce any JS frameworks or build tools unless explicitly asked.
- **Do NOT** use inline styles — all styles go in `styles.css`.
- **Do NOT** use `var()` overrides that break existing CSS tokens.
- **Do NOT** read or expose `.env` contents in any output.
- Keep HTML semantic — use proper landmark elements (`<header>`, `<main>`, `<footer>`, `<section>`).
- Accessibility matters: preserve `aria-*` attributes, `role`, and `for`/`id` label pairings.
- All new UI components must follow the existing visual language (DM Sans, Manrope, the ✳ asterisk motif, muted color palette).

## Running Locally

No build step required. Open files directly in a browser or use a simple static server:

```bash
npx serve .
# or
python3 -m http.server 8080
```

## Testing

No automated test suite currently. Manual browser testing is the standard.
When making changes, verify in both `index.html` and `product.html` views.

## Key Design Tokens (from styles.css)

- Background: dark near-black tones
- Accent: soft off-white / cream
- Motif: ✳ asterisk used as logo and decorative element
- Typography: DM Sans (body), Manrope (headings/emphasis)

## Context
Ignore everything in ./backup. Dont use anything there as context.