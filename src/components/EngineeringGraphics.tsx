import { motion, useInView } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

/**
 * Precision monochrome engineering & GATE schematic graphic:
 * Combines logic-gate paths, signal waveform, binary/graph nodes, and coordinate grid.
 */
export function EngineeringHeroGraphic() {
  return (
    <div className="relative h-full w-full select-none overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950/90 p-4 sm:min-h-[340px] sm:p-5">
      {/* Subtle coordinate header */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-1.5 border-b border-zinc-800/80 pb-2.5 font-mono-tech text-[10px] sm:text-[11px] text-zinc-500">
        <span>GATE WALLAH · SYLLABUS ARCHITECTURE</span>
        <span className="flex items-center gap-1.5 text-zinc-300">
          <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
          5 STREAMS INDEXED
        </span>
      </div>

      {/* Main animated SVG schematic */}
      <svg
        viewBox="0 0 480 320"
        className="h-[195px] w-full sm:h-[240px] lg:h-[260px]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Background fine grid */}
        <defs>
          <pattern id="techGrid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
          </pattern>
          <linearGradient id="pulseGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.05)" />
            <stop offset="50%" stopColor="rgba(255,255,255,0.9)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.05)" />
          </linearGradient>
        </defs>
        <rect width="480" height="320" fill="url(#techGrid)" />

        {/* Orbital / Rotor Engineering Ring (ME / EE) */}
        <motion.circle
          cx="240"
          cy="155"
          r="102"
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="1"
          strokeDasharray="6 6"
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '240px 155px' }}
        />
        <motion.circle
          cx="240"
          cy="155"
          r="74"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="1"
          strokeDasharray="2 8"
          animate={{ rotate: -360 }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '240px 155px' }}
        />

        {/* Circuit Bus Lines (EC / EE) */}
        <motion.path
          d="M 24 88 H 128 L 154 114 H 204"
          stroke="rgba(255,255,255,0.35)"
          strokeWidth="1.5"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.4, ease: 'easeOut' }}
        />
        <motion.path
          d="M 24 222 H 120 L 148 196 H 204"
          stroke="rgba(255,255,255,0.35)"
          strokeWidth="1.5"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.6, ease: 'easeOut', delay: 0.15 }}
        />
        <motion.path
          d="M 276 155 H 356 L 384 126 H 456"
          stroke="rgba(255,255,255,0.45)"
          strokeWidth="1.5"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.4, ease: 'easeOut', delay: 0.25 }}
        />

        {/* Animated Signal Pulse along bus */}
        <motion.circle
          r="3.5"
          fill="#FFFFFF"
          initial={{ offsetDistance: '0%' }}
          animate={{ cx: [24, 128, 154, 204], cy: [88, 88, 114, 114] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'linear' }}
        />
        <motion.circle
          r="3.5"
          fill="#FFFFFF"
          animate={{ cx: [276, 356, 384, 456], cy: [155, 155, 126, 126] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'linear', delay: 0.8 }}
        />

        {/* Central Logic / Processor Core */}
        <rect
          x="198"
          y="112"
          width="84"
          height="86"
          rx="10"
          fill="#09090B"
          stroke="#FFFFFF"
          strokeWidth="1.5"
        />
        <rect
          x="208"
          y="122"
          width="64"
          height="66"
          rx="6"
          stroke="rgba(255,255,255,0.28)"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
        <text
          x="240"
          y="152"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="13"
          fontWeight="700"
          fontFamily="Space Grotesk, sans-serif"
        >
          GATE
        </text>
        <text
          x="240"
          y="170"
          textAnchor="middle"
          fill="#A1A1AA"
          fontSize="9.5"
          fontFamily="JetBrains Mono, monospace"
        >
          AIR // 01
        </text>

        {/* Graph / Binary Tree Nodes (CS / DA) */}
        {[
          { cx: 384, cy: 126, label: 'CS' },
          { cx: 432, cy: 84, label: 'DA' },
          { cx: 432, cy: 198, label: 'EC' },
          { cx: 64, cy: 88, label: 'EE' },
          { cx: 64, cy: 222, label: 'ME' },
        ].map((node, i) => (
          <g key={node.label}>
            <motion.circle
              cx={node.cx}
              cy={node.cy}
              r="18"
              fill="#000000"
              stroke="rgba(255,255,255,0.55)"
              strokeWidth="1.2"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 + i * 0.1, duration: 0.4 }}
            />
            <text
              x={node.cx}
              y={node.cy + 3.5}
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="10"
              fontFamily="JetBrains Mono, monospace"
              fontWeight="600"
            >
              {node.label}
            </text>
          </g>
        ))}

        {/* Oscilloscope Sine Waveform at bottom */}
        <motion.path
          d="M 24 284 Q 54 258, 84 284 T 144 284 T 204 284 T 264 284 T 324 284 T 384 284 T 444 284"
          stroke="url(#pulseGrad)"
          strokeWidth="1.6"
          fill="none"
          animate={{ x: [0, -24, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        />
      </svg>

      {/* Bottom telemetry bar */}
      <div className="mt-2 grid grid-cols-2 gap-3 border-t border-zinc-800/80 pt-3 font-mono-tech text-[10px] sm:grid-cols-3 sm:gap-2 sm:text-[11px]">
        <div>
          <div className="text-zinc-500">STREAMS</div>
          <div className="text-white">CS · EC · EE · ME · DA</div>
        </div>
        <div>
          <div className="text-zinc-500">NAVIGATION</div>
          <div className="text-white">CHAPTER-TIMESTAMPED</div>
        </div>
        <div className="col-span-2 sm:col-span-1">
          <div className="text-zinc-500">ACCESS</div>
          <div className="text-white">100% FREE ON YOUTUBE</div>
        </div>
      </div>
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
