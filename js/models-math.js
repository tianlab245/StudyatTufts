/* Interactive models for Calc 2, plus a small shared kit used by both model files. */
window.STUDY = window.STUDY || {};
(function () {
  'use strict';

  /* ---------------- shared kit ---------------- */
  var kit = {};
  kit.colors = function () {
    var cs = getComputedStyle(document.body);
    function v(n) { return cs.getPropertyValue(n).trim(); }
    return { ink: v('--ink'), graphite: v('--graphite'), grid: v('--grid'), rule: v('--rule'),
      paper: v('--paper'), accent: v('--accent'), mark: v('--mark'), math: v('--math'),
      phys: v('--phys'), hot: v('--focus') };
  };
  kit.reduced = function () {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  };
  kit.create = function (el, w, h) {
    var body = document.createElement('div'); body.className = 'model-body';
    var canvas = document.createElement('canvas');
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = w * dpr; canvas.height = h * dpr;
    canvas.setAttribute('role', 'img');
    var ctx = canvas.getContext('2d'); ctx.scale(dpr, dpr);
    var controls = document.createElement('div'); controls.className = 'controls';
    body.appendChild(canvas); body.appendChild(controls); el.appendChild(body);
    var m = { el: el, canvas: canvas, ctx: ctx, controls: controls, W: w, H: h, draw: function () {} };
    window.addEventListener('fp-theme', function () { if (el.isConnected) m.draw(); });
    return m;
  };
  kit.slider = function (m, o, cb) {
    var lab = document.createElement('label');
    var row = document.createElement('span'); row.className = 'row';
    var t = document.createElement('span'); t.textContent = o.label;
    var out = document.createElement('output');
    row.appendChild(t); row.appendChild(out);
    var inp = document.createElement('input'); inp.type = 'range';
    inp.min = o.min; inp.max = o.max; inp.step = o.step; inp.value = o.value;
    var fmt = o.fmt || function (x) { return String(x); };
    function upd() { out.textContent = fmt(+inp.value); }
    inp.addEventListener('input', function () { upd(); cb && cb(+inp.value); m.draw(); });
    upd();
    lab.appendChild(row); lab.appendChild(inp); m.controls.appendChild(lab);
    inp.set = function (x) { inp.value = x; upd(); };
    return inp;
  };
  kit.select = function (m, label, opts, cb) {
    var lab = document.createElement('label');
    var t = document.createElement('span'); t.textContent = label;
    var s = document.createElement('select');
    opts.forEach(function (o, i) { var op = document.createElement('option'); op.value = i; op.textContent = o; s.appendChild(op); });
    s.addEventListener('change', function () { cb(+s.value); m.draw(); });
    lab.appendChild(t); lab.appendChild(s); m.controls.appendChild(lab);
    return s;
  };
  kit.button = function (m, label, cb) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'btn'; b.textContent = label;
    b.addEventListener('click', function () { cb(b); });
    m.controls.appendChild(b); return b;
  };
  kit.readout = function (m) {
    var d = document.createElement('div'); d.className = 'readout'; d.setAttribute('aria-live', 'polite');
    m.controls.appendChild(d); return d;
  };
  kit.loop = function (m, step) {
    var last = null, running = false;
    function frame(ts) {
      if (!running || !m.el.isConnected) { running = false; return; }
      var dt = last == null ? 0 : Math.min((ts - last) / 1000, 0.05); last = ts;
      if (step(dt) === false) { running = false; m.draw(); return; }
      m.draw(); requestAnimationFrame(frame);
    }
    return {
      start: function () { if (!running) { running = true; last = null; requestAnimationFrame(frame); } },
      stop: function () { running = false; },
      get running() { return running; }
    };
  };
  /* map a math box onto the canvas, equal scale on both axes unless free */
  kit.view = function (m, x0, x1, y0, y1, pad, free) {
    pad = pad == null ? 24 : pad;
    var sx = (m.W - 2 * pad) / (x1 - x0), sy = (m.H - 2 * pad) / (y1 - y0);
    if (!free) { var s = Math.min(sx, sy); sx = sy = s; }
    var cx = (m.W - sx * (x1 - x0)) / 2, cy = (m.H - sy * (y1 - y0)) / 2;
    return {
      X: function (x) { return cx + (x - x0) * sx; },
      Y: function (y) { return m.H - cy - (y - y0) * sy; },
      sx: sx, sy: sy, x0: x0, x1: x1, y0: y0, y1: y1
    };
  };
  kit.axes = function (m, v, c) {
    var ctx = m.ctx;
    ctx.save(); ctx.strokeStyle = c.rule; ctx.lineWidth = 1;
    var step = function (span) { var r = span / 8, p = Math.pow(10, Math.floor(Math.log10(r))); return [1, 2, 5, 10].map(function (k) { return k * p; }).filter(function (k) { return k >= r; })[0]; };
    var dx = step(v.x1 - v.x0), dy = step(v.y1 - v.y0);
    ctx.font = '11px "Atkinson Hyperlegible", sans-serif'; ctx.fillStyle = c.graphite;
    for (var x = Math.ceil(v.x0 / dx) * dx; x <= v.x1 + 1e-9; x += dx) {
      ctx.beginPath(); ctx.moveTo(v.X(x), v.Y(0) - 3); ctx.lineTo(v.X(x), v.Y(0) + 3); ctx.stroke();
      if (Math.abs(x) > 1e-9) ctx.fillText(+x.toFixed(6), v.X(x) - 6, v.Y(0) + 15);
    }
    for (var y = Math.ceil(v.y0 / dy) * dy; y <= v.y1 + 1e-9; y += dy) {
      ctx.beginPath(); ctx.moveTo(v.X(0) - 3, v.Y(y)); ctx.lineTo(v.X(0) + 3, v.Y(y)); ctx.stroke();
      if (Math.abs(y) > 1e-9) ctx.fillText(+y.toFixed(6), v.X(0) + 6, v.Y(y) + 4);
    }
    ctx.strokeStyle = c.graphite;
    ctx.beginPath(); ctx.moveTo(v.X(v.x0), v.Y(0)); ctx.lineTo(v.X(v.x1), v.Y(0));
    ctx.moveTo(v.X(0), v.Y(v.y0)); ctx.lineTo(v.X(0), v.Y(v.y1)); ctx.stroke();
    ctx.restore();
  };
  kit.arrow = function (ctx, x1, y1, x2, y2, color, w) {
    var a = Math.atan2(y2 - y1, x2 - x1), L = Math.hypot(x2 - x1, y2 - y1);
    if (L < 1) return;
    var hs = Math.min(10, L * 0.4);
    ctx.save(); ctx.strokeStyle = ctx.fillStyle = color; ctx.lineWidth = w || 2;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2 - hs * 0.6 * Math.cos(a), y2 - hs * 0.6 * Math.sin(a)); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - hs * Math.cos(a - 0.4), y2 - hs * Math.sin(a - 0.4));
    ctx.lineTo(x2 - hs * Math.cos(a + 0.4), y2 - hs * Math.sin(a + 0.4)); ctx.closePath(); ctx.fill();
    ctx.restore();
  };
  kit.clear = function (m) { m.ctx.clearRect(0, 0, m.W, m.H); };
  kit.f = function (x, d) { d = d == null ? 3 : d; return (Math.abs(x) < 1e-12 ? 0 : x).toFixed(d); };
  kit.simpson = function (f, a, b, n) {
    n = n || 400; if (n % 2) n++;
    var h = (b - a) / n, s = f(a) + f(b);
    for (var i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h);
    return s * h / 3;
  };
  STUDY.modelKit = kit;
  var PI = Math.PI, f3 = kit.f;

  /* ---------------- 1. polar plotter ---------------- */
  function polar(el) {
    var m = kit.create(el, 520, 440);
    m.canvas.setAttribute('aria-label', 'Polar curve plot with a sweeping ray');
    var curves = [
      { name: 'r = 1 + sin(2θ)', r: function (t) { return 1 + Math.sin(2 * t); } },
      { name: 'r = 1 + 2cos θ (inner loop)', r: function (t) { return 1 + 2 * Math.cos(t); } },
      { name: 'r = 1 + cos θ (cardioid)', r: function (t) { return 1 + Math.cos(t); } },
      { name: 'r = 2cos(3θ) (rose)', r: function (t) { return 2 * Math.cos(3 * t); } },
      { name: 'r = 2sin θ (circle)', r: function (t) { return 2 * Math.sin(t); } }
    ];
    var ci = 0, th = PI / 2, t0 = 0;
    kit.select(m, 'Curve', curves.map(function (c) { return c.name; }), function (i) { ci = i; });
    var s0 = kit.slider(m, { label: 'Start angle θ₁', min: 0, max: 2 * PI, step: 0.01, value: 0, fmt: function (x) { return (x / PI).toFixed(2) + 'π'; } }, function (x) { t0 = x; if (th < t0) { th = t0; s1.set(th); } });
    var s1 = kit.slider(m, { label: 'End angle θ₂', min: 0, max: 2 * PI, step: 0.01, value: th, fmt: function (x) { return (x / PI).toFixed(2) + 'π'; } }, function (x) { th = Math.max(x, t0); if (th !== x) s1.set(th); });
    var ro = kit.readout(m);
    m.draw = function () {
      var c = kit.colors(), ctx = m.ctx, R = curves[ci].r;
      kit.clear(m);
      var v = kit.view(m, -3.2, 3.2, -3.2, 3.2, 14);
      ctx.save(); ctx.strokeStyle = c.grid; ctx.lineWidth = 1;
      for (var k = 1; k <= 3; k++) { ctx.beginPath(); ctx.arc(v.X(0), v.Y(0), k * v.sx, 0, 2 * PI); ctx.stroke(); }
      for (var a = 0; a < PI; a += PI / 6) { ctx.beginPath(); ctx.moveTo(v.X(-3 * Math.cos(a)), v.Y(-3 * Math.sin(a))); ctx.lineTo(v.X(3 * Math.cos(a)), v.Y(3 * Math.sin(a))); ctx.stroke(); }
      ctx.restore();
      kit.axes(m, v, c);
      // swept area
      ctx.save(); ctx.fillStyle = c.mark; ctx.globalAlpha = 0.75; ctx.beginPath(); ctx.moveTo(v.X(0), v.Y(0));
      for (var t = t0; t <= th + 1e-9; t += 0.01) { var r = R(t); ctx.lineTo(v.X(r * Math.cos(t)), v.Y(r * Math.sin(t))); }
      var re = R(th); ctx.lineTo(v.X(re * Math.cos(th)), v.Y(re * Math.sin(th)));
      ctx.closePath(); ctx.fill(); ctx.restore();
      // full curve
      ctx.save(); ctx.strokeStyle = c.accent; ctx.lineWidth = 2.2; ctx.beginPath();
      for (var t2 = 0; t2 <= 2 * PI + 0.005; t2 += 0.005) { var r2 = R(t2); var X = v.X(r2 * Math.cos(t2)), Y = v.Y(r2 * Math.sin(t2)); t2 === 0 ? ctx.moveTo(X, Y) : ctx.lineTo(X, Y); }
      ctx.stroke(); ctx.restore();
      // ray at theta
      var rr = R(th), px = rr * Math.cos(th), py = rr * Math.sin(th);
      ctx.save(); ctx.setLineDash([4, 4]); ctx.strokeStyle = c.graphite; ctx.beginPath();
      ctx.moveTo(v.X(0), v.Y(0)); ctx.lineTo(v.X(3.1 * Math.cos(th)), v.Y(3.1 * Math.sin(th))); ctx.stroke(); ctx.restore();
      ctx.fillStyle = rr < 0 ? c.hot : c.ink; ctx.beginPath(); ctx.arc(v.X(px), v.Y(py), 5, 0, 2 * PI); ctx.fill();
      var area = 0.5 * kit.simpson(function (t) { var q = R(t); return q * q; }, t0, th, 600);
      ro.innerHTML = 'At θ₂: r = <b>' + f3(rr) + '</b>' + (rr < 0 ? ' (negative, so the point is plotted on the opposite side)' : '') +
        '<br>(x, y) = (<b>' + f3(px) + '</b>, <b>' + f3(py) + '</b>)' +
        '<br>Area swept ½∫ r² dθ = <b>' + f3(area, 4) + '</b> (a region traced twice counts twice)';
    };
    m.draw();
  }

  /* ---------------- 2. parametric tracer ---------------- */
  function param(el) {
    var m = kit.create(el, 520, 400);
    m.canvas.setAttribute('aria-label', 'Parametric curve with velocity vector');
    var P = [
      { name: 'x = t², y = t³ − 3t', x: function (t) { return t * t; }, y: function (t) { return t * t * t - 3 * t; },
        dx: function (t) { return 2 * t; }, dy: function (t) { return 3 * t * t - 3; }, a: -2, b: 2, box: [-1, 5, -3, 4.2] },
      { name: 'Ellipse x = 3cos t, y = 2sin t', x: function (t) { return 3 * Math.cos(t); }, y: function (t) { return 2 * Math.sin(t); },
        dx: function (t) { return -3 * Math.sin(t); }, dy: function (t) { return 2 * Math.cos(t); }, a: 0, b: 2 * PI, box: [-4, 4, -3, 3] },
      { name: 'Cycloid x = t − sin t, y = 1 − cos t', x: function (t) { return t - Math.sin(t); }, y: function (t) { return 1 - Math.cos(t); },
        dx: function (t) { return 1 - Math.cos(t); }, dy: function (t) { return Math.sin(t); }, a: 0, b: 4 * PI, box: [-0.5, 13, -1, 3] },
      { name: 'Projectile x = 4t, y = 4t − 4.905t²', x: function (t) { return 4 * t; }, y: function (t) { return 4 * t - 4.905 * t * t; },
        dx: function () { return 4; }, dy: function (t) { return 4 - 9.81 * t; }, a: 0, b: 0.8155, box: [-0.5, 4, -0.5, 1.5] }
    ];
    var pi = 0, t = 0.5;
    var st;
    kit.select(m, 'Curve', P.map(function (p) { return p.name; }), function (i) { pi = i; st.min = P[i].a; st.max = P[i].b; st.step = (P[i].b - P[i].a) / 400; t = (P[i].a + P[i].b) / 3; st.set(t); t = +st.value; });
    st = kit.slider(m, { label: 'Parameter t', min: P[0].a, max: P[0].b, step: 0.01, value: t, fmt: function (x) { return x.toFixed(2); } }, function (x) { t = x; });
    var ro = kit.readout(m);
    m.draw = function () {
      var c = kit.colors(), ctx = m.ctx, p = P[pi], B = p.box;
      kit.clear(m);
      var v = kit.view(m, B[0], B[1], B[2], B[3], 20);
      kit.axes(m, v, c);
      ctx.save(); ctx.strokeStyle = c.rule; ctx.lineWidth = 2; ctx.beginPath();
      var N = 400;
      for (var i = 0; i <= N; i++) { var s = p.a + (p.b - p.a) * i / N; var X = v.X(p.x(s)), Y = v.Y(p.y(s)); i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }
      ctx.stroke();
      ctx.strokeStyle = c.accent; ctx.lineWidth = 2.6; ctx.beginPath();
      for (var j = 0; j <= N; j++) { var s2 = p.a + (t - p.a) * j / N; var X2 = v.X(p.x(s2)), Y2 = v.Y(p.y(s2)); j ? ctx.lineTo(X2, Y2) : ctx.moveTo(X2, Y2); }
      ctx.stroke(); ctx.restore();
      var x = p.x(t), y = p.y(t), dx = p.dx(t), dy = p.dy(t);
      var sc = 0.35 * Math.min(B[1] - B[0], B[3] - B[2]) / Math.max(1e-9, Math.hypot(dx, dy));
      sc = Math.min(sc, 0.6);
      kit.arrow(ctx, v.X(x), v.Y(y), v.X(x + dx * sc), v.Y(y + dy * sc), c.hot, 2.4);
      ctx.fillStyle = c.ink; ctx.beginPath(); ctx.arc(v.X(x), v.Y(y), 5, 0, 2 * PI); ctx.fill();
      var slope = Math.abs(dx) < 1e-6 ? (Math.abs(dy) < 1e-6 ? 'undefined (both 0, a cusp)' : 'undefined: vertical tangent') : f3(dy / dx);
      var note = Math.abs(dy) < 1e-3 && Math.abs(dx) > 1e-6 ? ' (horizontal tangent)' : '';
      ro.innerHTML = '(x, y) = (<b>' + f3(x) + '</b>, <b>' + f3(y) + '</b>)' +
        '<br>dx/dt = <b>' + f3(dx) + '</b>, dy/dt = <b>' + f3(dy) + '</b>' +
        '<br>dy/dx = (dy/dt)/(dx/dt) = <b>' + slope + '</b>' + note +
        '<br>Speed = <b>' + f3(Math.hypot(dx, dy)) + '</b>';
    };
    m.draw();
  }

  /* ---------------- 3. disks: volume of revolution ---------------- */
  function disks(el) {
    var m = kit.create(el, 520, 380);
    m.canvas.setAttribute('aria-label', 'Region rotated about the x-axis, sliced into disks');
    var F = [
      { name: 'y = √x on [0, 4]', f: Math.sqrt, a: 0, b: 4, exact: 8 * PI, ex: '8π' },
      { name: 'y = x² on [0, 1]', f: function (x) { return x * x; }, a: 0, b: 1, exact: PI / 5, ex: 'π/5' },
      { name: 'y = sin x on [0, π/2]', f: Math.sin, a: 0, b: PI / 2, exact: PI * PI / 4, ex: 'π²/4' },
      { name: 'y = 1/x on [1, 4]', f: function (x) { return 1 / x; }, a: 1, b: 4, exact: 3 * PI / 4, ex: '3π/4' }
    ];
    var fi = 0, n = 6;
    kit.select(m, 'Region', F.map(function (p) { return p.name; }), function (i) { fi = i; });
    kit.slider(m, { label: 'Number of disks n', min: 1, max: 40, step: 1, value: n }, function (x) { n = x; });
    var ro = kit.readout(m);
    m.draw = function () {
      var c = kit.colors(), ctx = m.ctx, p = F[fi];
      kit.clear(m);
      var ymax = 0; for (var q = 0; q <= 200; q++) ymax = Math.max(ymax, p.f(p.a + (p.b - p.a) * q / 200));
      var v = kit.view(m, p.a - 0.15 * (p.b - p.a), p.b + 0.15 * (p.b - p.a), -ymax * 1.25, ymax * 1.25, 18, true);
      kit.axes(m, v, c);
      var dx = (p.b - p.a) / n, vol = 0;
      for (var i = 0; i < n; i++) {
        var xr = p.a + (i + 1) * dx, r = p.f(xr);
        vol += PI * r * r * dx;
        var X0 = v.X(xr - dx), X1 = v.X(xr), Yt = v.Y(r), Yb = v.Y(-r);
        ctx.save(); ctx.fillStyle = c.mark; ctx.globalAlpha = 0.7; ctx.fillRect(X0, Yt, X1 - X0, Yb - Yt);
        ctx.globalAlpha = 1; ctx.strokeStyle = c.graphite; ctx.lineWidth = 1; ctx.strokeRect(X0, Yt, X1 - X0, Yb - Yt);
        var rx = Math.max(2, Math.min(10, (X1 - X0) / 2));
        ctx.beginPath(); ctx.ellipse(X1, v.Y(0), rx, (Yb - Yt) / 2, 0, 0, 2 * PI); ctx.stroke();
        ctx.restore();
      }
      ctx.save(); ctx.strokeStyle = c.accent; ctx.lineWidth = 2.4;
      [1, -1].forEach(function (sg) {
        ctx.beginPath();
        for (var k = 0; k <= 200; k++) { var x = p.a + (p.b - p.a) * k / 200; var X = v.X(x), Y = v.Y(sg * p.f(x)); k ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }
        if (sg < 0) ctx.setLineDash([5, 4]);
        ctx.stroke();
      });
      ctx.restore();
      ro.innerHTML = 'Disk sum π Σ f(xᵢ)² Δx (right endpoints) = <b>' + f3(vol, 4) + '</b>' +
        '<br>Exact π∫ f(x)² dx = ' + p.ex + ' = <b>' + f3(p.exact, 4) + '</b>' +
        '<br>Error: <b>' + f3(Math.abs(vol - p.exact), 4) + '</b>';
    };
    m.draw();
  }

  /* ---------------- 4. Taylor polynomials ---------------- */
  function fact(k) { var r = 1; for (var i = 2; i <= k; i++) r *= i; return r; }
  function taylor(el) {
    var m = kit.create(el, 520, 380);
    m.canvas.setAttribute('aria-label', 'A function and its Taylor polynomial about 0');
    var F = [
      { name: 'eˣ', f: Math.exp, c: function (k) { return 1 / fact(k); }, box: [-4, 4, -2, 12], ioc: null, note: 'Converges for every x.' },
      { name: 'sin x', f: Math.sin, c: function (k) { return k % 2 ? Math.pow(-1, (k - 1) / 2) / fact(k) : 0; }, box: [-8, 8, -3, 3], ioc: null, note: 'Converges for every x.' },
      { name: 'cos x', f: Math.cos, c: function (k) { return k % 2 ? 0 : Math.pow(-1, k / 2) / fact(k); }, box: [-8, 8, -3, 3], ioc: null, note: 'Converges for every x.' },
      { name: 'ln(1 + x)', f: function (x) { return x > -1 ? Math.log(1 + x) : NaN; }, c: function (k) { return k ? Math.pow(-1, k + 1) / k : 0; }, box: [-1.5, 2.5, -3, 2], ioc: [-1, 1], note: 'Interval of convergence (−1, 1].' },
      { name: '1/(1 − x)', f: function (x) { return 1 / (1 - x); }, c: function () { return 1; }, box: [-2, 2, -3, 8], ioc: [-1, 1], note: 'Geometric series, converges on (−1, 1).' }
    ];
    var fi = 0, n = 3, x0 = 1;
    kit.select(m, 'Function', F.map(function (p) { return p.name; }), function (i) { fi = i; });
    kit.slider(m, { label: 'Degree n', min: 0, max: 20, step: 1, value: n }, function (x) { n = x; });
    kit.slider(m, { label: 'Check at x', min: -2, max: 2, step: 0.05, value: x0, fmt: function (x) { return x.toFixed(2); } }, function (x) { x0 = x; });
    var ro = kit.readout(m);
    function T(p, x) { var s = 0; for (var k = 0; k <= n; k++) s += p.c(k) * Math.pow(x, k); return s; }
    m.draw = function () {
      var c = kit.colors(), ctx = m.ctx, p = F[fi], B = p.box;
      kit.clear(m);
      var v = kit.view(m, B[0], B[1], B[2], B[3], 18, true);
      if (p.ioc) {
        ctx.save(); ctx.fillStyle = c.mark; ctx.globalAlpha = 0.45;
        ctx.fillRect(v.X(p.ioc[0]), 0, v.X(p.ioc[1]) - v.X(p.ioc[0]), m.H); ctx.restore();
      }
      kit.axes(m, v, c);
      function plot(g, col, w, dash) {
        ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; if (dash) ctx.setLineDash(dash);
        ctx.beginPath(); var pen = false;
        for (var i = 0; i <= 600; i++) {
          var x = B[0] + (B[1] - B[0]) * i / 600, y = g(x);
          if (!isFinite(y) || y > B[3] + 50 || y < B[2] - 50) { pen = false; continue; }
          var X = v.X(x), Y = v.Y(Math.max(B[2] - 1, Math.min(B[3] + 1, y)));
          pen ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); pen = true;
        }
        ctx.stroke(); ctx.restore();
      }
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, m.W, m.H); ctx.clip();
      plot(p.f, c.ink, 2.2);
      plot(function (x) { return T(p, x); }, c.accent, 2.6, [7, 4]);
      ctx.restore();
      var fx = p.f(x0), tx = T(p, x0);
      if (x0 >= B[0] && x0 <= B[1]) {
        ctx.save(); ctx.strokeStyle = c.graphite; ctx.setLineDash([2, 3]); ctx.beginPath(); ctx.moveTo(v.X(x0), 0); ctx.lineTo(v.X(x0), m.H); ctx.stroke(); ctx.restore();
      }
      ro.innerHTML = '<span class="legend"><span><i class="sw" style="background:' + c.ink + '"></i>f(x)</span><span><i class="sw" style="background:' + c.accent + '"></i>Tₙ(x)</span></span>' +
        'f(' + x0.toFixed(2) + ') = <b>' + (isFinite(fx) ? f3(fx, 4) : 'undefined') + '</b>' +
        '<br>T<sub>' + n + '</sub>(' + x0.toFixed(2) + ') = <b>' + (Math.abs(tx) > 1e6 ? 'huge' : f3(tx, 4)) + '</b>' +
        '<br>' + p.note + (p.ioc ? ' Shaded strip.' : '');
    };
    m.draw();
  }

  /* ---------------- 5. series partial sums ---------------- */
  function series(el) {
    var m = kit.create(el, 520, 340);
    m.canvas.setAttribute('aria-label', 'Bar chart of partial sums of a series');
    var L = [
      { name: 'Σ 1/2ⁿ (geometric, r = ½)', a: function (k) { return Math.pow(0.5, k); }, lim: 1, limt: '1', verdict: 'Converges: geometric with |r| < 1.' },
      { name: 'Σ 1/n² (p-series, p = 2)', a: function (k) { return 1 / (k * k); }, lim: PI * PI / 6, limt: 'π²/6 ≈ 1.645', verdict: 'Converges: p-series with p > 1.' },
      { name: 'Σ 1/(n(n+1)) (telescoping)', a: function (k) { return 1 / (k * (k + 1)); }, lim: 1, limt: '1', verdict: 'Converges: Sₙ = 1 − 1/(n+1).' },
      { name: 'Σ (−1)ⁿ⁺¹/n (alternating harmonic)', a: function (k) { return (k % 2 ? 1 : -1) / k; }, lim: Math.LN2, limt: 'ln 2 ≈ 0.693', verdict: 'Converges by the alternating series test, but only conditionally.' },
      { name: 'Σ 1/n (harmonic)', a: function (k) { return 1 / k; }, lim: null, limt: 'none', verdict: 'Diverges, very slowly: Sₙ grows like ln n.' },
      { name: 'Σ 1/√n (p-series, p = ½)', a: function (k) { return 1 / Math.sqrt(k); }, lim: null, limt: 'none', verdict: 'Diverges: p-series with p ≤ 1.' }
    ];
    var li = 0, N = 10;
    kit.select(m, 'Series (n starts at 1)', L.map(function (p) { return p.name; }), function (i) { li = i; });
    kit.slider(m, { label: 'Terms N', min: 1, max: 60, step: 1, value: N }, function (x) { N = x; });
    var ro = kit.readout(m);
    m.draw = function () {
      var c = kit.colors(), ctx = m.ctx, p = L[li];
      kit.clear(m);
      var S = [], s = 0;
      for (var k = 1; k <= N; k++) { s += p.a(k); S.push(s); }
      var top = Math.max(1.2, Math.max.apply(null, S) * 1.15, p.lim ? p.lim * 1.2 : 0);
      var v = kit.view(m, 0, N + 1, -top * 0.08, top, 22, true);
      kit.axes(m, v, c);
      var w = Math.max(1, v.sx * 0.7);
      S.forEach(function (y, i) {
        ctx.fillStyle = i === S.length - 1 ? c.accent : c.rule;
        var X = v.X(i + 1) - w / 2;
        ctx.fillRect(X, v.Y(Math.max(y, 0)), w, Math.abs(v.Y(0) - v.Y(y)));
      });
      if (p.lim != null) {
        ctx.save(); ctx.strokeStyle = c.hot; ctx.setLineDash([6, 4]); ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(v.X(0), v.Y(p.lim)); ctx.lineTo(v.X(N + 1), v.Y(p.lim)); ctx.stroke(); ctx.restore();
      }
      ro.innerHTML = 'S<sub>' + N + '</sub> = <b>' + f3(s, 5) + '</b><br>Next term a<sub>N+1</sub> = <b>' + f3(p.a(N + 1), 5) + '</b>' +
        '<br>Limit: <b>' + p.limt + '</b><br>' + p.verdict;
    };
    m.draw();
  }

  STUDY.models = STUDY.models || {};
  STUDY.models.math = [
    { title: 'Polar curves and the area they sweep', intro: 'Pick a curve and move the two angles. The shaded region is what the ray sweeps out, and \\(\\tfrac12\\int_{\\theta_1}^{\\theta_2} r^2\\,d\\theta\\) adds it up. A region swept twice is counted twice. Watch what happens when \\(r\\) goes negative: the point is plotted on the opposite side of the origin from the ray, which is how some loops get traced twice.', mount: polar },
    { title: 'Parametric curves and their tangent', intro: 'The arrow is the velocity \\((dx/dt,\\,dy/dt)\\). Its slope is \\(dy/dx\\). Find where the tangent is horizontal (\\(dy/dt=0\\)) or vertical (\\(dx/dt=0\\)), as long as the other derivative isn\'t 0.', mount: param },
    { title: 'Volume by disks', intro: 'Rotate the region about the \\(x\\)-axis and slice it into \\(n\\) disks of thickness \\(\\Delta x\\), each as tall as the curve at its right edge. As \\(n\\) grows, the sum \\(\\pi\\sum f(x_i)^2\\Delta x\\) turns into \\(\\pi\\int_a^b f(x)^2\\,dx\\).', mount: disks },
    { title: 'Taylor polynomials', intro: 'Raise the degree and watch \\(T_n\\) hug the function near 0. For \\(\\ln(1+x)\\) and \\(\\tfrac1{1-x}\\), no degree helps outside the shaded interval of convergence.', mount: taylor },
    { title: 'Partial sums of a series', intro: 'Each bar is a partial sum \\(S_N\\). A series converges when the bars settle onto a level. The harmonic series looks like it settles, but it never does.', mount: series }
  ];
})();
