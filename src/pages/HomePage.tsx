import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  Compass,
  Cpu,
  Database,
  Flame,
  GraduationCap,
  Play,
  Radio,
  Search,
  Trophy,
  X,
  Zap,
} from 'lucide-react';
import { GATE_FACULTY, GATE_PLAYLISTS } from '../data/gateData';
import { CSV_RANKERS_SORTED, getDriveThumbnailUrl } from '../data/gateResultsCsvData';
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
  { id: 'EE', label: 'Electrical' },
  { id: 'ME', label: 'Mechanical' },
  { id: 'DA', label: 'Data Science' },
];

const STREAM_HIGHLIGHTS: {
  branch: Exclude<GateBranch, 'ALL'>;
  name: string;
  icon: typeof Cpu;
}[] = [
  { branch: 'CS', name: 'Computer Science', icon: Cpu },
  { branch: 'EC', name: 'Electronics', icon: Radio },
  { branch: 'EE', name: 'Electrical', icon: Zap },
  { branch: 'ME', name: 'Mechanical', icon: Flame },
  { branch: 'DA', name: 'Data Science & AI', icon: Database },
];

function MiniRankerAvatar({ name, photoUrl }: { name: string; photoUrl: string }) {
  const [failed, setFailed] = useState(false);
  const thumb = getDriveThumbnailUrl(photoUrl, 300);
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase();

  if (!thumb || failed) {
    return <span>{initials}</span>;
  }

  return (
    <img
      src={thumb}
      alt={name}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="h-full w-full object-cover object-top"
    />
  );
}

function FacultyBWPhoto({ name, photoUrl }: { name: string; photoUrl: string }) {
  const [failed, setFailed] = useState(false);
  const thumb = getDriveThumbnailUrl(photoUrl, 800);
  const initials = name
    .replace(/^(Dr\.|Mr\.|Ms\.)\s+/i, '')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase();

  if (!thumb || failed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-zinc-900 via-zinc-950 to-black">
        <span className="font-display text-4xl font-bold tracking-tight text-white">
          {initials}
        </span>
        <span className="mt-1.5 font-mono-tech text-[10px] tracking-widest text-zinc-500 uppercase">
          PW GATE FACULTY
        </span>
      </div>
    );
  }

  return (
    <img
      src={thumb}
      alt={name}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="h-full w-full object-cover object-top grayscale contrast-125 transition-all duration-700 group-hover:scale-105 group-hover:contrast-150"
    />
  );
}

export function HomePage() {
  const [selectedBranch, setSelectedBranch] = useState<GateBranch>('ALL');
  const [query, setQuery] = useState('');
  const [expandedPlaylists, setExpandedPlaylists] = useState<Record<string, boolean>>({});
  const [facultyHover, setFacultyHover] = useState(false);
  const facultyTrackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (facultyHover) return;
    let rafId = 0;
    const step = () => {
      const el = facultyTrackRef.current;
      if (el) {
        const maxScroll = el.scrollWidth - el.clientWidth;
        if (maxScroll > 0) {
          if (el.scrollLeft >= maxScroll - 1) {
            el.scrollLeft = 0;
          } else {
            el.scrollLeft += 0.55;
          }
        }
      }
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [facultyHover]);

  const scrollFacultyBy = (delta: number) => {
    facultyTrackRef.current?.scrollBy({ left: delta, behavior: 'smooth' });
  };

  const toggleExpand = (id: string) => {
    setExpandedPlaylists((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSelectStream = (branch: GateBranch) => {
    setSelectedBranch(branch);
    document.getElementById('playlists')?.scrollIntoView({ behavior: 'smooth' });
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

  const topRankersPreview = useMemo(() => CSV_RANKERS_SORTED.slice(0, 6), []);

  return (
    <div className="bg-black text-white">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-zinc-800 bg-engineering-grid">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 md:py-24 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-950/90 px-3.5 py-1.5 font-mono-tech text-[11px] text-zinc-300 sm:text-xs">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
              <span>PHYSICS WALLAH · GATE WALLAH</span>
            </div>

            <h1 className="font-display text-3xl leading-[1.1] font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Engineered for{' '}
              <span className="underline decoration-zinc-600 decoration-2 underline-offset-4 sm:underline-offset-8">
                Top AIRs
              </span>
              .
              <br />
              Every Playlist. Every Chapter.
            </h1>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-zinc-400 sm:text-lg">
              Jump straight to any timestamped GATE topic and learn distraction-free.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <a
                href="#playlists"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-black transition-all hover:bg-zinc-200 sm:w-auto"
              >
                <Play className="h-4 w-4 fill-black" />
                Explore Playlists
              </a>
              <Link
                to="/start"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-zinc-700 bg-zinc-950 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:border-zinc-500 hover:bg-zinc-900 sm:w-auto"
              >
                Free GATE Roadmap
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Quick stats */}
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-zinc-800/80 pt-7 sm:gap-8">
              <div>
                <div className="font-display text-2xl font-bold text-white sm:text-3xl">
                  <AnimatedCounter target={1500} suffix="+" />
                </div>
                <div className="mt-1 font-mono-tech text-[10px] text-zinc-500 uppercase sm:text-xs">
                  Top-1000 AIRs
                </div>
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-white sm:text-3xl">
                  <AnimatedCounter target={420} suffix="+" />
                </div>
                <div className="mt-1 font-mono-tech text-[10px] text-zinc-500 uppercase sm:text-xs">
                  Free YT Hours
                </div>
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-white sm:text-3xl">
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

      {/* INTERACTIVE STREAM QUICK-SELECT */}
      <section className="border-b border-zinc-800/80 bg-zinc-950/40">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {STREAM_HIGHLIGHTS.map((stream) => {
              const Icon = stream.icon;
              const isActive = selectedBranch === stream.branch;
              return (
                <button
                  key={stream.branch}
                  type="button"
                  onClick={() => handleSelectStream(stream.branch)}
                  className={`group flex items-center gap-3 rounded-xl border px-4 py-3.5 text-left transition-all ${
                    isActive
                      ? 'border-white bg-zinc-900 text-white'
                      : 'border-zinc-800/80 bg-black/70 text-zinc-300 hover:border-zinc-600 hover:text-white'
                  }`}
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 transition-colors group-hover:border-zinc-600">
                    <Icon className="h-4 w-4 text-white" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono-tech text-[10px] font-bold tracking-wider text-zinc-500">
                      GATE {stream.branch}
                    </div>
                    <div className="truncate text-xs font-semibold text-white sm:text-sm">
                      {stream.name}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* PLAYLISTS DIRECTORY */}
      <section id="playlists" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-24 lg:px-8">
        <SectionHeader
          code="// 01 · PLAYLIST INDEX"
          title="Free GATE Playlists"
          subtitle="Tap any playlist to launch the chapter-indexed player."
        />

        {/* Filter & Search Bar */}
        <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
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
              placeholder="Search topic (e.g. Hashing, K-Map)..."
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

        {/* Spacious Playlist Cards Grid */}
        <div className="grid gap-7 md:grid-cols-2">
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
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/20" />

                      <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                        <span className="rounded bg-white px-2 py-0.5 font-mono-tech text-[11px] font-bold text-black shadow">
                          {playlist.branch}
                        </span>
                        <span className="rounded border border-white/20 bg-black/75 px-2 py-0.5 font-mono-tech text-[11px] text-zinc-200 backdrop-blur-sm">
                          {playlist.level}
                        </span>
                      </div>

                      <div className="absolute right-3.5 bottom-3.5 flex h-11 w-11 items-center justify-center rounded-full bg-white text-black shadow-lg transition-transform duration-300 group-hover:scale-110">
                        <Play className="ml-0.5 h-4 w-4 fill-black" />
                      </div>

                      <div className="absolute bottom-3.5 left-3.5 flex items-center gap-1.5 rounded bg-black/75 px-2.5 py-1 font-mono-tech text-[11px] text-zinc-200 backdrop-blur-sm">
                        <Clock className="h-3 w-3" />
                        {playlist.totalHours} · {playlist.videos.length} Lectures
                      </div>
                    </Link>
                  )}

                  <div className="p-5 pb-0 sm:p-6 sm:pb-0">
                    <h3 className="line-clamp-2 font-display text-lg font-bold leading-snug text-white sm:text-xl">
                      {playlist.title}
                    </h3>

                    <div className="mt-2.5 flex flex-wrap items-center gap-2 font-mono-tech text-xs text-zinc-400">
                      <span className="text-zinc-200">{playlist.instructor}</span>
                      <span className="text-zinc-600">•</span>
                      <span>{allChapters.length} Chapters</span>
                    </div>

                    {isExpanded && (
                      <div className="mt-4 space-y-3 rounded-xl border border-zinc-800/80 bg-black/60 p-3.5">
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

                {/* Clean Action Footer */}
                <div className="mx-5 mt-5 mb-5 flex items-center justify-between gap-3 border-t border-zinc-900 pt-4 sm:mx-6 sm:mt-6 sm:mb-6">
                  <Link
                    to={`/playlists/${playlist.id}?video=${firstVideo?.id ?? ''}`}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-white px-4 py-2 text-xs font-semibold text-black transition-colors hover:bg-zinc-200"
                  >
                    <Play className="h-3.5 w-3.5 fill-black" />
                    Watch Playlist
                  </Link>

                  <button
                    type="button"
                    onClick={() => toggleExpand(playlist.id)}
                    className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-zinc-800 px-3 py-1.5 font-mono-tech text-[11px] text-zinc-400 transition-colors hover:border-zinc-600 hover:text-white"
                  >
                    {isExpanded ? (
                      <>
                        Hide Chapters <ChevronUp className="h-3.5 w-3.5" />
                      </>
                    ) : (
                      <>
                        Chapters ({allChapters.length}) <ChevronDown className="h-3.5 w-3.5" />
                      </>
                    )}
                  </button>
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

      {/* MOVING B&W FACULTY SHOWCASE */}
      <section className="border-t border-zinc-800 bg-zinc-950/30">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="mb-8 flex flex-col gap-4 border-b border-zinc-800 pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="mb-1.5 font-mono-tech text-[11px] tracking-[0.2em] text-zinc-500 uppercase sm:text-xs">
                // 02 · INDIA&apos;S TOP GATE EDUCATORS
              </div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl md:text-4xl">
                Learn From Proven Mentors
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollFacultyBy(-340)}
                aria-label="Scroll faculty left"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-800 bg-black text-zinc-300 transition-colors hover:border-white hover:text-white"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollFacultyBy(340)}
                aria-label="Scroll faculty right"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-800 bg-black text-zinc-300 transition-colors hover:border-white hover:text-white"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div
            ref={facultyTrackRef}
            onMouseEnter={() => setFacultyHover(true)}
            onMouseLeave={() => setFacultyHover(false)}
            onTouchStart={() => setFacultyHover(true)}
            onTouchEnd={() => setFacultyHover(false)}
            className="-mx-4 flex gap-6 overflow-x-auto px-4 pb-4 no-scrollbar sm:mx-0 sm:px-0"
          >
            {GATE_FACULTY.map((member) => (
              <motion.article
                key={member.id}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.25 }}
                className="group flex w-[285px] shrink-0 flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-black transition-colors hover:border-zinc-500 sm:w-[320px]"
              >
                <div className="relative h-[260px] w-full overflow-hidden border-b border-zinc-800 bg-zinc-950">
                  <FacultyBWPhoto name={member.name} photoUrl={member.photoUrl} />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                  <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-lg bg-white px-2.5 py-1 font-mono-tech text-[10px] font-bold text-black shadow">
                    <GraduationCap className="h-3 w-3" />
                    {member.badge}
                  </span>
                  <div className="absolute right-4 bottom-3.5 left-4">
                    <h3 className="font-display text-xl font-bold text-white">
                      {member.name}
                    </h3>
                  </div>
                </div>

                <ul className="flex flex-1 flex-col gap-2 p-5 text-xs leading-relaxed text-zinc-300">
                  {member.credentials.map((cred) => (
                    <li key={cred} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-zinc-500 transition-colors group-hover:bg-white" />
                      <span>{cred}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* VISUAL RESULTS & CELEBRATION SHOWCASE */}
      <section className="border-t border-zinc-800 bg-zinc-950/60">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left: Celebration Visual */}
            <div className="lg:col-span-6">
              <Link
                to="/results"
                className="group relative block overflow-hidden rounded-2xl border border-zinc-800 bg-black"
              >
                <img
                  src="/assets/celeb/DSC00081.jpg"
                  alt="GATE Wallah Result Celebration"
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <div className="absolute right-4 bottom-4 left-4 flex items-end justify-between">
                  <div>
                    <span className="inline-block rounded bg-white px-2 py-0.5 font-mono-tech text-[10px] font-bold text-black">
                      3 YEARS OF RESULTS
                    </span>
                    <div className="mt-1.5 font-display text-lg font-bold text-white sm:text-xl">
                      PW GATE Wallah Celebrations
                    </div>
                  </div>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-black transition-transform group-hover:scale-110">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </div>

            {/* Right: Top Rankers Mini Strip + CTA */}
            <div className="lg:col-span-6">
              <div className="font-mono-tech text-xs tracking-[0.2em] text-zinc-500 uppercase">
                // 03 · HALL OF RANKERS
              </div>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Proven All India Rankers
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-400 sm:text-base">
                Explore 81+ verified top rankers, celebration galleries, and official PW topper
                interviews.
              </p>

              {/* Compact Top Rankers Strip */}
              <div className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-6">
                {topRankersPreview.map((ranker) => (
                  <Link
                    key={ranker.id}
                    to="/results"
                    className="group relative overflow-hidden rounded-xl border border-zinc-800 bg-black p-2 text-center transition-colors hover:border-zinc-500"
                  >
                    <div className="mx-auto flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border border-zinc-800 bg-zinc-950 font-display text-xs font-bold text-white">
                      <MiniRankerAvatar name={ranker.name} photoUrl={ranker.photoUrl} />
                    </div>
                    <div className="mt-2 inline-flex items-center gap-0.5 font-mono-tech text-[10px] font-bold text-white">
                      <Trophy className="h-2.5 w-2.5" />
                      AIR {ranker.rank}
                    </div>
                    <div className="truncate font-mono-tech text-[9px] text-zinc-500">
                      {ranker.branch}
                    </div>
                  </Link>
                ))}
              </div>

              <div className="mt-7">
                <Link
                  to="/results"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-zinc-200 sm:w-auto"
                >
                  Explore Past Results &amp; Celebrations
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
