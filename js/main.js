/* ==========================================================================
   main.js — Contenido desde config.js, navegación, preloader, revelado,
   parallax suave y enlaces sociales. Sin dependencias.
   ========================================================================== */
(function () {
  "use strict";
  var C = window.SITE_CONFIG;
  var root = document.documentElement;
  var reduceMotion = window.FX ? window.FX.reduceMotion : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var SVG_NS = "http://www.w3.org/2000/svg";

  function $(id) { return document.getElementById(id); }
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; }
  function icon(id, cls) {
    var s = document.createElementNS(SVG_NS, "svg"); s.setAttribute("aria-hidden", "true"); if (cls) s.setAttribute("class", cls);
    var u = document.createElementNS(SVG_NS, "use"); u.setAttribute("href", "#" + id); s.appendChild(u); return s;
  }
  /* Solo se aceptan URLs http(s): evita enlaces "javascript:" por error de configuración */
  function safeUrl(u) { return typeof u === "string" && /^https?:\/\//i.test(u.trim()) ? u.trim() : ""; }
  function externalAttrs(a) { a.target = "_blank"; a.rel = "noopener noreferrer"; }

  /* ---------- 1. Contenido ---------- */
  function fillContent() {
    document.title = C.nombre + " — " + C.rol;
    $("heroRole").textContent = C.rol;
    $("heroTagline").textContent = C.frasePrincipal;
    $("heroDesc").textContent = C.descripcion;
    $("footerPhrase").textContent = C.fraseFooter;
    $("year").textContent = C.anio;

    var h = $("heroImg"); h.src = C.imagenes.hero.src; h.alt = C.imagenes.hero.alt || "";
    $("heroProv").hidden = !C.imagenes.hero.provisional;
    var a = $("aboutImg"); a.src = C.imagenes.about.src; a.alt = C.imagenes.about.alt || "";
    $("aboutProv").hidden = !C.imagenes.about.provisional;

    $("aboutQuote").textContent = C.sobreMi[0] || "";
    $("aboutNote").textContent = C.sobreMi[1] || "";

    var list = $("collabList");
    C.colaboraciones.forEach(function (t) {
      var li = el("li"); li.appendChild(icon("i-star")); li.appendChild(document.createTextNode(t)); list.appendChild(li);
    });
  }

  /* ---------- 2. Redes sociales (una sola fuente: config.redes) ---------- */
  var NETWORKS = [
    { id: "instagram", name: "Instagram", icon: "i-instagram" },
    { id: "facebook", name: "Facebook", icon: "i-facebook" },
    { id: "tiktok", name: "TikTok", icon: "i-tiktok" },
    { id: "youtube", name: "YouTube", icon: "i-youtube" },
    { id: "threads", name: "Threads", icon: "i-threads" },
    { id: "x", name: "X (Twitter)", icon: "i-x" }
  ];
  function handleFrom(url) {
    try { var p = new URL(url).pathname.replace(/\/+$/, "").split("/").pop(); return p ? "@" + p.replace(/^@/, "") : ""; } catch (e) { return ""; }
  }
  function renderSocial() {
    var grid = $("socialGrid"), foot = $("footerSocial");
    NETWORKS.forEach(function (n) {
      var url = safeUrl(C.redes[n.id]);
      var card = el(url ? "a" : "div", "soc" + (n.id === "instagram" ? " soc--ig" : "") + (url ? "" : " is-pending"));
      card.setAttribute("data-reveal-item", "");
      if (url) { card.href = url; externalAttrs(card); card.setAttribute("aria-label", n.name + " (se abre en una pestaña nueva)"); }
      else { card.setAttribute("aria-label", n.name + ": enlace próximamente"); }
      card.appendChild(icon(n.icon, "soc__icon"));
      var txt = el("span");
      txt.appendChild(el("span", "soc__name", n.name));
      txt.appendChild(el("span", "soc__sub", url ? (handleFrom(url) || "Visitar perfil") : "Próximamente"));
      card.appendChild(txt);
      card.addEventListener("pointermove", function (e) { // destello que sigue al cursor
        var b = card.getBoundingClientRect();
        card.style.setProperty("--mx", (e.clientX - b.left) + "px"); card.style.setProperty("--my", (e.clientY - b.top) + "px");
      });
      grid.appendChild(card);

      var f = el(url ? "a" : "span", "fsoc" + (url ? "" : " is-pending"));
      if (url) { f.href = url; externalAttrs(f); f.setAttribute("aria-label", n.name); }
      else { f.setAttribute("aria-label", n.name + " (próximamente)"); f.setAttribute("role", "img"); }
      f.appendChild(icon(n.icon));
      foot.appendChild(f);
    });

    // Botón "Sígueme en Instagram" del hero
    var ig = $("heroIg"), igUrl = safeUrl(C.redes.instagram);
    if (igUrl) { ig.href = igUrl; externalAttrs(ig); }

    // Botón de contacto: correo si existe; si no, Instagram; si no, la sección de redes
    var btn = $("contactBtn"), mail = (C.contacto.email || "").trim();
    btn.querySelector("span").textContent = C.contacto.textoBoton || "Hablemos de tu idea";
    if (mail) btn.href = "mailto:" + encodeURIComponent(mail).replace("%40", "@") + "?subject=" + encodeURIComponent(C.contacto.asunto || "");
    else if (igUrl) { btn.href = igUrl; externalAttrs(btn); }
  }

  /* ---------- 3. Navegación ---------- */
  function initNav() {
    var nav = $("nav"), toggle = $("navToggle"), menu = $("navMenu"), top = $("toTop"), bar = $("progress");

    function setMenu(open) {
      menu.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
      document.body.classList.toggle("is-locked", open);
    }
    toggle.addEventListener("click", function () { setMenu(!menu.classList.contains("is-open")); });
    menu.addEventListener("click", function (e) { if (e.target.tagName === "A") setMenu(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && menu.classList.contains("is-open")) { setMenu(false); toggle.focus(); } });
    window.matchMedia("(min-width: 1000px)").addEventListener("change", function () { setMenu(false); });

    // Barra de progreso, navbar sólida y botón de subir (una sola lectura de scroll por fotograma)
    var ticking = false;
    function onScroll() {
      var y = window.scrollY, max = document.documentElement.scrollHeight - window.innerHeight;
      nav.classList.toggle("is-solid", y > 40);
      top.classList.toggle("is-on", y > 700);
      bar.style.setProperty("--p", max > 0 ? Math.min(1, y / max).toFixed(4) : 0);
      ticking = false;
    }
    window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
    onScroll();
    top.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }); });

    // Sección actual en el menú
    if ("IntersectionObserver" in window) {
      var links = {};
      Array.prototype.forEach.call(menu.querySelectorAll("a[href^='#']"), function (a) { links[a.getAttribute("href").slice(1)] = a; });
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting && links[en.target.id]) {
            Object.keys(links).forEach(function (k) { links[k].classList.remove("is-current"); links[k].removeAttribute("aria-current"); });
            links[en.target.id].classList.add("is-current"); links[en.target.id].setAttribute("aria-current", "true");
          }
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      Object.keys(links).forEach(function (id) { var s = $(id); if (s) io.observe(s); });
    }
  }

  /* ---------- 4. Revelado al hacer scroll ---------- */
  function initReveal() {
    var targets = document.querySelectorAll(".reveal, [data-reveal-item]");
    if (!("IntersectionObserver" in window)) { Array.prototype.forEach.call(targets, function (t) { t.classList.add("is-in"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var t = en.target, sibs = t.parentElement ? t.parentElement.querySelectorAll(":scope > [data-reveal-item]") : [];
        var i = Array.prototype.indexOf.call(sibs, t);
        if (t.hasAttribute("data-reveal-item") && i > -1) t.style.transitionDelay = (i % 4) * 90 + "ms";
        t.classList.add("is-in");
        io.unobserve(t);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    Array.prototype.forEach.call(targets, function (t) { io.observe(t); });
    // Red de seguridad: nada queda oculto si el observador no responde
    setTimeout(function () { Array.prototype.forEach.call(targets, function (t) { if (!t.classList.contains("is-in") && t.getBoundingClientRect().top < window.innerHeight * 1.5) t.classList.add("is-in"); }); }, 3500);
  }

  /* ---------- 5. Parallax suave (usa la propiedad CSS "translate", no choca con otros transforms) ---------- */
  function initParallax() {
    if (reduceMotion) return;
    var hero = document.querySelector(".hero");
    var depthEls = Array.prototype.slice.call(document.querySelectorAll("[data-depth]"));
    var imgs = Array.prototype.slice.call(document.querySelectorAll("[data-parallax]"));
    var mx = 0, my = 0, raf = false;
    var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    function apply() {
      raf = false;
      var vh = window.innerHeight;
      depthEls.forEach(function (n) {
        var d = parseFloat(n.getAttribute("data-depth")), inHero = hero.contains(n), x = 0, y = 0;
        if (inHero) { x = mx * d * 900; y = my * d * 600; }
        else { var b = n.getBoundingClientRect(); if (b.bottom < -100 || b.top > vh + 100) return; y = (b.top + b.height / 2 - vh / 2) * d * -1; }
        n.style.translate = x.toFixed(1) + "px " + y.toFixed(1) + "px";
      });
      imgs.forEach(function (im) {
        var b = im.parentElement.getBoundingClientRect(); if (b.bottom < 0 || b.top > vh) return;
        var p = (b.top + b.height / 2 - vh / 2) / vh; im.style.translate = "0 " + (p * -28).toFixed(1) + "px";
      });
    }
    function req() { if (!raf) { raf = true; requestAnimationFrame(apply); } }
    window.addEventListener("scroll", req, { passive: true });
    if (fine) hero.addEventListener("pointermove", function (e) {
      var b = hero.getBoundingClientRect(); mx = (e.clientX - b.left) / b.width - 0.5; my = (e.clientY - b.top) / b.height - 0.5; req();
    }, { passive: true });
    req();
  }

  /* ---------- 6. Preloader: breve y nunca bloquea ---------- */
  function initPreloader() {
    var pre = $("preloader"), done = false;
    function finish() {
      if (done) return; done = true;
      pre.classList.add("is-done"); root.classList.add("is-ready");
      if (window.FX) { window.FX.initParticles(); window.FX.initCursor($("cursorFx")); }
    }
    var minDelay = reduceMotion ? 0 : 900, t0 = performance.now();
    function whenLoaded() { setTimeout(finish, Math.max(0, minDelay - (performance.now() - t0))); }
    if (document.readyState === "complete") whenLoaded(); else window.addEventListener("load", whenLoaded);
    setTimeout(finish, 2200); // tope absoluto
  }

  /* ---------- Arranque ---------- */
  window.addEventListener("DOMContentLoaded", function () {
    fillContent();
    renderSocial();
    initNav();
    initReveal();
    initParallax();
    initPreloader();
    // Pausa el degradado animado del hero cuando no se ve
    if ('IntersectionObserver' in window) { var hero = document.querySelector('.hero'); new IntersectionObserver(function (e) { hero.classList.toggle('is-paused', !e[0].isIntersecting); }).observe(hero); }
  });
  // Red de seguridad extra: si algo falla, el contenido igualmente se muestra
  setTimeout(function () { root.classList.add("is-ready"); }, 4000);
})();
