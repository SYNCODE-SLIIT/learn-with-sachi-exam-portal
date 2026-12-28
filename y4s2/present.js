/* Semester guide as slides, made for sharing a screen. Routes #/present/1, #/present/2 ... Notes typed here stay in this browser. */
(function () {
  'use strict';
  let deck = null, box = null, at = 0, A = null, E = null;
  const pct = (m) => m.marks ? m.marks.map((x) => [x.t, x.w]) : m.guide.split;

  const bars = (rows) => { const top = Math.max(...rows.map((x) => x[1])); return `<ul class="pv-bars">${rows.map(([t, w]) => `<li><span>${E(t)}</span><i style="--w:${w / top * 100}%"></i><b>${w}%</b></li>`).join('')}</ul>`; };
  const keyOf = (list, i) => list ? list[i] : i;
  const checks = (list, id, keys) => `<ul class="pv-check">${list.map((x, i) => `<li><label><input type="checkbox" data-ready="${id}-${keyOf(keys, i)}" ${A.S.ready[id + '-' + keyOf(keys, i)] ? 'checked' : ''}><span>${E(x)}</span></label></li>`).join('')}</ul>`;

  /* pages inside each module's book */
  const PAGES = [
    ['Inside', (m) => m.lectures.length
      ? `<h2>What is inside</h2><div class="pv-in"><ol>${m.lectures.map((l, i) => `<li><button type="button" data-lec="${i}" aria-pressed="${!i}"><b>${l.n}</b>${E(l.title)}</button></li>`).join('')}</ol><div class="pv-top" aria-live="polite">${topics(m, 0)}</div></div>`
      : m.marks ? `<h2>What is inside</h2><p class="pv-lead">One group project, marked in stages all year. There is no written paper to cram for.</p><ol class="pv-list">${m.marks.map((x) => `<li>${E(x.t)}</li>`).join('')}</ol>`
      : `<h2>What is inside</h2><p class="pv-lead">We do not have the outline for this one yet. Ask the seniors what it covered for them.</p>`],
    ['Marks', (m) => pct(m)
      ? `<h2>How it is marked</h2>${bars(pct(m))}${m.guide.exams && !m.marks ? `<dl class="pv-ex">${m.guide.exams.map(([k, v]) => `<div><dt>${E(k)}</dt><dd>${E(v)}</dd></div>`).join('')}</dl>` : ''}<p class="pv-src">${E(m.guide.from || m.source)}</p>`
      : `<h2>How it is marked</h2><p class="pv-lead">Not confirmed yet. Ask the seniors about the mid, the final and the assignments, then check CourseWeb.</p>`],
    ['Prepare', (m) => `<h2>Before it starts</h2>${checks(m.guide.prep, m.code, m.guide.prepKeys)}<p class="pv-src">Our suggestions, not from SLIIT. Ask the seniors what they would add.</p>`],
    ['Ask', (m) => `<h2>Ask the seniors</h2><div class="pv-qs">${m.guide.ask.map((q, i) => `<label><span>${E(q)}</span><textarea rows="2" data-said="${m.code}-${keyOf(m.guide.askKeys, i)}" placeholder="Type their answer">${E(A.S.said[m.code + '-' + keyOf(m.guide.askKeys, i)] || '')}</textarea></label>`).join('')}</div><p class="pv-src">Answers are saved in this browser only, and collected on the last slide.</p>`]
  ];
  const topics = (m, i) => `<h3>${E(m.lectures[i].title)}</h3><ul>${m.lectures[i].topics.map((t) => `<li>${E(t.t)}</li>`).join('')}</ul><a href="#/${m.code}/${m.lectures[i].n}">Read the notes</a>`;

  function bookSlide(m, k) {
    return `<article class="open pv-book"><div class="cover b-${m.code}"><p class="c-kind">${m.code}, ${m.kind === 'core' ? 'compulsory' : 'elective'}</p><h1 tabindex="-1">${E(m.name)}</h1><p>${E(m.about)}</p>${m.credits ? `<p class="c-kind">${E(m.credits)}</p>` : ''}
      <ul class="pv-tabs">${PAGES.map(([t], i) => `<li><a href="#/present/${first(m) + i}" ${i === k ? 'aria-current="step"' : ''}>${t}</a></li>`).join('')}</ul></div>
      <div class="page"><section>${PAGES[k][1](m)}</section></div></article>`;
  }
  const first = (m) => deck.findIndex((s) => s.m === m) + 1;
  const spines = (list) => `<ul class="pv-shelf">${list.map((m) => `<li><a class="b-${m.code}" href="#/present/${first(m)}"><span>${E(m.name)}</span><b>${m.code}</b></a></li>`).join('')}</ul>`;

  function said() {
    const got = A.M.map((m) => [m, [...m.guide.ask.map((q, i) => [q, keyOf(m.guide.askKeys, i)]), ...Object.entries(m.guide.askedBefore || {}).map(([k, q]) => [q, k])].map(([q, k]) => [q, (A.S.said[m.code + '-' + k] || '').trim()]).filter((x) => x[1])]).filter((x) => x[1].length);
    return got;
  }
  function build() {
    const core = A.M.filter((m) => m.kind === 'core'), el = A.M.filter((m) => m.kind === 'elective');
    deck = [
      { t: 'Start', h: () => `<div class="pv-title"><h1 tabindex="-1">Before you start your last semester</h1><p>Year 4 Semester 2, BSc IT at SLIIT. What each module covers, how it is marked, and what seniors wish they had known.</p><button type="button" class="btn" data-go="1">Start</button></div>` },
      { t: 'The semester', h: () => `<div class="pv-wide"><h1 tabindex="-1">Eight books, not all of them yours</h1><div class="pv-two"><div>${spines(core)}<h2>Compulsory, everyone takes these</h2></div><div>${spines(el)}<h2>Electives, you choose</h2></div></div></div>` },
      ...core.flatMap((m) => PAGES.map((p, k) => ({ t: m.code + ' ' + p[0], m, k, h: () => bookSlide(m, k) }))),
      { t: 'Choosing electives', h: () => `<div class="pv-wide"><h1 tabindex="-1">Which electives suit you?</h1><ul class="pv-suits">${el.map((m) => `<li><a class="b-${m.code}" href="#/present/${first(m)}"><b>${E(m.name)}</b><span>${E(m.guide.suits)}</span></a></li>`).join('')}</ul><p class="pv-note">Our suggestions, not from SLIIT. Ask the seniors before you decide.</p></div>` },
      ...el.flatMap((m) => PAGES.map((p, k) => ({ t: m.code + ' ' + p[0], m, k, h: () => bookSlide(m, k) }))),
      { t: 'Checklist', h: () => `<div class="pv-wide pv-ready"><h1 tabindex="-1">Do these before week one</h1>${checks(window.READY, 'all')}</div>` },
      { t: 'What seniors said', h: () => { const g = said(); return `<div class="pv-wide pv-said"><h1 tabindex="-1">What the seniors said</h1>${g.length ? `<button type="button" class="btn" data-copysaid>Copy all answers</button><div>${g.map(([m, qs]) => `<section class="b-${m.code}"><h2>${E(m.name)}</h2>${qs.map(([q, a]) => `<h3>${E(q)}</h3><p>${E(a)}</p>`).join('')}</section>`).join('')}</div>` : `<p class="pv-lead">Nothing written down yet. Type answers on each module’s Ask page and they will collect here.</p>`}</div>`; } }
    ];
  }

  function show(n) {
    A = window.APP; E = A.esc; if (!deck) build();
    const to = Math.min(Math.max(n, 1), deck.length) - 1, fresh = !box;
    if (fresh) {
      box = document.createElement('div'); box.className = 'pv'; box.setAttribute('role', 'region'); box.setAttribute('aria-label', 'Semester guide');
      box.innerHTML = `<div class="pv-main"></div><div class="pv-bar"><a href="#/" class="pv-exit">Close guide</a><p role="status"></p><div class="pv-line" aria-hidden="true"><i></i></div><button type="button" data-full>Full screen</button><button type="button" data-go="-1">Back</button><button type="button" class="btn" data-go="1">Next</button></div>`;
      document.body.append(box); document.body.classList.add('presenting');
      document.querySelectorAll('.top, #main, .foot, .skip').forEach((x) => { x.inert = true; });
      box.addEventListener('click', click); box.addEventListener('input', input); document.addEventListener('keydown', key);
    }
    const s = deck[to], prev = deck[at], main = box.querySelector('.pv-main');
    const draw = () => { main.innerHTML = s.h(); main.scrollTop = 0; };
    if (!fresh && s.m && s.m === prev.m) window.BOOK.turn(main, to - at, draw);
    else { draw(); window.BOOK.finish(); if (s.m) window.BOOK.open(main.querySelector('.open')); }
    at = to; document.title = s.t + ' | Semester guide';
    box.querySelector('[role=status]').textContent = `${s.t}, ${to + 1} of ${deck.length}`;
    box.querySelector('.pv-line i').style.transform = `scaleX(${(to + 1) / deck.length})`;
    box.querySelector('.pv-bar [data-go="-1"]').disabled = !to; box.querySelector('.pv-bar [data-go="1"]').disabled = to === deck.length - 1;
    const h = main.querySelector('h1'); if (h) h.focus({ preventScroll: true });
  }
  function hide() {
    if (!box) return;
    window.BOOK.finish(); box.remove(); box = null; document.removeEventListener('keydown', key); document.body.classList.remove('presenting');
    document.querySelectorAll('.top, #main, .foot, .skip').forEach((x) => { x.inert = false; });
    if (document.fullscreenElement) document.exitFullscreen();
  }
  const go = (d) => { const n = at + d; if (n >= 0 && n < deck.length) location.hash = '#/present/' + (n + 1); };
  function click(e) {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.go) go(+b.dataset.go);
    else if ('full' in b.dataset) { if (document.fullscreenElement) document.exitFullscreen(); else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => {}); }
    else if (b.dataset.lec) {
      box.querySelectorAll('[data-lec]').forEach((x) => x.setAttribute('aria-pressed', x === b));
      box.querySelector('.pv-top').innerHTML = topics(deck[at].m, +b.dataset.lec);
    } else if ('copysaid' in b.dataset) {
      const text = said().map(([m, qs]) => m.name + '\n' + qs.map(([q, a]) => '- ' + q + '\n  ' + a).join('\n')).join('\n\n');
      navigator.clipboard.writeText(text).then(() => { b.textContent = 'Copied'; }, () => { b.textContent = 'Could not copy'; });
    }
  }
  function input(e) {
    const d = e.target.dataset;
    if (d.said) { if (e.target.value.trim()) A.S.said[d.said] = e.target.value; else delete A.S.said[d.said]; A.save(); }
    if (d.ready) A.toggle('ready', d.ready);
  }
  function key(e) {
    if (e.altKey || e.ctrlKey || e.metaKey || e.target.closest('textarea')) return;
    const press = e.target.closest('button, a, input');
    const d = { ArrowRight: 1, PageDown: 1, ArrowLeft: -1, PageUp: -1 }[e.key] || (e.key === ' ' && !press ? 1 : 0);
    if (d) { e.preventDefault(); go(d); }
    else if (e.key === 'Escape' && !document.fullscreenElement) location.hash = '#/';
  }
  window.PRESENT = { show, hide };
})();
