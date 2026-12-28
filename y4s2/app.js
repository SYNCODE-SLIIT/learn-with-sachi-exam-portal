/* Year 4 Semester 2 shelf. No build step. Hash routes:
   #/ shelf, #/IT4100 contents, #/IT4100/3 third lecture, #/IT4100/practice questions, #/present/1 slides (present.js). */
(function () {
  'use strict';
  const M = window.MODULES;
  const main = document.getElementById('main');
  const status = document.getElementById('status');
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const cwUrl = (m) => 'https://courseweb.sliit.lk/course/view.php?id=' + m.cw;

  /* saved in this browser only */
  const KEY = 'lws.y4s2';
  let S = { enrolled: {}, done: {}, ready: {}, said: {} };
  try { S = Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { /* storage blocked */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage blocked */ } };
  const toggle = (group, id) => { if (S[group][id]) delete S[group][id]; else S[group][id] = 1; save(); return !!S[group][id]; };

  const items = (m) => m.marks || m.lectures.flatMap((l) => l.topics);
  const doneCount = (m) => items(m).filter((t) => S.done[t.id]).length;

  /* ---------- shelf ---------- */
  function book(m) {
    return `<li class="book b-${m.code}"><a href="#/${m.code}"><span class="b-name">${esc(m.name)}</span><span class="b-code">${m.code}</span></a></li>`;
  }
  function row(m) {
    return `<li class="row" data-code="${m.code}">
      <label class="tick"><input type="checkbox" data-enrol="${m.code}" ${S.enrolled[m.code] ? 'checked' : ''}><span class="sr">Enrolled in ${esc(m.name)}</span></label>
      <div class="r-name"><a href="#/${m.code}">${esc(m.name)}</a><span>CourseWeb page: ${esc(m.intake)}</span></div>
      ${keyBtn(m)}
      <a class="btn" href="${cwUrl(m)}" target="_blank" rel="noopener" aria-label="Open ${esc(m.name)} on CourseWeb">CourseWeb</a>
    </li>`;
  }
  const keyBtn = (m) => `<button type="button" class="key" data-copy="${m.code}" aria-label="Copy enrolment key ${m.code}"><code>${m.code}</code><span>Copy key</span></button>`;

  /* every module on one screen: marks as a bar, opens for the details */
  const kindOf = (t) => /^final exam/i.test(t) ? 'fin' : /^mid/i.test(t) ? 'mid' : 'cw';
  const firstSlide = (m) => { const k = M.filter((x) => x.kind === m.kind).indexOf(m) * 4; return (m.kind === 'core' ? 3 : 4 + 4 * M.filter((x) => x.kind === 'core').length) + k; };
  function glanceRow(m) {
    const g = m.guide || {}, parts = m.marks ? m.marks.map((x) => [x.t, x.w]) : g.split;
    const bar = parts ? `<span class="g-bar" aria-hidden="true">${parts.map(([t, w]) => `<i class="g-${kindOf(t)}" style="flex-grow:${w}">${w >= 5 ? w : ''}</i>`).join('')}</span><span class="sr">${parts.map(([t, w]) => esc(t) + ' ' + w + '%').join(', ')}</span>` : '<span class="g-none">Marks to be confirmed</span>';
    const inside = m.lectures.length ? m.lectures : [];
    return `<li><details name="glance"><summary><b class="g-code b-${m.code}">${m.code}</b><span class="g-name">${esc(m.name)}${m.credits ? `<small>${esc(m.credits)}</small>` : ''}</span><span class="g-marks">${bar}</span><i class="g-x" aria-hidden="true"></i></summary>
      <div class="g-in">
        ${parts ? `<div><h3>Marks</h3><ul class="g-split">${parts.map(([t, w]) => `<li><span>${esc(t)}</span><b>${w}%</b></li>`).join('')}</ul><p class="src">${esc(g.from || m.source)}</p></div>` : ''}
        ${g.exams ? `<div><h3>${m.marks ? 'Presentations' : 'Exams'}</h3><dl>${g.exams.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></div>` : ''}
        ${inside.length ? `<div><h3>What is inside</h3><ol>${inside.map((l) => `<li value="${l.n}">${esc(l.title)}</li>`).join('')}</ol></div>` : ''}
        ${g.prep ? `<div><h3>Start with</h3><ul class="g-prep">${g.prep.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></div>` : ''}
        <p class="g-go"><a class="btn" href="#/${m.code}">${m.quiz ? 'Open notes and practice' : 'Open the book'}</a><a href="#/present/${firstSlide(m)}">Show the slides</a></p>
      </div></details></li>`;
  }
  function glance() {
    const group = (k, t) => `<h3 class="g-kind">${t}</h3><ul class="g-list">${M.filter((m) => m.kind === k).map(glanceRow).join('')}</ul>`;
    return `<section class="glance" id="glance"><div class="g-head"><h2 tabindex="-1">The final semester at a glance</h2>
      <p class="g-key"><span><i class="g-fin"></i>Final exam</span><span><i class="g-mid"></i>Mid</span><span><i class="g-cw"></i>Assignments, labs, projects</span></p></div>
      ${group('core', 'Compulsory')}${group('elective', 'Electives')}</section>`;
  }

  function shelf() {
    document.title = 'Year 4 Semester 2 | Learn with SACHI';
    main.innerHTML = `
      <section class="intro">
        <h1 tabindex="-1">Your last semester, on one shelf.</h1>
        <div class="intro-side">
          <p>Year 4 Semester 2, BSc IT at SLIIT. Three compulsory modules and five electives. Take a book to open it.</p>
          <div class="intro-links"><button type="button" class="btn" data-glance>All modules at a glance</button>
          <a class="more" href="#/talk">Speaker slides</a>
          <a class="more" href="#/present/1">Full guide</a></div>
        </div>
      </section>
      <section class="shelf" aria-label="Module shelf">
        <div class="bay bay-core"><ul>${M.filter((m) => m.kind === 'core').map(book).join('')}</ul><h2>Compulsory</h2></div>
        <div class="bay bay-el"><ul>${M.filter((m) => m.kind === 'elective').map(book).join('')}</ul><h2>Electives</h2></div>
      </section>
      ${glance()}
      <section class="enrol">
        <div class="enrol-head"><h2>Get enrolled</h2>
        <p>If CourseWeb asks for an enrolment key, it is the module code. Tick each one off when you are in.</p></div>
        <ul>${M.map(row).join('')}</ul>
      </section>`;
  }

  /* ---------- module ---------- */
  const TYPES = [['outline', 'Module outline'], ['slides', 'Lecture slides'], ['paper', 'Past papers'], ['sheet', 'Short notes']];

  /* slide links appear only when a module has a pdf field. The slide PDFs are not published, so none has one. */
  const pageLink = (m, t) => m.pdf && t.p ? `<a class="pg" href="${esc(encodeURI(m.pdf))}#page=${t.p[0]}" target="_blank" rel="noopener">Slides: PDF page ${t.p[0]}${t.p[1] > t.p[0] ? ' to ' + t.p[1] : ''}</a>` : '';

  function topic(m, t, i) {
    const tbl = t.table ? `<div class="scroll"><table><thead><tr>${t.table.h.map((h) => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${t.table.r.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : '';
    return `<li class="topic">
      <label class="tick"><input type="checkbox" data-done="${t.id}" ${S.done[t.id] ? 'checked' : ''}><span class="sr">Finished: ${esc(t.t)}</span></label>
      <details><summary><span>${esc(t.t)}</span><i aria-hidden="true"></i><b>${i + 1}</b></summary>
      <div class="notes">${tbl}${t.notes && t.notes.length ? `<ul>${t.notes.map((n) => `<li>${esc(n)}</li>`).join('')}</ul>` : ''}${t.code ? `<pre tabindex="0"><code>${esc(t.code)}</code></pre>` : ''}${t.tip ? `<p class="tip"><b>Exam tip.</b> ${esc(t.tip)}</p>` : ''}${t.fix ? `<p class="fix"><b>Check this.</b> ${esc(t.fix)}</p>` : ''}${pageLink(m, t)}</div></details>
    </li>`;
  }

  function contents(m) {
    if (m.marks) {
      const max = Math.max(...m.marks.map((x) => x.w));
      return `<h2>Where the marks are</h2><p class="src">${esc(m.source)}</p>
        <ul class="marks">${m.marks.map((x) => `<li>
          <label class="tick"><input type="checkbox" data-done="${x.id}" ${S.done[x.id] ? 'checked' : ''}><span class="m-t">${esc(x.t)}</span></label>
          <span class="bar" aria-hidden="true"><i style="width:${x.w / max * 100}%"></i></span><b>${x.w}%</b></li>`).join('')}</ul>
        <p>${esc(m.marksNote)}</p>`;
    }
    if (m.lectures.length) {
return `<h2>Contents</h2><p class="src">Written from the lecture slides. ${esc(m.unitNote || '')} Open one, then turn the pages with the arrow keys.</p>
        <ol class="toc">${m.lectures.map((l) => { const d = l.topics.filter((t) => S.done[t.id]).length; return `<li><a href="#/${m.code}/${l.n}"><b>${l.n}</b><span>${esc(l.title)}<small>${esc(l.topics.map((t) => t.t).join(', '))}</small></span><i>${d}/${l.topics.length}</i></a></li>`; }).join('')}</ol>`;
    }
    return `<h2>Contents</h2><p class="blank">No topics yet. They will appear here once the module outline is added. Until then, use the CourseWeb page.</p>`;
  }

  const unit = (m) => m.unit || 'Lecture';

  /* lecture list on the cover: jumps within the page, on notes and practice alike */
  function lecture(m, l) {
    const i = m.lectures.indexOf(l), p = m.lectures[i - 1], n = m.lectures[i + 1];
    return `<p class="lec-no">${unit(m)} ${l.n} of ${m.lectures[m.lectures.length - 1].n}</p><h2>${esc(l.title)}</h2>
      <p class="src">Open a topic to read it. Tick it when you know it.</p>
      <ol class="topics">${l.topics.map((t, k) => topic(m, t, k)).join('')}</ol>
      <nav class="turn" aria-label="${unit(m)}s"><a href="#/${m.code}${p ? '/' + p.n : ''}">${p ? 'Back: ' + esc(p.title) : 'Back to contents'}</a>${n ? `<a class="btn" href="#/${m.code}/${n.n}">Next: ${esc(n.title)}</a>` : m.quiz ? `<a class="btn" href="#/${m.code}/practice">Practise this module</a>` : ''}</nav>`;
  }
  function exams(m) {
    const g = m.guide;
    return g && g.exams ? `<section><h2>Exams and assessments</h2><p class="src">${esc(g.from || m.source)}</p><dl>${g.exams.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></section>` : '';
  }
  function before(m) {
    return m.guide ? `<section><h2>Before the semester starts</h2><ul class="prep">${m.guide.prep.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></section>` : '';
  }
  function jump(m, view) {
    return m.lectures.length ? `<ol class="jump" aria-label="${unit(m)}s">${m.lectures.map((l) => `<li>${view === 'practice' ? `<button type="button" data-jump="${l.n}">` : `<a href="#/${m.code}/${l.n}" ${String(l.n) === view ? 'aria-current="page"' : ''}>`}<span>${l.n}</span>${esc(l.title)}${view === 'practice' ? '</button>' : '</a>'}</li>`).join('')}</ol>` : '';
  }

  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  let score = { right: 0, seen: 0 };
  function practice(m) {
    score = { right: 0, seen: 0 };
    return `<h2>Practice</h2><p class="src">${m.quiz.length} questions ${esc(m.quizNote || 'written from the slides')}. They are not past paper questions.</p>
      <div class="score"><p id="score">0 of ${m.quiz.length} answered</p><button type="button" class="key" data-again>Start again</button></div>` +
      m.lectures.map((l) => `<section class="lec" id="lec-${l.n}"><h3 tabindex="-1">${unit(m)} ${l.n}: ${esc(l.title)}</h3><ol class="qs">${m.quiz.map((q, i) => [q, i]).filter(([q]) => q[0] === l.n).map(([q, i]) => `<li class="q" data-q="${i}"><p id="q${i}">${esc(q[1])}</p>
        <div role="group" aria-labelledby="q${i}">${shuffle([0, 1, 2, 3]).map((o) => `<button type="button" data-opt="${o}">${esc(q[2][o])}</button>`).join('')}</div><p class="why" role="status"></p></li>`).join('')}</ol></section>`).join('');
  }
  function answer(btn, m) {
    const li = btn.closest('.q'); if (li.dataset.done) return;
    const q = m.quiz[li.dataset.q], ok = btn.dataset.opt === '0';
    li.dataset.done = '1'; score.seen++; if (ok) score.right++;
    li.querySelectorAll('button').forEach((b) => { b.setAttribute('aria-disabled', 'true'); if (b.dataset.opt === '0') b.classList.add('right'); });
    if (!ok) btn.classList.add('wrong');
    li.querySelector('.why').textContent = (ok ? 'Correct. ' : 'Not this one. The answer is: ' + q[2][0] + '. ') + q[3];
    document.getElementById('score').textContent = `${score.right} correct, ${score.seen} of ${m.quiz.length} answered`;
  }

  function progress(m) {
    const n = items(m).length;
    return n ? `${doneCount(m)} of ${n} ${m.marks ? 'deliverables' : 'topics'} done` : '';
  }

  function modulePage(m, view) {
    const quiz = view === 'practice' && !!m.quiz, lec = m.lectures.find((l) => String(l.n) === view);
    document.title = `${quiz ? 'Practice: ' : lec ? lec.title + ', ' : ''}${m.code} ${m.name} | Learn with SACHI`;
    const i = M.indexOf(m), prev = M[i - 1], next = M[i + 1];
    main.innerHTML = `
      <nav class="mini" aria-label="Modules"><a class="back" href="#/">Back to shelf</a>
        <ul>${M.map((x) => `<li><a class="b-${x.code}" href="#/${x.code}" ${x === m ? 'aria-current="page"' : ''} title="${esc(x.name)}">${x.code}</a></li>`).join('')}</ul></nav>
      <article class="open">
        <div class="cover b-${m.code}">
          <p class="c-kind">${m.code}, ${m.kind === 'core' ? 'compulsory' : 'elective'}</p>
          <h1 tabindex="-1">${esc(m.name)}</h1>
          <p>${esc(m.about)}</p>
          <p class="c-prog" id="prog">${progress(m)}</p>
          <div class="c-act"><a class="btn" href="${cwUrl(m)}" target="_blank" rel="noopener">Open on CourseWeb</a>${keyBtn(m)}</div>
          ${jump(m, view)}
        </div>
        <div class="page">
          ${m.quiz ? `<nav class="seg tabs" aria-label="${esc(m.name)}"><a href="#/${m.code}" ${quiz ? '' : 'aria-current="page"'}>Notes</a><a href="#/${m.code}/practice" ${quiz ? 'aria-current="page"' : ''}>Practice</a></nav>` : ''}
          <section>${quiz ? practice(m) : lec ? lecture(m, lec) : contents(m)}</section>
          ${quiz || lec ? '' : exams(m) + before(m)}
          ${quiz || lec ? '' : `<section><h2>Module details</h2><dl>
            ${m.credits ? `<div><dt>Credits</dt><dd>${esc(m.credits)}</dd></div>` : ''}
            ${m.assess ? `<div><dt>Marks</dt><dd>${esc(m.assess)}</dd></div>` : ''}
            <div><dt>CourseWeb page</dt><dd>${esc(m.intake)}</dd></div>
            ${m.marks ? '' : `<div><dt>Exam date</dt><dd>${m.exam ? esc([m.exam.date, m.exam.time, m.exam.format].filter(Boolean).join(', ')) : 'To be confirmed'}</dd></div>`}
          </dl></section>
          ${m.files.length ? `<section><h2>Materials</h2><ul class="files">${TYPES.map(([k, label]) => {
            const f = m.files.filter((x) => x.type === k);
            return `<li><h3>${label}</h3>${f.length ? f.map((x) => `<a href="${esc(encodeURI(x.file))}" target="_blank" rel="noopener">${esc(x.title)}</a>`).join('') : '<span>Not added yet</span>'}</li>`;
          }).join('')}</ul></section>` : ''}`}
        </div>
      </article>
      <nav class="pn" aria-label="Previous and next module">
        ${prev ? `<a href="#/${prev.code}"><span>Previous</span>${esc(prev.name)}</a>` : '<span></span>'}
        ${next ? `<a class="nx" href="#/${next.code}"><span>Next</span>${esc(next.name)}</a>` : ''}
      </nav>`;
  }

  /* ---------- events ---------- */
  const current = () => { const code = (location.hash.split('/')[1] || '').toUpperCase(); return M.find((x) => x.code === code); };
  /* page order inside one book, so we know which way to turn */
  const pos = (m, view) => view === 'practice' ? 999 : m.lectures.some((l) => String(l.n) === view) ? +view : 0;
  let first = true, last = null, spine = null;
  function route() {
    const [, code, view] = location.hash.split('/');
    const from = spine; spine = null;
    if (code === 'present') { window.TALK.hide(); last = null; first = false; window.PRESENT.show(+view || 1); return; }
    window.PRESENT.hide();
    if (code === 'talk') { last = null; first = false; window.TALK.show(location.hash.split('/').slice(2)); return; }
    window.TALK.hide();
    const m = current(), draw = () => { if (m) modulePage(m, view); else shelf(); if (!first) window.scrollTo(0, 0); };
    if (m && last && last.m === m) window.BOOK.turn(main, pos(m, view) - last.p, draw); else draw();
    if (m && from) window.BOOK.open(main.querySelector('.open'), from);
    if (!first) { const h = main.querySelector('h1'); if (h) h.focus({ preventScroll: true }); }
    last = m ? { m, p: pos(m, view) } : null;
    first = false;
  }
  async function copy(btn) {
    const text = btn.dataset.copy, label = btn.querySelector('span');
    let ok = true;
    try { await navigator.clipboard.writeText(text); }
    catch (e) {
      const t = document.createElement('textarea'); t.value = text; document.body.append(t); t.select();
      try { ok = document.execCommand('copy'); } catch (x) { ok = false; }
      t.remove(); btn.focus();
    }
    label.textContent = ok ? 'Copied' : 'Select it';
    status.textContent = ok ? text + ' copied' : 'Could not copy. The key is ' + text;
    setTimeout(() => { label.textContent = 'Copy key'; }, 1600);
  }
  main.addEventListener('click', (e) => {
    if (e.target.closest('[data-glance]')) {
      const h = document.querySelector('#glance h2');
      document.getElementById('glance').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      h.focus({ preventScroll: true }); return;
    }
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.copy) copy(b);
    else if (b.dataset.jump) {
      const h = document.querySelector('#lec-' + b.dataset.jump + ' h3');
      h.scrollIntoView({ block: 'start' }); h.focus({ preventScroll: true });
    } else if (b.dataset.opt) answer(b, current());
    else if ('again' in b.dataset) { route(); }
  });
  main.addEventListener('click', (e) => {
    const a = e.target.closest('.book a');
    if (a && !e.ctrlKey && !e.metaKey && !e.shiftKey) spine = a.getBoundingClientRect();
  });
  document.addEventListener('keydown', (e) => {
    if (!last || e.altKey || e.ctrlKey || e.metaKey || e.target.closest('input, textarea, pre, .scroll')) return;
    const n = last.m.lectures.length, to = last.p + (e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0);
    if (n && last.p <= n && to !== last.p && to >= 0 && to <= n) location.hash = '#/' + last.m.code + (to ? '/' + to : '');
  });
  main.addEventListener('change', (e) => {
    const d = e.target.dataset;
    if (d.enrol) toggle('enrolled', d.enrol);
    if (d.done) { toggle('done', d.done); document.getElementById('prog').textContent = progress(current()); }
  });
  document.getElementById('skip').addEventListener('click', (e) => { e.preventDefault(); main.focus(); });
  window.APP = { M, S, save, toggle, esc, unit };
  window.addEventListener('hashchange', route);
  route();
})();
