import { motion, useInView } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

const FLOATING_BADGES = [
  { label: 'CS & IT', className: 'top-8 left-2 sm:left-4 -rotate-6', delay: 0 },
  { label: 'ECE', className: 'top-6 right-4 sm:right-8 rotate-6', delay: 0.4 },
  { label: 'EE', className: 'top-1/2 -left-1 sm:left-0 -translate-y-8 -rotate-12', delay: 0.8 },
  { label: 'ME', className: 'top-1/2 right-0 sm:right-2 -translate-y-4 rotate-12', delay: 1.1 },
  { label: 'DA & AI', className: 'bottom-14 left-3 sm:left-8 rotate-6', delay: 0.6 },
  { label: 'AIR 01', className: 'bottom-12 right-2 sm:right-6 -rotate-6', delay: 1.4 },
];

/**
 * Hero showcase featuring a large, unframed portrait of Alakh Pandey Sir
 * seamlessly blended into the dark background with floating GATE stream badges.
 */
export function EngineeringHeroGraphic() {
  return (
    <div className="relative mx-auto flex h-[340px] w-full max-w-[480px] select-none items-end justify-center sm:h-[420px] lg:h-[460px]">
      {/* Subtle ambient glow behind portrait */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(255,255,255,0.10),transparent_65%)]" />

      {/* Large unframed portrait seamlessly blended into black */}
      <motion.img
        src="/assets/alakh-pandey.jpg"
        alt="Alakh Pandey Sir — Founder, Physics Wallah"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 h-full w-auto max-w-full object-contain object-bottom [mask-image:radial-gradient(ellipse_78%_84%_at_50%_45%,black_58%,transparent_100%)]"
      />

      {/* Bottom smooth fade to black */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-20 bg-gradient-to-t from-black via-black/70 to-transparent" />

      {/* Floating tilted GATE stream elements around Alakh Sir */}
      {FLOATING_BADGES.map((badge) => (
        <motion.div
          key={badge.label}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{
            opacity: 1,
            scale: 1,
            y: [0, -6, 0],
          }}
          transition={{
            opacity: { duration: 0.4, delay: badge.delay * 0.25 },
            scale: { duration: 0.4, delay: badge.delay * 0.25 },
            y: {
              duration: 3.6 + badge.delay * 0.4,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: badge.delay,
            },
          }}
          className={`pointer-events-none absolute z-30 flex items-center gap-1.5 rounded-xl border border-zinc-700/80 bg-zinc-950/90 px-3 py-1.5 font-mono-tech text-[11px] font-semibold text-white shadow-[0_8px_24px_rgba(0,0,0,0.65)] backdrop-blur-md sm:px-3.5 sm:py-2 sm:text-xs ${badge.className}`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-white" />
          {badge.label}
        </motion.div>
      ))}
    </div>
  );
}

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  prefix?: string;
}

export function AnimatedCounter({ target, suffix = '', prefix = '' }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1100;
    const start = performance.now();

    let rafId = 0;
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {prefix}
      {value.toLocaleString()}
      {suffix}
    </span>
  );
}

export function SectionHeader({
  code,
  title,
  subtitle,
}: {
  code: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-7 flex flex-col gap-2.5 border-b border-zinc-800 pb-5 sm:mb-10 sm:gap-3 sm:pb-6 md:flex-row md:items-end md:justify-between">
      <div>
        <div className="mb-1.5 font-mono-tech text-[11px] tracking-[0.2em] text-zinc-500 uppercase sm:mb-2 sm:text-xs">
          {code}
        </div>
        <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl md:text-4xl">
          {title}
        </h2>
      </div>
      {subtitle && (
        <p className="max-w-md text-sm leading-relaxed text-zinc-400">{subtitle}</p>
      )}
    </div>
  );
}
