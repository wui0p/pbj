// ENG / 中文 (top bar): opens the same page in the other language AT THE SAME PLACE, with the same things open.
//
// Both languages have the same page structure (only some text differs), so before leaving we note the element a
// third of the way down the screen (as a path of child positions from <body>) and how far into it we were, plus
// what was open: Misc questions / series (<details>), a teaching job, the SNN demo. The new page reopens those and
// scrolls that element back to the same spot, again once fonts and images have loaded (unless you've scrolled).
// The #part of the address is kept, but only put back after landing, so the pages' own "#… on arrival" jumps
// don't take over.

const KEY = 'pbj:lang-switch';
const LINE = 0.33; // the line we hold steady: a third of the way down the screen

interface Saved {
  to: string; // the path we're going to
  at: number; // when (a stale note is ignored)
  path: number[];
  frac: number; // how far down that element the line was (0 = its top, 1 = its bottom)
  open: string[]; // ids of open <details>
  job?: string; // the open teaching job's id
  demo?: boolean; // the SNN demo shown
  hash: string;
}

const isFixed = (el: Element | null) => {
  for (; el && el !== document.body; el = el.parentElement) if (getComputedStyle(el).position === 'fixed') return true;
  return false;
};

/** the element under the line (not the top bar, the fixed boards, or a note box) */
function elementAtLine(y: number): HTMLElement | null {
  for (const x of [0.5, 0.3, 0.7, 0.15, 0.85].map((f) => innerWidth * f)) {
    for (const el of document.elementsFromPoint(x, y)) {
      if (el === document.body || el === document.documentElement || !(el instanceof HTMLElement)) continue;
      if (el.closest('.sitebar, .art-notes') || isFixed(el)) continue;
      return el;
    }
  }
  return null;
}

const pathOf = (el: Element) => {
  const path: number[] = [];
  for (let e: Element | null = el; e && e !== document.body; e = e.parentElement) {
    path.unshift(Array.prototype.indexOf.call(e.parentElement?.children ?? [], e));
  }
  return path;
};

/** follow the path as far as it goes */
const elementAt = (path: number[]) => {
  let el: Element = document.body;
  for (const i of path) {
    const next = el.children[i];
    if (!next) break;
    el = next;
  }
  return el === document.body ? null : (el as HTMLElement);
};

function save(to: string) {
  const y = innerHeight * LINE;
  const el = elementAtLine(y);
  if (!el) return;
  const r = el.getBoundingClientRect();
  const job = document.querySelector<HTMLElement>('[data-job][aria-expanded="true"]');
  const demo = document.querySelector<HTMLElement>('[data-demo-toggle][aria-expanded="true"]');
  const saved: Saved = {
    to,
    at: Date.now(),
    path: pathOf(el),
    frac: r.height ? (y - r.top) / r.height : 0,
    open: [...document.querySelectorAll<HTMLDetailsElement>('details[open][id]')].map((d) => d.id),
    job: job?.id || undefined,
    demo: !!demo,
    hash: location.hash,
  };
  try {
    sessionStorage.setItem(KEY, JSON.stringify(saved));
  } catch {
    /* private mode: just switch */
  }
}

function restore() {
  let saved: Saved | null = null;
  try {
    saved = JSON.parse(sessionStorage.getItem(KEY) ?? 'null');
    sessionStorage.removeItem(KEY);
  } catch {
    return;
  }
  if (!saved || saved.to !== location.pathname || Date.now() - saved.at > 15000) return;
  const s = saved;

  // reopen what was open (their own code may start a scroll: ours below wins)
  for (const id of s.open) {
    const d = document.getElementById(id);
    if (d instanceof HTMLDetailsElement) d.open = true;
  }
  if (s.job) document.getElementById(s.job)?.click();
  if (s.demo) document.querySelector<HTMLElement>('[data-demo-toggle]')?.click();

  let moved = false;
  const stop = () => (moved = true);
  ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach((t) => addEventListener(t, stop, { once: true, passive: true }));

  const place = () => {
    if (moved) return;
    const el = elementAt(s.path);
    if (!el) return;
    const r = el.getBoundingClientRect();
    const target = scrollY + r.top + r.height * s.frac - innerHeight * LINE;
    window.scrollTo({ top: Math.max(0, target), behavior: 'instant' });  };

  // after the opened things' own scrolls (next frames), then again as the page settles
  requestAnimationFrame(() => requestAnimationFrame(place));
  [250, 600, 1100].forEach((ms) => setTimeout(place, ms));
  addEventListener('load', () => setTimeout(place, 50), { once: true });
  document.fonts?.ready.then(() => setTimeout(place, 50));

  if (s.hash) history.replaceState(history.state, '', s.hash);
}

export function initLangSwitch() {
  document.querySelectorAll<HTMLAnchorElement>('[data-lang-switch]').forEach((a) =>
    a.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) {
        // a new tab: no place to keep, but keep the #part
        if (location.hash) a.hash = location.hash;
        return;
      }
      a.hash = '';
      save(a.pathname);
    }),
  );
  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', restore, { once: true });
  else setTimeout(restore);
}
