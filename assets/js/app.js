/* ==========================================================================
   Invitación XV años premium · lógica
   No necesitas editar este archivo: todo el contenido vive en config.js.
   MSTech Digital · https://mstech-digital.com
   ========================================================================== */
(function () {
  "use strict";
  const C = window.INVITACION || {};
  const Q = C.quinceanera || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const icon = (id, cls = "") => `<svg class="${cls}" aria-hidden="true"><use href="#i-${id}"/></svg>`;
  const bf = (cls = "") => `<svg class="bf ${cls}" aria-hidden="true"><use href="#butterfly"/></svg>`;
  const divider = () => `<div class="divider" aria-hidden="true"><svg><use href="#sparkle"/></svg></div>`;
  const head = (eyebrow, title, extra = "") => `<div class="sec__head" data-reveal><p class="eyebrow">${esc(eyebrow)}</p><h2 class="h">${esc(title)}</h2>${divider()}${extra}</div>`;

  /* ---------- Imágenes optimizadas ---------- */
  function srcFor(src, w) {
    if (!src) return "";
    if (/images\.unsplash\.com/.test(src)) return `${src.split("?")[0]}?auto=format&fit=crop&q=72&w=${w}`;
    return src;
  }
  function picture(src, alt, sizes = "100vw", opts = {}) {
    const m = esc(Q.inicial || "");
    if (!src) return `<div class="ph is-missing" data-mono="${m}"></div>`;
    const remote = /images\.unsplash\.com/.test(src);
    const srcset = remote ? [480, 800, 1200, 1700].map((w) => `${srcFor(src, w)} ${w}w`).join(", ") : "";
    return `<div class="ph" data-mono="${m}"><img src="${esc(srcFor(src, 1000))}" ${srcset ? `srcset="${srcset}" sizes="${sizes}"` : ""} alt="${esc(alt)}" loading="${opts.eager ? "eager" : "lazy"}" decoding="async" ${opts.pos ? `style="object-position:${esc(opts.pos)}"` : ""}></div>`;
  }
  function wireImages(root = document) {
    $$("img", root).forEach((img) => {
      if (img.dataset.wired) return; img.dataset.wired = 1;
      const ok = () => img.classList.add("is-loaded");
      const bad = () => { img.closest(".ph")?.classList.add("is-missing"); img.remove(); };
      if (img.complete && img.naturalWidth) ok();
      else { img.addEventListener("load", ok, { once: true }); img.addEventListener("error", bad, { once: true }); }
    });
  }
  function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("is-visible"); clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove("is-visible"), 2400); }
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); }
    catch { const ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove(); }
    toast("¡Copiado!");
  }
  function sprinkle(container, n, { min = 6, max = 16 } = {}) {
    let h = "";
    for (let i = 0; i < n; i++) {
      const s = (min + Math.random() * (max - min)).toFixed(0);
      h += `<span style="left:${(Math.random() * 96).toFixed(1)}%;top:${(Math.random() * 96).toFixed(1)}%;--s:${s}px;--t:${(2.5 + Math.random() * 3).toFixed(1)}s;--dl:${(Math.random() * 4).toFixed(1)}s"><svg><use href="#sparkle"/></svg></span>`;
    }
    container.insertAdjacentHTML("beforeend", h);
  }

  /* ---------- Tema ---------- */
  function applyTheme() {
    const c = C.colores || {}, st = document.documentElement.style;
    const map = { rosa: "--rosa", rosaProfundo: "--rosa-profundo", rosaClaro: "--rosa-claro", champagne: "--champagne", blanco: "--blanco", dorado: "--dorado", doradoClaro: "--dorado-claro", tinta: "--tinta", suave: "--suave" };
    Object.entries(map).forEach(([k, v]) => c[k] && st.setProperty(v, c[k]));
    if (c.rosaClaro) $('meta[name="theme-color"]')?.setAttribute("content", c.rosaClaro);
    if (C.meta?.titulo) document.title = C.meta.titulo;
    if (C.meta?.descripcion) $('meta[name="description"]')?.setAttribute("content", C.meta.descripcion);
    const binds = { nombre: Q.nombre, titulo: Q.titulo, inicial: Q.inicial, fechaCorta: C.fechaCorta };
    $$("[data-bind]").forEach((el) => { const v = binds[el.dataset.bind]; if (v) el.textContent = v; });
    sprinkle($(".intro__sparkles"), 22);
  }

  /* ---------- Secciones ---------- */
  const R = {};

  R.portada = () => {
    const p = C.portada || {};
    return `<div class="hero">
      <div class="twinkles" aria-hidden="true"></div>
      ${bf("bf--1")}${bf("bf--2")}${bf("bf--3")}
      <p class="eyebrow hero__eyebrow">Te invito a celebrar</p>
      <div class="arch-wrap"><div class="arch">${picture(p.foto, Q.nombre, "(min-width:600px) 360px, 72vw", { eager: true, pos: p.fotoPosicion })}</div></div>
      <h1 class="hero__title gold">${esc(Q.titulo || "Mis XV años")}</h1>
      <p class="hero__name">${esc(Q.nombre)}</p>
      <p class="hero__date"><svg><use href="#sparkle"/></svg>${esc(C.fechaCorta || "")}<svg><use href="#sparkle"/></svg></p>
    </div>`;
  };

  R.bienvenida = () => C.bienvenida ? `<div class="sec"><div class="welcome" data-reveal>${bf()}<p class="eyebrow">Bienvenidos</p><p class="lead">${esc(C.bienvenida)}</p><p class="h gold" style="font-size:44px;margin-top:14px">${esc(Q.nombre)}</p></div></div>` : null;

  R.cuenta = () => {
    if (!C.fecha) return null;
    const ring = (k, label) => `<div class="ring"><svg viewBox="0 0 72 72"><circle class="track" cx="36" cy="36" r="32"/><circle class="bar" cx="36" cy="36" r="32" data-ring="${k}"/></svg><b data-cd="${k}">00</b><span>${label}</span></div>`;
    return `<div class="sec count-sec">
      ${head("La cuenta regresiva", "Faltan")}
      <div class="rings" id="rings" data-reveal="scale">${ring("d", "Días")}${ring("h", "Horas")}${ring("m", "Min")}${ring("s", "Seg")}</div>
      <p class="lead" data-reveal>${esc(C.fechaTexto || "")}</p>
      <button class="btn btn--line" type="button" id="addCal" data-reveal>${icon("cal")}Guardar la fecha</button>
    </div>`;
  };

  R.padres = () => {
    const p = C.padres; if (!p) return null;
    const cards = [];
    if (p.nombresPadres?.length) cards.push(`<div class="names__card" data-reveal><p class="eyebrow">Mis papás</p>${p.nombresPadres.map((n) => `<p>${esc(n)}</p>`).join("")}</div>`);
    (p.padrinos || []).forEach((x, i) => cards.push(`<div class="names__card" data-reveal style="--d:${(i + 1) * 0.1}s"><p class="eyebrow">${esc(x.rol)}</p><p>${esc(x.nombres)}</p></div>`));
    return `<div class="sec"><div class="parents">
      ${p.foto ? `<div class="parents__photo" data-reveal="scale">${picture(p.foto, "Valentina", "200px")}</div>` : ""}
      <div data-reveal><p class="eyebrow">Con amor y gratitud</p><h2 class="h">${esc(p.titulo || "Gracias, papás")}</h2>${divider()}</div>
      <p class="lead" data-reveal>${esc(p.mensaje)}</p>
      <div class="names">${cards.join("")}</div>
    </div></div>`;
  };

  R.galeria = () => {
    const g = C.galeria; if (!g?.length) return null;
    return `<div class="sec gal-sec">
      ${head("Recuerdos", "Galería")}
      <div class="car" id="car" data-reveal>${g.map((f, i) => `<button class="car__item" type="button" data-gi="${i}" aria-label="Ampliar: ${esc(f.alt)}">${picture(f.src, f.alt, "(min-width:600px) 340px, 72vw")}</button>`).join("")}</div>
      <div class="car-ui"><button class="car-arrow" type="button" data-car="-1" aria-label="Anterior">${icon("left")}</button><div class="car-dots" id="carDots">${g.map((_, i) => `<button type="button" aria-label="Foto ${i + 1}" data-dot="${i}"></button>`).join("")}</div><button class="car-arrow" type="button" data-car="1" aria-label="Siguiente">${icon("right")}</button></div>
    </div>`;
  };

  const mapBtn = (url) => url
    ? `<a class="btn btn--rose" href="${esc(url)}" target="_blank" rel="noopener">${icon("pin")}Ver ubicación</a>`
    : `<span class="btn btn--line" aria-disabled="true" style="opacity:.6">Ubicación próximamente</span>`;
  R.evento = () => {
    const items = [["ceremonia", "church"], ["recepcion", "glasses"]].filter(([k]) => C[k]);
    if (!items.length) return null;
    return `<div class="sec ev-sec">
      ${head("Te espero en", "El gran día")}
      <p class="ev__date" data-reveal>${esc(C.fechaTexto || "")}</p>
      <div class="evs">${items.map(([k, ic], i) => { const e = C[k]; return `
        <article class="ev" data-reveal style="--d:${i * 0.15}s">
          <div class="ev__icon">${icon(ic)}</div>
          <h3>${esc(e.titulo)}</h3>
          ${e.subtitulo ? `<p class="ev__sub">${esc(e.subtitulo)}</p>` : ""}
          <p class="ev__time">${esc(e.hora)}</p>
          <p class="ev__place">${esc(e.lugar)}</p>
          <p class="ev__addr">${esc(e.direccion || "")}</p>
          ${mapBtn(e.mapa)}
        </article>`; }).join("")}
      </div></div>`;
  };

  R.itinerario = () => {
    const it = C.itinerario; if (!it?.length) return null;
    return `<div class="sec">
      ${head("Así será la noche", "Itinerario")}
      <ol class="zig">${it.map((x, i) => `<li data-reveal="${i % 2 ? "right" : "left"}" style="--d:${i * 0.05}s"><span class="zig__dot">${icon(x.icono || "sparkle")}</span><time>${esc(x.hora)}</time><h3>${esc(x.titulo)}</h3></li>`).join("")}</ol>
    </div>`;
  };

  R.vestimenta = () => {
    const v = C.vestimenta; if (!v?.tipo) return null;
    return `<div class="sec dc-sec">
      ${head("Código de vestimenta", "Dress code")}
      <div class="dc" data-reveal="scale">
        <p class="dc__type">${esc(v.tipo)}</p>
        <p class="dc__desc">${esc(v.descripcion || "")}</p>
        ${v.colores?.length ? `<p class="eyebrow">Colores sugeridos</p><div class="dc__sw">${v.colores.map((c) => `<span style="background:${esc(c)}"></span>`).join("")}</div>` : ""}
        ${v.nota ? `<p class="dc__note">${icon("heart")}${esc(v.nota)}</p>` : ""}
      </div></div>`;
  };

  R.regalos = () => {
    const r = C.regalos; if (!r?.opciones?.length) return null;
    return `<div class="sec">
      ${head("Con cariño", r.titulo || "Regalos", r.intro ? `<p class="lead">${esc(r.intro)}</p>` : "")}
      <div class="gifts">${r.opciones.map((o, i) => `
        <article class="gift" data-reveal style="--d:${i * 0.1}s">
          <div class="gift__icon">${icon(o.icono || "gift")}</div>
          <div><h3>${esc(o.nombre)}</h3><p>${esc(o.detalle || "")}</p>
            ${o.codigo ? `<button class="gift__code" type="button" data-copy="${esc(o.codigo)}" aria-label="Copiar ${esc(o.codigo)}">${esc(o.codigo)}${icon("copy")}</button>` : ""}
            ${o.url ? `<br><a class="btn btn--line" href="${esc(o.url)}" target="_blank" rel="noopener">Ver mesa</a>` : ""}
          </div>
        </article>`).join("")}
      </div></div>`;
  };

  R.rsvp = () => {
    const bg = C.galeria?.[2]?.src || C.portada?.foto;
    return `<div class="sec rsvp-sec">${picture(bg, "")}
      <div class="rsvp-in" data-reveal>
        ${bf()}<p class="eyebrow">R.S.V.P.</p><h2 class="h">¿Me acompañas?</h2>
        <p>Será muy especial tenerte conmigo. Por favor confirma${C.rsvp?.fechaLimite ? ` antes del <strong>${esc(C.rsvp.fechaLimite)}</strong>` : ""}.</p>
        <button class="btn btn--white" type="button" data-open-rsvp>${icon("chat")}Confirmar asistencia</button>
      </div></div>`;
  };

  R.pie = () => {
    const cr = C.creditos || { texto: "Diseñado y desarrollado por MSTech Digital", url: "https://mstech-digital.com" };
    return `<div class="footer">
      <div class="footer__mono gold">${esc(Q.inicial || "")}</div>
      <p class="footer__thanks">Gracias por ser parte de mi historia.</p>
      <p class="footer__credit"><a href="${esc(cr.url)}" target="_blank" rel="noopener">${esc(cr.texto)}</a>${C.demo ? `<br><span class="demo-badge">Invitación de demostración</span><br><small>Datos ficticios · Fotografías ilustrativas (Unsplash)</small>` : ""}</p>
    </div>`;
  };

  function render() {
    $$("[data-section]").forEach((sec) => {
      const fn = R[sec.dataset.section], html = fn ? fn() : null;
      if (html == null) { sec.remove(); return; }
      sec.innerHTML = html;
    });
    $("#tabbar").innerHTML = $$("[data-nav]").map((s) => `<a href="#${s.id}" data-target="${s.id}">${icon(s.dataset.icon || "sparkle")}<span>${esc(s.dataset.nav)}</span></a>`).join("");
    const tw = $(".hero .twinkles"); if (tw) sprinkle(tw, 16, { min: 7, max: 15 });
    wireImages();
  }

  /* ---------- Partículas (destellos y pétalos) ---------- */
  const fx = {
    cv: null, ctx: null, parts: [], raf: 0, dpr: 1,
    init() {
      this.cv = $("#fx"); this.ctx = this.cv.getContext("2d");
      const rs = () => { this.dpr = Math.min(2, devicePixelRatio || 1); this.cv.width = innerWidth * this.dpr; this.cv.height = innerHeight * this.dpr; };
      rs(); addEventListener("resize", rs);
    },
    burst(x, y) {
      if (reduceMotion) return;
      const golds = ["#F4E3B0", "#E7D0A0", "#D8B676", "#FFFFFF", "#FFF3D6"], pinks = ["#F3C9C6", "#E9B4B1", "#F8DCD9", "#EBC0C8"];
      for (let i = 0; i < 130; i++) {
        const a = Math.random() * Math.PI * 2, v = 2 + Math.random() * 9;
        this.parts.push({ k: "spark", x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 2, g: 0.06, r: 1 + Math.random() * 2.6, c: golds[i % golds.length], life: 1, dec: 0.006 + Math.random() * 0.012, tw: Math.random() * 6 });
      }
      for (let i = 0; i < 46; i++) {
        const a = Math.random() * Math.PI * 2, v = 1.5 + Math.random() * 6;
        this.parts.push({ k: "petal", x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 3, g: 0.035, r: 5 + Math.random() * 6, c: pinks[i % pinks.length], life: 1, dec: 0.003 + Math.random() * 0.004, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.15, sw: Math.random() * 6 });
      }
      for (let i = 0; i < 30; i++) // pétalos que caen desde arriba
        this.parts.push({ k: "petal", x: Math.random() * innerWidth, y: -20 - Math.random() * innerHeight * 0.6, vx: 0, vy: 1 + Math.random() * 1.4, g: 0, r: 5 + Math.random() * 5, c: pinks[i % pinks.length], life: 1, dec: 0.0022, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.08, sw: Math.random() * 6 });
      if (!this.raf) this.loop();
    },
    loop() {
      const ctx = this.ctx, d = this.dpr;
      ctx.setTransform(d, 0, 0, d, 0, 0); ctx.clearRect(0, 0, innerWidth, innerHeight);
      this.parts = this.parts.filter((p) => p.life > 0 && p.y < innerHeight + 40);
      for (const p of this.parts) {
        p.vx *= 0.985; p.vy = p.vy * 0.985 + p.g; p.x += p.vx; p.y += p.vy; p.life -= p.dec;
        ctx.globalAlpha = Math.max(0, Math.min(1, p.life * 1.6));
        if (p.k === "spark") {
          p.tw += 0.3; const s = p.r * (0.7 + 0.3 * Math.sin(p.tw));
          ctx.fillStyle = p.c; ctx.shadowColor = p.c; ctx.shadowBlur = 8;
          ctx.beginPath(); ctx.moveTo(p.x, p.y - s * 2.2); ctx.quadraticCurveTo(p.x, p.y, p.x + s * 2.2, p.y); ctx.quadraticCurveTo(p.x, p.y, p.x, p.y + s * 2.2); ctx.quadraticCurveTo(p.x, p.y, p.x - s * 2.2, p.y); ctx.quadraticCurveTo(p.x, p.y, p.x, p.y - s * 2.2); ctx.fill();
        } else {
          p.sw += 0.04; p.x += Math.sin(p.sw) * 0.6; p.rot += p.vr;
          ctx.shadowBlur = 0; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.scale(1, 0.55 + 0.45 * Math.abs(Math.sin(p.sw * 1.3)));
          const gr = ctx.createLinearGradient(-p.r, 0, p.r, 0); gr.addColorStop(0, p.c); gr.addColorStop(1, "#fff");
          ctx.fillStyle = gr; ctx.beginPath(); ctx.ellipse(0, 0, p.r, p.r * 0.62, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
        }
      }
      ctx.globalAlpha = 1;
      if (this.parts.length) this.raf = requestAnimationFrame(() => this.loop());
      else { this.raf = 0; ctx.clearRect(0, 0, innerWidth, innerHeight); }
    },
  };

  /* ---------- Apertura del sobre ---------- */
  function setupIntro() {
    const intro = $("#intro"), gate = $("#gate"), seal = $("#seal");
    let opened = false;
    const open = () => {
      if (opened) return; opened = true;
      if (C.musica?.reproducirAlAbrir !== false) music.play();
      const r = seal.getBoundingClientRect();
      intro.classList.add("is-opening"); seal.classList.add("is-pop");
      fx.burst(r.left + r.width / 2, r.top + r.height / 2);
      const T = reduceMotion ? [0, 0, 200] : [250, 1900, 3300];
      setTimeout(() => gate.classList.add("is-open"), T[0]);
      setTimeout(() => { intro.classList.add("is-leaving"); document.body.classList.add("is-open"); document.body.classList.remove("is-locked"); window.scrollTo(0, 0); }, T[1]);
      setTimeout(() => intro.remove(), T[2]);
    };
    seal.addEventListener("click", open);
    gate.addEventListener("click", open);
  }

  /* ---------- Música ---------- */
  const music = {
    init() {
      this.el = $("#bgm"); this.btn = $("#musicBtn");
      if (!C.musica?.archivo) { this.btn.remove(); return; }
      this.el.src = C.musica.archivo; this.el.volume = 0;
      this.btn.title = `${C.musica.titulo || ""} — ${C.musica.autor || ""}`;
      this.btn.addEventListener("click", () => (this.el.paused ? this.play() : this.pause()));
      ["play", "pause"].forEach((ev) => this.el.addEventListener(ev, () => {
        const on = !this.el.paused; this.btn.classList.toggle("is-playing", on);
        this.btn.setAttribute("aria-pressed", on); this.btn.setAttribute("aria-label", on ? "Pausar música" : "Reproducir música");
      }));
      document.addEventListener("visibilitychange", () => {
        if (document.hidden) { this.was = !this.el.paused; this.el.pause(); } else if (this.was) this.play();
      });
    },
    play() { if (!this.el?.src) return; const p = this.el.play(); p?.catch?.(() => {}); this.fade(0.55); },
    pause() { this.fade(0, () => this.el.pause()); },
    fade(to, done) {
      clearInterval(this._f); const step = (to - this.el.volume) / 20;
      this._f = setInterval(() => {
        const v = this.el.volume + step;
        if ((step >= 0 && v >= to) || (step < 0 && v <= to)) { this.el.volume = to; clearInterval(this._f); done?.(); }
        else this.el.volume = Math.max(0, Math.min(1, v));
      }, 50);
    },
  };

  /* ---------- Cuenta regresiva con anillos ---------- */
  function setupCountdown() {
    const box = $("#rings"); if (!box) return;
    const target = new Date(C.fecha).getTime(), CIRC = 2 * Math.PI * 32;
    const startDays = Math.max(30, Math.ceil((target - Date.now()) / 864e5));
    const set = (k, val, frac) => {
      $(`[data-cd="${k}"]`, box).textContent = String(val).padStart(2, "0");
      $(`[data-ring="${k}"]`, box).style.strokeDashoffset = (CIRC * (1 - frac)).toFixed(1);
    };
    const tick = () => {
      let diff = target - Date.now();
      if (diff <= 0) { box.outerHTML = `<p class="count-done gold">¡Hoy es el gran día!</p>`; clearInterval(iv); return; }
      const d = Math.floor(diff / 864e5); diff -= d * 864e5;
      const h = Math.floor(diff / 36e5); diff -= h * 36e5;
      const m = Math.floor(diff / 6e4); diff -= m * 6e4;
      const s = Math.floor(diff / 1e3);
      set("d", d, d / startDays); set("h", h, h / 24); set("m", m, m / 60); set("s", s, s / 60);
    };
    $$(".bar", box).forEach((c) => { c.style.strokeDasharray = CIRC.toFixed(1); c.style.strokeDashoffset = CIRC.toFixed(1); });
    const iv = setInterval(tick, 1000); setTimeout(tick, 60);
  }

  function setupCalendar() {
    const b = $("#addCal"); if (!b) return;
    b.addEventListener("click", () => {
      const start = new Date(C.fecha), end = new Date(start.getTime() + 8 * 36e5);
      const f = (d) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
      const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//MSTech Digital//Invitacion//ES", "BEGIN:VEVENT",
        `UID:${f(start)}-xv@mstech-digital.com`, `DTSTAMP:${f(new Date())}`, `DTSTART:${f(start)}`, `DTEND:${f(end)}`,
        `SUMMARY:XV años de ${Q.nombre}`, `LOCATION:${C.recepcion?.lugar || ""}`, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" })); a.download = "xv-anos.ics";
      document.body.appendChild(a); a.click(); a.remove();
    });
  }

  /* ---------- Revelado al desplazarse y pestaña activa ---------- */
  function setupReveal() {
    const els = $$("[data-reveal]");
    if (!("IntersectionObserver" in window) || reduceMotion) els.forEach((e) => e.classList.add("is-in"));
    else {
      const io = new IntersectionObserver((en) => en.forEach((x) => { if (x.isIntersecting) { x.target.classList.add("is-in"); io.unobserve(x.target); } }), { rootMargin: "0px 0px -8% 0px", threshold: 0.1 });
      els.forEach((e) => io.observe(e));
    }
    const tabs = $$("#tabbar a"), secs = $$("[data-nav]");
    const ordered = $$("main > section");
    const onScroll = () => {
      const y = innerHeight * 0.4; let current = secs[0]?.id;
      for (const s of ordered) { if (s.getBoundingClientRect().top <= y && s.dataset.nav) current = s.id; }
      tabs.forEach((t) => t.classList.toggle("is-active", t.dataset.target === current));
    };
    addEventListener("scroll", onScroll, { passive: true }); onScroll();
  }

  /* ---------- Carrusel ---------- */
  function setupCarousel() {
    const car = $("#car"); if (!car) return;
    const items = $$(".car__item", car), dots = $$("#carDots button");
    let idx = 0;
    const update = () => {
      const mid = car.scrollLeft + car.clientWidth / 2; let best = 0, bd = Infinity;
      items.forEach((it, i) => { const c = it.offsetLeft + it.offsetWidth / 2, dd = Math.abs(c - mid); if (dd < bd) { bd = dd; best = i; } });
      idx = best; items.forEach((it, i) => it.classList.toggle("is-active", i === best)); dots.forEach((d, i) => d.classList.toggle("is-active", i === best));
    };
    const go = (i) => { const it = items[(i + items.length) % items.length]; car.scrollTo({ left: it.offsetLeft - (car.clientWidth - it.offsetWidth) / 2, behavior: "smooth" }); };
    car.addEventListener("scroll", () => requestAnimationFrame(update), { passive: true });
    dots.forEach((d) => d.addEventListener("click", () => go(+d.dataset.dot)));
    $$("[data-car]").forEach((b) => b.addEventListener("click", () => go(idx + +b.dataset.car)));
    addEventListener("resize", update); update();
    // Toca la foto lateral para centrarla; la central se amplía
    car.addEventListener("click", (e) => {
      const it = e.target.closest(".car__item"); if (!it) return;
      if (!it.classList.contains("is-active")) { e.stopPropagation(); go(items.indexOf(it)); }
    }, true);
  }

  /* ---------- Lightbox ---------- */
  function setupLightbox() {
    const g = C.galeria || []; if (!g.length) return;
    const lb = $("#lightbox"), img = $("#lbImg"), cap = $("#lbCap"), cnt = $("#lbCount");
    let i = 0, x0 = null, last;
    const show = (n) => {
      i = (n + g.length) % g.length; img.style.opacity = 0;
      const pre = new Image(); pre.src = srcFor(g[i].src, 1600);
      pre.onload = pre.onerror = () => { img.src = pre.src; img.alt = g[i].alt || ""; cap.textContent = g[i].alt || ""; cnt.textContent = `${i + 1} / ${g.length}`; img.style.opacity = 1; };
    };
    const open = (n) => { last = document.activeElement; lb.hidden = false; requestAnimationFrame(() => lb.classList.add("is-visible")); document.body.style.overflow = "hidden"; show(n); $(".lb__close").focus(); };
    const close = () => { lb.classList.remove("is-visible"); document.body.style.overflow = ""; setTimeout(() => (lb.hidden = true), 400); last?.focus(); };
    document.addEventListener("click", (e) => { const b = e.target.closest("[data-gi]"); if (b) open(+b.dataset.gi); });
    lb.addEventListener("click", (e) => { const a = e.target.closest("[data-lb]")?.dataset.lb; if (a === "close" || e.target === lb) close(); else if (a === "prev") show(i - 1); else if (a === "next") show(i + 1); });
    document.addEventListener("keydown", (e) => { if (lb.hidden) return; if (e.key === "Escape") close(); if (e.key === "ArrowLeft") show(i - 1); if (e.key === "ArrowRight") show(i + 1); });
    lb.addEventListener("pointerdown", (e) => (x0 = e.clientX));
    lb.addEventListener("pointerup", (e) => { if (x0 == null) return; const dx = e.clientX - x0; if (Math.abs(dx) > 50) show(i + (dx < 0 ? 1 : -1)); x0 = null; });
  }

  /* ---------- Confirmación ---------- */
  function setupRSVP() {
    const modal = $("#rsvpModal"), form = $("#rsvpForm"), r = C.rsvp || {};
    const max = Number.isFinite(+r.maxAcompanantes) ? +r.maxAcompanantes : 3;
    const sf = $('[data-step="form"]', modal), sp = $('[data-step="preview"]', modal), chips = $("#guestChips");
    let guests = 0, last, message = "";
    $("#rsvpDeadline").textContent = r.fechaLimite ? `Confirma antes del ${r.fechaLimite}` : "";
    $(".f__label em")?.parentElement && ($(".f__label em").parentElement.firstChild.textContent = `Mensaje para ${Q.nombre} `);
    if (max <= 0) $("#guestsField").hidden = true;
    chips.innerHTML = Array.from({ length: max + 1 }, (_, n) => `<button type="button" data-g="${n}" aria-pressed="${n === 0}">${n}</button>`).join("");
    chips.addEventListener("click", (e) => { const b = e.target.closest("[data-g]"); if (!b) return; guests = +b.dataset.g; $$("button", chips).forEach((x) => x.setAttribute("aria-pressed", x === b)); });
    form.addEventListener("change", () => $("#guestsField").classList.toggle("is-disabled", form.asiste.value === "no"));

    const open = () => { last = document.activeElement; modal.hidden = false; requestAnimationFrame(() => modal.classList.add("is-visible")); document.body.style.overflow = "hidden"; };
    const close = () => { modal.classList.remove("is-visible"); document.body.style.overflow = ""; setTimeout(() => { modal.hidden = true; sf.hidden = false; sp.hidden = true; }, 550); last?.focus(); };
    document.addEventListener("click", (e) => { if (e.target.closest("[data-open-rsvp]")) { e.preventDefault(); open(); } });
    $$("[data-close]", modal).forEach((b) => b.addEventListener("click", close));
    document.addEventListener("keydown", (e) => e.key === "Escape" && !modal.hidden && close());

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const f = form.nombre.closest(".f"), name = form.nombre.value.trim().replace(/\s+/g, " ");
      f.classList.toggle("has-error", name.length < 3); if (name.length < 3) { form.nombre.focus(); return; }
      const yes = form.asiste.value === "si", msg = form.mensaje.value.trim();
      const lines = [`*Confirmación · XV años de ${Q.nombre}*`, `${C.fechaTexto || ""}`, ``, `Nombre: ${name}`, `Asistencia: ${yes ? "¡Sí asistiré!" : "No podré asistir"}`];
      if (yes) lines.push(`Acompañantes: ${guests}`, `Total de personas: ${guests + 1}`);
      if (msg) lines.push(``, `Mensaje para ${Q.nombre}:`, `"${msg}"`);
      message = lines.join("\n");
      const num = String(r.whatsapp || "").replace(/\D/g, "");
      $("#waPreview").textContent = message;
      $("#waLink").href = `https://wa.me/${num}?text=${encodeURIComponent(message)}`;
      $("#demoNote").hidden = !(C.demo || !num);
      sf.hidden = true; sp.hidden = false; $(".sheet__panel").scrollTop = 0;
    });
    $("#copyMsg").addEventListener("click", () => copy(message));
    $("#editMsg").addEventListener("click", () => { sp.hidden = true; sf.hidden = false; });
  }

  function init() {
    applyTheme(); render(); fx.init(); music.init();
    setupIntro(); setupCountdown(); setupCalendar(); setupReveal(); setupCarousel(); setupLightbox(); setupRSVP();
    document.addEventListener("click", (e) => { const b = e.target.closest("[data-copy]"); if (b) copy(b.dataset.copy); });
  }
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", init) : init();
})();
