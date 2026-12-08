import { useLayoutEffect, useRef, type ReactNode } from 'react';

/** Below this width the panels stack and grow with their content, so there is nothing to fit. */
const STACKED = '(max-width: 860px)';

/**
 * Shrinks its content (and, with `max` > 1, enlarges it) so it fits the space it is given.
 *
 * The content is laid out at its natural size inside a box that is 1/scale times wider, then
 * scaled down with a transform, so text re-wraps to use the extra width. Layout sizes
 * (offsetHeight / scrollWidth) are unaffected by transforms, which keeps the maths exact in every
 * browser. If even `min` is not small enough, the outer box scrolls as before.
 */
export function Fit({
  children,
  min = 0.6,
  max = 1,
  off = false,
  className = '',
}: {
  children: ReactNode;
  min?: number;
  /** above 1 the content may also grow (used when one panel has the whole screen) */
  max?: number;
  off?: boolean;
  className?: string;
}) {
  const outer = useRef<HTMLDivElement>(null);
  const sizer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const scale = useRef(1);

  useLayoutEffect(() => {
    const o = outer.current!;
    const s = sizer.current!;
    const i = inner.current!;
    const stacked = window.matchMedia(STACKED);

    const apply = (k: number) => {
      scale.current = k;
      i.style.width = k === 1 ? '' : `${o.clientWidth / k}px`;
      i.style.transform = k === 1 ? '' : `scale(${k})`;
      s.style.height = k === 1 ? '' : `${Math.ceil(i.offsetHeight * k)}px`;
      o.dataset.scale = k.toFixed(2);
    };

    let busy = false;
    const fit = () => {
      if (busy) return;
      busy = true;
      try {
        const W = o.clientWidth;
        const H = o.clientHeight;
        if (off || stacked.matches || W === 0 || H === 0) return apply(1);
        // Content that wraps (memory boxes) changes shape with the scale, so the height is not a
        // smooth function of it: remember the biggest scale that really fitted instead of trusting
        // the last guess (which can bounce between two layouts).
        let k = scale.current;
        let best = 0;
        for (let n = 0; n < 8; n++) {
          apply(k);
          // layout size of the content at this width (transforms don't affect these);
          // on screen the content is (h * k) tall and (w * k) wide
          const h = i.offsetHeight;
          const w = i.scrollWidth;
          const byW = w > W / k + 1 ? W / w : Infinity;
          const fits = h * k <= H + 1 && byW === Infinity;
          if (fits) best = Math.max(best, k);
          let next = Math.max(min, Math.min(max, H / h, byW));
          if (fits && next <= k + 0.01) break; // fits and can't grow any more
          if (!fits && k <= min + 0.001) break; // already as small as allowed
          if (Math.abs(next - k) < 0.01) next = fits ? k : k - 0.03; // nudge out of a stall
          if (next <= best) break; // a bigger scale was already shown not to fit
          k = Math.max(min, next);
        }
        apply(best || min);
      } finally {
        busy = false;
      }
    };

    // start from full size so a shrunken scale can grow again when content gets smaller
    const refit = () => {
      apply(1);
      fit();
    };
    refit();
    const ro = new ResizeObserver(fit);
    ro.observe(o);
    ro.observe(i.firstElementChild ?? i);
    const mo = new MutationObserver(refit);
    mo.observe(i, { childList: true, subtree: true, characterData: true });
    stacked.addEventListener('change', refit);
    return () => {
      ro.disconnect();
      mo.disconnect();
      stacked.removeEventListener('change', refit);
    };
  }, [min, max, off]);

  return (
    <div className={`fit ${className}`} ref={outer}>
      <div className="fit__sizer" ref={sizer}>
        <div className="fit__inner" ref={inner}>
          {children}
        </div>
      </div>
    </div>
  );
}
