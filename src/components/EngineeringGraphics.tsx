import { motion, useInView } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

/**
 * Precision monochrome engineering & GATE schematic graphic:
 * Features Alakh Pandey Sir's portrait framed by orbital rings, circuit lines, and stream nodes.
 */
export function EngineeringHeroGraphic() {
  return (
    <div className="relative flex w-full select-none items-center justify-center">
      <svg
        viewBox="0 0 440 400"
        className="h-[300px] w-full max-w-[440px] sm:h-[370px] lg:h-[410px]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="pulseGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.05)" />
            <stop offset="50%" stopColor="rgba(255,255,255,0.85)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.05)" />
          </linearGradient>
          <clipPath id="alakhPortraitClip">
            <circle cx="220" cy="196" r="102" />
          </clipPath>
          <radialGradient id="portraitGlow" cx="50%" cy="50%" r="50%">
            <stop offset="45%" stopColor="rgba(255,255,255,0.14)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </radialGradient>
        </defs>

        {/* Subtle radial glow behind portrait */}
        <circle cx="220" cy="196" r="165" fill="url(#portraitGlow)" />

        {/* Concentric rotating orbital rings */}
        <motion.circle
          cx="220"
          cy="196"
          r="164"
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="1"
          strokeDasharray="6 8"
          animate={{ rotate: 360 }}
          transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '220px 196px' }}
        />
        <motion.circle
          cx="220"
          cy="196"
          r="134"
          stroke="rgba(255,255,255,0.24)"
          strokeWidth="1"
          strokeDasharray="2 9"
          animate={{ rotate: -360 }}
          transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '220px 196px' }}
        />
        <motion.circle
          cx="220"
          cy="196"
          r="114"
          stroke="rgba(255,255,255,0.45)"
          strokeWidth="1.2"
          strokeDasharray="24 8 6 8"
          animate={{ rotate: 360 }}
          transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '220px 196px' }}
        />

        {/* Tech circuit lines radiating from portrait */}
        <motion.path
          d="M 28 110 H 92 L 118 136"
          stroke="rgba(255,255,255,0.35)"
          strokeWidth="1.4"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.3, ease: 'easeOut' }}
        />
        <motion.path
          d="M 28 282 H 92 L 118 256"
          stroke="rgba(255,255,255,0.35)"
          strokeWidth="1.4"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.5, ease: 'easeOut', delay: 0.15 }}
        />
        <motion.path
          d="M 326 144 L 354 116 H 412"
          stroke="rgba(255,255,255,0.42)"
          strokeWidth="1.4"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.3, ease: 'easeOut', delay: 0.25 }}
        />
        <motion.path
          d="M 332 238 L 360 266 H 412"
          stroke="rgba(255,255,255,0.32)"
          strokeWidth="1.4"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.4, ease: 'easeOut', delay: 0.35 }}
        />

        {/* Animated signal pulses */}
        <motion.circle
          r="3.5"
          fill="#FFFFFF"
          animate={{ cx: [28, 92, 118], cy: [110, 110, 136] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'linear' }}
        />
        <motion.circle
          r="3.5"
          fill="#FFFFFF"
          animate={{ cx: [326, 354, 412], cy: [144, 116, 116] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'linear', delay: 0.7 }}
        />

        {/* Big Central Portrait: Alakh Pandey Sir */}
        <circle
          cx="220"
          cy="196"
          r="103"
          fill="#09090B"
          stroke="#FFFFFF"
          strokeWidth="1.8"
        />
        <image
          href="/assets/alakh-pandey.jpg"
          x="118"
          y="94"
          width="204"
          height="204"
          preserveAspectRatio="xMidYMin slice"
          clipPath="url(#alakhPortraitClip)"
        />

        {/* HUD Corner Brackets */}
        <path d="M 102 126 V 102 H 126" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.75" />
        <path d="M 338 126 V 102 H 314" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.75" />
        <path d="M 102 266 V 290 H 126" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.75" />
        <path d="M 338 266 V 290 H 314" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.75" />

        {/* Subtle Founder Tag */}
        <rect
          x="148"
          y="308"
          width="144"
          height="22"
          rx="5"
          fill="#09090B"
          stroke="rgba(255,255,255,0.35)"
          strokeWidth="1"
        />
        <text
          x="220"
          y="322.5"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="9.5"
          fontWeight="600"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="1"
        >
          ALAKH PANDEY · PW
        </text>

        {/* Floating Stream Nodes */}
        {[
          { cx: 52, cy: 110, label: 'EE' },
          { cx: 52, cy: 282, label: 'ME' },
          { cx: 386, cy: 116, label: 'CS' },
          { cx: 386, cy: 266, label: 'EC' },
          { cx: 220, cy: 36, label: 'DA' },
        ].map((node, i) => (
          <g key={node.label}>
            <motion.circle
              cx={node.cx}
              cy={node.cy}
              r="19"
              fill="#000000"
              stroke="rgba(255,255,255,0.6)"
              strokeWidth="1.3"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.15 + i * 0.08, duration: 0.4 }}
            />
            <text
              x={node.cx}
              y={node.cy + 3.5}
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="10.5"
              fontFamily="JetBrains Mono, monospace"
              fontWeight="600"
            >
              {node.label}
            </text>
          </g>
        ))}

        {/* Subtle Oscilloscope Sine Waveform at bottom */}
        <motion.path
          d="M 40 368 Q 70 346, 100 368 T 160 368 T 220 368 T 280 368 T 340 368 T 400 368"
          stroke="url(#pulseGrad)"
          strokeWidth="1.5"
          fill="none"
          animate={{ x: [0, -24, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        />
      </svg>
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
