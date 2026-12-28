/* Speaker slides: headings only, for talking over a shared screen.
   #/talk  ->  #/talk/core  ->  #/talk/core/IT4010  ->  #/talk/core/IT4010/2
   Click a panel to split it into the next level. Next and Back walk through everything in order. */
(function () {
  'use strict';
  const KINDS = [['core', 'Compulsory'], ['elective', 'Electives']];
  const WORDS = ['Preparation', 'Mid', 'Final', 'Assignments'];
  /* the research project has no written papers */
  const OWN = { IT4010: ['Preparation', 'Presentations', 'Report', 'Final viva'] };
  const words = (m) => OWN[m.code] || WORDS;
  let box = null, path = [], steps = null, E = null, M = null;

  const url = (p) => '#/talk' + p.map((x) => '/' + x).join('');
  const mod = (c) => M.find((m) => m.code === c);
  function build() {
    steps = [[]];
    KINDS.forEach(([k]) => { steps.push([k]); M.filter((m) => m.kind === k).forEach((m) => { steps.push([k, m.code]); words(m).forEach((w, i) => steps.push([k, m.code, String(i + 1)])); }); });
  }
  const at = () => steps.findIndex((s) => s.join() === path.join());

  function panels() {
    const [k, c] = path;
    if (c) return words(mod(c)).map((w, i) => ({ to: [k, c, String(i + 1)], cls: 'b-' + c, h: `<span>${w}</span>` }));
    if (k) return M.filter((m) => m.kind === k).map((m) => ({ to: [k, m.code], cls: 'b-' + m.code, h: `<span>${E(m.name)}</span><small>${m.code}</small>` }));
    return KINDS.map(([id, t]) => ({ to: [id], cls: 'tk-' + id, h: `<span>${t}</span><small>${M.filter((m) => m.kind === id).length} modules</small>` }));
  }
  const title = () => { const [k, c, w] = path; return c ? mod(c).name : k ? KINDS.find((x) => x[0] === k)[1] : 'Year 4 Semester 2'; };

  function draw(rect, cls) {
    const stage = box.querySelector('.tk-stage'), [k, c, w] = path, list = panels();
    box.querySelector('h1').textContent = title();
    const key = [k, c].join();
    if (stage.dataset.key !== key || !stage.children.length) {
      stage.dataset.key = key;
      stage.innerHTML = list.map((p) => `<a class="${p.cls}" href="${url(p.to)}">${p.h}</a>`).join('');
      split(stage, rect, cls);
    }
    /* same four words: the open one grows, the others stay in reach */
    stage.classList.toggle('has-on', !!w);
    [...stage.children].forEach((a, i) => { const on = w === String(i + 1); a.classList.toggle('on', on); if (on) a.setAttribute('aria-current', 'step'); else a.removeAttribute('aria-current'); a.href = url(on ? [k, c] : list[i].to); });
    const crumbs = [[[], 'All modules']]; if (k) crumbs.push([[k], KINDS.find((x) => x[0] === k)[1]]); if (c) crumbs.push([[k, c], c]); if (w) crumbs.push([path, words(mod(c))[w - 1]]);
    box.querySelector('ol').innerHTML = crumbs.map(([p, t], i) => `<li>${i === crumbs.length - 1 ? `<b>${t}</b>` : `<a href="${url(p)}">${t}</a>`}</li>`).join('');
    const n = at(); box.querySelector('[data-go="-1"]').disabled = n < 1; box.querySelector('[data-go="1"]').disabled = n === steps.length - 1;
    document.title = (w ? words(mod(c))[w - 1] + ', ' : '') + title() + ' | Speaker slides';
  }
  /* the clicked panel fills the screen, then the new panels part from it */
  function split(stage, rect, cls) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !stage.animate) return;
    const wait = rect ? 260 : 0, side = innerWidth >= 860;
    [...stage.children].forEach((a, i) => a.animate([{ clipPath: side ? 'inset(0 100% 0 0)' : 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: 420, delay: wait + i * 70, easing: 'cubic-bezier(.2,.8,.3,1)', fill: 'backwards' }));
    if (!rect) return;
    const s = stage.getBoundingClientRect(), g = document.createElement('div'); g.className = 'tk-grow ' + cls; stage.before(g);
    g.animate([{ clipPath: `inset(${rect.top - s.top}px ${s.right - rect.right}px ${s.bottom - rect.bottom}px ${rect.left - s.left}px)` }, { clipPath: 'inset(0 0 0 0)' }], { duration: 300, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'both' });
    setTimeout(() => g.remove(), 1200);
  }

  function show(parts) {
    E = window.APP.esc; M = window.APP.M; if (!steps) build();
    const want = parts.filter(Boolean); if (want[1]) want[1] = want[1].toUpperCase();
    const from = box && want.length === path.length + 1 && want.length < 3 ? box.querySelector(`.tk-stage a[href="${url(want)}"]`) : null;
    const rect = from && from.getBoundingClientRect(), cls = from ? from.className : '';
    path = steps.some((s) => s.join() === want.join()) ? want : [];
    if (!box) {
      box = document.createElement('div'); box.className = 'tk'; box.setAttribute('role', 'region'); box.setAttribute('aria-label', 'Speaker slides');
      box.innerHTML = '<h1 tabindex="-1"></h1><div class="tk-wrap"><nav class="tk-stage" aria-label="Topics"></nav></div><div class="pv-bar tk-bar"><a href="#/" class="pv-exit">Close</a><ol aria-label="Where you are"></ol><button type="button" data-full>Full screen</button><button type="button" data-go="-1">Back</button><button type="button" class="btn" data-go="1">Next</button></div>';
      document.body.append(box); document.body.classList.add('presenting');
      document.querySelectorAll('.top, #main, .foot, .skip').forEach((x) => { x.inert = true; });
      box.addEventListener('click', click); document.addEventListener('keydown', key);
    }
    const move = !box.contains(document.activeElement) || path.length < 3;
    draw(rect, cls);
    if (move) box.querySelector('h1').focus({ preventScroll: true });
  }
  function hide() {
    if (!box) return;
    box.remove(); box = null; document.removeEventListener('keydown', key); document.body.classList.remove('presenting');
    document.querySelectorAll('.top, #main, .foot, .skip').forEach((x) => { x.inert = false; });
    if (document.fullscreenElement && !location.hash.startsWith('#/present')) document.exitFullscreen();
  }
  const go = (d) => { const s = steps[at() + d]; if (s) location.hash = url(s); };
  function click(e) {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.go) go(+b.dataset.go);
    else if (document.fullscreenElement) document.exitFullscreen(); else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => {});
  }
  function key(e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const d = { ArrowRight: 1, PageDown: 1, ArrowLeft: -1, PageUp: -1 }[e.key] || (e.key === ' ' && !e.target.closest('button, a') ? 1 : 0);
    if (d) { e.preventDefault(); go(d); }
    else if (e.key === 'Escape' && !document.fullscreenElement) location.hash = path.length ? url(path.slice(0, -1)) : '#/';
  }
  window.TALK = { show, hide };
})();
