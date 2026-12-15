/* ==========================================================================
   gallery.js — Portafolio con filtros, sesiones, scrapbook y lightbox.
   Todo el contenido se lee de window.SITE_CONFIG (js/config.js).
   ========================================================================== */
(function () {
  "use strict";
  var C = window.SITE_CONFIG;
  var SVG_NS = "http://www.w3.org/2000/svg";

  /* ---------- Utilidades ---------- */
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }
  function icon(id, cls) {
    var s = document.createElementNS(SVG_NS, "svg");
    s.setAttribute("aria-hidden", "true");
    if (cls) s.setAttribute("class", cls);
    var u = document.createElementNS(SVG_NS, "use");
    u.setAttribute("href", "#" + id);
    s.appendChild(u);
    return s;
  }
  function pieceLabel(p) {
    var name = p.personaje || "Cosplay";
    return p.obra ? name + " — " + p.obra : name;
  }

  /* ==========================================================================
     LIGHTBOX (accesible: foco atrapado, Esc, flechas y deslizar en táctil)
     ========================================================================== */
  var Lightbox = (function () {
    var box = document.getElementById("lightbox");
    var img = document.getElementById("lbImg");
    var cap = document.getElementById("lbCap");
    var btnClose = document.getElementById("lbClose");
    var btnPrev = document.getElementById("lbPrev");
    var btnNext = document.getElementById("lbNext");
    var items = [], index = 0, opener = null, startX = null;

    function show(i) {
      index = (i + items.length) % items.length;
      var it = items[index];
      img.src = it.src;
      img.alt = it.alt || "";
      cap.textContent = "";
      cap.appendChild(document.createTextNode(it.title || ""));
      if (it.sub) { var s = el("small", null, it.sub); cap.appendChild(s); }
      var multiple = items.length > 1;
      btnPrev.hidden = btnNext.hidden = !multiple;
      // Precarga de vecinos para navegar sin saltos
      if (multiple) {
        [index - 1, index + 1].forEach(function (k) {
          var pre = new Image(); pre.src = items[(k + items.length) % items.length].src;
        });
      }
    }
    function open(list, i, trigger) {
      if (!list.length) return;
      items = list; opener = trigger || document.activeElement;
      box.hidden = false;
      document.body.classList.add("is-locked");
      show(i);
      btnClose.focus();
    }
    function close() {
      box.hidden = true;
      document.body.classList.remove("is-locked");
      img.src = "";
      if (opener && opener.focus) opener.focus();
    }
    btnClose.addEventListener("click", close);
    btnPrev.addEventListener("click", function () { show(index - 1); });
    btnNext.addEventListener("click", function () { show(index + 1); });
    box.addEventListener("click", function (e) { if (e.target === box) close(); });

    document.addEventListener("keydown", function (e) {
      if (box.hidden) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") show(index - 1);
      else if (e.key === "ArrowRight") show(index + 1);
      else if (e.key === "Tab") { // trampa de foco
        var f = [btnClose, btnPrev, btnNext].filter(function (b) { return !b.hidden; });
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    box.addEventListener("touchstart", function (e) { startX = e.touches[0].clientX; }, { passive: true });
    box.addEventListener("touchend", function (e) {
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX; startX = null;
      if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1));
    }, { passive: true });

    return { open: open };
  })();

  /* ==========================================================================
     PORTAFOLIO: MIS PERSONAJES
     ========================================================================== */
  function renderPortfolio() {
    var grid = document.getElementById("gallery");
    var filters = document.getElementById("filters");
    if (!grid || !filters) return;
    var pieces = [];

    C.personajes.forEach(function (p, idx) {
      var btn = el("button", "piece piece--" + (p.size || "tall"));
      btn.type = "button";
      btn.dataset.cat = p.categoria;
      btn.setAttribute("aria-label", "Ampliar foto: " + pieceLabel(p));
      btn.setAttribute("data-reveal-item", "");

      var media = el("span", "piece__media");
      media.style.setProperty("--ratio", p.ratio || "3 / 4");
      var im = new Image();
      im.src = p.src; im.alt = p.alt || pieceLabel(p); im.loading = "lazy"; im.decoding = "async";
      media.appendChild(im);
      btn.appendChild(media);

      var plaque = el("span", "piece__plaque");
      plaque.appendChild(el("span", "piece__name", p.personaje || "Cosplay"));
      if (p.obra) plaque.appendChild(el("span", "piece__origin", p.obra));
      if (p.provisional) plaque.appendChild(el("span", "piece__origin", "Imagen provisional"));
      btn.appendChild(plaque);

      btn.addEventListener("click", function () {
        var visible = pieces.filter(function (b) { return !b.hidden; });
        var list = visible.map(function (b) { return b._data; });
        Lightbox.open(list, visible.indexOf(btn), btn);
      });
      btn._data = {
        src: p.src, alt: p.alt || pieceLabel(p), title: p.personaje || "Cosplay",
        sub: [p.obra, p.desc].filter(Boolean).join(" · ")
      };
      pieces.push(btn);
      grid.appendChild(btn);
    });

    C.categorias.forEach(function (c, i) {
      var b = el("button", "filter", c.nombre);
      b.type = "button";
      b.setAttribute("aria-pressed", i === 0 ? "true" : "false");
      b.addEventListener("click", function () {
        Array.prototype.forEach.call(filters.children, function (x) { x.setAttribute("aria-pressed", "false"); });
        b.setAttribute("aria-pressed", "true");
        pieces.forEach(function (pc) {
          var show = c.id === "todos" || pc.dataset.cat === c.id;
          pc.hidden = !show;
          pc.classList.remove("is-entering");
          if (show) { void pc.offsetWidth; pc.classList.add("is-in", "is-entering"); }
        });
      });
      filters.appendChild(b);
    });
  }

  /* ==========================================================================
     SESIONES: MAGICAL MOMENTS
     ========================================================================== */
  function renderShoots() {
    var wrap = document.getElementById("shoots");
    if (!wrap) return;
    var list = C.sesiones.map(function (s) {
      return { src: s.src, alt: s.alt, title: s.titulo, sub: s.nota };
    });
    C.sesiones.forEach(function (s, i) {
      var fig = el("figure", "shot shot--" + s.orientacion);
      fig.setAttribute("data-reveal-item", "");
      var btn = el("button", "shot__btn");
      btn.type = "button";
      btn.setAttribute("aria-label", "Ampliar sesión: " + s.titulo);
      var frame = el("span", "shot__frame");
      var im = new Image();
      im.src = s.src; im.alt = s.alt || s.titulo; im.loading = "lazy"; im.decoding = "async";
      im.setAttribute("data-parallax", "");
      frame.appendChild(im);
      if (s.provisional) frame.appendChild(el("span", "badge-prov", "Foto provisional"));
      btn.appendChild(frame);
      btn.addEventListener("click", function () { Lightbox.open(list, i, btn); });
      fig.appendChild(btn);
      var cap = el("figcaption", "shot__cap");
      cap.appendChild(el("span", "shot__title", s.titulo));
      if (s.nota) cap.appendChild(el("p", "shot__note", s.nota));
      fig.appendChild(cap);
      wrap.appendChild(fig);
    });
  }

  /* ==========================================================================
     MI MUNDO: SCRAPBOOK
     ========================================================================== */
  function renderScrapbook() {
    var wrap = document.getElementById("scrap");
    if (!wrap) return;
    var list = C.detras.map(function (d) { return { src: d.src, alt: d.alt, title: d.nota }; });
    C.detras.forEach(function (d, i) {
      var card = el("figure", "polaroid");
      card.setAttribute("data-reveal-item", "");
      var btn = el("button", "polaroid__btn");
      btn.type = "button";
      btn.setAttribute("aria-label", "Ampliar foto: " + (d.nota || "detrás de cámaras"));
      var box = el("span", "polaroid__img");
      var im = new Image();
      im.src = d.src; im.alt = d.alt || d.nota || ""; im.loading = "lazy"; im.decoding = "async";
      box.appendChild(im);
      btn.appendChild(box);
      btn.addEventListener("click", function () { Lightbox.open(list, i, btn); });
      card.appendChild(btn);
      if (d.nota) card.appendChild(el("figcaption", "polaroid__note", d.nota));
      if (d.sticker) card.appendChild(icon("i-" + d.sticker, "polaroid__sticker polaroid__sticker--" + d.sticker));
      wrap.appendChild(card);
    });
    var paper = el("p", "scrap__paper", "más momentos pronto ✿");
    paper.setAttribute("data-reveal-item", "");
    wrap.appendChild(paper);
  }

  window.addEventListener("DOMContentLoaded", function () {
    renderPortfolio();
    renderShoots();
    renderScrapbook();
  });
})();
