import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpenCheck, CheckCircle2, Layers, Play, Target, Users } from 'lucide-react';
import { SectionHeader } from './EngineeringGraphics';

interface WhyItem {
  id: string;
  num: string;
  tag: string;
  title: string;
  description: string;
  icon: typeof Layers;
  nodes: string[];
}

const WHY_ITEMS: WhyItem[] = [
  {
    id: 'free-ecosystem',
    num: '01',
    tag: 'YOUTUBE ECOSYSTEM',
    title: 'Free Across 12 Branches',
    description:
      'Access complete subject series, 100 Days 100 Marks marathons, and latest GATE 2027 lectures across 6 official PW GATE & BTech Wallah channels—at zero cost.',
    icon: Layers,
    nodes: ['6 Official YT Channels', '12 GATE Branches', 'Latest 2027 Lectures', '100% Free Access'],
  },
  {
    id: 'air-precision',
    num: '02',
    tag: 'RANKER PEDAGOGY',
    title: 'Built for AIR 1 Precision',
    description:
      'Go beyond formulas with multi-concept PYQ drills, MSQ elimination strategies, and numerical accuracy designed for top All India Ranks.',
    icon: Target,
    nodes: ['GATE PYQ Marathons', 'MSQ & NAT Mastery', 'Concept-to-Numerical', 'Mock Test Readiness'],
  },
  {
    id: 'chapter-indexing',
    num: '03',
    tag: 'CHAPTER INDEXING',
    title: 'Zero-Distraction Playlists',
    description:
      'Jump directly to the exact lecture and topic timestamp you need—no endless scrolling, no algorithm rabbit holes.',
    icon: BookOpenCheck,
    nodes: ['Chapter Timestamps', 'Branch-Wise Filters', 'Watch Progress Saved', 'Fast Revision Flow'],
  },
  {
    id: 'pw-mentorship',
    num: '04',
    tag: 'PW MENTORSHIP',
    title: 'IIT, IISc & Ex-IES Faculty',
    description:
      'Learn from mentors who have cracked GATE & ESE themselves and guided verified Top-1000 AIRs into IISc, top IITs, and leading PSUs.',
    icon: Users,
    nodes: ['AIR-Holding Mentors', '15+ Yrs Experience', '1-on-1 Counseling', 'PSU & IIT Pathways'],
  },
];

export function WhyPwGateSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % WHY_ITEMS.length);
    }, 3800);
    return () => window.clearInterval(timer);
  }, [paused]);

  const active = WHY_ITEMS[activeIndex];
  const ActiveIcon = active.icon;

  return (
    <section
      className="border-t border-zinc-800 bg-zinc-950/30"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <SectionHeader title="Why PW GATE Wallah?" />

        <div className="grid gap-5 lg:grid-cols-12 lg:items-stretch">
          {/* Left: 4 Interactive Numbered Tabs stretched to full height */}
          <div className="flex flex-col overflow-hidden rounded-2xl border border-zinc-800/90 bg-[#111318] lg:col-span-5">
            {WHY_ITEMS.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`flex w-full flex-1 items-center justify-between gap-3 border-b border-zinc-800/80 px-4 py-3.5 text-left transition-all last:border-b-0 sm:gap-4 sm:px-6 sm:py-5 ${
                    isActive
                      ? 'border-l-2 border-l-[#5A4BDA] bg-gradient-to-r from-[#5A4BDA]/20 via-[#5A4BDA]/10 to-transparent text-white'
                      : 'text-zinc-400 hover:bg-zinc-900/60 hover:text-zinc-200'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`font-mono-tech text-xs font-semibold ${
                        isActive ? 'text-[#D2CCFF]' : 'text-zinc-600'
                      }`}
                    >
                      {item.num}
                    </span>
                    <span className="font-display text-sm font-semibold sm:text-base">
                      {item.title}
                    </span>
                  </div>
                  {isActive && (
                    <Play className="h-3.5 w-3.5 shrink-0 fill-[#D2CCFF] text-[#D2CCFF]" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right: Active Detail + Connected Step Visual */}
          <div className="relative overflow-hidden rounded-2xl border border-zinc-800/90 bg-[#111318] bg-engineering-grid p-4 sm:p-8 lg:col-span-7">
            <div className="pointer-events-none absolute -right-12 -bottom-12 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(90,75,218,0.22),transparent_70%)] blur-2xl" />

            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="relative z-10 grid h-full items-center gap-6 sm:grid-cols-12"
              >
                <div className="sm:col-span-6">
                  <div className="font-mono-tech text-[11px] font-semibold tracking-wider text-[#D2CCFF]">
                    {active.num} · {active.tag}
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    {active.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {active.description}
                  </p>
                </div>

                {/* Connected Learning Path Graphic */}
                <div className="sm:col-span-6">
                  <div className="rounded-2xl border border-zinc-800/90 bg-black/70 p-4 backdrop-blur-sm">
                    <div className="mb-3 flex items-center justify-between border-b border-zinc-800/80 pb-2.5">
                      <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] font-semibold text-[#D2CCFF]">
                        <ActiveIcon className="h-3.5 w-3.5 text-[#5A4BDA]" />
                        {active.tag} PATH
                      </span>
                      <span className="h-2 w-2 rounded-full bg-[#5A4BDA]" />
                    </div>

                    <div className="space-y-2.5">
                      {active.nodes.map((node, nIdx) => (
                        <div
                          key={node}
                          className="flex items-center justify-between rounded-xl border border-zinc-800/80 bg-[#111318]/90 px-3.5 py-2.5"
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#5A4BDA]/20 font-mono-tech text-[10px] font-bold text-[#D2CCFF]">
                              {nIdx + 1}
                            </span>
                            <span className="text-xs font-medium text-zinc-200">{node}</span>
                          </div>
                          <CheckCircle2 className="h-4 w-4 text-[#5A4BDA]" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
