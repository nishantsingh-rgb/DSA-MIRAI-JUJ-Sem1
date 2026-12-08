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
        let k = scale.current;
        for (let n = 0; n < 4; n++) {
          // layout size of the content at the current width (transforms don't affect these)
          // on screen the content is (h * k) tall and (w * k) wide
          const h = i.offsetHeight;
          const w = i.scrollWidth;
          const boxW = W / k;
          const byH = H / h;
          const byW = w > boxW + 1 ? W / w : Infinity;
          const next = Math.max(min, Math.min(max, byH, byW));
          if (Math.abs(next - k) < 0.01) break;
          k = next;
          apply(k);
        }
        apply(k);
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
