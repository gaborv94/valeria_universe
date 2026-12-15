/* ==========================================================================
   effects.js — Partículas ambientales (Canvas) y cursor decorativo.
   Criterios de rendimiento:
   - Cada canvas solo se anima mientras su sección está visible y la pestaña activa.
   - Cantidad de partículas proporcional al área y reducida en móviles / equipos modestos.
   - Con prefers-reduced-motion se dibuja un solo fotograma estático.
   ========================================================================== */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var lowPower = (navigator.hardwareConcurrency || 8) <= 4 || window.innerWidth < 700;
  var TAU = Math.PI * 2;

  var PALETTES = {
    light: ["#FFFFFF", "#F4C7D9", "#C9B9E8", "#E8D5A8", "#D9A9B8"],
    dark: ["#FFF9FC", "#E8D5A8", "#C9B9E8", "#F4C7D9"]
  };

  /* ---------- Formas ---------- */
  function sparkle(ctx, r) {
    var k = r * 0.2;
    ctx.beginPath();
    ctx.moveTo(0, -r);
    ctx.quadraticCurveTo(k, -k, r, 0);
    ctx.quadraticCurveTo(k, k, 0, r);
    ctx.quadraticCurveTo(-k, k, -r, 0);
    ctx.quadraticCurveTo(-k, -k, 0, -r);
    ctx.closePath();
    ctx.fill();
  }
  function heart(ctx, r) {
    ctx.beginPath();
    ctx.moveTo(0, r * 0.9);
    ctx.bezierCurveTo(-r * 1.6, -r * 0.2, -r * 0.7, -r * 1.2, 0, -r * 0.4);
    ctx.bezierCurveTo(r * 0.7, -r * 1.2, r * 1.6, -r * 0.2, 0, r * 0.9);
    ctx.fill();
  }
  function petal(ctx, r) {
    ctx.beginPath();
    ctx.moveTo(0, -r);
    ctx.bezierCurveTo(r * 0.9, -r * 0.7, r * 0.8, r * 0.6, 0, r);
    ctx.bezierCurveTo(-r * 0.8, r * 0.6, -r * 0.9, -r * 0.7, 0, -r);
    ctx.fill();
  }
  function bubble(ctx, r) {
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, TAU);
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  /* ---------- Sistema de partículas por canvas ---------- */
  function Particles(canvas, mode) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.mode = mode; // "hero" | "stars" | "petals"
    this.dark = mode === "stars";
    this.colors = this.dark ? PALETTES.dark : PALETTES.light;
    this.items = [];
    this.running = false;
    this.visible = false;
    this.pointer = { x: -999, y: -999 };
    this.resize = this.resize.bind(this);
    this.frame = this.frame.bind(this);
    this.resize();
    window.addEventListener("resize", this.resize, { passive: true });

    var self = this;
    if (mode === "hero") {
      canvas.parentElement.addEventListener("pointermove", function (e) {
        var b = canvas.getBoundingClientRect();
        self.pointer.x = e.clientX - b.left;
        self.pointer.y = e.clientY - b.top;
      }, { passive: true });
    }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        self.visible = entries[0].isIntersecting;
        self.toggle();
      }, { rootMargin: "100px" }).observe(canvas);
    } else { this.visible = true; this.toggle(); }
    document.addEventListener("visibilitychange", function () { self.toggle(); });
  }

  Particles.prototype.resize = function () {
    var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    var w = this.canvas.clientWidth, h = this.canvas.clientHeight;
    if (!w || !h) return;
    this.w = w; this.h = h;
    this.canvas.width = Math.round(w * dpr);
    this.canvas.height = Math.round(h * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var density = this.mode === "hero" ? 1 / 16000 : 1 / 26000;
    var count = Math.max(14, Math.min(this.mode === "hero" ? 70 : 46, Math.round(w * h * density)));
    if (lowPower) count = Math.round(count * 0.55);
    while (this.items.length < count) this.items.push(this.spawn(true));
    this.items.length = count;
    if (reduceMotion || !this.running) this.draw();
  };

  Particles.prototype.spawn = function (anywhere) {
    var r = Math.random();
    var type, size, vy, vx;
    if (this.mode === "petals") {
      type = "petal"; size = 5 + Math.random() * 6; vy = 0.25 + Math.random() * 0.5; vx = 0.1 + Math.random() * 0.3;
    } else if (this.mode === "hero") {
      type = r < 0.5 ? "sparkle" : r < 0.72 ? "heart" : r < 0.88 ? "bubble" : "petal";
      size = type === "heart" ? 4 + Math.random() * 4 : type === "bubble" ? 3 + Math.random() * 7 : 4 + Math.random() * 7;
      vy = -(0.08 + Math.random() * 0.25); vx = (Math.random() - 0.5) * 0.2;
    } else {
      type = "sparkle"; size = 2 + Math.random() * 5; vy = -(0.02 + Math.random() * 0.08); vx = (Math.random() - 0.5) * 0.06;
    }
    return {
      type: type, size: size, vx: vx, vy: vy,
      x: Math.random() * (this.w || 800),
      y: anywhere ? Math.random() * (this.h || 600) : (vy > 0 ? -20 : (this.h || 600) + 20),
      rot: Math.random() * TAU, vr: (Math.random() - 0.5) * 0.02,
      phase: Math.random() * TAU, speed: 0.01 + Math.random() * 0.03,
      color: this.colors[(Math.random() * this.colors.length) | 0],
      alpha: 0.45 + Math.random() * 0.5
    };
  };

  Particles.prototype.toggle = function () {
    var should = this.visible && !document.hidden && !reduceMotion;
    if (should && !this.running) { this.running = true; requestAnimationFrame(this.frame); }
    else if (!should) { this.running = false; }
  };

  Particles.prototype.frame = function () {
    if (!this.running) return;
    this.update();
    this.draw();
    requestAnimationFrame(this.frame);
  };

  Particles.prototype.update = function () {
    var p, i, dx, dy, d;
    for (i = 0; i < this.items.length; i++) {
      p = this.items[i];
      p.phase += p.speed;
      p.x += p.vx + (this.mode === "petals" ? Math.sin(p.phase) * 0.5 : Math.sin(p.phase) * 0.12);
      p.y += p.vy;
      p.rot += p.vr;
      if (this.mode === "hero") { // los destellos se apartan un poco del cursor
        dx = p.x - this.pointer.x; dy = p.y - this.pointer.y; d = dx * dx + dy * dy;
        if (d < 12000 && d > 1) { d = Math.sqrt(d); p.x += (dx / d) * 1.4; p.y += (dy / d) * 1.4; }
      }
      if (p.y < -30 || p.y > this.h + 30 || p.x < -30 || p.x > this.w + 30) this.items[i] = this.spawn(false);
    }
  };

  Particles.prototype.draw = function () {
    var ctx = this.ctx, i, p, tw;
    ctx.clearRect(0, 0, this.w, this.h);
    for (i = 0; i < this.items.length; i++) {
      p = this.items[i];
      tw = p.type === "sparkle" ? 0.55 + 0.45 * Math.sin(p.phase * 3) : 1; // titileo
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.type === "sparkle" ? 0 : p.rot);
      ctx.globalAlpha = p.alpha * tw;
      ctx.fillStyle = p.color; ctx.strokeStyle = p.color;
      if (p.type === "sparkle") { ctx.shadowColor = p.color; ctx.shadowBlur = this.dark ? 8 : 0; sparkle(ctx, p.size * (0.8 + tw * 0.3)); }
      else if (p.type === "heart") heart(ctx, p.size);
      else if (p.type === "petal") petal(ctx, p.size);
      else bubble(ctx, p.size);
      ctx.restore();
    }
  };

  /* ---------- Cursor decorativo (solo escritorio con ratón) ---------- */
  function initCursor(canvas) {
    if (reduceMotion || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    var ctx = canvas.getContext("2d"), bits = [], running = false, last = 0;
    var colors = ["#FFFFFF", "#F4C7D9", "#C9B9E8", "#E8D5A8"];
    function size() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
    size(); window.addEventListener("resize", size, { passive: true });
    canvas.classList.add("is-on");

    document.addEventListener("pointermove", function (e) {
      if (e.pointerType !== "mouse") return;
      var now = performance.now();
      if (now - last < 45 || bits.length > 28) return; // máximo ~22 destellos/s, tope de 28 activos
      last = now;
      bits.push({ x: e.clientX, y: e.clientY, vx: (Math.random() - 0.5) * 0.8, vy: 0.3 + Math.random() * 0.8, life: 1, r: 3 + Math.random() * 4, c: colors[(Math.random() * 4) | 0], star: Math.random() > 0.4 });
      if (!running) { running = true; requestAnimationFrame(loop); }
    }, { passive: true });

    function loop() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (var i = bits.length - 1; i >= 0; i--) {
        var b = bits[i];
        b.x += b.vx; b.y += b.vy; b.life -= 0.025;
        if (b.life <= 0) { bits.splice(i, 1); continue; }
        ctx.save(); ctx.translate(b.x, b.y); ctx.globalAlpha = b.life; ctx.fillStyle = b.c;
        if (b.star) sparkle(ctx, b.r * b.life + 1); else { ctx.beginPath(); ctx.arc(0, 0, b.r * 0.4 * b.life, 0, TAU); ctx.fill(); }
        ctx.restore();
      }
      if (bits.length) requestAnimationFrame(loop); else { running = false; ctx.clearRect(0, 0, canvas.width, canvas.height); }
    }
  }

  /* ---------- API pública ---------- */
  window.FX = {
    reduceMotion: reduceMotion,
    initParticles: function () {
      var list = document.querySelectorAll("canvas[data-fx]");
      Array.prototype.forEach.call(list, function (c) { new Particles(c, c.getAttribute("data-fx")); });
    },
    initCursor: initCursor
  };
})();
