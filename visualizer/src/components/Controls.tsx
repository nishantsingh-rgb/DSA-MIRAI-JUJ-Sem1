import { memo, useEffect, useState } from 'react';
import type { Player } from '../lib/usePlayer';
import { MAX_SPEED, MIN_SPEED } from '../lib/usePlayer';
import { IconCollapse, IconExpand, IconFirst, IconLast, IconNext, IconPause, IconPlay, IconPrev, IconSkip } from './Icons';

/** Transport bar: restart · back · play · forward · skip loop · end, a scrubber, speed and full screen. */
export const Controls = memo(function Controls({ p, inLoop, full, onFull }: { p: Player; inLoop: boolean; full: boolean; onFull: () => void }) {
  const pct = p.total > 1 ? (p.index / (p.total - 1)) * 100 : 0;
  return (
    <div className="controls" role="toolbar" aria-label="Playback controls">
      <div className="controls__buttons">
        <button className="cbtn" onClick={() => p.go(0)} disabled={p.index === 0} aria-label="Restart (Home)" title="Restart (Home)">
          <IconFirst />
        </button>
        <button className="cbtn" onClick={() => p.go(p.index - 1)} disabled={p.index === 0} aria-label="Step back (←)" title="Step back (←)">
          <IconPrev />
        </button>
        <button className="cbtn cbtn--play" onClick={p.toggle} aria-label={p.playing ? 'Pause (Space)' : 'Play (Space)'} title={p.playing ? 'Pause (Space)' : 'Play (Space)'}>
          {p.playing ? <IconPause size={22} /> : <IconPlay size={22} />}
        </button>
        <button className="cbtn" onClick={() => p.go(p.index + 1)} disabled={p.index >= p.total - 1} aria-label="Step forward (→)" title="Step forward (→)">
          <IconNext />
        </button>
        <button className="cbtn cbtn--text" onClick={p.skipLoop} disabled={!inLoop} title="Finish the current loop (L)" aria-label="Finish the current loop (L)">
          <IconSkip /> <span className="hide-sm">Finish loop</span>
        </button>
        <button className="cbtn" onClick={() => p.go(p.total - 1)} disabled={p.index >= p.total - 1} aria-label="Jump to end (End)" title="Jump to end (End)">
          <IconLast />
        </button>
      </div>

      <div className="controls__scrub">
        <span className="controls__count" aria-live="off">
          <b>{p.index + 1}</b>
          <span>/{p.total}</span>
        </span>
        <input
          type="range"
          className="scrub"
          min={0}
          max={Math.max(0, p.total - 1)}
          value={p.index}
          onChange={(e) => {
            p.setPlaying(false);
            p.go(Number(e.target.value));
          }}
          aria-label="Timeline"
          style={{ ['--pct' as string]: `${pct}%` }}
        />
      </div>

      <CustomSpeed speed={p.speed} setSpeed={p.setSpeed} />
      <button className={`cbtn${full ? ' is-on' : ''}`} onClick={onFull} aria-pressed={full} aria-label={full ? 'Exit full screen (F)' : 'Full screen (F)'} title={full ? 'Exit full screen (F)' : 'Full screen (F)'}>
        {full ? <IconCollapse /> : <IconExpand />}
      </button>
    </div>
  );
});

/** Type any speed, e.g. 0.15 for a very slow walk-through or 12 to race to the end. */
function CustomSpeed({ speed, setSpeed }: { speed: number; setSpeed: (s: number) => void }) {
  const [draft, setDraft] = useState(String(speed));
  useEffect(() => setDraft(String(speed)), [speed]);
  const apply = () => {
    const v = Number(draft.replace(',', '.').replace(/x$/i, ''));
    if (Number.isFinite(v) && v > 0) setSpeed(v);
    else setDraft(String(speed));
  };
  return (
    <label className={`cspeed${speed !== 1 ? ' is-on' : ''}`} title={`Type any speed from ${MIN_SPEED}× to ${MAX_SPEED}× (e.g. 0.15), then press Enter. Arrow keys change it by 0.05.`}>
      <span className="cspeed__label">Speed</span>
      <input
        className="cspeed__input"
        type="number"
        inputMode="decimal"
        min={MIN_SPEED}
        max={MAX_SPEED}
        step={0.05}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={apply}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            apply();
            e.currentTarget.blur();
          } else if (e.key === 'Escape') {
            setDraft(String(speed));
            e.currentTarget.blur();
          }
        }}
        aria-label="Custom speed"
      />
      <span className="cspeed__x">×</span>
    </label>
  );
}
