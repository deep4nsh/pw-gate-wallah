import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Award, Play, Quote, Trophy, Youtube } from 'lucide-react';
import {
  APPRECIATION_STORIES,
  GATE_RESULTS,
  OFFICIAL_RESULT_VIDEOS,
} from '../data/gateData';
import type { GateBranch } from '../types/gate';
import { AnimatedCounter, SectionHeader } from '../components/EngineeringGraphics';

const BRANCH_FILTERS: GateBranch[] = ['ALL', 'CS', 'EC', 'EE', 'ME', 'DA'];

export function ResultsPage() {
  const [branch, setBranch] = useState<GateBranch>('ALL');
  const [selectedVideoId, setSelectedVideoId] = useState<string>(
    OFFICIAL_RESULT_VIDEOS[0].id
  );
  const [shouldAutoplay, setShouldAutoplay] = useState(false);
  const playerRef = useRef<HTMLDivElement | null>(null);

  const filteredVideos = useMemo(() => {
    if (branch === 'ALL') return OFFICIAL_RESULT_VIDEOS;
    const branchSpecific = OFFICIAL_RESULT_VIDEOS.filter((v) => v.branch === branch);
    const generalCelebrations = OFFICIAL_RESULT_VIDEOS.filter((v) => v.branch === 'ALL');
    return [...branchSpecific, ...generalCelebrations];
  }, [branch]);

  const activeVideo = useMemo(() => {
    return (
      filteredVideos.find((v) => v.id === selectedVideoId) ??
      filteredVideos[0] ??
      OFFICIAL_RESULT_VIDEOS[0]
    );
  }, [filteredVideos, selectedVideoId]);

  const handleSelectVideo = (videoId: string) => {
    setSelectedVideoId(videoId);
    setShouldAutoplay(true);
    playerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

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
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
          <div className="max-w-3xl">
            <div className="mb-2.5 font-mono-tech text-[11px] tracking-[0.2em] text-zinc-400 uppercase sm:mb-3 sm:text-xs">
              // HALL OF EXCELLENCE · GATE WALLAH
            </div>
            <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Past Results &amp; Student Appreciation
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:mt-4 sm:text-base">
              Verified All India Rankers who built their foundation on GATE Wallah&apos;s
              structured YouTube playlists, PYQ marathons, and Physics Wallah mentorship.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 border-t border-zinc-800 pt-6 sm:mt-10 sm:grid-cols-4 sm:gap-6 sm:pt-8">
            <div>
              <div className="font-display text-2xl font-bold text-white sm:text-3xl">
                AIR <AnimatedCounter target={1} />
              </div>
              <div className="mt-1 font-mono-tech text-[11px] text-zinc-500 sm:text-xs">HIGHEST RANK</div>
            </div>
            <div>
              <div className="font-display text-2xl font-bold text-white sm:text-3xl">
                <AnimatedCounter target={140} suffix="+" />
              </div>
              <div className="mt-1 font-mono-tech text-[11px] text-zinc-500 sm:text-xs">TOP 100 RANKS</div>
            </div>
            <div>
              <div className="font-display text-2xl font-bold text-white sm:text-3xl">
                <AnimatedCounter target={1500} suffix="+" />
              </div>
              <div className="mt-1 font-mono-tech text-[11px] text-zinc-500 sm:text-xs">TOP 1000 RANKS</div>
            </div>
            <div>
              <div className="font-display text-2xl font-bold text-white sm:text-3xl">
                <AnimatedCounter target={98} suffix="%" />
              </div>
              <div className="mt-1 font-mono-tech text-[11px] text-zinc-500 sm:text-xs">IIT / PSU ADMITS</div>
            </div>
          </div>
        </div>
      </section>

      {/* Branch Filter + Rankers */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
        <div className="mb-6 sm:mb-8">
          <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 no-scrollbar sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
            {BRANCH_FILTERS.map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => setBranch(b)}
                className={`min-h-[40px] shrink-0 rounded-lg border px-3.5 py-2 font-mono-tech text-xs font-medium transition-all ${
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

        {/* OFFICIAL PW / GATE WALLAH YOUTUBE VIDEOS */}
        <div ref={playerRef} className="mb-12 sm:mb-16">
          <SectionHeader
            code="// OFFICIAL PW YOUTUBE ARCHIVE"
            title="Official Result Celebrations & Topper Interviews"
            subtitle="Watch verified Physics Wallah / GATE Wallah YouTube result ceremonies, AIR 1 interviews, and ranker journeys."
          />

          {/* Featured Inline Video Player */}
          {activeVideo && (
            <div className="mb-6 overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 bg-black px-4 py-2.5 font-mono-tech text-[11px]">
                <div className="flex min-w-0 items-center gap-2 text-zinc-300">
                  <Youtube className="h-4 w-4 shrink-0 text-white" />
                  <span className="truncate">
                    OFFICIAL PW SOURCE · {activeVideo.channelName.toUpperCase()}
                  </span>
                </div>
                <a
                  href={`https://www.youtube.com/watch?v=${activeVideo.youtubeVideoId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1 text-zinc-300 hover:text-white"
                >
                  Watch on YouTube
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="grid lg:grid-cols-12">
                <div className="aspect-video w-full bg-black lg:col-span-8">
                  <iframe
                    key={`${activeVideo.youtubeVideoId}-${shouldAutoplay}`}
                    className="h-full w-full"
                    src={`https://www.youtube.com/embed/${activeVideo.youtubeVideoId}?autoplay=${
                      shouldAutoplay ? 1 : 0
                    }&rel=0&modestbranding=1`}
                    title={activeVideo.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
                <div className="flex flex-col justify-between border-t border-zinc-800 p-4 sm:p-6 lg:col-span-4 lg:border-t-0 lg:border-l">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 font-mono-tech text-[11px]">
                      <span className="rounded bg-white px-2 py-0.5 font-bold text-black">
                        {activeVideo.category}
                      </span>
                      <span className="rounded border border-zinc-700 px-2 py-0.5 text-zinc-300">
                        {activeVideo.branch === 'ALL' ? 'ALL STREAMS' : `GATE ${activeVideo.branch}`} ·{' '}
                        {activeVideo.year}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-lg font-bold leading-snug text-white sm:text-xl">
                      {activeVideo.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                      {activeVideo.description}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-zinc-800/80 pt-3 font-mono-tech text-[11px] text-zinc-500">
                    Tap any video below to switch playback
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Official Video Thumbnail Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredVideos.map((video) => {
              const isSelected = activeVideo?.id === video.id;
              return (
                <button
                  key={video.id}
                  type="button"
                  onClick={() => handleSelectVideo(video.id)}
                  className={`group flex flex-col overflow-hidden rounded-2xl border text-left transition-all ${
                    isSelected
                      ? 'border-white bg-zinc-900'
                      : 'border-zinc-800 bg-zinc-950 hover:border-zinc-600'
                  }`}
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-black">
                    <img
                      src={`https://i.ytimg.com/vi/${video.youtubeVideoId}/hqdefault.jpg`}
                      alt={video.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                      <span className="rounded bg-black/80 px-2 py-0.5 font-mono-tech text-[10px] font-semibold text-white backdrop-blur-sm">
                        {video.branch === 'ALL' ? 'ALL' : video.branch} · {video.year}
                      </span>
                      <span className="rounded bg-white px-2 py-0.5 font-mono-tech text-[10px] font-bold text-black">
                        {video.category}
                      </span>
                    </div>
                    <div className="absolute right-3 bottom-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-black shadow-lg transition-transform group-hover:scale-110">
                      <Play className="ml-0.5 h-4 w-4 fill-black" />
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <h4 className="line-clamp-2 font-display text-sm font-bold text-white sm:text-base">
                      {video.title}
                    </h4>
                    <div className="mt-2.5 flex items-center justify-between font-mono-tech text-[11px] text-zinc-400">
                      <span className="truncate">{video.channelName}</span>
                      {isSelected && (
                        <span className="shrink-0 text-white">● PLAYING</span>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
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
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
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

          <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl border border-zinc-800 bg-black p-5 sm:mt-12 sm:flex-row sm:items-center sm:gap-6 sm:p-8">
            <div>
              <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                Ready to write your own AIR story?
              </h3>
              <p className="mt-1 text-sm text-zinc-400">
                Start watching structured GATE Wallah playlists or book a free counseling roadmap.
              </p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
              <Link
                to="/playlists"
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl border border-zinc-700 px-5 py-3 text-sm font-semibold text-white hover:border-white sm:w-auto"
              >
                Explore Playlists
              </Link>
              <Link
                to="/start"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-black hover:bg-zinc-200 sm:w-auto"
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
