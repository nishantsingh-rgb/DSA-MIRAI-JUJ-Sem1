/**
 * "Data in motion": after each step, figure out where every new value came from and fly a copy
 * of it across the screen — a swap looks like two boxes trading values, a copy looks like a value
 * travelling from one box to another, a print sends the value to the screen.
 *
 * Everything works on the rendered DOM, so the memory panel just has to tag its boxes:
 *   [data-cell="owner:path"]  one array / string / map cell's value
 *   [data-var="id"]           a plain variable's value
 */
import type { FrameSnap, SnapVal, Step } from '../engine';

const valText = (v: SnapVal | undefined): string | null =>
  !v ? null : v.k === 'v' ? v.text : v.k === 'str' ? JSON.stringify(v.text) : v.k === 'uninit' ? '?' : null;

function findVar(frames: FrameSnap[], id: number) {
  for (const f of frames) for (const v of f.vars) if (v.id === id) return v;
  return null;
}

/** The text of one cell (owner + path) in a snapshot, or null if it doesn't exist there. */
function cellText(frames: FrameSnap[], owner: number, path: number[]): string | null {
  const v = findVar(frames, owner);
  if (!v) return null;
  let cur: SnapVal = v.val;
  for (const i of path) {
    if (cur.k === 'list' || cur.k === 'map') {
      const it = cur.items[i];
      if (!it) return null;
      cur = it.v;
    } else if (cur.k === 'str') {
      return i < cur.text.length ? cur.text[i] : null;
    } else return null;
  }
  return valText(cur);
}

/** Names that appear in the code of the current line(s), ignoring strings and comments. */
function lineWords(source: string, step: Step): Set<string> {
  const lines = source.split('\n').slice(step.line - 1, Math.max(step.line, step.endLine));
  const code = lines
    .join('\n')
    .replace(/\/\/.*$/gm, '')
    .replace(/"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'/g, ' ');
  return new Set(code.match(/[A-Za-z_]\w*/g) ?? []);
}

interface Spot {
  el: HTMLElement;
  text: string;
  key: string;
}

export interface FlightOptions {
  root: HTMLElement; // the player: chips are added here so they also show in full screen
  memory: HTMLElement;
  step: Step;
  prev: Step;
  source: string;
  speed: number;
}

const ASSIGNISH = new Set(['assign', 'decl', 'expr', 'input']);

export function playFlights({ root, memory, step, prev, source, speed }: FlightOptions) {
  // a new step: land anything still in the air from the previous one straight away
  root.querySelectorAll<HTMLElement>('.flychip').forEach((c) => c.getAnimations().forEach((an) => an.finish()));
  // follow the playback speed: slow speeds get slow, easy-to-follow flights
  const dur = Math.round(Math.min(2400, 620 / Math.max(0.25, speed)));
  if (speed >= 4 || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // a reference (e.g. `vector<int> &arr`) shows the same cells in two frames: use the innermost
  // one, which is the function that is running now (frames render outermost first)
  const last = (sel: string) => {
    const all = memory.querySelectorAll<HTMLElement>(sel);
    return all.length ? all[all.length - 1] : null;
  };
  const cellEl = (owner: number, path: number[]) => last(`[data-cell="${owner}:${path.join('.')}"]`);
  const varEl = (id: number) => last(`[data-var="${id}"]`);
  const words = lineWords(source, step);

  // ---------- where values were read from in this step ----------
  const seen = new Set<string>();
  const reads: Spot[] = [];
  for (const a of step.access) {
    if (a.mode !== 'r') continue;
    const key = `${a.owner}:${a.path.join('.')}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const el = cellEl(a.owner, a.path);
    const text = cellText(prev.frames, a.owner, a.path);
    if (el && text !== null) reads.push({ el, text, key });
  }
  // plain variables named on this line (the engine doesn't log reads of plain variables)
  const named: (Spot & { id: number })[] = [];
  for (const f of prev.frames) {
    for (const v of f.vars) {
      if (!words.has(v.name)) continue;
      const el = varEl(v.id);
      const text = valText(v.val);
      if (el && text !== null && text !== '?') named.push({ el, text, key: `v${v.id}`, id: v.id });
    }
  }

  // ---------- what was written ----------
  const writes: Spot[] = [];
  const wseen = new Set<string>();
  for (const a of step.access) {
    if (a.mode !== 'w') continue;
    const key = `${a.owner}:${a.path.join('.')}`;
    if (wseen.has(key)) continue;
    wseen.add(key);
    const el = cellEl(a.owner, a.path);
    const text = cellText(step.frames, a.owner, a.path);
    if (el && text !== null) writes.push({ el, text, key });
  }
  for (const id of step.changed) {
    const el = varEl(id);
    const v = findVar(step.frames, id);
    const text = v ? valText(v.val) : null;
    if (el && text !== null) writes.push({ el, text, key: `v${id}` });
  }

  // ---------- comparisons: the two compared cells lean towards each other ----------
  if ((step.kind === 'branch' || step.kind === 'loop') && reads.length === 2 && !writes.length) {
    nudge(reads[0].el, reads[1].el, dur);
  }

  // ---------- prints: values fly to the screen ----------
  if (step.kind === 'print' && step.printed) {
    const screen = root.querySelectorAll<HTMLElement>('.panel--screen .is-new');
    const target = screen[screen.length - 1];
    if (target) {
      const printed = step.printed;
      const from = [...reads, ...named.filter((n) => printed.includes(n.text))].slice(0, 3);
      from.forEach((s, i) => chip(root, s.el, target, s.text, { dur, delay: i * 70, arc: -26 }));
    }
    return;
  }

  if (!ASSIGNISH.has(step.kind) || !writes.length) return;

  // ---------- copies / swaps: match each new value with the box it came from ----------
  const pairs: { from: Spot; to: Spot }[] = [];
  for (const w of writes) {
    const src = [...reads, ...named].find((s) => s.key !== w.key && s.text === w.text);
    if (src) pairs.push({ from: src, to: w });
  }
  if (pairs.length) {
    pairs.forEach((p, i) => {
      // two boxes feeding each other = a swap: send the values on opposite arcs so they visibly cross
      const swap = pairs.some((q) => q !== p && q.from.key === p.to.key && q.to.key === p.from.key);
      chip(root, p.from.el, p.to.el, p.to.text, { dur: swap ? dur * 1.25 : dur, arc: swap ? (i % 2 ? 34 : -34) : -28, hideDest: true });
    });
    return;
  }

  // ---------- calculations: the inputs flow into the result ----------
  if (writes.length === 1) {
    const w = writes[0];
    const inputs = [...reads, ...named].filter((s) => s.key !== w.key).slice(0, 3);
    inputs.forEach((s, i) => chip(root, s.el, w.el, s.text, { dur, delay: i * 80, arc: -24, fade: true }));
  }
}

interface ChipOpts {
  dur: number;
  delay?: number;
  arc?: number;
  hideDest?: boolean;
  /** the chip melts into the destination (an input to a calculation, not the final value) */
  fade?: boolean;
}

function chip(root: HTMLElement, from: HTMLElement, to: HTMLElement, text: string, o: ChipOpts) {
  const a = from.getBoundingClientRect();
  const b = to.getBoundingClientRect();
  if (!a.width || !b.width) return;
  const el = document.createElement('div');
  el.className = 'flychip';
  el.textContent = text;
  Object.assign(el.style, {
    left: `${a.left}px`,
    top: `${a.top}px`,
    minWidth: `${a.width}px`,
    height: `${a.height}px`,
    fontSize: getComputedStyle(from).fontSize,
  });
  root.appendChild(el);

  const dx = b.left + b.width / 2 - (a.left + a.width / 2);
  const dy = b.top + b.height / 2 - (a.top + a.height / 2);
  const s = Math.max(0.6, Math.min(1.6, b.height / a.height));
  const arc = o.arc ?? -28;

  if (o.hideDest) to.classList.add('is-landing');
  const anim = el.animate(
    [
      { transform: 'translate(0, 0) scale(1)', opacity: 0.0, offset: 0 },
      { transform: 'translate(0, 0) scale(1.12)', opacity: 1, offset: 0.12 },
      { transform: `translate(${dx / 2}px, ${dy / 2 + arc}px) scale(1.12)`, opacity: 1, offset: 0.55 },
      { transform: `translate(${dx}px, ${dy}px) scale(${s})`, opacity: o.fade ? 0 : 1, offset: 1 },
    ],
    { duration: o.dur, delay: o.delay ?? 0, easing: 'cubic-bezier(.45,.05,.3,1)', fill: 'both' },
  );
  const done = () => {
    el.remove();
    if (o.hideDest) {
      to.classList.remove('is-landing');
      to.animate([{ transform: 'scale(1.25)' }, { transform: 'scale(1)' }], { duration: 260, easing: 'cubic-bezier(.3,1.6,.5,1)' });
    }
  };
  anim.onfinish = done;
  anim.oncancel = done;
}

function nudge(x: HTMLElement, y: HTMLElement, dur: number) {
  const a = x.getBoundingClientRect();
  const b = y.getBoundingClientRect();
  const d = Math.sign(b.left - a.left) || 1;
  const n = Math.min(10, Math.abs(b.left - a.left) / 4) || 6;
  const kf = (s: number) => [
    { transform: 'translate(0, -3px)' },
    { transform: `translate(${s * n}px, -3px) rotate(${s * 4}deg)`, offset: 0.4 },
    { transform: 'translate(0, -3px)' },
  ];
  x.animate(kf(d), { duration: dur });
  y.animate(kf(-d), { duration: dur });
}
