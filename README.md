# Arsalan Bashir — portfolio

Static site: plain HTML, CSS and JS. GSAP + ScrollTrigger + Flip and Lenis load from jsDelivr.
No build step. Concept and design decisions are in [PLAN.md](PLAN.md).

## Before you publish
1. **Contact links**: open `assets/js/main.js` and fill in `CONFIG` at the top: email, LinkedIn,
   GitHub, Upwork, Fiverr, WhatsApp, CV path. Empty values are hidden automatically.
2. **Contact form**: set `CONFIG.formEndpoint` (for example a Formspree form URL). Without it,
   the form opens the visitor's email app if `CONFIG.email` is set.
3. **CV**: put the PDF at `assets/Arsalan-Bashir-CV.pdf` and set `CONFIG.cv` to that path.
4. **Testimonials**: none are shown yet. Add real Fiverr/Upwork quotes before inventing any.
5. **Result numbers**: case studies use qualitative outcomes. Add real numbers when you have them.

## Run locally
Serve the folder with any static file server (opening `index.html` directly works too,
but the GSAP/Lenis CDN scripts need a network connection).

## Deploy
Hosted on GitHub Pages from the `main` branch root. Every push to `main` redeploys.
`404.html` is picked up automatically as the not-found page; `.nojekyll` serves files as-is.

## Structure
- `index.html`: home (hero, Trace, about, services, work, index, experience, stack, proof, contact)
- `work/*.html`: one case study per project
- `assets/css/main.css`: tokens and all styles
- `assets/js/main.js`: config, motion, the Trace, form, filters
- `assets/img/`: optimised photos (600w and 1000w)
