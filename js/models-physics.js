/* Interactive models for the physics final. Uses STUDY.modelKit from models-math.js. */
window.STUDY = window.STUDY || {};
(function () {
  'use strict';
  var kit = STUDY.modelKit, PI = Math.PI, f3 = kit.f, G = 9.81;

  function playButton(m, loop, onStart) {
    var b = kit.button(m, 'Play', function () {
      if (loop.running) { loop.stop(); b.textContent = 'Play'; }
      else { if (onStart) onStart(); loop.start(); b.textContent = 'Pause'; }
    });
    b.done = function () { b.textContent = 'Play'; };
    return b;
  }

  /* ---------------- 1. rolling race ---------------- */
  function race(el) {
    var m = kit.create(el, 560, 400);
    m.canvas.setAttribute('aria-label', 'Five objects racing down a ramp, one lane each');
    var objs = [
      { name: 'Sliding block (no friction)', c: 0, shape: 'block' },
      { name: 'Solid sphere', c: 2 / 5, shape: 'sphere' },
      { name: 'Solid disk', c: 1 / 2, shape: 'disk' },
      { name: 'Hollow sphere', c: 2 / 3, shape: 'shell' },
      { name: 'Hoop', c: 1, shape: 'hoop' }
    ];
    var ang = 20, Lr = 2, t = 0;
    var loop = kit.loop(m, function (dt) {
      t += dt * 0.6;
      var a = G * Math.sin(ang * PI / 180) / (1 + objs[4].c);
      if (0.5 * a * t * t >= Lr) { t = Math.sqrt(2 * Lr / a); btn.done(); return false; }
    });
    kit.slider(m, { label: 'Ramp angle', min: 5, max: 60, step: 1, value: ang, fmt: function (x) { return x + '°'; } }, function (x) { ang = x; t = 0; });
    var btn = playButton(m, loop, function () { var aMin = G * Math.sin(ang * PI / 180) / 2; if (0.5 * aMin * t * t >= Lr - 1e-6) t = 0; });
    kit.button(m, 'Reset', function () { loop.stop(); btn.done(); t = 0; m.draw(); });
    var ro = kit.readout(m);
    m.draw = function () {
      var c = kit.colors(), ctx = m.ctx, th = ang * PI / 180;
      kit.clear(m);
      // small ramp sketch showing the angle
      ctx.save(); ctx.strokeStyle = c.ink; ctx.lineWidth = 2;
      var hyp = 95, rx = m.W - 30 - hyp * Math.cos(th), ry = m.H - 12;
      ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx + hyp * Math.cos(th), ry); ctx.lineTo(rx, ry - hyp * Math.sin(th)); ctx.closePath();
      ctx.fillStyle = c.rule; ctx.globalAlpha = 0.4; ctx.fill(); ctx.globalAlpha = 1; ctx.stroke();
      ctx.fillStyle = c.graphite; ctx.font = '12px "Atkinson Hyperlegible", sans-serif'; ctx.fillText('ramp at ' + ang + '°', rx - 90, ry - 4);
      ctx.restore();
      var lx0 = 200, lx1 = m.W - 25, laneH = 54, top = 22;
      var lines = [];
      objs.forEach(function (o, i) {
        var a = G * Math.sin(th) / (1 + o.c);
        var s = Math.min(Lr, 0.5 * a * t * t);
        var y = top + i * laneH + laneH / 2, r = 13;
        ctx.fillStyle = c.ink; ctx.font = '13px "Atkinson Hyperlegible", sans-serif';
        ctx.fillText(o.name, 10, y - 4);
        ctx.fillStyle = c.graphite; ctx.font = '12px "Atkinson Hyperlegible", sans-serif';
        ctx.fillText(o.c === 0 ? 'no rotation' : 'I = ' + (o.c === 1 ? '' : o.c === 0.5 ? '½' : o.c > 0.6 ? '⅔' : '⅖') + 'MR²', 10, y + 13);
        ctx.strokeStyle = c.rule; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(lx0, y + r); ctx.lineTo(lx1, y + r); ctx.stroke();
        ctx.strokeStyle = c.ink; ctx.beginPath(); ctx.moveTo(lx1, y - r); ctx.lineTo(lx1, y + r); ctx.stroke();
        var px = lx0 + r + (lx1 - lx0 - 2 * r) * s / Lr;
        var col = i === 0 ? c.graphite : c.accent;
        ctx.save(); ctx.translate(px, y); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 2;
        if (o.shape === 'block') ctx.fillRect(-r, -r, 2 * r, 2 * r);
        else {
          ctx.beginPath(); ctx.arc(0, 0, r, 0, 2 * PI);
          if (o.shape === 'hoop') { ctx.lineWidth = 2.5; ctx.stroke(); }
          else if (o.shape === 'shell') { ctx.lineWidth = 5; ctx.stroke(); }
          else { ctx.globalAlpha = o.shape === 'sphere' ? 0.75 : 0.45; ctx.fill(); ctx.globalAlpha = 1; ctx.stroke(); }
          var rot = (px - lx0 - r) / r;
          ctx.strokeStyle = c.ink; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(r * Math.cos(rot), r * Math.sin(rot)); ctx.stroke();
        }
        ctx.restore();
        lines.push('<span>' + o.name + ': <b>' + Math.sqrt(2 * Lr / a).toFixed(2) + ' s</b>, ' + Math.round(100 / (1 + o.c)) + '% of KE is translational (½Mv²)</span>');
      });
      ro.innerHTML = 'Time to go ' + Lr + ' m down the ramp, rolling without slipping, with a = g sin θ/(1 + c) (shown in slow motion):<br>' + lines.join('<br>');
    };
    m.draw();
  }

  /* ---------------- 2. rolling wheel, slip vs no slip ---------------- */
  function wheel(el) {
    var m = kit.create(el, 560, 300);
    m.canvas.setAttribute('aria-label', 'A wheel moving along the ground with velocity arrows on its rim');
    var k = 1, x = 0, phi = 0, trail = [];
    var v = 60; // px per second for the center
    var R = 46;
    var loop = kit.loop(m, function (dt) {
      x += v * dt; phi += k * v / R * dt;
      if (x > m.W + R) { x = -R; trail = []; }
      trail.push([x - R * Math.sin(phi), R - R * Math.cos(phi)]);
      if (trail.length > 900) trail.shift();
    });
    kit.slider(m, { label: 'Spin ωR compared to speed v', min: 0, max: 2, step: 0.05, value: 1, fmt: function (q) { return q.toFixed(2) + (Math.abs(q - 1) < 1e-9 ? ' (rolling)' : q === 0 ? ' (sliding)' : q > 1 ? ' (spinning out)' : ' (skidding)'); } }, function (q) { k = q; trail = []; });
    var btn = playButton(m, loop);
    var ro = kit.readout(m);
    x = 90;
    m.draw = function () {
      var c = kit.colors(), ctx = m.ctx, yb = m.H - 40;
      kit.clear(m);
      ctx.strokeStyle = c.ink; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, yb); ctx.lineTo(m.W, yb); ctx.stroke();
      if (trail.length > 1) {
        ctx.save(); ctx.strokeStyle = c.mark; ctx.lineWidth = 3; ctx.beginPath();
        trail.forEach(function (p, i) { var X = p[0], Y = yb - p[1]; i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); });
        ctx.stroke(); ctx.restore();
      }
      var cx = x, cy = yb - R;
      ctx.save(); ctx.strokeStyle = c.accent; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 2 * PI); ctx.stroke();
      ctx.lineWidth = 1.5; for (var s = 0; s < 6; s++) { var a = phi + s * PI / 3; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + R * Math.sin(a), cy - R * Math.cos(a)); ctx.stroke(); }
      ctx.restore();
      var mx = cx - R * Math.sin(phi), my = cy + R * Math.cos(phi);
      ctx.fillStyle = c.hot; ctx.beginPath(); ctx.arc(mx, my, 5, 0, 2 * PI); ctx.fill();
      // velocity arrows at top, center, bottom: v_point = v + omega x r
      var sc = 0.9, w = k; // omega R = k v
      kit.arrow(ctx, cx, cy, cx + v * sc, cy, c.ink, 2);
      kit.arrow(ctx, cx, cy - R, cx + v * (1 + w) * sc, cy - R, c.ink, 2);
      if (Math.abs(1 - w) > 0.01) kit.arrow(ctx, cx, cy + R, cx + v * (1 - w) * sc, cy + R, c.hot, 2.5);
      else { ctx.fillStyle = c.hot; ctx.beginPath(); ctx.arc(cx, cy + R, 4, 0, 2 * PI); ctx.fill(); }
      var bottom = 1 - w;
      ro.innerHTML = 'Center: <b>v</b><br>Top of rim: <b>' + (1 + w).toFixed(2) + 'v</b><br>Contact point: <b>' + bottom.toFixed(2) + 'v</b>' +
        (Math.abs(bottom) < 0.01 ? '<br>Contact point is at rest, so v = ωR and the marked point traces a cycloid. Any friction here is static, and on level ground at steady speed it is zero.' :
          '<br>Contact point slides, so v ≠ ωR and friction is kinetic. It points ' + (bottom > 0 ? 'backward' : 'forward') + ', against the sliding. (This is a snapshot: kinetic friction would change v and ω until v = ωR.)');
    };
    m.draw();
  }

  /* ---------------- 3. angular momentum: masses on a spinning rod ---------------- */
  function angmom(el) {
    var m = kit.create(el, 520, 360);
    m.canvas.setAttribute('aria-label', 'A spinning rod with two beads that slide in and out');
    var M = 2, Lrod = 1, mb = 1, r = 0.45, L = null, ang = 0;
    function I() { return M * Lrod * Lrod / 12 + 2 * mb * r * r; }
    L = I() * 3; // start at 3 rad/s
    var loop = kit.loop(m, function (dt) { ang += (L / I()) * dt * 0.5; });
    kit.slider(m, { label: 'Bead distance r from axis (m)', min: 0.05, max: 0.5, step: 0.01, value: r, fmt: function (x) { return x.toFixed(2); } }, function (x) { r = x; });
    kit.slider(m, { label: 'Bead mass m (kg)', min: 0.2, max: 3, step: 0.1, value: mb, fmt: function (x) { return x.toFixed(1); } }, function (x) { mb = x; L = I() * 3; });
    kit.button(m, 'Reset to ω = 3 rad/s', function () { L = I() * 3; m.draw(); });
    playButton(m, loop);
    var ro = kit.readout(m);
    var K0 = null;
    m.draw = function () {
      var c = kit.colors(), ctx = m.ctx, cx = m.W / 2, cy = m.H / 2, sc = 300;
      kit.clear(m);
      ctx.save(); ctx.strokeStyle = c.grid; ctx.setLineDash([3, 4]); ctx.beginPath(); ctx.arc(cx, cy, r * sc, 0, 2 * PI); ctx.stroke(); ctx.restore();
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang);
      ctx.strokeStyle = c.ink; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-Lrod / 2 * sc, 0); ctx.lineTo(Lrod / 2 * sc, 0); ctx.stroke();
      var br = 7 + 5 * Math.sqrt(mb);
      ctx.fillStyle = c.accent; [-1, 1].forEach(function (s) { ctx.beginPath(); ctx.arc(s * r * sc, 0, br, 0, 2 * PI); ctx.fill(); });
      ctx.restore();
      ctx.fillStyle = c.hot; ctx.beginPath(); ctx.arc(cx, cy, 5, 0, 2 * PI); ctx.fill();
      var w = L / I(), K = 0.5 * I() * w * w;
      ro.innerHTML = 'I = Mℓ²/12 + 2mr² (rod: M = 2 kg, ℓ = 1 m) = <b>' + f3(I(), 3) + '</b> kg·m²' +
        '<br>L = Iω = <b>' + f3(L, 3) + '</b> kg·m²/s (fixed: no outside torque)' +
        '<br>ω = L/I = <b>' + f3(w, 2) + '</b> rad/s' +
        '<br>K = L²/2I = <b>' + f3(K, 3) + '</b> J' +
        '<br>Pull the beads in: I drops, ω and K rise. The extra energy comes from the work done pulling them in.';
    };
    m.draw();
  }

  /* ---------------- 4. torque wrench ---------------- */
  function torque(el) {
    var m = kit.create(el, 520, 320);
    m.canvas.setAttribute('aria-label', 'A wrench with a force applied at an angle');
    var r = 0.3, F = 50, phi = 90;
    kit.slider(m, { label: 'Distance r from the bolt (m)', min: 0.05, max: 0.4, step: 0.01, value: r, fmt: function (x) { return x.toFixed(2); } }, function (x) { r = x; });
    kit.slider(m, { label: 'Force F (N)', min: 0, max: 100, step: 1, value: F }, function (x) { F = x; });
    kit.slider(m, { label: 'Angle φ between r and F', min: 0, max: 180, step: 1, value: phi, fmt: function (x) { return x + '°'; } }, function (x) { phi = x; });
    var ro = kit.readout(m);
    m.draw = function () {
      var c = kit.colors(), ctx = m.ctx, bx = 90, by = m.H / 2 + 30, sc = 1000;
      kit.clear(m);
      ctx.save(); ctx.fillStyle = c.rule; ctx.fillRect(bx + 10, by - 10, 0.4 * sc, 20); ctx.restore();
      ctx.save(); ctx.fillStyle = c.ink; ctx.beginPath();
      for (var i = 0; i < 6; i++) { var a = i * PI / 3; ctx.lineTo(bx + 18 * Math.cos(a), by + 18 * Math.sin(a)); } ctx.closePath(); ctx.fill(); ctx.restore();
      var px = bx + r * sc * 1, py = by;
      ctx.fillStyle = c.hot; ctx.beginPath(); ctx.arc(px, py, 5, 0, 2 * PI); ctx.fill();
      var fa = -phi * PI / 180, fl = F * 1.4 * Math.min(1, 380 / (r * sc + 140));
      kit.arrow(ctx, px, py, px + fl * Math.cos(fa), py + fl * Math.sin(fa), c.accent, 3);
      // lever arm
      var arm = r * Math.sin(phi * PI / 180);
      ctx.save(); ctx.setLineDash([4, 4]); ctx.strokeStyle = c.graphite;
      ctx.beginPath(); ctx.moveTo(px - 200 * Math.cos(fa), py - 200 * Math.sin(fa)); ctx.lineTo(px + 200 * Math.cos(fa), py + 200 * Math.sin(fa)); ctx.stroke();
      var nx = Math.sin(fa), ny = -Math.cos(fa);
      var d = (px - bx) * nx + (py - by) * ny;
      ctx.setLineDash([]); ctx.strokeStyle = c.hot; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + d * nx, by + d * ny); ctx.stroke();
      ctx.restore();
      var tau = r * F * Math.sin(phi * PI / 180);
      ro.innerHTML = 'τ = rF sin φ = <b>' + f3(tau, 2) + '</b> N·m' +
        '<br>Lever arm r sin φ = <b>' + f3(Math.abs(arm), 3) + '</b> m (orange line)' +
        '<br>' + (phi === 0 || phi === 180 ? 'A force along the handle (push or pull) gives no torque at all.' : phi === 90 ? 'Perpendicular push: the most torque for this force.' : 'Only the part of F perpendicular to the handle turns the bolt.') +
        '<br>Direction: ' + (tau > 0.001 ? 'counterclockwise' : tau < -0.001 ? 'clockwise' : 'none');
    };
    m.draw();
  }

  /* ---------------- 5. Atwood machine with a massive pulley ---------------- */
  function atwood(el) {
    var m = kit.create(el, 420, 380);
    m.canvas.setAttribute('aria-label', 'Two hanging masses over a pulley that has mass');
    var m1 = 2, m2 = 3, Mp = 2, y = 0;
    function acc() { return (m2 - m1) * G / (m1 + m2 + Mp / 2); }
    var vel = 0, loop;
    function reset() { y = 0; loop.stop(); btn.done(); m.draw(); }
    loop = kit.loop(m, function (dt) {
      vel += acc() * dt * 0.25; y += vel * dt * 60;
      if (Math.abs(y) > 90) { y = Math.sign(y) * 90; vel = 0; btn.done(); return false; }
    });
    kit.slider(m, { label: 'Left mass m₁ (kg)', min: 0.5, max: 5, step: 0.1, value: m1, fmt: function (x) { return x.toFixed(1); } }, function (x) { m1 = x; vel = 0; y = 0; });
    kit.slider(m, { label: 'Right mass m₂ (kg)', min: 0.5, max: 5, step: 0.1, value: m2, fmt: function (x) { return x.toFixed(1); } }, function (x) { m2 = x; vel = 0; y = 0; });
    kit.slider(m, { label: 'Pulley mass M, a disk (kg)', min: 0, max: 10, step: 0.5, value: Mp, fmt: function (x) { return x.toFixed(1); } }, function (x) { Mp = x; vel = 0; y = 0; });
    var btn = playButton(m, loop, function () { if (Math.abs(y) >= 90) { y = 0; vel = 0; } });
    kit.button(m, 'Reset', function () { vel = 0; reset(); });
    var ro = kit.readout(m);
    m.draw = function () {
      var c = kit.colors(), ctx = m.ctx, cx = m.W / 2, cy = 70, R = 22 + 3 * Mp;
      kit.clear(m);
      ctx.strokeStyle = c.ink; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx - 60, 20); ctx.lineTo(cx + 60, 20); ctx.moveTo(cx, 20); ctx.lineTo(cx, cy); ctx.stroke();
      ctx.save(); ctx.fillStyle = c.rule; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 2 * PI); ctx.fill(); ctx.strokeStyle = c.ink; ctx.stroke();
      var rot = y / R; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + R * Math.cos(rot), cy + R * Math.sin(rot)); ctx.stroke(); ctx.restore();
      var yL = 215 - y, yR = 215 + y;
      ctx.strokeStyle = c.graphite; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(cx - R, cy); ctx.lineTo(cx - R, yL); ctx.moveTo(cx + R, cy); ctx.lineTo(cx + R, yR); ctx.stroke();
      function box(x, yy, mass) {
        var s = 18 + 6 * Math.sqrt(mass);
        ctx.fillStyle = c.accent; ctx.fillRect(x - s / 2, yy, s, s);
        ctx.fillStyle = c.paper; ctx.font = '12px "Atkinson Hyperlegible", sans-serif'; ctx.textAlign = 'center'; ctx.fillText(mass.toFixed(1), x, yy + s / 2 + 4); ctx.textAlign = 'left';
      }
      box(cx - R, yL, m1); box(cx + R, yR, m2);
      var a = acc(), T1 = m1 * (G + a), T2 = m2 * (G - a);
      ro.innerHTML = 'a = (m₂ − m₁)g / (m₁ + m₂ + M/2) = <b>' + f3(a, 2) + '</b> m/s² (positive = m₂ goes down)' +
        '<br>T₁ = m₁(g + a) = <b>' + f3(T1, 1) + '</b> N' +
        '<br>T₂ = m₂(g − a) = <b>' + f3(T2, 1) + '</b> N' +
        '<br>' + (Mp > 0 && Math.abs(a) > 1e-9 ? 'The tensions differ because the net torque (T₂ − T₁)R = Iα spins the pulley up: T₂ − T₁ = Ma/2.' : Mp > 0 ? 'No acceleration, so no net torque is needed: T₁ = T₂.' : 'Massless pulley: the tensions are equal.');
    };
    m.draw();
  }

  /* ---------------- 6. spool pulled at an angle ---------------- */
  function spool(el) {
    var m = kit.create(el, 520, 320);
    m.canvas.setAttribute('aria-label', 'A spool on the floor pulled by a string at an angle');
    var ratio = 0.5, phi = 30, cfac = 0.5;
    kit.slider(m, { label: 'Hub radius r / outer radius R', min: 0.2, max: 0.9, step: 0.01, value: ratio, fmt: function (x) { return x.toFixed(2); } }, function (x) { ratio = x; });
    kit.slider(m, { label: 'Pull angle φ above horizontal', min: 0, max: 89, step: 1, value: phi, fmt: function (x) { return x + '°'; } }, function (x) { phi = x; });
    kit.select(m, 'Spool shape (I = cMR²)', ['Disk, c = ½', 'Hoop-like, c = 1', 'Heavy hub, light flanges, c = ¼'], function (i) { cfac = [0.5, 1, 0.25][i]; });
    var ro = kit.readout(m);
    m.draw = function () {
      var c = kit.colors(), ctx = m.ctx, yb = m.H - 40, R = 80, r = ratio * R, cx = m.W / 2 - 40, cy = yb - R;
      kit.clear(m);
      ctx.strokeStyle = c.ink; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, yb); ctx.lineTo(m.W, yb); ctx.stroke();
      ctx.save(); ctx.fillStyle = c.rule; ctx.globalAlpha = 0.5; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 2 * PI); ctx.fill(); ctx.globalAlpha = 1;
      ctx.strokeStyle = c.ink; ctx.stroke(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, 2 * PI); ctx.stroke(); ctx.restore();
      var ph = phi * PI / 180;
      // string leaves the bottom of the hub, tangent to the hub, in direction (cos ph, -sin ph) in screen coords
      var sx = cx + r * Math.sin(ph), sy = cy + r * Math.cos(ph);
      kit.arrow(ctx, sx, sy, sx + 170 * Math.cos(ph), sy - 170 * Math.sin(ph), c.accent, 2.5);
      // line of action through the contact point check
      var crit = Math.acos(ratio) * 180 / PI;
      var a = (Math.cos(ph) - ratio) / (1 + cfac); // in units of T/M
      var f = Math.cos(ph) - a; // friction (positive = backward) in units of T
      var dir = Math.abs(a) < 0.005 ? 'stays put (balanced)' : a > 0 ? 'rolls toward you' : 'rolls away from you';
      if (Math.abs(a) > 0.005) kit.arrow(ctx, cx, cy, cx + Math.sign(a) * 70, cy, c.hot, 3);
      ctx.save(); ctx.setLineDash([4, 4]); ctx.strokeStyle = c.graphite; ctx.beginPath();
      ctx.moveTo(sx - 400 * Math.cos(ph), sy + 400 * Math.sin(ph)); ctx.lineTo(sx + 400 * Math.cos(ph), sy - 400 * Math.sin(ph)); ctx.stroke(); ctx.restore();
      ctx.fillStyle = c.ink; ctx.beginPath(); ctx.arc(cx, yb, 4, 0, 2 * PI); ctx.fill();
      ro.innerHTML = 'The spool <b>' + dir + '</b>.' +
        '<br>a = T(cos φ − r/R) / (M(1 + c)) = <b>' + f3(a, 3) + ' T/M</b>' +
        '<br>Friction f = <b>' + f3(Math.abs(f), 3) + ' T</b>, pointing ' + (f >= 0 ? 'backward' : 'forward') +
        '<br>Critical angle: cos φ = r/R, so φ = <b>' + crit.toFixed(1) + '°</b>. Below it the spool comes to you; above it, it rolls away. At the critical angle the string\'s line (dashed) passes through the contact point, so there is no torque about it.';
    };
    m.draw();
  }

  STUDY.models = STUDY.models || {};
  STUDY.models.physics = [
    { title: 'Rolling race', intro: 'Everything with the same \\(c\\) in \\(I=cMR^2\\) ties, whatever its mass or radius. Energy gives \\(v=\\sqrt{2gh/(1+c)}\\): the more of the energy that goes into spinning, the slower the object moves.', mount: race },
    { title: 'Rolling, skidding and spinning out', intro: 'Every point on the wheel moves at \\(\\vec v_{cm}+\\vec\\omega\\times\\vec r\\). Only when \\(v=\\omega R\\) is the contact point at rest. Drag the slider away from 1 to see the bottom slide.', mount: wheel },
    { title: 'Conservation of angular momentum', intro: 'No outside torque acts, so \\(L=I\\omega\\) stays fixed. Slide the beads and watch \\(\\omega\\) and \\(K\\) change while \\(L\\) does not.', mount: angmom },
    { title: 'Torque on a wrench', intro: '\\(\\tau=rF\\sin\\phi\\), which is force times the lever arm: the perpendicular distance from the axis to the line of the force.', mount: torque },
    { title: 'Atwood machine with a heavy pulley', intro: 'A disk pulley (\\(I=\\tfrac12MR^2\\)) adds \\(M/2\\) to the mass in the denominator: \\(a=\\dfrac{(m_2-m_1)g}{m_1+m_2+M/2}\\). The rope doesn\'t slip and the axle has no friction, so the pulley has to be spun up and the two tensions are no longer equal: \\((T_2-T_1)R=I\\alpha\\).', mount: atwood },
    { title: 'Which way does the spool roll?', intro: 'The spool rolls without slipping. Take torques about the contact point with the floor. The string\'s pull has lever arm \\(R\\cos\\phi-r\\), which flips sign at \\(\\cos\\phi=r/R\\).', mount: spool }
  ];
})();
