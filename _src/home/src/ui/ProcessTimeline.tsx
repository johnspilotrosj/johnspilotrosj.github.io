import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from 'motion/react';

/**
 * The process, top to bottom in the order it happens, played by scrolling (John, 2026-12-19:
 * "make the site have the process in an animated style in chronological order when you scroll
 * down"). A line runs down the section and fills as you scroll; when it reaches a stop, that
 * stop's dot lights up and its card slides in. Scrolling back up plays it backwards.
 *
 * Still no 01-04 step numbers (John, same day: "make it look different than ethgrd"): each
 * card leads with what you have paid by then, and the order is carried by the line and by
 * "First / Then / After that / Last".
 *
 * Reduced motion: everything is simply shown, line full. Without JavaScript the page's
 * <noscript> style does the same (index.html).
 *
 * The front page is drawn at build time and again in the browser, and the two must match, so
 * nothing here reads the window while rendering: all of it happens in effects and motion values.
 */

export type Step = { paid: string; title: string; body: string };

const WHEN = ['First', 'Then', 'After that', 'Last'];
const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

export default function ProcessTimeline({ steps }: { steps: Step[] }) {
  const wrap = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  /* Where each dot sits, as a share of the section's height (0 = top, 1 = bottom). Measured
     after mount; until then an even spread. `layout` ticks when they change so the motion
     values below recompute. */
  const stops = useRef<number[]>(steps.map((_, i) => 0.1 + (0.8 * i) / Math.max(1, steps.length - 1)));
  const layout = useMotionValue(0);

  /* 0 when the section's top is 80% down the screen, 1 when its bottom is 55% down. */
  const { scrollYProgress } = useScroll({ target: wrap, offset: ['start 0.8', 'end 0.55'] });
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.4 });
  const progress = useMotionValue(0);

  useEffect(() => {
    if (reduced) { progress.set(1); return; }
    progress.set(smooth.get());
    return smooth.on('change', (v) => progress.set(v));
  }, [reduced, smooth, progress]);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const measure = () => {
      const box = el.getBoundingClientRect();
      if (!box.height) return;
      const centers = [...el.querySelectorAll<HTMLElement>('.tl-dot')].map((d) => {
        const r = d.getBoundingClientRect();
        return r.top + r.height / 2 - box.top;
      });
      if (centers.length < 2) return;
      stops.current = centers.map((c) => c / box.height);
      el.style.setProperty('--tl-top', `${centers[0]}px`);
      el.style.setProperty('--tl-h', `${centers[centers.length - 1] - centers[0]}px`);
      layout.set(layout.get() + 1);
    };
    measure();
    const watch = new ResizeObserver(measure);
    watch.observe(el);
    return () => watch.disconnect();
  }, [layout]);

  /* The line runs from the first dot to the last, so its tip is always where `progress` is. */
  const fill = useTransform([progress, layout], ([p]: number[]) => {
    const first = stops.current[0];
    const last = stops.current[stops.current.length - 1];
    return clamp01((p - first) / Math.max(0.0001, last - first));
  });

  return (
    <div ref={wrap} className="tl mt-12">
      <div className="tl-track" aria-hidden="true"><motion.div className="tl-fill" style={{ scaleY: fill }} /></div>
      <ol>
        {steps.map((s, i) => (
          <TimelineStep key={s.title} step={s} index={i} when={WHEN[i] ?? ''} progress={progress} layout={layout} stops={stops} />
        ))}
      </ol>
    </div>
  );
}

function TimelineStep({ step, index, when, progress, layout, stops }: {
  step: Step; index: number; when: string;
  progress: MotionValue<number>; layout: MotionValue<number>; stops: { current: number[] };
}) {
  /* 0 until the line is a little short of this stop, 1 once it gets there. The first stop is
     lit from the start, so the section never opens empty. */
  const on = useTransform([progress, layout], ([p]: number[]) => {
    if (index === 0) return 1;
    return clamp01((p - (stops.current[index] - 0.1)) / 0.1);
  });
  const side = index % 2 === 0 ? -1 : 1; // desktop: odd stops sit left of the line, even ones right
  const slide = useTransform(on, (v) => (1 - v) * 28 * side);
  const lift = useTransform(on, (v) => (1 - v) * 14);
  const dot = useTransform(on, (v) => 0.5 + v * 0.5);

  return (
    <li className="tl-step">
      <span className="tl-dot" aria-hidden="true"><motion.span className="tl-dot-on" style={{ opacity: on, scale: dot }} /></span>
      <motion.div className="tl-card on-sand rounded-2xl p-6 md:p-7" style={{ opacity: on, x: slide, y: lift }}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[13.5px] font-[600] text-mute">Paid so far</p>
            <p className="display mt-1.5 text-[2.7rem] text-lilac">{step.paid}</p>
          </div>
          <span className="eyebrow">{when}</span>
        </div>
        <h3 className="mt-5 border-t border-line pt-5 text-[20px] font-[680] leading-snug [font-stretch:108%]">{step.title}</h3>
        <p className="mt-3 text-[15.5px] leading-relaxed text-mute">{step.body}</p>
      </motion.div>
      <motion.p className="tl-when display text-violet" style={{ opacity: on }} aria-hidden="true">{when}</motion.p>
    </li>
  );
}
