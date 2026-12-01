/* ==========================================================================
   Arsalan Bashir — portfolio
   ========================================================================== */

/* ---- 1. CONFIG: fill these in. Empty values hide the link everywhere. ---- */
const CONFIG = {
  email: "arsalanbashir831@gmail.com",   // mailto link + form fallback
  linkedin: "",       // full URL
  github: "https://github.com/Arsalanbashir831",
  upwork: "",         // full profile URL
  fiverr: "",         // full profile URL
  whatsapp: "",       // digits with country code, e.g. "923001234567"
  cv: "/assets/Arsalan-Bashir-Resume.pdf",   // rebuild with resume/build.ps1
  formEndpoint: "",   // e.g. a Formspree endpoint "https://formspree.io/f/xxxx"
};

(() => {
  const root = document.documentElement;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- config links ---------- */
  const hrefFor = (key, val) => {
    if (!val) return "";
    if (key === "email") return `mailto:${val}`;
    if (key === "whatsapp") return `https://wa.me/${val.replace(/\D/g, "")}`;
    return val;
  };
  $$("[data-config]").forEach((el) => {
    const key = el.dataset.config;
    const href = hrefFor(key, CONFIG[key]);
    if (href) { el.setAttribute("href", href); return; }
    // Platform cards keep their proof, minus the link.
    if (el.classList.contains("platform")) {
      el.removeAttribute("href");
      el.removeAttribute("data-cursor");
      el.querySelector("svg")?.remove();
      return;
    }
    el.remove();
  });

  /* ---------- Lahore clock ---------- */
  const fmt = (tz, opts = {}) => new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: tz, ...opts }).format(new Date());
  const tick = () => {
    $$("[data-clock]").forEach((el) => (el.textContent = fmt("Asia/Karachi")));
    const big = $("[data-clock-big]");
    if (big) big.textContent = fmt("Asia/Karachi");
    const overlap = $("[data-overlap]");
    if (overlap) {
      const h = +fmt("Asia/Karachi", { minute: undefined }).slice(0, 2);
      overlap.textContent = h >= 9 && h < 23
        ? `Online hours now — it’s ${fmt("Europe/London")} in London.`
        : `Offline now — your message will be first thing in the morning.`;
    }
  };
  tick();
  setInterval(tick, 20000);
  $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

  /* ---------- header: hide on scroll down, show on up ---------- */
  const header = $(".header");
  const dock = $(".dock");
  const hero = $(".hero") || $(".cs-hero");
  let lastY = scrollY;
  const onScroll = () => {
    const y = scrollY;
    const menuOpen = $(".mobile-menu")?.classList.contains("is-open");
    header?.classList.toggle("is-scrolled", y > 20);
    if (!menuOpen) header?.classList.toggle("is-hidden", y > lastY && y > 400);
    if (dock && hero) dock.classList.toggle("is-visible", y > hero.offsetHeight * 0.7 && !nearContact());
    lastY = y;
  };
  const contact = $("#contact");
  const nearContact = () => contact && contact.getBoundingClientRect().top < innerHeight * 0.8;
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* active nav link */
  const links = $$(".nav__link");
  if (links.length && "IntersectionObserver" in window) {
    const map = new Map(links.map((l) => [l.getAttribute("href").slice(1), l]));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        const link = map.get(e.target.id);
        if (link && e.isIntersecting) { links.forEach((l) => l.classList.remove("is-active")); link.classList.add("is-active"); }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    map.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
  }

  /* ---------- mobile menu ---------- */
  const menuBtn = $(".menu-btn");
  const menu = $(".mobile-menu");
  const setMenu = (open) => {
    if (!menu) return;
    menu.classList.toggle("is-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.textContent = open ? "Close" : "Menu";
    header.classList.remove("is-hidden");
    window.__lenis?.[open ? "stop" : "start"]();
    document.body.style.overflow = open ? "hidden" : "";
    if (open) menu.querySelector("a")?.focus();
  };
  menuBtn?.addEventListener("click", () => setMenu(!menu.classList.contains("is-open")));
  menu?.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && menu?.classList.contains("is-open")) { setMenu(false); menuBtn.focus(); } });

  /* ---------- contact form ---------- */
  const form = $("#contact-form");
  if (form) {
    const status = form.querySelector(".form__status");
    const defaultStatus = status.textContent;
    const setErr = (input, msg) => {
      input.setAttribute("aria-invalid", msg ? "true" : "false");
      document.getElementById(input.getAttribute("aria-describedby")).textContent = msg;
    };
    const validate = () => {
      let ok = true;
      const name = form.elements.name, email = form.elements.email, msg = form.elements.message;
      if (!name.value.trim()) { setErr(name, "Please tell me your name."); ok = false; } else setErr(name, "");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) { setErr(email, "That email doesn’t look right."); ok = false; } else setErr(email, "");
      if (msg.value.trim().length < 10) { setErr(msg, "A sentence or two about the project, please."); ok = false; } else setErr(msg, "");
      return ok;
    };
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      status.className = "form__status";
      if (!validate()) { form.querySelector('[aria-invalid="true"]')?.focus(); return; }
      const data = Object.fromEntries(new FormData(form));
      const btn = form.querySelector('[type="submit"]');
      if (CONFIG.formEndpoint) {
        btn.disabled = true; status.textContent = "Sending…";
        try {
          const res = await fetch(CONFIG.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) });
          if (!res.ok) throw new Error(res.status);
          form.reset();
          status.textContent = "Request received. I’ll reply within 24 hours.";
          status.classList.add("is-ok");
        } catch {
          status.textContent = CONFIG.email ? `Couldn’t send. Email me directly at ${CONFIG.email}.` : "Couldn’t send right now. Please use one of the direct links.";
          status.classList.add("is-error");
        } finally { btn.disabled = false; }
      } else if (CONFIG.email) {
        const body = `Hi Arsalan,\n\n${data.message}\n\nProject type: ${data.type}\nBudget: ${data.budget}\n\n— ${data.name} (${data.email})`;
        location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(`${data.type} — ${data.name}`)}&body=${encodeURIComponent(body)}`;
        status.textContent = "Opening your email app with the details filled in…";
        status.classList.add("is-ok");
      } else {
        status.textContent = "The form isn’t connected yet. Please reach me through the direct links.";
        status.classList.add("is-error");
      }
    });
    form.addEventListener("input", () => { if (status.classList.contains("is-error")) { status.className = "form__status"; status.textContent = defaultStatus; } });
  }

  /* ---------- project filters (Flip-animated when available) ---------- */
  const filterBtns = $$(".filter");
  const projectList = $("[data-projects]");
  filterBtns.forEach((btn) => btn.addEventListener("click", () => {
    const f = btn.dataset.filter;
    filterBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    const items = $$(".project", projectList);
    const state = window.Flip && !reduced ? Flip.getState(items) : null;
    items.forEach((it) => (it.hidden = f !== "all" && it.dataset.cat !== f));
    if (state) Flip.from(state, { duration: 0.6, ease: "expo.out", absolute: true, onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.5 }), onLeave: (els) => gsap.to(els, { autoAlpha: 0, duration: 0.2 }), onComplete: () => ScrollTrigger.refresh() });
    else window.ScrollTrigger?.refresh();
  }));

  /* ======================================================================
     MOTION — everything below needs GSAP. If the CDN fails, the page is
     already fully visible (the .motion class is removed).
     ====================================================================== */
  const start = () => {
    if (!window.gsap || !window.ScrollTrigger) { root.classList.remove("motion"); traceStatic(); return; }
    gsap.registerPlugin(ScrollTrigger, ...(window.Flip ? [Flip] : []));
    gsap.defaults({ ease: "expo.out" });

    /* --- smooth scroll: one loop, driven by GSAP's ticker --- */
    let lenis = null;
    if (!reduced && window.Lenis && finePointer) {
      lenis = new Lenis({ duration: 1.1, autoRaf: false });
      window.__lenis = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    }
    const headerH = () => header?.offsetHeight || 72;
    $$('a[href^="#"]').forEach((a) => a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      if (id.length < 2) return;
      const target = id === "#top" || id === "#main" ? 0 : $(id);
      if (target === null) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(target, { offset: target === 0 ? 0 : -headerH() + 1, duration: 1.4 });
      else (target === 0 ? scrollTo({ top: 0 }) : target.scrollIntoView());
      const focusTarget = target === 0 ? $("#main") : target;
      focusTarget.setAttribute("tabindex", "-1");
      focusTarget.focus({ preventScroll: true });
      history.replaceState(null, "", id);
    }));

    const mm = gsap.matchMedia();

    mm.add({ motion: "(prefers-reduced-motion: no-preference)", reduce: "(prefers-reduced-motion: reduce)", desktop: "(min-width: 761px)", mobile: "(max-width: 760px)" }, (ctx) => {
      const { motion, desktop } = ctx.conditions;

      if (!motion) {
        gsap.set("[data-reveal], .hero [data-intro]", { autoAlpha: 1, y: 0, clearProps: "all" });
        traceStatic();
        return;
      }

      /* --- THE TRACE first: its pin spacing must exist before any trigger below it is measured --- */
      trace(desktop);

      /* --- hero intro (<1.2s, content readable throughout) --- */
      if ($(".hero")) {
        const tl = gsap.timeline({ delay: 0.1 });
        // anchor: the name rises letter by letter; support: the figure rises in front; detail: corners settle
        tl.from("[data-hero-name] span", { yPercent: 60, autoAlpha: 0, duration: 1.2, stagger: 0.05 })
          .from("[data-hero-cutout]", { yPercent: 14, autoAlpha: 0, duration: 1.3 }, 0.15)
          .from(".hero__title .line", { yPercent: 110, duration: 1, stagger: 0.07 }, 0.3)
          .to(".hero [data-intro]", { autoAlpha: 1, duration: 0.8, stagger: 0.07 }, 0.55)
          .fromTo(".hero__title .strike", { "--strike": 0 }, { "--strike": 1, duration: 0.7, ease: "power3.inOut" }, 1.1);

        // depth on scroll: the name lags, the figure leads (images and display type only)
        const heroST = { trigger: ".hero", start: "top top", end: "bottom top", scrub: true };
        gsap.to("[data-hero-name]", { yPercent: 35, ease: "none", scrollTrigger: heroST });
        gsap.to("[data-hero-cutout]", { yPercent: -6, scale: 1.04, transformOrigin: "50% 100%", ease: "none", scrollTrigger: { ...heroST } });

        // depth on pointer (fine pointers): name and figure drift apart
        if (finePointer) {
          const nameX = gsap.quickTo("[data-hero-name]", "x", { duration: 1.2, ease: "power3.out" });
          const cutX = gsap.quickTo("[data-hero-cutout]", "x", { duration: 1.2, ease: "power3.out" });
          $(".hero").addEventListener("pointermove", (e) => {
            const n = e.clientX / innerWidth - 0.5;
            nameX(n * -30); cutX(n * 18);
          });
        }
      }

      /* --- case-study hero --- */
      if ($(".cs-hero")) {
        gsap.from(".cs-hero__title .line", { yPercent: 110, duration: 1.1, stagger: 0.08, delay: 0.1 });
        gsap.to(".cs-hero [data-reveal]", { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.08, delay: 0.35 });
      }

      /* --- one reveal language, used everywhere --- */
      ScrollTrigger.batch("[data-reveal]:not(.cs-hero [data-reveal])", {
        start: "top 88%",
        once: true,
        onEnter: (els) => gsap.to(els, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.08, overwrite: true }),
      });
      $$("[data-reveal-group]").forEach((group) => {
        gsap.from(group.children, { y: 24, autoAlpha: 0, duration: 0.9, stagger: 0.07, scrollTrigger: { trigger: group, start: "top 85%", once: true } });
      });
      $$(".contact__title, .cs-next__title").forEach((t) => {
        gsap.from(t.querySelectorAll(".line"), { yPercent: 110, duration: 1.2, stagger: 0.1, scrollTrigger: { trigger: t, start: "top 85%", once: true } });
      });
      gsap.from(".footer__big", { yPercent: 40, autoAlpha: 0, duration: 1.4, scrollTrigger: { trigger: ".footer", start: "top 95%", once: true } });

      /* --- counters outside the hero --- */
      $$("[data-count]").filter((el) => !el.closest(".hero")).forEach((el) => {
        ScrollTrigger.create({ trigger: el, start: "top 90%", once: true, onEnter: () => countUp([el]) });
      });

      /* --- about photo parallax (image only) --- */
      $$("[data-parallax]").forEach((img) => {
        gsap.fromTo(img, { yPercent: -6 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
      });

      /* --- featured cards stack: the card underneath settles back --- */
      if (desktop) {
        const cards = $$(".feature");
        cards.forEach((card, i) => {
          const next = cards[i + 1];
          if (!next) return;
          gsap.to(card, { scale: 0.95, "--dim": 0.6, ease: "none", scrollTrigger: { trigger: next, start: "top 55%", end: "top top+=100", scrub: true } });
        });
      }

      /* --- living diagrams (paused off-screen) --- */
      livingDiagrams();

      return () => { root.classList.remove("trace-ready"); };
    });

    /* fine-pointer extras */
    if (finePointer && !reduced) { magnetic(); cursor(); projectPreview(); }

    document.fonts?.ready.then(() => ScrollTrigger.refresh());
  };

  /* ---------- helpers ---------- */
  function countUp(els) {
    els.forEach((el) => {
      const end = +el.dataset.count;
      const o = { v: 0 };
      gsap.to(o, { v: end, duration: 1.6, ease: "power3.out", onUpdate: () => (el.textContent = Math.round(o.v)) });
    });
  }

  function traceStatic() {
    $$("[data-hop]").forEach((h) => h.classList.add("is-lit"));
    const con = $("[data-console]");
    if (con) con.innerHTML = $$("[data-hop]").map(lineHTML).join("");
  }
  function lineHTML(hop) {
    const ms = hop.dataset.ms === "async" ? "  ⇢ " : `${hop.dataset.ms.padStart(3, "0")}ms`;
    return `<p class="console__line"><span class="t">${ms}</span><span class="s">${hop.dataset.svc}</span><span class="m">${hop.dataset.log}</span></p>`;
  }

  /* THE TRACE: one normalized progress value drives packet, rail, hops, console */
  function trace(desktop) {
    const section = $(".trace");
    if (!section) return;
    const rail = $("[data-rail]");
    const hops = $$("[data-hop]", rail);
    const line = $(".rail__line", rail), fill = $(".rail__fill", rail), packet = $(".rail__packet", rail);
    const count = $("[data-hop-count]"), name = $("[data-hop-name]"), bar = $(".trace__bar i"), con = $("[data-console]");
    const n = hops.length;
    let centers = [];
    let current = -1;

    const measure = () => {
      centers = hops.map((h) => h.offsetTop + h.offsetHeight / 2);
      const top = centers[0], bottom = centers[n - 1];
      gsap.set([line, fill], { top, height: bottom - top, bottom: "auto" });
      gsap.set(packet, { top: top - 6.5 });
    };
    measure();

    const render = (p) => {
      const f = p * (n - 1);
      const i = Math.min(n - 2, Math.floor(f));
      const t = f - i;
      const y = centers[i] + (centers[i + 1] - centers[i]) * t - centers[0];
      const span = centers[n - 1] - centers[0];
      gsap.set(packet, { y, autoAlpha: p > 0.001 && p < 0.999 ? 1 : 0 });
      fill.style.setProperty("--p", span ? y / span : 0);
      bar.style.setProperty("--p", p);
      const idx = Math.min(n - 1, Math.floor(f + 0.08));
      if (idx !== current) {
        current = idx;
        hops.forEach((h, k) => h.classList.toggle("is-lit", k <= idx));
        count.textContent = String(idx + 1).padStart(2, "0");
        name.textContent = hops[idx].dataset.svc;
        if (con) con.innerHTML = hops.slice(Math.max(0, idx - 3), idx + 1).map(lineHTML).join("");
      }
    };

    hops.forEach((h, k) => h.classList.toggle("is-lit", k === 0));
    render(0);

    const st = desktop
      ? ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: () => "+=" + innerHeight * 2.6,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
          onRefresh: measure,
          onUpdate: (self) => render(self.progress),
        })
      : ScrollTrigger.create({
          trigger: rail,
          start: "top 70%",
          end: "bottom 55%",
          scrub: 0.5,
          invalidateOnRefresh: true,
          onRefresh: measure,
          onUpdate: (self) => render(self.progress),
        });

    // section top must sit under the header when pinned
    if (desktop) gsap.set(section, { paddingTop: headerSpace() });
    return st;
  }
  function headerSpace() { return ($(".header")?.offsetHeight || 72) + 24; }

  function livingDiagrams() {
    const pulse = $("[data-pulse]");
    if (pulse) gsap.to(pulse, { attr: { r: 54 }, duration: 1.6, ease: "sine.inOut", yoyo: true, repeat: -1, scrollTrigger: { trigger: pulse.closest("svg"), toggleActions: "play pause resume pause" } });

    const orbit = $("[data-orbit]");
    if (orbit) {
      const a = { t: -Math.PI / 2 };
      gsap.to(a, { t: Math.PI * 1.5, duration: 6, ease: "none", repeat: -1, onUpdate: () => gsap.set(orbit, { attr: { cx: 300 + 160 * Math.cos(a.t), cy: 210 + 160 * Math.sin(a.t) } }), scrollTrigger: { trigger: orbit.closest("svg"), toggleActions: "play pause resume pause" } });
    }
    const wave = $$("[data-wave] rect");
    if (wave.length) {
      gsap.to(wave, { scaleY: () => gsap.utils.random(0.25, 1.1), transformOrigin: "50% 50%", duration: 0.45, ease: "sine.inOut", stagger: { each: 0.03, repeat: -1, yoyo: true }, scrollTrigger: { trigger: wave[0].closest("svg"), toggleActions: "play pause resume pause" } });
    }
  }

  function magnetic() {
    $$("[data-magnetic]").forEach((el) => {
      const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        xTo((e.clientX - r.left - r.width / 2) * 0.25);
        yTo((e.clientY - r.top - r.height / 2) * 0.35);
      });
      el.addEventListener("pointerleave", () => { xTo(0); yTo(0); });
    });
  }

  function cursor() {
    const c = $(".cursor");
    if (!c) return;
    root.classList.add("has-cursor");
    const label = $(".cursor__label", c);
    const xTo = gsap.quickTo(c, "x", { duration: 0.35, ease: "power3.out" });
    const yTo = gsap.quickTo(c, "y", { duration: 0.35, ease: "power3.out" });
    addEventListener("pointermove", (e) => { xTo(e.clientX); yTo(e.clientY); }, { passive: true });
    $$("[data-cursor]").forEach((el) => {
      el.addEventListener("pointerenter", () => { label.textContent = el.dataset.cursor; c.classList.add("is-label"); });
      el.addEventListener("pointerleave", () => c.classList.remove("is-label"));
    });
  }

  function projectPreview() {
    const pv = $(".preview");
    const items = $$("[data-preview]");
    if (!pv || !items.length) return;
    const xTo = gsap.quickTo(pv, "x", { duration: 0.5, ease: "power3.out" });
    const yTo = gsap.quickTo(pv, "y", { duration: 0.5, ease: "power3.out" });
    items.forEach((a) => {
      a.addEventListener("pointerenter", () => {
        const tpl = document.getElementById("pv-" + a.dataset.preview);
        if (tpl) pv.replaceChildren(tpl.content.cloneNode(true));
        gsap.to(pv, { autoAlpha: 1, scale: 1, rotate: -2, duration: 0.4, overwrite: "auto" });
      });
      a.addEventListener("pointerleave", () => gsap.to(pv, { autoAlpha: 0, scale: 0.92, rotate: 0, duration: 0.3, overwrite: "auto" }));
      a.addEventListener("pointermove", (e) => { xTo(e.clientX + 28); yTo(e.clientY - 120); });
    });
    gsap.set(pv, { scale: 0.92 });
  }

  // Deferred scripts run in order, so GSAP (if it loaded) is ready now.
  window.__motionStarted = true;
  start();
})();
