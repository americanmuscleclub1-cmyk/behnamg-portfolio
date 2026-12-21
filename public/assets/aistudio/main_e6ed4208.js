/* =========================================================
   Portfolio — main interactions
   ========================================================= */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const hasGSAP = typeof window.gsap !== "undefined";
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  let lang = localStorage.getItem("lang") || "fa";
  let filter = "all";
  let lenis = null;
  const t = (k) => (I18N[lang] && I18N[lang][k]) ?? k;
  const L = (obj) => (obj && typeof obj === "object" ? obj[lang] ?? obj.en : obj);

  /* ---------- Generated artwork (used when no image is provided) ---------- */
  function art(p, variant = 0) {
    const [c1, c2, c3] = p.palette;
    const style = `--c1:${variant % 2 ? c2 : c1};--c2:${variant % 2 ? c1 : c2};--c3:${c3}`;
    const base = `<div class="art__glow"></div><div class="art__glow b"></div><div class="art__grid"></div>`;
    let inner = "";
    switch (p.type) {
      case "brand":
        inner = `<div class="mark">${p.glyph}</div><i class="chip"></i><i class="chip"></i><i class="chip"></i>`;
        break;
      case "poster":
        inner = `<div class="sheet back"><i></i></div><div class="sheet"><i></i><b>${p.glyph}</b></div>`;
        break;
      case "app": {
        const scr = `<div class="scr"><div class="ring"></div><div class="bar c"></div><div class="bar"></div><div class="bar"></div><div class="bar"></div></div>`;
        inner = `<div class="phone">${scr}</div><div class="phone">${scr}</div>`;
        break;
      }
      case "web":
        inner = `<div class="win"><div class="side"></div><div class="main"><div class="kpis"><div class="kpi"></div><div class="kpi"></div><div class="kpi"></div></div>
          <div class="chart"><svg viewBox="0 0 300 120" preserveAspectRatio="none"><defs><linearGradient id="g${p.id}${variant}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${c1}" stop-opacity=".5"/><stop offset="1" stop-color="${c1}" stop-opacity="0"/></linearGradient></defs>
          <path d="M0 90 C40 80 60 40 100 50 S160 90 200 40 S260 20 300 30 V120 H0Z" fill="url(#g${p.id}${variant})"/><path d="M0 90 C40 80 60 40 100 50 S160 90 200 40 S260 20 300 30" fill="none" stroke="${c1}" stroke-width="2"/></svg></div></div></div>`;
        break;
      case "product":
        inner = `<div class="shadow"></div><div class="orb"></div>`;
        break;
    }
    return `<div class="art art--${p.type}" style="${style}">${base}${inner}</div>`;
  }
  const media = (p, src, v = 0) => (src ? `<img src="${src}" alt="${L(p.title)}" loading="lazy">` : art(p, v));

  /* ---------- Static text ---------- */
  function applyText() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "fa" ? "rtl" : "ltr";
    $$("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
    $$('[data-site="name"]').forEach((el) => (el.textContent = L(SITE.name)));
    $$('[data-site="mono"]').forEach((el) => (el.textContent = SITE.mono));
    $$('[data-site="email"]').forEach((el) => (el.textContent = SITE.email));
    document.title = `${L(SITE.name)} — ${t("hero.eyebrow")}`;
  }

  /* ---------- Dynamic sections ---------- */
  function renderMarquee() {
    const items = t("marquee").map((w) => `<span>${w}</span>`).join("");
    $("#marquee").innerHTML = items + items;
  }

  function renderFilters() {
    $("#filters").innerHTML = CATEGORIES.map(
      (c) => `<button role="tab" data-f="${c.id}" class="${c.id === filter ? "is-active" : ""}" aria-selected="${c.id === filter}">${L(c)}</button>`
    ).join("");
  }

  function renderWork() {
    $("#workGrid").innerHTML = PROJECTS.map(
      (p, i) => `
      <article class="card ${filter !== "all" && p.category !== filter ? "is-hidden" : ""}" data-cat="${p.category}" style="--glow:${p.palette[0]}66">
        <button class="card__link" data-open="${i}" data-cursor="view" aria-label="${L(p.title)}">
          <div class="card__media">
            ${media(p, p.cover)}
            <div class="card__tags">${p.tags.slice(0, 2).map((x) => `<span class="tag">${x}</span>`).join("")}</div>
          </div>
          <div class="card__info">
            <div><h3 class="card__title">${L(p.title)}</h3><p class="card__sum">${L(p.summary)}</p></div>
            <span class="card__year mono">${p.year}</span>
          </div>
        </button>
      </article>`
    ).join("");
    // Re-index visible cards for the asymmetric grid rhythm
    reflowGrid();
  }
  function reflowGrid() {
    let n = 0;
    $$(".card").forEach((c) => {
      if (c.classList.contains("is-hidden")) return;
      const spans = [7, 5, 5, 7];
      if (window.innerWidth > 760) c.style.gridColumn = `span ${spans[n % 4]}`;
      else c.style.gridColumn = "span 12";
      n++;
    });
  }

  function renderServices() {
    $("#servicesGrid").innerHTML = SERVICES.map((s, i) => {
      const d = s[lang];
      return `<article class="service glass spot">
        <div class="service__top"><span class="service__icon">${s.icon}</span><span class="service__num mono">0${i + 1}</span></div>
        <h3>${d.title}</h3><p>${d.text}</p>
        <ul>${d.items.map((x) => `<li>${x}</li>`).join("")}</ul>
      </article>`;
    }).join("");
  }

  function renderProcess() {
    $("#processList").innerHTML = PROCESS.map(
      (s, i) => `<div class="step"><div class="step__num">0${i + 1}</div><h3>${s[lang][0]}</h3><p>${s[lang][1]}</p></div>`
    ).join("");
  }

  function renderAbout() {
    $("#aboutImg").innerHTML = SITE.portrait
      ? `<img src="${SITE.portrait}" alt="${L(SITE.name)}">`
      : `<div class="about__placeholder"><span>${SITE.mono}</span></div>`;
    $("#stats").innerHTML = SITE.stats
      .map((s) => `<div class="stat"><b data-count="${s.value}" data-suffix="${s.suffix}">${s.value}${s.suffix}</b><span>${s[lang]}</span></div>`)
      .join("");
    $("#tools").innerHTML = SITE.tools.map((x) => `<span>${x}</span>`).join("");
    $("#socials").innerHTML = SITE.socials
      .map((s) => `<a href="${s.url}" target="_blank" rel="noopener" class="magnetic">${s.label} ↗</a>`)
      .join("");
  }

  function renderAll() {
    applyText();
    renderMarquee();
    renderFilters();
    renderWork();
    renderServices();
    renderProcess();
    renderAbout();
    bindHoverFx();
    if (hasGSAP) ScrollTrigger.refresh();
  }

  /* ---------- Language ---------- */
  $("#langToggle").addEventListener("click", () => {
    const go = () => {
      lang = lang === "fa" ? "en" : "fa";
      localStorage.setItem("lang", lang);
      renderAll();
      if (hasGSAP) gsap.to("main, .footer", { opacity: 1, duration: 0.4 });
    };
    hasGSAP ? gsap.to("main, .footer", { opacity: 0, duration: 0.25, onComplete: go }) : go();
  });

  /* ---------- Filters ---------- */
  $("#filters").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-f]");
    if (!b) return;
    filter = b.dataset.f;
    $$("#filters button").forEach((x) => {
      x.classList.toggle("is-active", x === b);
      x.setAttribute("aria-selected", x === b);
    });
    const cards = $$(".card");
    const apply = () => {
      cards.forEach((c) => c.classList.toggle("is-hidden", filter !== "all" && c.dataset.cat !== filter));
      reflowGrid();
      if (hasGSAP) {
        gsap.fromTo(".card:not(.is-hidden)", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.06, ease: "power3.out" });
        ScrollTrigger.refresh();
      }
    };
    hasGSAP ? gsap.to(cards, { opacity: 0, y: 20, duration: 0.25, onComplete: apply }) : apply();
  });

  /* ---------- Hover effects: tilt, spotlight, magnetic, cursor ---------- */
  function bindHoverFx() {
    if (!finePointer) return;
    $$(".card__media, .about__portrait").forEach((el) => {
      if (el._fx) return;
      el._fx = true;
      el.addEventListener("mousemove", (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        el.style.transform = `rotateY(${(x - 0.5) * 10}deg) rotateX(${(0.5 - y) * 10}deg)`;
        el.style.setProperty("--mx", `${x * 100}%`);
        el.style.setProperty("--my", `${y * 100}%`);
      });
      el.addEventListener("mouseleave", () => (el.style.transform = ""));
    });
    $$(".spot").forEach((el) => {
      el.addEventListener("mousemove", (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    });
    $$(".magnetic").forEach((el) => {
      if (el._mag) return;
      el._mag = true;
      el.addEventListener("mousemove", (e) => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
        el.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
      });
      el.addEventListener("mouseleave", () => (el.style.transform = ""));
    });
  }

  function initCursor() {
    if (!finePointer) return;
    const cur = $(".cursor"), dot = $(".cursor__dot"), ring = $(".cursor__ring"), label = $(".cursor__label");
    let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
    addEventListener("mousemove", (e) => {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
    });
    (function loop() {
      rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16;
      ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
      requestAnimationFrame(loop);
    })();
    document.addEventListener("mouseover", (e) => {
      const v = e.target.closest("[data-cursor]");
      const h = e.target.closest("a, button");
      cur.classList.toggle("is-view", !!v);
      cur.classList.toggle("is-hover", !v && !!h);
      if (v) label.textContent = v.dataset.cursor === "copy" ? t("contact.copy") : t("work.view");
    });
  }

  /* ---------- Case study + Flippable Catalog ---------- */
  const caseEl = $("#case"), caseBody = $("#caseBody"), caseScroll = $("#caseScroll");
  let lastFocus = null;
  let fbState = null;

  const pad2 = (n) => String(n).padStart(2, "0");

  function renderFlipbook(fb) {
    const pages = Array.from({ length: fb.pages }, (_, idx) => `${fb.dir}${pad2(idx + 1)}.jpg`);
    return `
      <div class="flipbook" id="flipbook">
        <div class="flipbook__bar">
          <div class="flipbook__count"><b id="fbCur">1</b> ${t("case.of")} ${fb.pages}</div>
          <div class="flipbook__controls">
            <button class="flipbook__btn" id="fbPrev">${t("case.prevPage")}</button>
            <button class="flipbook__btn" id="fbNext">${t("case.nextPage")}</button>
            <a class="flipbook__btn" href="${fb.pdf}" download>${t("case.pdf")} ↓</a>
          </div>
        </div>
        <div class="flipbook__stage" id="fbStage">
          <div class="flipbook__page" id="fbBack"><img src="${pages[0]}" alt="Page 1"></div>
          <div class="flipbook__page" id="fbFront"><img src="${pages[0]}" alt="Page 1"></div>
          <button class="flipbook__hit prev" id="fbHitPrev" aria-label="${t("case.prevPage")}"><span>‹</span></button>
          <button class="flipbook__hit next" id="fbHitNext" aria-label="${t("case.nextPage")}"><span>›</span></button>
        </div>
        <div class="flipbook__thumbs" id="fbThumbs">
          ${pages.map((src, idx) => `<button class="flipbook__thumb ${idx === 0 ? "is-active" : ""}" data-page="${idx}" aria-label="Page ${idx + 1}"><img src="${src}" loading="lazy" alt="Thumb ${idx + 1}"></button>`).join("")}
        </div>
      </div>`;
  }

  function initFlipbook(fb) {
    const pages = Array.from({ length: fb.pages }, (_, idx) => `${fb.dir}${pad2(idx + 1)}.jpg`);
    let cur = 0, busy = false;
    const front = $("#fbFront"), back = $("#fbBack"), curEl = $("#fbCur");
    const prevBtn = $("#fbPrev"), nextBtn = $("#fbNext"), hitPrev = $("#fbHitPrev"), hitNext = $("#fbHitNext");
    const thumbs = $$("#fbThumbs .flipbook__thumb");

    function syncUI() {
      curEl.textContent = cur + 1;
      prevBtn.disabled = hitPrev.disabled = cur === 0;
      nextBtn.disabled = hitNext.disabled = cur === pages.length - 1;
      thumbs.forEach((b, idx) => b.classList.toggle("is-active", idx === cur));
      thumbs[cur]?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }

    function go(nextIdx) {
      if (busy || nextIdx === cur || nextIdx < 0 || nextIdx >= pages.length) return;
      const dir = nextIdx > cur ? "next" : "prev";
      busy = true;
      back.querySelector("img").src = pages[nextIdx];
      front.classList.remove("is-turning-next", "is-turning-prev");
      void front.offsetWidth;
      front.classList.add(dir === "next" ? "is-turning-next" : "is-turning-prev");
      cur = nextIdx;
      syncUI();
      setTimeout(() => {
        front.querySelector("img").src = pages[cur];
        front.classList.remove("is-turning-next", "is-turning-prev");
        busy = false;
      }, 650);
    }

    prevBtn.onclick = hitPrev.onclick = () => go(cur - 1);
    nextBtn.onclick = hitNext.onclick = () => go(cur + 1);
    $("#fbThumbs").onclick = (e) => {
      const b = e.target.closest("[data-page]");
      if (b) go(+b.dataset.page);
    };

    // Touch swipe support
    let sx = 0;
    $("#fbStage").addEventListener("touchstart", (e) => (sx = e.touches[0].clientX), { passive: true });
    $("#fbStage").addEventListener("touchend", (e) => {
      const dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) < 40) return;
      const rtl = document.documentElement.dir === "rtl";
      go(cur + ((dx < 0) ^ rtl ? 1 : -1));
    });

    syncUI();
    fbState = { go, get cur() { return cur; } };
  }

  function openCase(i) {
    const p = PROJECTS[i], next = PROJECTS[(i + 1) % PROJECTS.length];
    const gallery = p.gallery.length ? p.gallery : [null, null, null];
    fbState = null;
    caseBody.innerHTML = `
      <div class="case__hero">${media(p, p.cover)}</div>
      <div class="container">
        <div class="case__head">
          <span class="eyebrow mono">${L(CATEGORIES.find((c) => c.id === p.category))} — ${p.year}</span>
          <h2 class="case__title">${L(p.title)}</h2>
          <p class="case__summary">${L(p.summary)}</p>
          ${p.liveUrl || p.flipbook ? `<div class="case__links">
            ${p.liveUrl ? `<a class="btn btn--primary btn--sm" href="${p.liveUrl}" target="_blank" rel="noopener">${t("case.live")} ↗</a>` : ""}
            ${p.flipbook ? `<a class="btn btn--ghost glass btn--sm" href="${p.flipbook.pdf}" download>${t("case.pdf")} ↓</a>` : ""}
          </div>` : ""}
        </div>
        <dl class="case__meta">
          <div><dt class="mono">${t("case.role")}</dt><dd>${L(p.role)}</dd></div>
          <div><dt class="mono">${t("case.client")}</dt><dd>${L(p.client)}</dd></div>
          <div><dt class="mono">${t("case.year")}</dt><dd>${p.year}</dd></div>
          <div><dt class="mono">${t("case.services")}</dt><dd>${p.tags.join(" · ")}</dd></div>
        </dl>
        <div class="case__cols">
          <div><h3>${t("case.challenge")}</h3><p>${L(p.challenge)}</p></div>
          <div><h3>${t("case.solution")}</h3><p>${L(p.solution)}</p></div>
        </div>
        ${p.flipbook
          ? `<span class="eyebrow mono">${t("case.catalog")}</span>${renderFlipbook(p.flipbook)}`
          : `<span class="eyebrow mono">${t("case.gallery")}</span><div class="case__gallery">${gallery.map((g, k) => `<div>${media(p, g, k + 1)}</div>`).join("")}</div>`}
        <button class="case__next" data-next="${(i + 1) % PROJECTS.length}">
          <span class="mono">${t("case.next")}</span><strong>${L(next.title)}</strong>
        </button>
      </div>`;
    if (p.flipbook) initFlipbook(p.flipbook);
    caseScroll.scrollTop = 0;
    lastFocus = document.activeElement;
    caseEl.classList.add("is-open");
    caseEl.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    lenis && lenis.stop();
    setTimeout(() => $("#caseClose").focus(), 50);
    if (hasGSAP && !reduced) {
      gsap.from(".case__head > *, .case__meta, .case__cols", { y: 60, opacity: 0, duration: 1, stagger: 0.08, delay: 0.4, ease: "power4.out" });
    }
  }
  function closeCase() {
    caseEl.classList.remove("is-open");
    caseEl.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    lenis && lenis.start();
    fbState = null;
    lastFocus && lastFocus.focus();
  }
  document.addEventListener("click", (e) => {
    const o = e.target.closest("[data-open]");
    if (o) openCase(+o.dataset.open);
    const n = e.target.closest("[data-next]");
    if (n) openCase(+n.dataset.next);
  });
  $("#caseClose").addEventListener("click", closeCase);
  addEventListener("keydown", (e) => {
    if (!caseEl.classList.contains("is-open")) return;
    if (e.key === "Escape") closeCase();
    if (fbState && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
      const rtl = document.documentElement.dir === "rtl";
      const next = (e.key === "ArrowRight") ^ rtl;
      fbState.go(fbState.cur + (next ? 1 : -1));
    }
  });

  /* ---------- Copy email ---------- */
  const toast = (msg) => {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("is-show");
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove("is-show"), 2200);
  };
  $("#copyEmail").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(SITE.email); toast(t("contact.copied")); }
    catch { location.href = `mailto:${SITE.email}`; }
  });

  /* ---------- Mobile menu ---------- */
  const burger = $("#burger"), mm = $("#mobileMenu");
  burger.addEventListener("click", () => {
    const open = burger.getAttribute("aria-expanded") !== "true";
    burger.setAttribute("aria-expanded", open);
    mm.classList.toggle("is-open", open);
  });
  $$("#mobileMenu a").forEach((a) => a.addEventListener("click", () => { burger.setAttribute("aria-expanded", "false"); mm.classList.remove("is-open"); }));

  /* ---------- Anchor smooth scroll ---------- */
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute("href");
    const el = id === "#top" ? document.body : $(id);
    if (!el) return;
    e.preventDefault();
    lenis ? lenis.scrollTo(el, { offset: id === "#top" ? 0 : -40, duration: 1.4 }) : el.scrollIntoView({ behavior: "smooth" });
  });

  /* ---------- Clock ---------- */
  $("#year").textContent = new Date().getFullYear();
  const tick = () => ($("#clock").textContent = new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Tehran" }));
  tick(); setInterval(tick, 30000);

  /* ---------- Motion ---------- */
  function initScroll() {
    if (!hasGSAP) return;
    gsap.registerPlugin(ScrollTrigger);
    if (typeof Lenis !== "undefined" && !reduced) {
      lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((time) => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    }

    // Nav hide/show + active link
    let lastY = 0, navHidden = false;
    ScrollTrigger.create({
      start: 0, end: "max",
      onUpdate: (s) => {
        const y = s.scroll();
        const hide = y > lastY && y > 300 && !mm.classList.contains("is-open");
        if (hide !== navHidden) {
          navHidden = hide;
          gsap.to("#nav", { yPercent: hide ? -115 : 0, duration: 0.45, ease: "power3.out", overwrite: "auto" });
        }
        lastY = y;
      }
    });
    ["work", "services", "process", "about"].forEach((id) => {
      ScrollTrigger.create({
        trigger: `#${id}`, start: "top 50%", end: "bottom 50%",
        onToggle: (s) => $$(`.nav__links a[href="#${id}"]`).forEach((a) => a.classList.toggle("is-active", s.isActive))
      });
    });

    if (reduced) return;

    // Section titles
    $$(".reveal").forEach((el) =>
      gsap.from(el, { y: 80, opacity: 0, duration: 1.2, ease: "power4.out", scrollTrigger: { trigger: el, start: "top 88%" } })
    );
    // Cards
    ScrollTrigger.batch(".card", {
      start: "top 90%", once: true,
      onEnter: (els) => gsap.fromTo(els, { y: 80, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, stagger: 0.12, ease: "power4.out" })
    });
    gsap.set(".card", { opacity: 0 });
    // Services
    gsap.from(".service", { y: 80, opacity: 0, duration: 1.1, stagger: 0.12, ease: "power4.out", scrollTrigger: { trigger: "#servicesGrid", start: "top 85%" } });
    // Process
    ScrollTrigger.batch(".step", { start: "top 85%", once: true, onEnter: (els) => els.forEach((el, i) => setTimeout(() => el.classList.add("is-in"), i * 150)) });
    gsap.from(".step", { y: 40, opacity: 0, duration: 1, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: "#processList", start: "top 85%" } });
    // Stats counters
    ScrollTrigger.create({
      trigger: "#stats", start: "top 85%", once: true,
      onEnter: () => $$("[data-count]").forEach((el) => {
        const o = { v: 0 };
        gsap.to(o, { v: +el.dataset.count, duration: 2, ease: "power3.out", onUpdate: () => (el.textContent = Math.round(o.v) + el.dataset.suffix) });
      })
    });
    // Parallax portrait
    gsap.fromTo("#aboutImg", { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: ".about", scrub: true } });
    // Marquee skew on velocity
    ScrollTrigger.create({
      onUpdate: (s) => gsap.to("#marquee", { skewX: gsap.utils.clamp(-8, 8, s.getVelocity() / -300), duration: 0.4, overwrite: true })
    });
    // Contact title
    gsap.from(".contact__title .line > span", { yPercent: 110, duration: 1.3, stagger: 0.1, ease: "power4.out", scrollTrigger: { trigger: ".contact", start: "top 70%" } });
    // Hero exit
    gsap.to(".hero__inner", { yPercent: -18, opacity: 0.2, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
  }

  function intro() {
    const loader = $("#loader");
    const done = () => {
      loader.remove();
      document.body.classList.remove("is-loading");
      if (hasGSAP) ScrollTrigger.refresh();
    };
    if (!hasGSAP || reduced) return done();
    const o = { v: 0 };
    const tl = gsap.timeline({ onComplete: done });
    tl.to(o, { v: 100, duration: 1.6, ease: "power2.inOut", onUpdate: () => { $("#loaderCount").textContent = Math.round(o.v); $("#loaderBar").style.width = o.v + "%"; } })
      .to(loader, { clipPath: "inset(0 0 100% 0)", duration: 1, ease: "power4.inOut" }, "+=0.1")
      .from(".hero__title .line > span", { yPercent: 115, rotate: 4, duration: 1.4, stagger: 0.09, ease: "power4.out" }, "-=0.55")
      .from(".hero__meta, .hero__bottom > *", { y: 30, opacity: 0, duration: 1, stagger: 0.08, ease: "power3.out" }, "-=1")
      .from(".nav", { y: -40, opacity: 0, duration: 0.9, ease: "power3.out" }, "-=1");
  }

  /* ---------- Boot ---------- */
  document.body.classList.add("is-loading");
  renderAll();
  initCursor();
  initScroll();
  addEventListener("resize", reflowGrid);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(intro); else intro();
})();
