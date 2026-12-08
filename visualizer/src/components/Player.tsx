import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { analyze, applyKnob, type Knob } from '../engine';
import type { ProgramEntry } from '../lib/catalog';
import { Markup, plain } from '../lib/markup';
import { usePlayer } from '../lib/usePlayer';
import { CodePanel } from './CodePanel';
import { Controls } from './Controls';
import { Fit } from './Fit';
import { IconClose, IconCollapse, IconEdit, IconExpand, IconKeyboard, IconMinus, IconPlus, IconReset, IconShield } from './Icons';
import { MemoryPanel } from './MemoryPanel';
import { ScreenPanel } from './ScreenPanel';
import { ThinkingPanel } from './ThinkingPanel';
import { store } from '../lib/storage';

type PanelName = 'code' | 'screen' | 'think' | 'memory';
const PANELS: PanelName[] = ['code', 'screen', 'think', 'memory'];
const PANEL_LABEL: Record<PanelName, string> = { code: 'Code', screen: 'Screen', think: "What's happening", memory: 'Memory' };

/**
 * Grid for the panels that are still shown. Code (when shown) is a full-height column on the left;
 * with all three of the others, Screen and What's happening share the middle column; otherwise each
 * remaining panel gets its own full-height column, so space goes sideways rather than downwards.
 */
function stageLayout(shown: PanelName[]) {
  const cols: { rows: [PanelName, PanelName]; fr: number }[] = [];
  if (shown.includes('code')) cols.push({ rows: ['code', 'code'], fr: 1.08 });
  const rest = shown.filter((n) => n !== 'code');
  if (rest.length === 3) {
    cols.push({ rows: ['screen', 'think'], fr: 1 }, { rows: ['memory', 'memory'], fr: 0.92 });
  } else {
    for (const n of rest) cols.push({ rows: [n, n], fr: n === 'memory' ? 1.15 : 1 });
  }
  return {
    areas: [0, 1].map((r) => `'${cols.map((c) => c.rows[r]).join(' ')}'`).join(' '),
    cols: cols.map((c) => `minmax(0, ${c.fr}fr)`).join(' '),
  };
}

/** The full interactive visualizer for one program. */
export function Player({ program }: { program: ProgramEntry }) {
  const [source, setSource] = useState(program.source);
  const [draft, setDraft] = useState(program.source);
  const [editing, setEditing] = useState(false);
  const [input, setInput] = useState(program.input ?? '');
  const [inputDraft, setInputDraft] = useState(program.input ?? '');

  // reset everything when navigating to another program
  useEffect(() => {
    setSource(program.source);
    setDraft(program.source);
    setEditing(false);
    setInput(program.input ?? '');
    setInputDraft(program.input ?? '');
  }, [program]);

  const analysis = useMemo(() => analyze(source, input), [source, input]);
  const trace = analysis.trace;
  const p = usePlayer(trace);
  const step = p.step;
  const prev = trace && p.index > 0 ? trace.steps[p.index - 1] : null;

  // animate data moving only when we arrived here by stepping forward one step
  const lastIndex = useRef(p.index);
  const flow = lastIndex.current + 1 === p.index;
  useEffect(() => {
    lastIndex.current = p.index;
  }, [p.index]);

  const nested = useMemo(() => !!trace?.steps.some((s) => s.loops.length >= 2), [trace]);
  const [modeChoice, setModeChoice] = useState<'auto' | 'grid' | 'terminal'>('auto');
  const mode = modeChoice === 'auto' ? (nested ? 'grid' : 'terminal') : modeChoice;

  const pristine = source === program.source && input === (program.input ?? '');
  const verified = pristine && trace && !trace.error && program.expectedOutput !== null && trace.stdout === program.expectedOutput;

  // shrink panel contents to fit (students can switch it off to get full-size text + scrolling)
  const [fitOn, setFitOn] = useState(() => store.get('dryrun:fit', true));
  const toggleFit = () => {
    store.set('dryrun:fit', !fitOn);
    setFitOn(!fitOn);
  };

  // ---------- full screen ----------
  const root = useRef<HTMLDivElement>(null);
  const [full, setFull] = useState(false);
  const toggleFull = useCallback(() => {
    const el = root.current;
    if (!el) return;
    if (document.fullscreenElement) {
      void document.exitFullscreen();
    } else if (full) {
      setFull(false);
    } else if (el.requestFullscreen && document.fullscreenEnabled) {
      // real full screen; if the browser refuses, fall back to filling the window
      el.requestFullscreen().catch(() => setFull(true));
    } else {
      setFull(true); // e.g. iPhone Safari: no Fullscreen API for elements
    }
  }, [full]);
  // ---------- which panels are shown ----------
  const [hidden, setHidden] = useState<PanelName[]>(() => store.get<PanelName[]>('dryrun:hidden', []).filter((n) => PANELS.includes(n)));
  const setHiddenSaved = (h: PanelName[]) => {
    store.set('dryrun:hidden', h);
    setHidden(h);
  };
  const hidePanel = (name: PanelName) => {
    if (PANELS.filter((n) => !hidden.includes(n) && n !== name).length === 0) return; // keep at least one
    setHiddenSaved([...hidden, name]);
  };
  const showPanel = (name: PanelName) => setHiddenSaved(hidden.filter((n) => n !== name));
  const grid = useMemo(() => stageLayout(PANELS.filter((n) => !hidden.includes(n))), [hidden]);

  // one panel on its own, filling the whole screen
  const [solo, setSolo] = useState<PanelName | null>(null);
  const soloMadeFull = useRef(false);
  const openSolo = (name: PanelName) => {
    setSolo(name);
    if (!full && !document.fullscreenElement) {
      soloMadeFull.current = true;
      toggleFull();
    }
  };
  const closeSolo = useCallback(() => {
    setSolo(null);
    if (soloMadeFull.current) {
      soloMadeFull.current = false;
      if (document.fullscreenElement) void document.exitFullscreen();
      setFull(false);
    }
  }, []);
  useEffect(() => {
    if (!full) {
      setSolo(null);
      soloMadeFull.current = false;
    }
  }, [full]);
  const panelCls = (name: PanelName) => `panel panel--${name}${solo === name ? ' is-max' : ''}${hidden.includes(name) && solo !== name ? ' is-hidden' : ''}`;
  const maxBtn = (name: PanelName, label: string) => (
    <>
      {!solo && (
        <button className="panel__max panel__close" onClick={() => hidePanel(name)} title={`Hide ${label} (bring it back from the bar above)`} aria-label={`Hide ${label}`}>
          <IconClose size={14} />
        </button>
      )}
      {maxBtnInner(name, label)}
    </>
  );
  const maxBtnInner = (name: PanelName, label: string) => (
    <button
      className="panel__max"
      onClick={() => (solo === name ? closeSolo() : openSolo(name))}
      title={solo === name ? 'Back to all panels (Esc)' : `Full screen: ${label}`}
      aria-label={solo === name ? 'Back to all panels' : `Show ${label} in full screen`}
      aria-pressed={solo === name}
    >
      {solo === name ? <IconCollapse size={14} /> : <IconExpand size={14} />}
    </button>
  );

  useEffect(() => {
    const sync = () => setFull(!!root.current && document.fullscreenElement === root.current);
    document.addEventListener('fullscreenchange', sync);
    return () => document.removeEventListener('fullscreenchange', sync);
  }, []);
  useEffect(() => {
    if (!full || document.fullscreenElement) return;
    // window-filling fallback: stop the page behind it from scrolling
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [full]);

  // ---------- size the player to the window ----------
  // The stage gets whatever height is left after the tweak bar, narration and controls, so the
  // whole player fits on screen at once (the page above it scrolls away).
  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const size = () => {
      const stage = el.querySelector<HTMLElement>('.stage');
      if (!stage) return;
      const topbar = document.querySelector<HTMLElement>('.topbar')?.offsetHeight ?? 0;
      const others = el.offsetHeight - stage.offsetHeight;
      const h = Math.max(420, Math.min(1100, window.innerHeight - topbar - others - 16));
      el.style.setProperty('--stage-h', `${h}px`);
    };
    size();
    const ro = new ResizeObserver(size);
    for (const c of Array.from(el.children)) if (!c.classList.contains('stage')) ro.observe(c);
    window.addEventListener('resize', size);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', size);
    };
  }, [trace, editing]);

  // when playback starts, bring the whole player into view
  useEffect(() => {
    const el = root.current;
    if (!p.playing || !el || full || window.matchMedia('(max-width: 860px)').matches) return;
    const topbar = document.querySelector<HTMLElement>('.topbar')?.offsetHeight ?? 0;
    const top = el.getBoundingClientRect().top + window.scrollY - topbar - 8;
    if (Math.abs(window.scrollY - top) > 24) window.scrollTo({ top, behavior: 'smooth' });
  }, [p.playing, full]);

  // keyboard shortcuts
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest('input, textarea, select, [contenteditable]') || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === ' ' || e.key === 'k') {
        e.preventDefault();
        p.toggle();
      } else if (e.key === 'ArrowRight' || e.key === '.') {
        e.preventDefault();
        p.setPlaying(false);
        p.go(p.index + 1);
      } else if (e.key === 'ArrowLeft' || e.key === ',') {
        e.preventDefault();
        p.setPlaying(false);
        p.go(p.index - 1);
      } else if (e.key === 'Home') {
        e.preventDefault();
        p.go(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        p.go(p.total - 1);
      } else if (e.key === 'l' || e.key === 'L') {
        p.skipLoop();
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        toggleFull();
      } else if (e.key === 'Escape' && solo && !document.fullscreenElement) {
        closeSolo();
      } else if (e.key === 'Escape' && full && !document.fullscreenElement) {
        setFull(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [p, full, toggleFull, solo, closeSolo]);

  const knobValue = useCallback(
    (k: Knob) => {
      const m = source.slice(k.start, k.end);
      return Number(m);
    },
    [source],
  );
  const bump = (k: Knob, delta: number) => {
    const v = knobValue(k);
    const next = Math.max(-999, Math.min(999, Math.round((v + delta) * 100) / 100));
    const s = applyKnob(source, k, next);
    setSource(s);
    setDraft(s);
  };

  const runDraft = () => {
    setSource(draft);
    setEditing(false);
  };

  // ---------- compile error / unsupported feature fallback ----------
  if (!trace || analysis.syntaxError) {
    const err = analysis.syntaxError!;
    return (
      <div className="player player--error">
        <div className="callout callout--no">
          <strong>Can't animate this code yet.</strong> {err.message} (line {err.line}).
          {!pristine && ' Check your edit, or reset to the original program.'}
        </div>
        <div className="player__fallback">
          <div className="panel">
            <div className="panel__head">
              <h3>Code</h3>
              {!pristine && (
                <button className="btn btn--ghost btn--sm" onClick={() => (setSource(program.source), setDraft(program.source))}>
                  <IconReset size={14} /> Reset
                </button>
              )}
            </div>
            {editing || !pristine ? (
              <Editor draft={draft} setDraft={setDraft} onRun={runDraft} onCancel={() => (setDraft(program.source), setSource(program.source), setEditing(false))} />
            ) : (
              <CodePanel source={source} steps={[]} index={0} errorLine={err.line} />
            )}
          </div>
          {program.expectedOutput !== null && pristine && (
            <div className="panel">
              <div className="panel__head">
                <h3>Real output (from the C++ compiler)</h3>
              </div>
              <pre className="screen screen--terminal screen__pre">{program.expectedOutput}</pre>
            </div>
          )}
        </div>
      </div>
    );
  }

  const inLoop = !!step?.loops.length;

  return (
    <div className={`player${full ? ' is-full' : ''}`} ref={root}>
      {/* ---- tweak bar: knobs, input, edit ---- */}
      <div className="tweaks">
        {analysis.knobs.length > 0 && (
          <div className="tweaks__group" aria-label="Try different starting values">
            <span className="tweaks__label">Try changing</span>
            {analysis.knobs.map((k) => {
              const v = knobValue(k);
              const stepBy = k.isFloat && !Number.isInteger(v) ? 0.5 : 1;
              return (
                <span className="knob" key={k.name}>
                  <code>{k.name}</code>
                  <button className="knob__btn" aria-label={`Decrease ${k.name}`} onClick={() => bump(k, -stepBy)}>
                    <IconMinus size={14} />
                  </button>
                  <span className="knob__val">{Number.isFinite(v) ? v : '?'}</span>
                  <button className="knob__btn" aria-label={`Increase ${k.name}`} onClick={() => bump(k, stepBy)}>
                    <IconPlus size={14} />
                  </button>
                </span>
              );
            })}
          </div>
        )}
        {program.usesInput && (
          <form
            className="tweaks__group tweaks__input"
            onSubmit={(e) => {
              e.preventDefault();
              setInput(inputDraft);
            }}
          >
            <label className="tweaks__label" htmlFor="stdin">
              <IconKeyboard size={15} /> User types
            </label>
            <input id="stdin" className="field" value={inputDraft} onChange={(e) => setInputDraft(e.target.value)} placeholder="e.g. 12 4" spellCheck={false} autoComplete="off" />
            <button className="btn btn--sm" type="submit" disabled={inputDraft === input}>
              Run
            </button>
          </form>
        )}
        {analysis.knobs.length === 0 && !program.usesInput && (
          <span className="tweaks__hint">Want to experiment? Edit the code and run your own version.</span>
        )}
        {hidden.length > 0 && (
          <div className="tweaks__group" aria-label="Hidden panels">
            <span className="tweaks__label">Hidden</span>
            {hidden.map((n) => (
              <button key={n} className="btn btn--ghost btn--sm" onClick={() => showPanel(n)} title="Show this panel again">
                <IconPlus size={13} /> {PANEL_LABEL[n]}
              </button>
            ))}
          </div>
        )}
        <div className="tweaks__group tweaks__right">
          {!pristine && (
            <button
              className="btn btn--ghost btn--sm"
              onClick={() => {
                setSource(program.source);
                setDraft(program.source);
                setInput(program.input ?? '');
                setInputDraft(program.input ?? '');
                setEditing(false);
              }}
            >
              <IconReset size={14} /> Reset
            </button>
          )}
          <button className={`btn btn--ghost btn--sm${editing ? ' is-on' : ''}`} onClick={() => (editing ? runDraft() : setEditing(true))}>
            <IconEdit size={14} /> {editing ? 'Run my code' : 'Edit code'}
          </button>
          <button
            className={`btn btn--ghost btn--sm hide-sm${fitOn ? ' is-on' : ''}`}
            onClick={toggleFit}
            aria-pressed={fitOn}
            title={fitOn ? 'Panels shrink their contents to fit. Click for full-size text with scrolling.' : 'Click to shrink each panel so everything fits without scrolling'}
          >
            Fit: {fitOn ? 'on' : 'off'}
          </button>
          <button
            className={`btn btn--sm${full ? ' is-on' : ''}`}
            onClick={toggleFull}
            title={full ? 'Exit full screen (F or Esc)' : 'Full screen (F)'}
            aria-pressed={full}
          >
            {full ? <IconCollapse size={14} /> : <IconExpand size={14} />} {full ? 'Exit full screen' : 'Full screen'}
          </button>
        </div>
      </div>

      {/* ---- narration ---- */}
      {step && (
        <div className={`narration kind-${step.kind}`} aria-live="polite" aria-atomic="true">
          <span className="narration__line">Line {step.line}</span>
          <p className="narration__text" key={p.index} aria-label={plain(step.text)}>
            <Markup text={step.text} />
          </p>
        </div>
      )}

      {/* ---- stage ---- */}
      <div
        className={`stage${solo ? ' is-solo' : ''}${hidden.length ? ' is-custom' : ''}`}
        style={hidden.length ? { ['--areas' as string]: grid.areas, ['--cols' as string]: grid.cols } : undefined}
      >
        <section className={panelCls('code')} aria-label="Code">
          <div className="panel__head">
            <h3>Code</h3>
            <span className="panel__hint hide-sm">click a line to jump to it</span>
            {maxBtn('code', 'code')}
          </div>
          {editing ? (
            <Editor draft={draft} setDraft={setDraft} onRun={runDraft} onCancel={() => (setDraft(source), setEditing(false))} />
          ) : (
            <Fit off={!fitOn} min={0.6} max={solo === 'code' ? 1.7 : 1} className="fit--code">
              <CodePanel source={source} steps={trace.steps} index={p.index} onLineClick={(l) => (p.setPlaying(false), p.runToLine(l))} errorLine={trace.error?.line} />
            </Fit>
          )}
        </section>

        <section className={panelCls('screen')} aria-label="Screen output">
          <div className="panel__head">
            <h3>Screen</h3>
            <div className="seg-toggle" role="radiogroup" aria-label="Screen view">
              <button role="radio" aria-checked={mode === 'grid'} className={mode === 'grid' ? 'is-on' : ''} onClick={() => setModeChoice('grid')}>
                Grid
              </button>
              <button role="radio" aria-checked={mode === 'terminal'} className={mode === 'terminal' ? 'is-on' : ''} onClick={() => setModeChoice('terminal')}>
                Terminal
              </button>
            </div>
            {maxBtn('screen', 'screen')}
          </div>
          <Fit off={!fitOn} min={0.6} max={solo === 'screen' ? 2 : 1}>
            <ScreenPanel trace={trace} index={p.index} mode={mode} />
          </Fit>
          {verified && p.index === p.total - 1 && (
            <div className="verified" title="The visualizer's output was compared with the real compiled program">
              <IconShield size={15} /> Matches the real C++ compiler, character for character
            </div>
          )}
        </section>

        <section className={panelCls('think')} aria-label="What is happening now">
          <div className="panel__head">
            <h3>What's happening</h3>
            {maxBtn('think', "what's happening")}
          </div>
          <Fit off={!fitOn} min={0.7} max={solo === 'think' ? 1.6 : 1}>{step && <ThinkingPanel step={step} index={p.index} />}</Fit>
        </section>

        <section className={panelCls('memory')} aria-label="Memory">
          <div className="panel__head">
            <h3>Memory</h3>
            <span className="panel__hint hide-sm">each box is a variable</span>
            {maxBtn('memory', 'memory')}
          </div>
          <Fit off={!fitOn} min={0.55} max={solo === 'memory' ? 1.8 : 1}>{step && <MemoryPanel trace={trace} step={step} prev={prev} source={source} flow={flow} speed={p.speed} />}</Fit>
        </section>
      </div>

      {trace.error && trace.error.kind !== 'runtime' && (
        <div className="callout callout--no">
          <strong>Heads up:</strong> {trace.error.message}
        </div>
      )}

      <div className="dock">
        {step && (
          <div className="dock__narr" aria-hidden="true">
            <span className="narration__line">L{step.line}</span>
            <span>
              <Markup text={step.text} />
            </span>
          </div>
        )}
        <Controls p={p} inLoop={inLoop} full={full} onFull={toggleFull} />
      </div>
    </div>
  );
}

function Editor({ draft, setDraft, onRun, onCancel }: { draft: string; setDraft: (s: string) => void; onRun: () => void; onCancel: () => void }) {
  return (
    <div className="editor">
      <textarea
        className="editor__area"
        value={draft}
        spellCheck={false}
        autoCapitalize="off"
        autoCorrect="off"
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={(e) => {
          if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
            e.preventDefault();
            onRun();
          } else if (e.key === 'Tab') {
            e.preventDefault();
            const el = e.currentTarget;
            const { selectionStart: a, selectionEnd: b } = el;
            const next = draft.slice(0, a) + '    ' + draft.slice(b);
            setDraft(next);
            requestAnimationFrame(() => el.setSelectionRange(a + 4, a + 4));
          }
        }}
        aria-label="Edit the C++ code"
      />
      <div className="editor__bar">
        <span className="panel__hint">Ctrl/⌘ + Enter to run</span>
        <button className="btn btn--ghost btn--sm" onClick={onCancel}>
          Cancel
        </button>
        <button className="btn btn--sm" onClick={onRun}>
          Run my code
        </button>
      </div>
    </div>
  );
}
