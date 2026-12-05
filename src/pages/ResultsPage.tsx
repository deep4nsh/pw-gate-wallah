import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Award, Quote, Trophy } from 'lucide-react';
import { APPRECIATION_STORIES, GATE_RESULTS } from '../data/gateData';
import type { GateBranch } from '../types/gate';
import { AnimatedCounter, SectionHeader } from '../components/EngineeringGraphics';

const BRANCH_FILTERS: GateBranch[] = ['ALL', 'CS', 'EC', 'EE', 'ME', 'DA'];

export function ResultsPage() {
  const [branch, setBranch] = useState<GateBranch>('ALL');

  const filteredResults = useMemo(() => {
    if (branch === 'ALL') return GATE_RESULTS;
    return GATE_RESULTS.filter((r) => r.branch === branch);
  }, [branch]);

  const filteredStories = useMemo(() => {
    if (branch === 'ALL') return APPRECIATION_STORIES;
    return APPRECIATION_STORIES.filter((s) => s.branch === branch);
  }, [branch]);

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header Banner */}
      <section className="border-b border-zinc-800 bg-engineering-grid">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="mb-3 font-mono-tech text-xs tracking-[0.2em] text-zinc-400 uppercase">
              // HALL OF EXCELLENCE · GATE WALLAH
            </div>
            <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Past Results &amp; Student Appreciation
            </h1>
            <p className="mt-4 text-base leading-relaxed text-zinc-400">
              Verified All India Rankers who built their foundation on GATE Wallah&apos;s
              structured YouTube playlists, PYQ marathons, and Physics Wallah mentorship.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-6 border-t border-zinc-800 pt-8 sm:grid-cols-4">
            <div>
              <div className="font-display text-3xl font-bold text-white">
                AIR <AnimatedCounter target={1} />
              </div>
              <div className="mt-1 font-mono-tech text-xs text-zinc-500">HIGHEST RANK</div>
            </div>
            <div>
              <div className="font-display text-3xl font-bold text-white">
                <AnimatedCounter target={140} suffix="+" />
              </div>
              <div className="mt-1 font-mono-tech text-xs text-zinc-500">TOP 100 RANKS</div>
            </div>
            <div>
              <div className="font-display text-3xl font-bold text-white">
                <AnimatedCounter target={1500} suffix="+" />
              </div>
              <div className="mt-1 font-mono-tech text-xs text-zinc-500">TOP 1000 RANKS</div>
            </div>
            <div>
              <div className="font-display text-3xl font-bold text-white">
                <AnimatedCounter target={98} suffix="%" />
              </div>
              <div className="mt-1 font-mono-tech text-xs text-zinc-500">IIT / PSU ADMITS</div>
            </div>
          </div>
        </div>
      </section>

      {/* Branch Filter + Rankers */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {BRANCH_FILTERS.map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => setBranch(b)}
                className={`rounded-lg border px-3.5 py-2 font-mono-tech text-xs font-medium transition-all ${
                  branch === b
                    ? 'border-white bg-white text-black'
                    : 'border-zinc-800 bg-zinc-950 text-zinc-400 hover:border-zinc-600 hover:text-white'
                }`}
              >
                {b === 'ALL' ? 'All Streams' : `GATE ${b}`}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredResults.map((ranker, idx) => (
            <motion.div
              key={ranker.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-950 p-6 transition-colors hover:border-zinc-600"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1 font-mono-tech text-xs font-bold text-black">
                    <Trophy className="h-3.5 w-3.5" />
                    AIR {ranker.air}
                  </span>
                  <span className="font-mono-tech text-xs text-zinc-400">
                    GATE {ranker.branch} · {ranker.year}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold text-white">
                  {ranker.name}
                </h3>
                <div className="mt-1 flex items-center gap-2 font-mono-tech text-xs text-zinc-400">
                  <Award className="h-3.5 w-3.5 text-zinc-300" />
                  <span>{ranker.college}</span>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl border border-zinc-800/90 bg-black p-3 font-mono-tech text-xs">
                  <div>
                    <div className="text-[10px] text-zinc-500">GATE SCORE</div>
                    <div className="font-semibold text-white">{ranker.score} / 1000</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-zinc-500">MARKS</div>
                    <div className="font-semibold text-white">{ranker.marks}</div>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                  “{ranker.quote}”
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between gap-2 border-t border-zinc-900 pt-3 font-mono-tech text-[11px] text-zinc-500">
                <span className="truncate">VIA: {ranker.batchOrPlaylist}</span>
                <Link
                  to="/playlists"
                  className="shrink-0 text-white underline decoration-zinc-600 underline-offset-4 hover:decoration-white"
                >
                  Watch →
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* GATE WALLAH APPRECIATION WALL */}
      <section className="border-t border-zinc-800 bg-zinc-950/60">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <SectionHeader
            code="// APPRECIATION WALL"
            title="Why Students Trust GATE Wallah"
            subtitle="Unfiltered appreciation notes from rankers who used our free YouTube playlists and timestamped chapters."
          />

          <div className="grid gap-6 md:grid-cols-2">
            {filteredStories.map((story) => (
              <div
                key={story.id}
                className="rounded-2xl border border-zinc-800 bg-black p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="inline-block rounded border border-zinc-700 bg-zinc-900 px-2.5 py-0.5 font-mono-tech text-[11px] text-zinc-200">
                      {story.highlight}
                    </span>
                    <h3 className="mt-3 font-display text-lg font-bold text-white">
                      {story.studentName}
                    </h3>
                    <p className="font-mono-tech text-xs text-zinc-400">
                      {story.credential}
                    </p>
                  </div>
                  <Quote className="h-6 w-6 shrink-0 text-zinc-700" />
                </div>

                <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                  {story.message}
                </p>

                <div className="mt-5 border-t border-zinc-900 pt-3 font-mono-tech text-[11px] text-zinc-500">
                  PLAYLISTS: {story.playlistUsed}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl border border-zinc-800 bg-black p-8 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-2xl font-bold text-white">
                Ready to write your own AIR story?
              </h3>
              <p className="mt-1 text-sm text-zinc-400">
                Start watching structured GATE Wallah playlists or book a free counseling roadmap.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/playlists"
                className="rounded-xl border border-zinc-700 px-5 py-3 text-sm font-semibold text-white hover:border-white"
              >
                Explore Playlists
              </Link>
              <Link
                to="/start"
                className="inline-flex items-center gap-1.5 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-black hover:bg-zinc-200"
              >
                Get Free Counseling
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
