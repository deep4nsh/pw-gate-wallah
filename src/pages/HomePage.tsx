import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Clock,
  Compass,
  Play,
  Search,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import { GATE_PLAYLISTS, GATE_RESULTS } from '../data/gateData';
import type { GateBranch } from '../types/gate';
import { parseChaptersFromDescription, parseTopicFromTitle } from '../utils/youtubeParser';
import {
  AnimatedCounter,
  EngineeringHeroGraphic,
  SectionHeader,
} from '../components/EngineeringGraphics';

const BRANCHES: { id: GateBranch; label: string }[] = [
  { id: 'ALL', label: 'All Streams' },
  { id: 'CS', label: 'CS & IT' },
  { id: 'EC', label: 'ECE' },
  { id: 'EE', label: 'Electrical (EE)' },
  { id: 'ME', label: 'Mechanical (ME)' },
  { id: 'DA', label: 'Data Science (DA)' },
];

export function HomePage() {
  const [selectedBranch, setSelectedBranch] = useState<GateBranch>('ALL');
  const [query, setQuery] = useState('');
  const [expandedPlaylists, setExpandedPlaylists] = useState<Record<string, boolean>>({});

  const toggleExpand = (id: string) => {
    setExpandedPlaylists((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredPlaylists = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GATE_PLAYLISTS.filter((pl) => {
      if (selectedBranch !== 'ALL' && pl.branch !== selectedBranch) return false;
      if (!q) return true;
      const inPlaylist =
        pl.title.toLowerCase().includes(q) ||
        pl.subject.toLowerCase().includes(q) ||
        pl.instructor.toLowerCase().includes(q);
      const inVideos = pl.videos.some(
        (v) =>
          v.title.toLowerCase().includes(q) ||
          v.description.toLowerCase().includes(q)
      );
      return inPlaylist || inVideos;
    });
  }, [selectedBranch, query]);

  return (
    <div className="bg-black text-white">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-zinc-800 bg-engineering-grid">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 sm:px-6 sm:py-14 md:py-20 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-950/90 px-3 py-1 font-mono-tech text-[10px] text-zinc-300 sm:mb-5 sm:px-3.5 sm:py-1.5 sm:text-xs">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-white sm:h-2 sm:w-2" />
              <span>PHYSICS WALLAH · GATE WALLAH FREE LEARNING HUB</span>
            </div>

            <h1 className="font-display text-3xl leading-[1.12] font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Engineered for{' '}
              <span className="underline decoration-zinc-600 decoration-2 underline-offset-4 sm:underline-offset-8">
                Top AIRs
              </span>
              .
              <br />
              Every Playlist. Every Chapter.
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-400 sm:mt-5 sm:text-lg">
              Pick your GATE stream, jump to any timestamped chapter, and learn
              distraction-free from official GATE Wallah playlists.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <a
                href="#playlists"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-black transition-all hover:bg-zinc-200 sm:w-auto"
              >
                <Play className="h-4 w-4 fill-black" />
                Browse Playlists &amp; Chapters
              </a>
              <Link
                to="/start"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-zinc-700 bg-zinc-950 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:border-zinc-500 hover:bg-zinc-900 sm:w-auto"
              >
                Get Free GATE Roadmap
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Quick stats */}
            <div className="mt-8 grid grid-cols-3 gap-3 border-t border-zinc-800/80 pt-6 sm:mt-10 sm:gap-6 sm:pt-7">
              <div>
                <div className="font-display text-xl font-bold text-white sm:text-3xl">
                  <AnimatedCounter target={1500} suffix="+" />
                </div>
                <div className="mt-1 font-mono-tech text-[10px] text-zinc-500 uppercase sm:text-xs">
                  Top-1000 AIRs
                </div>
              </div>
              <div>
                <div className="font-display text-xl font-bold text-white sm:text-3xl">
                  <AnimatedCounter target={420} suffix="+" />
                </div>
                <div className="mt-1 font-mono-tech text-[10px] text-zinc-500 uppercase sm:text-xs">
                  Free YT Hours
                </div>
              </div>
              <div>
                <div className="font-display text-xl font-bold text-white sm:text-3xl">
                  <AnimatedCounter target={5} />
                </div>
                <div className="mt-1 font-mono-tech text-[10px] text-zinc-500 uppercase sm:text-xs">
                  Core Streams
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <EngineeringHeroGraphic />
          </motion.div>
        </div>
      </section>

      {/* 3-STEP STUDENT GUIDE */}
      <section className="border-b border-zinc-800 bg-zinc-950/50">
        <div className="mx-auto grid max-w-7xl gap-3 px-4 py-5 sm:grid-cols-3 sm:gap-4 sm:px-6 sm:py-6 lg:px-8">
          {[
            {
              step: '01',
              title: 'Pick Your Stream',
              desc: 'CS, EC, EE, ME, or Data Science.',
            },
            {
              step: '02',
              title: 'Find Your Topic',
              desc: 'Search or preview lecture chapters.',
            },
            {
              step: '03',
              title: 'Watch Distraction-Free',
              desc: 'Jump straight to the exact minute.',
            },
          ].map((item) => (
            <div
              key={item.step}
              className="flex items-center gap-3 rounded-xl border border-zinc-800/70 bg-black/70 px-4 py-3.5"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-white font-mono-tech text-xs font-bold text-black">
                {item.step}
              </span>
              <div>
                <div className="text-sm font-semibold text-white">{item.title}</div>
                <p className="text-xs text-zinc-400">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PLAYLISTS & PARSED CHAPTERS DIRECTORY */}
      <section id="playlists" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
        <SectionHeader
          code="// 01 · PLAYLIST & CHAPTER INDEX"
          title="GATE Wallah Playlists & Chapters"
          subtitle="Click any lecture or timestamped chapter below to open the YouTube player at that exact topic."
        />

        {/* Filter & Search Bar */}
        <div className="mb-8 flex flex-col gap-3 sm:mb-10 sm:gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 no-scrollbar sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
            {BRANCHES.map((branch) => {
              const active = selectedBranch === branch.id;
              return (
                <button
                  key={branch.id}
                  type="button"
                  onClick={() => setSelectedBranch(branch.id)}
                  className={`min-h-[40px] shrink-0 rounded-lg border px-3.5 py-2 font-mono-tech text-xs font-medium transition-all ${
                    active
                      ? 'border-white bg-white text-black'
                      : 'border-zinc-800 bg-zinc-950 text-zinc-400 hover:border-zinc-600 hover:text-white'
                  }`}
                >
                  {branch.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-80">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search chapter (e.g. Hashing, K-Map)..."
              className="min-h-[44px] w-full rounded-xl border border-zinc-800 bg-zinc-950 py-2.5 pr-10 pl-10 text-base text-white placeholder-zinc-500 focus:border-white focus:outline-none sm:text-sm"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-2.5 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-zinc-400 hover:bg-zinc-800 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Playlist Cards Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {filteredPlaylists.map((playlist, idx) => {
            const firstVideo = playlist.videos[0];
            const isExpanded =
              Boolean(expandedPlaylists[playlist.id]) || query.trim().length > 0;
            const allChapters = playlist.videos.flatMap((v) =>
              parseChaptersFromDescription(v.description)
            );

            return (
              <motion.article
                key={playlist.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950/80 transition-colors hover:border-zinc-600"
              >
                <div>
                  {/* Playlist Thumbnail */}
                  {firstVideo && (
                    <Link
                      to={`/playlists/${playlist.id}?video=${firstVideo.id}`}
                      className="relative block aspect-video w-full overflow-hidden border-b border-zinc-800 bg-black"
                    >
                      <img
                        src={`https://i.ytimg.com/vi/${firstVideo.youtubeVideoId}/hqdefault.jpg`}
                        alt={playlist.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/25" />

                      <div className="absolute top-3 left-3 flex items-center gap-2">
                        <span className="rounded bg-white px-2 py-0.5 font-mono-tech text-[11px] font-bold text-black shadow">
                          {playlist.branch}
                        </span>
                        <span className="rounded border border-white/20 bg-black/75 px-2 py-0.5 font-mono-tech text-[11px] text-zinc-200 backdrop-blur-sm">
                          {playlist.level}
                        </span>
                      </div>

                      <div className="absolute right-3 bottom-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-black shadow-lg transition-transform duration-300 group-hover:scale-110">
                        <Play className="ml-0.5 h-4 w-4 fill-black" />
                      </div>

                      <div className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded bg-black/75 px-2.5 py-1 font-mono-tech text-[11px] text-zinc-200 backdrop-blur-sm">
                        <Clock className="h-3 w-3" />
                        {playlist.totalHours} · {playlist.videos.length} Lectures
                      </div>
                    </Link>
                  )}

                  <div className="p-5 pb-0 sm:p-6 sm:pb-0">
                    <h3 className="font-display text-xl font-bold leading-snug text-white">
                      {playlist.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                      {playlist.tagline}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center gap-2 font-mono-tech text-xs text-zinc-500">
                      <span>{playlist.channelName}</span>
                      <span>•</span>
                      <span className="text-zinc-300">{playlist.instructor}</span>
                    </div>

                    {/* Clean Collapsible Chapter Preview */}
                    <div className="mt-4 rounded-xl border border-zinc-800/80 bg-black/60 px-3.5 py-2.5">
                      <button
                        type="button"
                        onClick={() => toggleExpand(playlist.id)}
                        className="flex w-full items-center justify-between gap-2 py-1 text-left font-mono-tech text-xs text-zinc-300 hover:text-white"
                      >
                        <span className="flex items-center gap-2">
                          <BookOpen className="h-3.5 w-3.5 text-zinc-400" />
                          <span>
                            {playlist.videos.length} Lectures · {allChapters.length} Chapters
                          </span>
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] text-zinc-400">
                          {isExpanded ? (
                            <>
                              Hide <ChevronUp className="h-3.5 w-3.5" />
                            </>
                          ) : (
                            <>
                              Preview <ChevronDown className="h-3.5 w-3.5" />
                            </>
                          )}
                        </span>
                      </button>

                      {isExpanded && (
                        <div className="mt-3 space-y-3 border-t border-zinc-900 pt-3">
                          {playlist.videos.map((video) => {
                            const meta = parseTopicFromTitle(video.title);
                            const chapters = parseChaptersFromDescription(video.description);

                            return (
                              <div
                                key={video.id}
                                className="border-b border-zinc-900 pb-3 last:border-b-0 last:pb-0"
                              >
                                <Link
                                  to={`/playlists/${playlist.id}?video=${video.id}`}
                                  className="flex items-center justify-between gap-2 text-xs font-semibold text-zinc-100 hover:text-white"
                                >
                                  <span className="truncate">
                                    {meta.lectureCode ? `${meta.lectureCode} · ` : ''}
                                    {meta.topic}
                                  </span>
                                  <span className="shrink-0 font-mono-tech text-[11px] text-zinc-500">
                                    {video.duration}
                                  </span>
                                </Link>
                                {chapters.length > 0 && (
                                  <div className="mt-2 flex flex-wrap gap-1.5">
                                    {chapters.map((ch) => (
                                      <Link
                                        key={`${video.id}-${ch.timeLabel}`}
                                        to={`/playlists/${playlist.id}?video=${video.id}&t=${ch.seconds}`}
                                        title={`Watch "${ch.title}" starting at ${ch.timeLabel}`}
                                        className="rounded border border-zinc-800 bg-zinc-950 px-2.5 py-1.5 font-mono-tech text-[11px] text-zinc-300 transition-colors hover:border-white hover:bg-zinc-900 hover:text-white"
                                      >
                                        <span className="text-zinc-500">{ch.timeLabel}</span>{' '}
                                        {ch.title}
                                      </Link>
                                    ))}
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Action Footer */}
                <div className="mx-5 mt-5 mb-5 flex flex-col gap-3 border-t border-zinc-900 pt-4 sm:mx-6 sm:mt-6 sm:mb-6 sm:flex-row sm:items-center sm:justify-between">
                  <Link
                    to={`/playlists/${playlist.id}?video=${firstVideo?.id ?? ''}`}
                    className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg bg-white px-4 py-2 text-xs font-semibold text-black transition-colors hover:bg-zinc-200 sm:w-auto"
                  >
                    <Play className="h-3.5 w-3.5 fill-black" />
                    Start Watching Playlist
                  </Link>
                  <Link
                    to={`/playlists/${playlist.id}`}
                    className="inline-flex min-h-[36px] items-center justify-center gap-1 font-mono-tech text-xs text-zinc-400 hover:text-white sm:justify-start"
                  >
                    Open Player
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>

        {filteredPlaylists.length === 0 && (
          <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-12 text-center">
            <Compass className="mx-auto h-8 w-8 text-zinc-600" />
            <p className="mt-3 font-display text-lg text-white">
              No matching playlists or chapters found.
            </p>
            <p className="mt-1 text-sm text-zinc-400">
              Try clearing your search or switching back to &ldquo;All Streams&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedBranch('ALL');
              }}
              className="mt-4 rounded-lg border border-zinc-700 px-4 py-2 text-xs font-semibold text-white hover:border-white"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>

      {/* RESULTS PREVIEW STRIP */}
      <section className="border-t border-zinc-800 bg-zinc-950/60">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
          <SectionHeader
            code="// 02 · PROVEN OUTCOMES"
            title="Past Results & GATE Wallah Appreciation"
            subtitle="Real All India Rankers who turned free GATE Wallah playlists and structured mentorship into IIT & PSU offers."
          />

          <div className="grid gap-6 md:grid-cols-3">
            {GATE_RESULTS.slice(0, 3).map((res) => (
              <div
                key={res.id}
                className="rounded-2xl border border-zinc-800 bg-black p-6 transition-colors hover:border-zinc-600"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded bg-white px-2.5 py-1 font-mono-tech text-xs font-bold text-black">
                    <Trophy className="h-3.5 w-3.5" />
                    AIR {res.air}
                  </span>
                  <span className="font-mono-tech text-xs text-zinc-400">
                    GATE {res.branch} · {res.year}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-white">{res.name}</h3>
                <p className="font-mono-tech text-xs text-zinc-400">{res.college}</p>
                <p className="mt-4 text-sm leading-relaxed text-zinc-300">“{res.quote}”</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-zinc-800 bg-black p-5 sm:mt-10 sm:flex-row sm:items-center sm:p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-950">
                <Sparkles className="h-5 w-5 text-white" />
              </div>
              <div>
                <div className="font-display text-base font-semibold text-white">
                  Explore All Rankers &amp; Student Appreciation Wall
                </div>
                <div className="text-xs text-zinc-400">
                  Filter by CS, EC, EE, ME &amp; DA to see verified scorecards and stories.
                </div>
              </div>
            </div>
            <Link
              to="/results"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-black hover:bg-zinc-200 sm:w-auto"
            >
              View Results Page
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
