/* Book motion: a spine flies off the shelf and opens, and pages turn. Skipped for reduced motion and small screens. */
(function () {
  'use strict';
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches || innerWidth < 900 || !Element.prototype.animate;
  /* never wait on an animation that a background tab has paused */
  const run = (el, frames, ms, easing, delay) => {
    const a = el.animate(frames, { duration: ms, easing: easing || 'cubic-bezier(.45,.05,.25,1)', fill: 'both', delay: delay || 0 });
    return Promise.race([a.finished.catch(() => {}), new Promise((r) => setTimeout(r, ms + (delay || 0) + 80))]);
  };
  const el = (cls, parent) => { const d = document.createElement('div'); d.className = cls; parent.append(d); return d; };
  const ghost = (node) => {
    const c = node.cloneNode(true); c.querySelectorAll('[id]').forEach((n) => n.removeAttribute('id')); c.removeAttribute('id');
    c.inert = true; c.setAttribute('aria-hidden', 'true'); return c;
  };
  let end = null;
  const finish = () => { if (end) { const f = end; end = null; f(); } };

  /* open(book, spineRect): book is an .open element. Without a spine it opens where it lies. */
  async function open(book, from) {
    finish();
    if (still() || !book) return;
    const cover = book.querySelector('.cover'), page = book.querySelector('.page');
    const c = cover.getBoundingClientRect(), p = page.getBoundingClientRect();
    const h = Math.max(320, Math.min(p.height, innerHeight - p.top - 12));
    const stage = el('stage', document.body), code = cover.className.match(/b-\w+/)[0];
    const css = `left:${p.left}px;top:${p.top}px;width:${p.width}px;height:${h}px`;
    const leaves = [1, 2].map(() => { const l = el('fly', stage); l.style.cssText = css; el('fly-paper', l); return l; });
    const fly = el('fly ' + code, stage); fly.style.cssText = css;
    const front = el('fly-front', fly); front.append(ghost(cover.querySelector('h1, h2'))); el('fly-back', fly);
    leaves.forEach((l) => { l.style.visibility = 'hidden'; });
    book.style.cssText = `height:${h}px;overflow:hidden;visibility:hidden`;
    let live = true;
    end = () => { live = false; stage.remove(); book.style.cssText = ''; cover.style.visibility = ''; };
    const mine = end;
    if (from) {
      const k = from.height / h, sp = el('fly-spine', fly);
      sp.style.width = from.width / k + 'px'; sp.style.left = -from.width / k + 'px'; const st = document.createElement('span'); st.textContent = cover.querySelector('h1, h2').textContent; sp.append(st);
      const x = from.right - p.left, y = from.top + from.height / 2 - (p.top + h / 2);
      await run(fly, [
        { transform: `translate(${x}px,${y}px) scale(${k}) rotateY(90deg)` },
        { transform: `translate(${x}px,${y - 46}px) scale(${k}) rotateY(90deg)`, offset: .22 },
        { transform: 'translate(0,0) scale(1) rotateY(0deg)' }], 820);
      if (!live) return;
      sp.remove();
    }
    book.style.visibility = ''; cover.style.visibility = 'hidden';
    leaves.forEach((l) => { l.style.visibility = ''; });
    const w = c.width / p.width;
    const swing = [{ transform: 'rotateY(0deg)' }, { transform: `rotateY(-180deg) scaleX(${w})` }];
    await Promise.all([run(fly, swing, 780), ...leaves.map((l, i) => run(l, [{ transform: 'rotateY(0deg)' }, { transform: 'rotateY(-90deg)' }], 420, 'ease-in', 200 + i * 130))]);
    if (live && end === mine) { finish(); cover.animate([{ opacity: .6 }, { opacity: 1 }], 160); }
  }

  /* turn(root, dir, draw): draw() replaces the contents of root, then the old or new page swings over. */
  function turn(root, dir, draw) {
    finish();
    const old = root.querySelector('.page');
    if (still() || !old || !dir) { draw(); return; }
    const was = ghost(old); draw();
    const now = root.querySelector('.page'); if (!now) return;
    const r = now.getBoundingClientRect(), h = Math.min(r.height, innerHeight - r.top);
    const stage = el('stage', document.body);
    const place = (n) => { n.classList.add('leaf'); n.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${h}px`; stage.append(n); return n; };
    end = () => stage.remove();
    const mine = end, flat = 'rotateY(0deg)', up = 'rotateY(-95deg)';
    let leaf;
    if (dir > 0) leaf = place(was); else { place(was); leaf = place(ghost(now)); }
    run(leaf, dir > 0 ? [{ transform: flat }, { transform: up }] : [{ transform: up }, { transform: flat }], 460, dir > 0 ? 'cubic-bezier(.5,0,.8,.6)' : 'cubic-bezier(.2,.5,.4,1)')
      .then(() => { if (end === mine) finish(); });
  }
  addEventListener('resize', finish); addEventListener('wheel', finish, { passive: true });
  window.BOOK = { open, turn, finish };
})();
