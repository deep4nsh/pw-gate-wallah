import { motion, useInView } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

const FLOATING_BADGES = [
  { label: 'CS & IT', className: 'top-6 left-1 sm:top-8 sm:left-4 -rotate-6', delay: 0 },
  { label: 'ECE', className: 'top-5 right-1 sm:top-6 sm:right-8 rotate-6', delay: 0.4 },
  { label: 'EE', className: 'top-1/2 left-0 -translate-y-8 -rotate-12', delay: 0.8 },
  { label: 'ME', className: 'top-1/2 right-0 -translate-y-4 rotate-12', delay: 1.1 },
  { label: 'DA & AI', className: 'bottom-12 left-1 sm:bottom-14 sm:left-8 rotate-6', delay: 0.6 },
  { label: 'AIR 01', className: 'bottom-10 right-1 sm:bottom-12 sm:right-6 -rotate-6', delay: 1.4 },
];

/**
 * Hero showcase featuring a large, unframed portrait of Alakh Pandey Sir
 * seamlessly blended into the dark background with floating GATE stream badges.
 */
export function EngineeringHeroGraphic() {
  return (
    <div className="relative mx-auto flex h-[340px] w-full max-w-[480px] select-none items-end justify-center sm:h-[420px] lg:h-[460px]">
      {/* Subtle ambient PW Indigo glow behind portrait */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(90,75,218,0.28),transparent_68%)]" />

      {/* Large unframed transparent portrait with smooth bottom fade */}
      <motion.img
        src="/assets/alakh-pandey.png"
        alt="Alakh Pandey Sir — Founder, Physics Wallah"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 h-full w-auto max-w-full object-contain object-bottom drop-shadow-[0_0_32px_rgba(90,75,218,0.18)] [mask-image:linear-gradient(to_bottom,black_78%,transparent_100%)]"
      />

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
          className={`pointer-events-none absolute z-30 flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono-tech text-[11px] font-semibold shadow-[0_8px_24px_rgba(0,0,0,0.65)] backdrop-blur-md sm:px-4 sm:py-2 sm:text-xs ${
            badge.label === 'AIR 01'
              ? 'border-[#FBDE47]/60 bg-[#FBDE47]/15 text-[#FBDE47]'
              : 'border-[#5A4BDA]/45 bg-[#1B2124]/90 text-[#D2CCFF]'
          } ${badge.className}`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              badge.label === 'AIR 01' ? 'bg-[#FBDE47]' : 'bg-[#5A4BDA]'
            }`}
          />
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
    <div className="mb-7 flex flex-col gap-2.5 border-b border-zinc-800/90 pb-5 sm:mb-10 sm:gap-3 sm:pb-6 md:flex-row md:items-end md:justify-between">
      <div>
        <div className="mb-1.5 font-mono-tech text-[11px] tracking-[0.2em] text-[#D2CCFF]/80 uppercase sm:mb-2 sm:text-xs">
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
