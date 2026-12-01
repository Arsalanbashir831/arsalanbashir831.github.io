# Arsalan Bashir — portfolio: concept & build spec

## Phase 0 — Concept
**Concept statement:** The portfolio is drawn as a running system. Every visitor is a
request, and scrolling sends it through the stack Arsalan actually builds — so the site
*shows* that he thinks in systems instead of saying so.

- **Audience:** freelance clients (UK / US / KSA / EU) deciding who to hire; recruiters skimming
  in under a minute; tech leads checking the architecture.
- **Register:** retro-tech meets editorial. Warm ink-black, paper-white type, one signal
  colour (status-LED orange). A serif display face for the human voice, mono for the machine.
- **Conversion spine:** "Hire me" is always one click away (header button, mobile dock,
  end of the signature trace, contact section). Proof sits next to every claim: stats under
  the hero, client names, platform badges, projects linked from each service.

## Phase 1 — Art direction tokens
| Token | Value |
|---|---|
| ink / ink-2 / ink-3 | #0E0F0C / #151713 / #1D201B |
| paper / muted | #ECE8DF / #8F8B80 (5.9:1 on ink) |
| signal | #FF5A1F (one accent, used for state: live, active, hover) |
| Display | Instrument Serif (regular + italic) |
| Text | Geist 300–600 |
| Labels | Geist Mono 400/500, uppercase, tracked |
| Grid | 12 columns, gutter clamp(16px, 2vw, 32px), max 1440px |
| Spacing | 8px base, section padding clamp(96px, 14vw, 200px) |
| Radius | 2px everywhere (engineered, not bubbly) |
| Motion | expo.out entrances; 0.18 / 0.4 / 0.9 / 1.4s; stagger 0.06 |

## Phase 2 — Signature moment: "The Trace"
```
NAME:      The Trace — your request through Arsalan's stack
TRIGGER:   scroll range, directly after the hero
PHASES:    Visitor → Next.js → Nginx → Django API ×N → Redis → Celery → LLM → 200 OK
           a packet travels the rail; each hop lights up, its latency ticks, and the
           console prints the real engineering decision behind it (from shipped work)
DURATION:  desktop pinned for ~3 viewport heights, with a hop counter (01/08) as progress
INPUT:     scroll (scrubbed, 0.6 inertia); reversible
FALLBACK:  no JS → full diagram, every hop lit, every console line visible
MOBILE:    not pinned; the rail fills as the section scrolls past, notes sit inline
REDUCED:   static diagram, all hops lit, no packet travel
FIRST 3s:  hero is fully readable at first paint; a short line-split intro (<1s)
FINALE:    "200 OK" → "Response: let's build it" button to the contact form
```

## Hero (revised)
Giant orange name runs edge to edge behind a background-removed portrait
(`assets/img/arsalan-cutout-*.webp`, source PNG in `Content/Images/hero-cutout.png`).
Corners: headline + CTA (top-left), outlined "10+" (top-right), featured case card
(bottom-left), availability card with live Lahore time + "Hire me" (bottom-right).
Intro: name letters rise → figure rises in front → corners settle. Scroll and pointer
move the name and figure at different speeds for depth. Stats sit in a band below.

## Content gaps (do not invent)
- Contact links (email, LinkedIn, GitHub, Fiverr, Upwork, WhatsApp), CV PDF and form
  endpoint live in `CONFIG` at the top of `assets/js/main.js`. Empty values hide the link.
- Testimonials: none supplied, so no quotes are shown — add real Fiverr/Upwork reviews.
- Results numbers per case study: shown as qualitative outcomes until real numbers exist.
- Mindhush.ai left out until its details are confirmed.
