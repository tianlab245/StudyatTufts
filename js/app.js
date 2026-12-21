/* Finals pad: hash router and renderers. Plain JS, no build step. */
(function () {
  'use strict';
  var S = window.STUDY || {};
  var main = document.getElementById('main');
  var SUBJECTS = ['physics', 'math'];
  var DONE_KEY = 'fp-done';

  /* ---------- helpers ---------- */
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function subj(id) { return S[id]; }
  function topicOf(s, tid) { return s.topics.filter(function (t) { return t.id === tid; })[0]; }
  function subOf(t, sid) { return t.subs.filter(function (x) { return x.id === sid; })[0]; }
  function countProblems(t) { return t.subs.reduce(function (n, x) { return n + x.problems.length; }, 0); }

  function loadDone() {
    try { return JSON.parse(localStorage.getItem(DONE_KEY)) || {}; } catch (e) { return {}; }
  }
  function saveDone(d) { try { localStorage.setItem(DONE_KEY, JSON.stringify(d)); } catch (e) {} }
  var done = loadDone();
  function doneCount(prefix, total) {
    var n = 0;
    for (var k in done) if (done[k] && k.indexOf(prefix) === 0) n++;
    return Math.min(n, total);
  }
  /* progress: only problems from the course files count, not generated practice */
  function courseStats(id, topics) {
    var tot = 0, dn = 0;
    topics.forEach(function (t) {
      t.subs.forEach(function (x) {
        x.problems.forEach(function (p, i) {
          if (p.gen) return;
          tot++;
          if (done[id + '/' + t.id + '/' + x.id + '/' + i]) dn++;
        });
      });
    });
    return { done: dn, total: tot, pct: tot ? Math.round(100 * dn / tot) : 0 };
  }
  function barHTML(st, label, big) {
    return '<div class="prog' + (big ? ' prog-big' : '') + '">' +
      '<div class="prog-track" role="progressbar" aria-label="' + esc(label) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + st.pct + '">' +
      '<div class="prog-fill" style="width:' + st.pct + '%"></div></div>' +
      '<p class="prog-num"><strong>' + st.pct + '%</strong> ' + st.done + ' of ' + st.total + (big ? ' questions from your course files done' : ' done') + '</p></div>';
  }

  /* formula lookup: a ref is 'group' or 'group/item' */
  function slug(t) {
    return String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  }
  function gid(g) { return g.id || slug(g.title); }
  function iid(it) { return it.id || slug(it.name); }
  function formulaRefs(id, refs) {
    var F = (S.formulas || {})[id], out = [];
    if (!F || !refs) return out;
    refs.forEach(function (r) {
      var bits = r.split('/');
      var g = F.groups.filter(function (x) { return gid(x) === bits[0]; })[0];
      if (!g) return;
      var items = bits[1] ? g.items.filter(function (it) { return iid(it) === bits[1]; }) : g.items;
      items.forEach(function (it) {
        if (!out.some(function (o) { return o.it === it; })) out.push({ g: g, it: it });
      });
    });
    return out;
  }
  function formulaHref(id, o) { return '#/' + id + '/concepts/' + gid(o.g) + '/' + iid(o.it); }

  var LETTERS = 'ABCDEFGHIJKL';
  function eqLines(f) {
    return String(f).replace(/\\quad\\text\{or\}\\quad/g, '\\qquad\\text{or }').split(/\s*[,;]?\s*\\qquad\s*|\s*[;,]\s*\\quad\s*|,\\ \\ /).filter(function (x) { return x.trim(); })
      .map(function (x) { return '<div class="eq-line">\\[' + x + '\\]</div>'; }).join('');
  }
  function plainKey(t) {
    return String(t).replace(/<[^>]+>/g, '').replace(/\\(text|mathrm)\{([^}]*)\}/g, '$2')
      .replace(/\\[,;!: ]|\\q?quad/g, '').replace(/[\s$\\(){}\[\].,;:'"\u2019`]/g, '').toLowerCase().replace(/^about/, '');
  }
  function mcCorrect(p) {
    if (typeof p.correct === 'number') return p.correct;
    var a = plainKey(p.ans), hit = -1, n = 0;
    p.choices.forEach(function (c, j) { if (plainKey(c) === a) { hit = j; n++; } });
    return n === 1 ? hit : -1;
  }
  var ANCHOR = /^(not enough|none of|all of|it depends|can't|can be any)/i;
  function mcOrder(p, key) {
    var idx = p.choices.map(function (_, j) { return j; });
    if (!p.gen || p.keepOrder) return idx;
    var free = [], fixed = [];
    idx.forEach(function (j) { (ANCHOR.test(p.choices[j].replace(/<[^>]+>/g, '').trim()) ? fixed : free).push(j); });
    var h = 2166136261;
    for (var i = 0; i < key.length; i++) { h ^= key.charCodeAt(i); h = Math.imul(h, 16777619); }
    function rnd() { h = (h + 0x6D2B79F5) | 0; var t = Math.imul(h ^ (h >>> 15), 1 | h); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
    for (var k = free.length - 1; k > 0; k--) { var r = Math.floor(rnd() * (k + 1)), tmp = free[k]; free[k] = free[r]; free[r] = tmp; }
    return free.concat(fixed);
  }

  function subjectTotal(s) { return s.topics.reduce(function (n, t) { return n + countProblems(t); }, 0); }

  function renderMath(el) {
    if (window.renderMathInElement) {
      window.renderMathInElement(el, {
        delimiters: [
          { left: '\\[', right: '\\]', display: true },
          { left: '\\(', right: '\\)', display: false }
        ],
        throwOnError: false
      });
    }
  }

  function setSubject(id) {
    if (id) document.body.setAttribute('data-subject', id);
    else document.body.removeAttribute('data-subject');
  }

  function setNav(key) {
    var links = document.querySelectorAll('.mainnav a');
    for (var i = 0; i < links.length; i++) {
      if (links[i].getAttribute('data-nav') === key) links[i].setAttribute('aria-current', 'page');
      else links[i].removeAttribute('aria-current');
    }
  }

  function crumbs(parts) {
    var out = [];
    parts.forEach(function (p, i) {
      if (i) out.push('<span aria-hidden="true">/</span>');
      out.push(p[1] ? '<a href="' + p[1] + '">' + esc(p[0]) + '</a>' : '<span>' + esc(p[0]) + '</span>');
    });
    return '<nav class="crumbs" aria-label="Breadcrumb">' + out.join('') + '</nav>';
  }

  /* ---------- countdown ---------- */
  var timer = null;
  function pad(n) { return n < 10 ? '0' + n : String(n); }
  function examWhen(iso) {
    var d = new Date(iso);
    var day = d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', timeZone: 'America/New_York' });
    var time = d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', timeZone: 'America/New_York' });
    return day + ', ' + time + ' Eastern';
  }
  function countHTML(ms) {
    if (ms <= 0) return '<p class="count-done">Exam time. Good luck.</p>';
    var s = Math.floor(ms / 1000);
    var d = Math.floor(s / 86400); s -= d * 86400;
    var h = Math.floor(s / 3600); s -= h * 3600;
    var m = Math.floor(s / 60); s -= m * 60;
    function u(n, lab) { return '<div class="count-unit"><span class="count-num">' + n + '</span><span class="count-lab">' + lab + '</span></div>'; }
    return u(d, d === 1 ? 'day' : 'days') + u(pad(h), 'hours') + u(pad(m), 'minutes') + u(pad(s), 'seconds');
  }
  function tick() {
    var els = document.querySelectorAll('[data-count]');
    if (!els.length) { clearInterval(timer); timer = null; return; }
    var now = Date.now();
    for (var i = 0; i < els.length; i++) {
      var html = countHTML(new Date(els[i].getAttribute('data-count')).getTime() - now);
      if (els[i].innerHTML !== html) els[i].innerHTML = html;
    }
  }

  function rulerHTML() {
    var DAY = 86400000;
    var now = new Date();
    var start = new Date(now.toLocaleDateString('en-CA', { timeZone: 'America/New_York' }) + 'T00:00:00-05:00');
    var exams = SUBJECTS.map(function (id) { return { id: id, t: new Date(S[id].exam) }; });
    var last = Math.max.apply(null, exams.map(function (e) { return e.t.getTime(); }));
    var end = new Date(last + DAY);
    if (end <= now) return '';
    var span = end - start;
    var pct = function (t) { return ((t - start) / span * 100).toFixed(2) + '%'; };
    var html = '<div class="ruler" aria-hidden="true"><div class="ruler-title">Days to go, one tick per day</div><div class="ruler-track">';
    for (var t = start.getTime(), i = 0; t <= end.getTime(); t += DAY, i++) {
      var d = new Date(t);
      var lab = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'America/New_York' });
      var major = i === 0 || d.getUTCDay() === 1;
      html += '<span class="tick' + (major ? ' major' : '') + '" style="left:' + pct(t) + '"></span>';
      if (span / DAY <= 12 || major) html += '<span class="tick-lab" style="left:' + pct(t) + '">' + lab + '</span>';
    }
    html += '<span class="pin now" style="left:' + pct(now) + '">Now</span>';
    exams.forEach(function (e) {
      html += '<span class="pin ' + (e.id === 'math' ? 'math' : 'phys') + '" style="left:' + pct(e.t) + '">' + esc(S[e.id].name) + '</span>';
    });
    html += '</div><div class="ruler-foot"></div></div>';
    return html;
  }

  /* ---------- pages ---------- */
  function home() {
    setSubject(null); setNav('');
    document.title = 'Finals pad: Physics and Calc 2';
    var exams = SUBJECTS.map(function (id) {
      var s = S[id], total = subjectTotal(s), dn = doneCount(id + '/', total);
      return '<section class="exam ' + (id === 'math' ? 'math-c' : 'phys-c') + '" aria-labelledby="ex-' + id + '">' +
        '<h2 class="exam-name" id="ex-' + id + '"><a href="#/' + id + '">' + esc(s.examLabel) + '</a></h2>' +
        '<p class="exam-when">' + esc(examWhen(s.exam)) + '</p>' +
        '<div class="count" data-count="' + esc(s.exam) + '" role="timer" aria-live="off">' + countHTML(new Date(s.exam) - Date.now()) + '</div>' +
        '<p class="exam-progress">' + dn + ' of ' + total + ' problems marked done</p></section>';
    }).join('');
    var links = SUBJECTS.map(function (id) {
      var s = S[id];
      var n = subjectTotal(s);
      var desc = id === 'physics'
        ? 'Rotation, torque, rolling, angular momentum, work and energy, plus forces. ' + n + ' problems.'
        : 'Integration through power series, with polar and parametric. ' + n + ' problems.';
      return '<a class="subject-link ' + (id === 'math' ? 'math-c' : 'phys-c') + '" href="#/' + id + '"><h2>' + esc(s.name) + '</h2><p>' + esc(desc) + '</p></a>';
    }).join('');
    main.innerHTML =
      '<div class="home-head"><h1>Two exams left.</h1>' +
      '<p class="lede">Practice problems from the course, new ones in the same style, worked solutions, and a formula sheet for each. Pick a subject and start where you feel weakest.</p></div>' +
      '<div class="exams">' + exams + '</div>' + rulerHTML() +
      '<div class="subject-links">' + links + '</div>';
    if (!timer) timer = setInterval(tick, 1000);
  }

  function subjectPage(id) {
    var s = subj(id);
    setSubject(id); setNav(id);
    document.title = s.name + ' | Finals pad';
    var toc = s.topics.map(function (t) {
      var subs = t.subs.map(function (x) {
        var dn = doneCount(id + '/' + t.id + '/' + x.id + '/', x.problems.length);
        return '<li><a href="#/' + id + '/' + t.id + '/' + x.id + '">' + esc(x.name) + '</a><span class="cnt">' + dn + '/' + x.problems.length + '</span></li>';
      }).join('');
      return '<li><h3><a href="#/' + id + '/' + t.id + '">' + esc(t.name) + '</a></h3>' +
        barHTML(courseStats(id, [t]), t.name + ' progress') +
        '<p class="blurb">' + esc(t.blurb || '') + '</p><ul class="subs">' + subs + '</ul></li>';
    }).join('');
    main.innerHTML = crumbs([['Home', '#/'], [s.name]]) +
      '<div class="subject-head"><h1>' + esc(s.name) + '</h1><p class="muted ui">' + esc(examWhen(s.exam)) + '</p></div>' +
      '<section class="overall" aria-label="Overall progress">' + barHTML(courseStats(id, s.topics), s.name + ' overall progress', true) +
      '<p class="prog-how">Tick Done on a question, or get a multiple choice one right, and it counts here. New practice questions don\'t count. Progress is saved in this browser only.</p></section>' +
      '<p class="lede">' + s.intro + '</p>' +
      '<a class="concepts-link" href="#/' + id + '/concepts">Key concepts, models and formula sheet</a>' +
      (id === 'physics' && S.physicsFinal ? ' <a class="concepts-link" href="#/physics/final/1">Final exam multiple choice, 8 versions</a>' : '') +
      (id === 'math' && S.mathExams ? ' <a class="concepts-link" href="#/math/exams">Practice finals, ' + S.mathExams.length + ' full exams</a>' : '') +
      '<ol class="toc">' + toc + '</ol>' +
      '<div class="note-box" style="margin-top:2rem">' + s.notOnExam + '</div>';
  }

  function problemHTML(p, key, n, sid, x) {
    var isDone = !!done[key];
    var src = p.gen
      ? '<span class="p-src gen">New practice' + (p.like ? ', like ' + esc(p.like) : '') + '</span>'
      : '<span class="p-src">' + esc(p.src || 'From the course') + '</span>';
    var note = p.note ? '<p class="p-note">' + p.note + '</p>' : '';
    var figs = (p.fig || []).map(function (f) {
      return '<figure class="p-fig"><img src="' + esc(f.src) + '" alt="' + esc(f.alt || '') + '" loading="lazy">' +
        (f.cap ? '<figcaption>' + f.cap + '</figcaption>' : '') + '</figure>';
    }).join('');
    var by = p.gen ? 'Worked solution' : (p.solBy === 'mine' ? 'Worked solution (written for this site, no official one given)' : 'Worked solution');
    var id = 'p-' + key.replace(/[^a-z0-9]/gi, '-');
    var choices = '';
    if (p.choices) {
      var ci = mcCorrect(p);
      var ord = ci >= 0 ? mcOrder(p, key) : p.choices.map(function (_, j) { return j; });
      choices = ci >= 0
        ? '<ol class="choices mc" data-correct="' + ord.indexOf(ci) + '" aria-label="Pick an answer">' + ord.map(function (j, pos) {
            return '<li><button type="button" class="ch" data-pos="' + pos + '"><span class="ch-l" aria-hidden="true">' + LETTERS[pos] + '</span><span class="ch-t">' + p.choices[j] + '</span></button></li>';
          }).join('') + '</ol><div class="mc-fb" id="' + id + '-c" role="status" aria-live="polite" hidden></div>'
        : '<ol class="choices">' + p.choices.map(function (c) { return '<li>' + c + '</li>'; }).join('') + '</ol>';
    }
    var fs = formulaRefs(sid, p.formulas || (x && x.formulas));
    var fpanel = fs.length ? '<div class="p-forms" id="' + id + '-f" hidden>' +
      '<p class="p-forms-head">Formulas for this problem. Tap a name to see it on the key concepts page.</p>' +
      fs.map(function (o) {
        return '<div class="pf"><div class="pf-l"><a class="pf-name" data-from="' + id + '" href="' + formulaHref(sid, o) + '">' + esc(o.it.name) + '</a>' +
          '<div class="pf-eq">' + eqLines(o.it.f) + '</div></div>' +
          '<div class="pf-what">' + (o.it.what ? '<p>' + o.it.what + '</p>' : '') + (o.it.when ? '<p class="pf-when"><span class="when-l">Works when</span>' + o.it.when + '</p>' : '') + '</div></div>';
      }).join('') + '</div>' : '';
    var fbtn = fs.length ? '<button class="btn btn-quiet" type="button" aria-expanded="false" aria-controls="' + id + '-f" data-toggle="' + id + '-f">Show formulas</button>' : '';
    var used = fs.length ? '<p class="p-used">Formulas used: ' + fs.map(function (o) {
      return '<a data-from="' + id + '" href="' + formulaHref(sid, o) + '">' + esc(o.it.name) + '</a>';
    }).join(', ') + '</p>' : '';
    return '<article class="problem' + (isDone ? ' done' : '') + '" id="' + id + '" aria-label="Problem ' + n + '">' +
      '<div class="p-meta">' + src +
      '<label class="p-done"><input type="checkbox" data-done="' + esc(key) + '"' + (isDone ? ' checked' : '') + '> Done</label></div>' +
      note + '<div class="p-q">' + p.q + figs + choices + '</div>' +
      '<div class="p-actions">' +
      '<button class="btn" type="button" aria-expanded="false" aria-controls="' + id + '-a" data-toggle="' + id + '-a">Show answer</button>' +
      '<button class="btn" type="button" aria-expanded="false" aria-controls="' + id + '-s" data-toggle="' + id + '-s">Show solution</button>' + fbtn + '</div>' +
      fpanel +
      '<div class="p-ans" id="' + id + '-a" hidden><strong>Answer</strong>' + p.ans + '</div>' +
      '<div class="p-sol" id="' + id + '-s" hidden><div class="by">' + by + '</div>' + p.sol + used + '</div>' +
      '</article>';
  }

  function subPage(id, tid, sid) {
    var s = subj(id), t = topicOf(s, tid);
    if (!t) return notFound();
    var x = subOf(t, sid);
    if (!x) return notFound();
    setSubject(id); setNav(id);
    document.title = x.name + ' | ' + s.name + ' | Finals pad';
    var course = x.problems.filter(function (p) { return !p.gen; });
    var fresh = x.problems.filter(function (p) { return p.gen; });
    var base = id + '/' + tid + '/' + sid + '/';
    var idx = 0, n = 0;
    function block(list) {
      return list.map(function (p) {
        var i = x.problems.indexOf(p);
        n++;
        return problemHTML(p, base + i, n, id, x);
      }).join('');
    }
    var nav = '<ul class="sub-nav">' + t.subs.map(function (y) {
      return '<li><a href="#/' + id + '/' + tid + '/' + y.id + '"' + (y.id === sid ? ' aria-current="page"' : '') + '>' + esc(y.name) + '</a></li>';
    }).join('') + '</ul>';
    // pager across all subtopics in the subject
    var flat = [];
    s.topics.forEach(function (tt) { tt.subs.forEach(function (yy) { flat.push([tt, yy]); }); });
    for (var i = 0; i < flat.length; i++) if (flat[i][0] === t && flat[i][1] === x) idx = i;
    var prev = flat[idx - 1], next = flat[idx + 1];
    var pager = '<nav class="pager" aria-label="Next and previous">' +
      (prev ? '<a href="#/' + id + '/' + prev[0].id + '/' + prev[1].id + '">Previous: ' + esc(prev[1].name) + '</a>' : '<span></span>') +
      (next ? '<a href="#/' + id + '/' + next[0].id + '/' + next[1].id + '">Next: ' + esc(next[1].name) + '</a>' : '<a href="#/' + id + '/concepts">Next: formula sheet</a>') +
      '</nav>';
    main.innerHTML = crumbs([['Home', '#/'], [s.name, '#/' + id], [t.name, '#/' + id + '/' + tid], [x.name]]) +
      '<h1>' + esc(x.name) + '</h1>' + nav +
      (course.length ? '<h2 class="set-title">From your course</h2><p class="set-note">Problems from the exams, practice problems and problem sets, labeled with where each one came from.</p>' + block(course) : '') +
      (fresh.length ? '<h2 class="set-title">New practice</h2><p class="set-note">Written in the same style as the course problems, with every answer checked.</p>' + block(fresh) : '') +
      pager;
  }

  function finalPage(vid) {
    var F = S.physicsFinal;
    if (!F || !F.versions.length) return notFound();
    var v = F.versions.filter(function (x) { return x.id === vid; })[0];
    if (!v) return notFound();
    setSubject('physics'); setNav('final');
    document.title = 'Final multiple choice, ' + v.name + ' | Physics | Finals pad';
    var nav = '<ul class="sub-nav">' + F.versions.map(function (y) {
      return '<li><a href="#/physics/final/' + y.id + '"' + (y.id === v.id ? ' aria-current="page"' : '') + '>' + esc(y.name) + '</a></li>';
    }).join('') + '</ul>';
    var n = 0;
    var probs = v.problems.map(function (p, i) { n++; return problemHTML(p, 'final/physics/v' + v.id + '/' + i, n, 'physics', null); }).join('');
    var idx = F.versions.indexOf(v), next = F.versions[idx + 1], prev = F.versions[idx - 1];
    var pager = '<nav class="pager" aria-label="Next and previous">' +
      (prev ? '<a href="#/physics/final/' + prev.id + '">Previous: ' + esc(prev.name) + '</a>' : '<span></span>') +
      (next ? '<a href="#/physics/final/' + next.id + '">Next: ' + esc(next.name) + '</a>' : '<a href="#/physics">Back to Physics</a>') + '</nav>';
    main.innerHTML = crumbs([['Home', '#/'], [S.physics.name, '#/physics'], ['Final multiple choice']]) +
      '<h1>Final exam multiple choice</h1>' +
      '<p class="lede">Eight practice versions in the format of Exam 3 and Practice exam 3: eight questions each, mixing earlier units with rotation. Versions 6 to 8 are harder, closer to the MV² Exam 2 level, with more center of mass. All are new questions, so they don\'t count toward your progress bars.</p>' +
      nav +
      '<div class="exam-head"><h2 class="set-title">' + esc(v.name) + ': multiple choice questions (5 each, 40 total)</h2>' +
      '<p class="set-note">Just the answer counts for these; no partial credit. Use \\(g = 9.81\\) m/s<sup>2</sup> where you need a number.</p></div>' +
      probs + pager;
  }

  /* ---------- Calc 2 practice exams ---------- */
  var examTick = null;
  function examEndKey(id) { return 'fp-exam-end-' + id; }
  function fmtLeft(ms) {
    if (ms <= 0) return '0:00:00';
    var s = Math.floor(ms / 1000), h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60;
    return h + ':' + (m < 10 ? '0' : '') + m + ':' + (x < 10 ? '0' : '') + x;
  }
  function examClock() {
    var el = document.getElementById('ex-clock');
    if (!el) { clearInterval(examTick); examTick = null; return; }
    var id = el.getAttribute('data-exam'), end = 0;
    try { end = +sessionStorage.getItem(examEndKey(id)) || 0; } catch (e) {}
    var startBtn = document.getElementById('ex-start'), stopBtn = document.getElementById('ex-stop');
    if (!end) { el.textContent = '2:00:00'; el.className = 'ex-clock'; startBtn.hidden = false; stopBtn.hidden = true; return; }
    var left = end - Date.now();
    startBtn.hidden = true; stopBtn.hidden = false;
    el.textContent = left > 0 ? fmtLeft(left) : 'Time is up';
    el.className = 'ex-clock' + (left <= 0 ? ' over' : left < 10 * 60000 ? ' low' : '');
  }
  function examListPage() {
    var X = S.mathExams || [];
    setSubject('math'); setNav('exams');
    document.title = 'Practice finals | Calc 2 | Finals pad';
    var cards = X.map(function (e) {
      var topics = e.qs.map(function (q) { return q.n; }).length;
      return '<li><a class="ex-card" href="#/math/exams/' + e.id + '"><span class="ex-card-t">' + esc(e.title) + '</span>' +
        '<span class="ex-card-m">' + e.total + ' points (+' + e.bonus.pts + ' bonus), 2 hours, ' + topics + ' questions</span></a></li>';
    }).join('');
    main.innerHTML = crumbs([['Home', '#/'], [S.math.name, '#/math'], ['Practice finals']]) +
      '<h1>Calc 2 practice finals</h1>' +
      '<p class="lede">Three full practice finals in the format of the Fall 2025 final: five multiple choice parts, then free response, 80 points in 2 hours. Most of each exam is on the heavy-emphasis topics from the lecturer\'s notes: improper integrals, volumes, arc length, work and mass, parametric equations and polar curves.</p>' +
      '<p class="set-note">Print it or work on paper, start the timer, and only open the answers when you are done. No calculator, one sheet of notes.</p>' +
      '<ul class="ex-cards">' + cards + '</ul>';
  }
  function examPage(eid) {
    var X = S.mathExams || [], e = X.filter(function (x) { return x.id === eid; })[0];
    if (!e) return notFound();
    setSubject('math'); setNav('exams');
    document.title = e.title + ' | Calc 2 | Finals pad';
    var pre = 'ex-' + e.id;
    function toggles(id) {
      return '<div class="p-actions">' +
        '<button class="btn" type="button" aria-expanded="false" aria-controls="' + id + '-a" data-toggle="' + id + '-a">Show answer</button>' +
        '<button class="btn" type="button" aria-expanded="false" aria-controls="' + id + '-s" data-toggle="' + id + '-s">Show solution</button></div>';
    }
    function ansBlocks(id, o) {
      return '<div class="p-ans" id="' + id + '-a" hidden><strong>Answer</strong>' + o.ans + '</div>' +
        '<div class="p-sol" id="' + id + '-s" hidden><div class="by">Worked solution</div>' + (o.solfig || '') + o.sol + '</div>';
    }
    var body = e.qs.map(function (q) {
      var head = '<p class="ex-q-head"><span class="ex-n">' + q.n + '.</span> <span class="ex-pts">(' + q.pts + ' points' + (q.ptsnote ? ', ' + esc(q.ptsnote) : '') + ')</span> ' + q.head + '</p>';
      var fig = q.fig || '';
      if (q.mc) {
        var parts = q.mc.map(function (m, i) {
          var name = pre + '-mc' + i;
          return '<fieldset class="ex-mc" id="' + name + '"><legend><span class="ex-pl">(' + 'abcde'[i] + ')</span> ' + m.q + '</legend>' +
            m.choices.map(function (c, j) {
              return '<label class="ex-bub"><input type="radio" name="' + name + '" value="' + j + '"><span>' + c + '</span></label>';
            }).join('') + '<div class="ex-why" hidden></div></fieldset>';
        }).join('');
        return '<section class="ex-q" id="' + pre + '-q' + q.n + '">' + head + parts +
          '<div class="ex-mc-bar"><button class="btn" type="button" data-exmc="' + e.id + '">Check multiple choice</button>' +
          '<button class="btn btn-quiet" type="button" data-exmc-clear="' + e.id + '">Clear answers</button>' +
          '<p class="ex-score" id="' + pre + '-score" role="status" aria-live="polite"></p></div></section>';
      }
      if (q.parts) {
        return '<section class="ex-q" id="' + pre + '-q' + q.n + '">' + head + fig + q.parts.map(function (p, i) {
          var id = pre + '-q' + q.n + '-' + i;
          return '<div class="ex-part"><p><span class="ex-pl">' + p.label + '</span>' + (p.pts ? ' <span class="ex-pts">(' + p.pts + ' points)</span>' : '') + ' ' + p.q + '</p>' + toggles(id) + ansBlocks(id, p) + '</div>';
        }).join('') + '</section>';
      }
      var id1 = pre + '-q' + q.n;
      return '<section class="ex-q" id="' + id1 + '">' + head + fig + toggles(id1 + 'x') + ansBlocks(id1 + 'x', q) + '</section>';
    }).join('');
    var b = e.bonus, bid = pre + '-bonus';
    var bonus = '<section class="ex-q ex-bonus"><p class="ex-q-head"><span class="ex-n">Bonus</span> <span class="ex-pts">(' + b.pts + ' points)</span> ' + b.q + '</p>' + toggles(bid) + ansBlocks(bid, b) + '</section>';
    var others = X.filter(function (x) { return x !== e; }).map(function (x) { return '<a href="#/math/exams/' + x.id + '">' + esc(x.title) + '</a>'; }).join(' ');
    main.innerHTML = crumbs([['Home', '#/'], [S.math.name, '#/math'], ['Practice finals', '#/math/exams'], [e.title]]) +
      '<div class="ex-bar"><span class="ex-bar-t">' + esc(e.title) + '</span><span class="ex-clock" id="ex-clock" data-exam="' + e.id + '" role="timer" aria-live="off">2:00:00</span>' +
      '<button class="btn" type="button" id="ex-start">Start 2-hour timer</button><button class="btn btn-quiet" type="button" id="ex-stop" hidden>Stop timer</button></div>' +
      '<article class="exam-paper">' +
      '<header class="ex-head"><p class="ex-course">Calculus II</p><h1>' + esc(e.title) + '</h1><p class="ex-name">Name ______________________________</p></header>' +
      '<div class="ex-instr"><p><b>Instructions:</b> No books, calculators, or help from any person or device, except one sheet of notes. Show all work for full credit, unless the question says otherwise. If you think you need a calculator, you have probably made a mistake or are simplifying more than you need to.</p>' +
      '<p>This exam is out of ' + e.total + ' points (' + (e.total + b.pts) + ' with the bonus), and you have 120 minutes.</p></div>' +
      body + bonus + '</article>' +
      '<p class="set-note">Other practice finals: ' + others + '</p>';
    document.getElementById('ex-start').addEventListener('click', function () {
      try { sessionStorage.setItem(examEndKey(e.id), String(Date.now() + e.minutes * 60000)); } catch (er) {}
      examClock(); if (!examTick) examTick = setInterval(examClock, 1000);
    });
    document.getElementById('ex-stop').addEventListener('click', function () {
      try { sessionStorage.removeItem(examEndKey(e.id)); } catch (er) {}
      examClock();
    });
    examClock(); if (!examTick) examTick = setInterval(examClock, 1000);
  }
  function examCheckMC(eid, clear) {
    var e = (S.mathExams || []).filter(function (x) { return x.id === eid; })[0];
    if (!e) return;
    var q = e.qs.filter(function (x) { return x.mc; })[0], pre = 'ex-' + e.id, got = 0, each = q.pts / q.mc.length;
    q.mc.forEach(function (m, i) {
      var fs = document.getElementById(pre + '-mc' + i), why = fs.querySelector('.ex-why');
      var picked = fs.querySelector('input:checked');
      fs.querySelectorAll('.ex-bub').forEach(function (l, j) { l.classList.remove('right', 'wrong'); if (!clear && j === m.correct) l.classList.add('right'); });
      if (clear) { fs.querySelectorAll('input').forEach(function (x) { x.checked = false; }); why.hidden = true; why.innerHTML = ''; fs.className = 'ex-mc'; return; }
      var ok = picked && +picked.value === m.correct;
      if (ok) got += each;
      if (picked && !ok) picked.parentNode.classList.add('wrong');
      fs.className = 'ex-mc ' + (ok ? 'ok' : 'no');
      why.innerHTML = '<p><b>' + (ok ? 'Correct.' : picked ? 'Not quite. The answer is ' + 'ABCDE'[m.correct] + '.' : 'No answer picked. The answer is ' + 'ABCDE'[m.correct] + '.') + '</b> ' + m.why + '</p>';
      why.hidden = false; renderMath(why);
    });
    var sc = document.getElementById(pre + '-score');
    sc.textContent = clear ? '' : 'You got ' + got + ' of ' + q.pts + ' points on the multiple choice.';
  }

  function topicPage(id, tid) {
    var s = subj(id), t = topicOf(s, tid);
    if (!t) return notFound();
    setSubject(id); setNav(id);
    document.title = t.name + ' | ' + s.name + ' | Finals pad';
    var list = t.subs.map(function (x) {
      var c = x.problems.filter(function (p) { return !p.gen; }).length;
      var g = x.problems.length - c;
      var dn = doneCount(id + '/' + tid + '/' + x.id + '/', x.problems.length);
      return '<li><h3><a href="#/' + id + '/' + tid + '/' + x.id + '">' + esc(x.name) + '</a></h3>' +
        '<p class="blurb">' + c + ' from the course, ' + g + ' new. ' + dn + ' done.</p></li>';
    }).join('');
    main.innerHTML = crumbs([['Home', '#/'], [s.name, '#/' + id], [t.name]]) +
      '<div class="subject-head"><h1>' + esc(t.name) + '</h1></div>' +
      '<p class="lede">' + esc(t.blurb || '') + '</p>' +
      '<ol class="toc">' + list + '</ol>';
  }

  function conceptsPage(id, g0, i0) {
    var s = subj(id), F = (S.formulas || {})[id] || { concepts: [], groups: [] };
    setSubject(id); setNav(id);
    document.title = 'Key concepts | ' + s.name + ' | Finals pad';
    var concepts = F.concepts.map(function (c) {
      return '<div class="concept"><h3>' + esc(c.title) + '</h3><p>' + c.body + '</p></div>';
    }).join('');
    var models = ((S.models || {})[id] || []);
    var modelsHTML = models.map(function (m, i) {
      return '<section class="model" aria-labelledby="m-' + i + '"><h3 id="m-' + i + '">' + esc(m.title) + '</h3>' +
        '<p class="model-intro">' + m.intro + '</p><div class="model-slot" data-model="' + i + '"></div></section>';
    }).join('');
    var back = null;
    try { back = JSON.parse(sessionStorage.getItem('fp-return') || 'null'); } catch (e) {}
    var groups = F.groups.map(function (g) {
      var G = gid(g);
      return '<section class="sheet-group" id="g-' + G + '" tabindex="-1"><h3>' + esc(g.title) + '</h3>' +
        g.items.map(function (it) {
        var I = iid(it), hit = (G === g0 && I === i0);
        return '<div class="formula' + (hit ? ' hit' : '') + '" id="f-' + G + '-' + I + '" tabindex="-1"><div class="fl"><div class="fname">' + esc(it.name) + '</div>' +
          '<div class="feq">' + eqLines(it.f) + '</div></div><div class="fexp">' +
          (it.what ? '<p class="fwhat">' + it.what + '</p>' : '') +
          (it.when ? '<p class="fwhen"><span class="when-l">Works when</span>' + it.when + '</p>' : '') +
          (hit && back && back.hash ? '<p class="fback"><a href="' + esc(back.hash) + '">Back to the problem</a></p>' : '') +
          '</div></div>';
      }).join('') + '</section>';
    }).join('');
    main.innerHTML = crumbs([['Home', '#/'], [s.name, '#/' + id], ['Key concepts']]) +
      '<div class="subject-head"><h1>Key concepts</h1><p class="muted ui">' + esc(s.name) + '</p></div>' +
      '<p class="ui"><a href="#sheet">Skip to the formula sheet</a></p>' +
      '<div class="concepts">' + concepts + '</div>' +
      (models.length ? '<h2>Try it</h2><p class="prose muted">Drag the sliders and watch what changes. Each model shows the same formulas as the sheet below.</p>' + modelsHTML : '') +
      '<h2 id="sheet" tabindex="-1">Formula sheet</h2><p class="prose muted">Every formula with what it means and when it works. Print this page for a one-sheet summary.</p>' +
      groups;
    var slots = main.querySelectorAll('.model-slot');
    for (var i = 0; i < slots.length; i++) {
      try { models[+slots[i].getAttribute('data-model')].mount(slots[i]); }
      catch (e) { slots[i].innerHTML = '<p class="muted">This model could not start in your browser.</p>'; if (window.console) console.error(e); }
    }
  }

  function aboutPage() {
    setSubject(null); setNav('about');
    document.title = 'About | Finals pad';
    function sources(id) {
      var set = {};
      S[id].topics.forEach(function (t) { t.subs.forEach(function (x) { x.problems.forEach(function (p) { if (!p.gen && p.src) set[p.src.split(',')[0]] = 1; }); }); });
      return Object.keys(set).sort().map(function (k) { return '<li>' + esc(k) + '</li>'; }).join('');
    }
    main.innerHTML = crumbs([['Home', '#/'], ['About']]) +
      '<div class="prose"><h1>About this pad</h1>' +
      '<p>A study site for two finals. Each subtopic has problems from the course, labeled with where they came from, followed by new problems written in the same style. Every new problem has a worked solution, and the answers were checked with a computer algebra script.</p>' +
      '<h2>How to use it</h2><p>Work each problem on paper before opening the answer. Use Show answer to check, and Show solution only if you were stuck or wrong. Tick Done when you have it; the ticks are saved in this browser only.</p>' +
      '<h2>Physics sources</h2><ul>' + sources('physics') + '</ul><p>' + S.physics.notOnExam + '</p>' +
      '<h2>Calc 2 sources</h2><ul>' + sources('math') + '</ul><p>' + S.math.notOnExam + '</p>' +
      '<h2>A few things to know</h2><ul>' +
      '<li>Some old exam scans were hard to read. Those problems carry a note saying how they were rebuilt.</li>' +
      '<li>Figures from the originals are described in words.</li>' +
      '<li>If something looks wrong, trust your notes and the lecturer over this site.</li></ul>' +
      '<p><button class="btn" type="button" id="reset-done">Clear all Done ticks</button></p></div>';
    document.getElementById('reset-done').addEventListener('click', function () {
      if (this.getAttribute('data-armed')) { done = {}; saveDone(done); this.textContent = 'Cleared'; this.disabled = true; }
      else { this.setAttribute('data-armed', '1'); this.textContent = 'Click again to clear every tick'; }
    });
  }

  function notFound() {
    setSubject(null); setNav('');
    main.innerHTML = '<h1>Page not found</h1><p>That link does not match a topic. <a href="#/">Go to the start page</a>.</p>';
  }

  /* ---------- router ---------- */
  function route() {
    var h = (location.hash || '#/').replace(/^#\/?/, '');
    if (h === 'main' || h === 'sheet') return; // in-page anchors
    var parts = h.split('/').filter(Boolean);
    if (!parts.length) home();
    else if (parts[0] === 'about') aboutPage();
    else if (SUBJECTS.indexOf(parts[0]) >= 0 && S[parts[0]]) {
      if (parts.length === 1) subjectPage(parts[0]);
      else if (parts[0] === 'physics' && parts[1] === 'final') finalPage(parts[2] || '1');
      else if (parts[0] === 'math' && parts[1] === 'exams') { if (parts[2]) examPage(parts[2]); else examListPage(); }
      else if (parts[1] === 'concepts') conceptsPage(parts[0], parts[2], parts[3]);
      else if (parts.length === 2) topicPage(parts[0], parts[1]);
      else subPage(parts[0], parts[1], parts[2]);
    } else notFound();
    renderMath(main);
    var target = null;
    if (parts[1] === 'concepts' && parts[2]) {
      target = document.getElementById(parts[3] ? 'f-' + parts[2] + '-' + parts[3] : 'g-' + parts[2]);
    } else if (parts.length === 3) {
      try {
        var ret = JSON.parse(sessionStorage.getItem('fp-return') || 'null');
        if (ret && ret.hash === location.hash) {
          target = document.getElementById(ret.pid);
          sessionStorage.removeItem('fp-return');
        }
      } catch (e) {}
    }
    if (target) { if (target.scrollIntoView) target.scrollIntoView({ block: 'center' }); target.focus({ preventScroll: true }); return; }
    window.scrollTo(0, 0);
    if (document.activeElement && document.activeElement !== document.body && !main.contains(document.activeElement)) main.focus({ preventScroll: true });
    if (parts.length && !timer) { /* no countdown on other pages */ }
  }

  /* ---------- events ---------- */
  function mcPanel(fb, cls, head, pid, extra) {
    fb.className = 'mc-fb ' + cls;
    var sol = document.getElementById(pid + '-s');
    fb.innerHTML = '<p class="mc-head">' + head + '</p>' + (extra || '') +
      '<div class="mc-actions">' + (cls === 'no' ? '<button type="button" class="btn" data-reveal>Show the answer</button>' : '') +
      (sol && cls !== 'no' ? '<button type="button" class="btn" data-open="' + pid + '-s"' + (sol.hidden ? '' : ' hidden') + '>Show solution</button>' : '') +
      '<button type="button" class="btn btn-quiet" data-mc-reset>Reset answer</button></div>';
    fb.hidden = false;
    renderMath(fb);
  }
  main.addEventListener('click', function (e) {
    var ch = e.target.closest('.choices.mc .ch');
    if (ch) {
      var ol = ch.closest('.choices'), art = ch.closest('.problem');
      if (ol.classList.contains('solved')) return;
      var pos = +ch.getAttribute('data-pos'), right = +ol.getAttribute('data-correct');
      var fb = document.getElementById(art.id + '-c');
      ch.setAttribute('aria-pressed', 'true');
      if (pos === right) {
        ch.parentNode.classList.add('right'); ol.classList.add('solved');
        setDone(art, true);
        mcPanel(fb, 'ok', 'Correct, it\'s ' + LETTERS[pos] + '.', art.id);
      } else {
        ch.parentNode.classList.add('wrong');
        mcPanel(fb, 'no', 'Not ' + LETTERS[pos] + '. Try another one.', art.id);
      }
      return;
    }
    var rv = e.target.closest('[data-reveal]');
    if (rv) {
      var fb2 = rv.closest('.mc-fb'), art2 = rv.closest('.problem'), ol2 = art2.querySelector('.choices.mc');
      var r2 = +ol2.getAttribute('data-correct');
      ol2.querySelectorAll('li')[r2].classList.add('right'); ol2.classList.add('solved');
      mcPanel(fb2, 'shown', 'The answer is ' + LETTERS[r2] + '.', art2.id);
      return;
    }
    var xm = e.target.closest('[data-exmc]');
    if (xm) { examCheckMC(xm.getAttribute('data-exmc'), false); return; }
    var xc = e.target.closest('[data-exmc-clear]');
    if (xc) { examCheckMC(xc.getAttribute('data-exmc-clear'), true); return; }
    var rs = e.target.closest('[data-mc-reset]');
    if (rs) {
      var art3 = rs.closest('.problem'), ol3 = art3.querySelector('.choices.mc'), fb3 = rs.closest('.mc-fb');
      ol3.classList.remove('solved');
      ol3.querySelectorAll('li').forEach(function (li) { li.classList.remove('right', 'wrong'); });
      ol3.querySelectorAll('.ch').forEach(function (c) { c.removeAttribute('aria-pressed'); });
      ['-s', '-a'].forEach(function (k) {
        var pnl = document.getElementById(art3.id + k), tgl = main.querySelector('[data-toggle="' + art3.id + k + '"]');
        if (pnl && !pnl.hidden && tgl) tgl.click();
      });
      fb3.hidden = true; fb3.className = 'mc-fb'; fb3.innerHTML = '';
      setDone(art3, false);
      var first = ol3.querySelector('.ch'); if (first) first.focus();
      return;
    }
    var op = e.target.closest('[data-open]');
    if (op) {
      var tb = main.querySelector('[data-toggle="' + op.getAttribute('data-open') + '"]');
      var tg = document.getElementById(op.getAttribute('data-open'));
      if (tg && tg.hidden && tb) tb.click();
      op.hidden = true;
      return;
    }
    var b = e.target.closest('[data-toggle]');
    if (b) {
      var target = document.getElementById(b.getAttribute('data-toggle'));
      var open = target.hidden;
      target.hidden = !open;
      b.setAttribute('aria-expanded', String(open));
      var kind = b.getAttribute('data-toggle').slice(-2);
      b.textContent = (open ? 'Hide ' : 'Show ') + ({ '-a': 'answer', '-s': 'solution', '-f': 'formulas' })[kind];
      return;
    }
    var from = e.target.closest('a[data-from]');
    if (from) {
      try { sessionStorage.setItem('fp-return', JSON.stringify({ hash: location.hash, pid: from.getAttribute('data-from') })); } catch (err) {}
    }
    var a = e.target.closest('a[href="#sheet"]');
    if (a) {
      e.preventDefault();
      var sh = document.getElementById('sheet');
      if (sh) { sh.scrollIntoView(); sh.focus({ preventScroll: true }); }
    }
  });
  function setDone(art, on) {
    var box = art.querySelector('[data-done]');
    if (!box || box.checked === on) return;
    box.checked = on;
    if (on) done[box.getAttribute('data-done')] = 1; else delete done[box.getAttribute('data-done')];
    saveDone(done);
    art.classList.toggle('done', on);
  }
  main.addEventListener('change', function (e) {
    var c = e.target.closest('[data-done]');
    if (!c) return;
    var key = c.getAttribute('data-done');
    if (c.checked) done[key] = 1; else delete done[key];
    saveDone(done);
    var art = c.closest('.problem');
    if (art) art.classList.toggle('done', c.checked);
  });
  document.querySelector('.skip').addEventListener('click', function (e) {
    e.preventDefault(); main.focus();
  });

  var toggle = document.querySelector('.theme-toggle');
  function syncToggle() {
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    toggle.querySelector('.theme-toggle-label').textContent = dark ? 'Light' : 'Dark';
    toggle.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  }
  toggle.addEventListener('click', function () {
    var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('fp-theme', next); } catch (e) {}
    syncToggle();
    window.dispatchEvent(new Event('fp-theme'));
  });
  syncToggle();

  window.addEventListener('hashchange', route);
  if (window.renderMathInElement) route();
  else window.addEventListener('load', route);
})();
