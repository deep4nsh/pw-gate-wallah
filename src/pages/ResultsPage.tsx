import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Quote,
  Trophy,
  Youtube,
} from 'lucide-react';
import {
  APPRECIATION_STORIES,
  OFFICIAL_RESULT_VIDEOS,
} from '../data/gateData';
import {
  CSV_RANKERS_SORTED,
  PW_CELEBRATION_SLIDES,
  getDriveThumbnailUrl,
  type CsvRanker,
} from '../data/gateResultsCsvData';
import type { GateBranch } from '../types/gate';
import { AnimatedCounter, SectionHeader } from '../components/EngineeringGraphics';

const RANKER_BRANCH_FILTERS = [
  'ALL',
  'CS',
  'ECE',
  'EE',
  'ME',
  'IN',
  'CE',
  'CH',
  'XE',
  'DA',
  'PI',
  'ES',
] as const;

type RankerBranchFilter = (typeof RANKER_BRANCH_FILTERS)[number];

function mapToGateBranch(filter: RankerBranchFilter): GateBranch {
  if (filter === 'ALL') return 'ALL';
  if (filter === 'ECE') return 'EC';
  if (filter === 'CS' || filter === 'EE' || filter === 'ME' || filter === 'DA') {
    return filter;
  }
  return 'ALL';
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function RankerPhoto({ ranker }: { ranker: CsvRanker }) {
  const [failed, setFailed] = useState(false);
  const thumbUrl = getDriveThumbnailUrl(ranker.photoUrl, 600);

  if (!thumbUrl || failed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-zinc-900 via-zinc-950 to-black text-zinc-300">
        <span className="font-display text-3xl font-bold tracking-tight text-white">
          {getInitials(ranker.name)}
        </span>
        <span className="mt-1 font-mono-tech text-[10px] tracking-widest text-zinc-500 uppercase">
          GATE {ranker.branch}
        </span>
      </div>
    );
  }

  return (
    <img
      src={thumbUrl}
      alt={`${ranker.name} - AIR ${ranker.rank}`}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
    />
  );
}

export function ResultsPage() {
  // Celebration Carousel State
  const [slideIdx, setSlideIdx] = useState(0);
  const [carouselPaused, setCarouselPaused] = useState(false);

  // Student Rankers Horizontal Slideshow State
  const [rankerBranch, setRankerBranch] = useState<RankerBranchFilter>('ALL');
  const [slideshowPlaying, setSlideshowPlaying] = useState(true);
  const [slideshowHover, setSlideshowHover] = useState(false);
  const trackRef = useRef<HTMLDivElement | null>(null);

  // Official YouTube Video Player State
  const [selectedVideoId, setSelectedVideoId] = useState<string>(
    OFFICIAL_RESULT_VIDEOS[0].id
  );
  const [shouldAutoplay, setShouldAutoplay] = useState(false);
  const playerRef = useRef<HTMLDivElement | null>(null);

  // Auto-advance celebration carousel
  useEffect(() => {
    if (carouselPaused) return;
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % PW_CELEBRATION_SLIDES.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [carouselPaused]);

  const filteredRankers = useMemo(() => {
    if (rankerBranch === 'ALL') return CSV_RANKERS_SORTED;
    return CSV_RANKERS_SORTED.filter((r) => {
      const b = r.branch.toUpperCase();
      if (rankerBranch === 'CS') return b === 'CS' || b === 'CSE';
      return b === rankerBranch;
    });
  }, [rankerBranch]);

  // Reset horizontal scroll to rank #1 when filter changes
  useEffect(() => {
    if (trackRef.current) {
      trackRef.current.scrollLeft = 0;
    }
  }, [rankerBranch]);

  // Smooth horizontal auto-slideshow for ranker cards
  useEffect(() => {
    if (!slideshowPlaying || slideshowHover) return;
    let rafId = 0;
    const step = () => {
      const el = trackRef.current;
      if (el) {
        const maxScroll = el.scrollWidth - el.clientWidth;
        if (maxScroll > 0) {
          if (el.scrollLeft >= maxScroll - 1) {
            el.scrollLeft = 0;
          } else {
            el.scrollLeft += 0.75;
          }
        }
      }
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [slideshowPlaying, slideshowHover, filteredRankers.length]);

  const scrollTrackBy = (delta: number) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: delta, behavior: 'smooth' });
  };

  const mappedGateBranch = mapToGateBranch(rankerBranch);

  const filteredVideos = useMemo(() => {
    if (mappedGateBranch === 'ALL') return OFFICIAL_RESULT_VIDEOS;
    const branchSpecific = OFFICIAL_RESULT_VIDEOS.filter(
      (v) => v.branch === mappedGateBranch
    );
    const generalCelebrations = OFFICIAL_RESULT_VIDEOS.filter(
      (v) => v.branch === 'ALL'
    );
    return [...branchSpecific, ...generalCelebrations];
  }, [mappedGateBranch]);

  const filteredStories = useMemo(() => {
    if (mappedGateBranch === 'ALL') return APPRECIATION_STORIES;
    const matching = APPRECIATION_STORIES.filter(
      (s) => s.branch === mappedGateBranch
    );
    return matching.length > 0 ? matching : APPRECIATION_STORIES;
  }, [mappedGateBranch]);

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

  const handleWatchCelebrationVideo = (youtubeVideoId: string) => {
    const match = OFFICIAL_RESULT_VIDEOS.find(
      (v) => v.youtubeVideoId === youtubeVideoId
    );
    if (match) {
      handleSelectVideo(match.id);
    } else {
      window.open(
        `https://www.youtube.com/watch?v=${youtubeVideoId}`,
        '_blank',
        'noopener,noreferrer'
      );
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header Banner */}
      <section className="border-b border-zinc-800 bg-engineering-grid">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <div className="max-w-3xl">
            <div className="mb-2.5 font-mono-tech text-[11px] tracking-[0.2em] text-zinc-400 uppercase sm:mb-3 sm:text-xs">
              // HALL OF EXCELLENCE · 3 YEARS OF GATE WALLAH RESULTS
            </div>
            <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Past Results &amp; Rankers Showcase
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:mt-4 sm:text-base">
              Three years of verified All India Rankers across every GATE stream—from AIR 1
              toppers to working professionals and 3rd-year students.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 border-t border-zinc-800 pt-6 sm:mt-10 sm:grid-cols-4 sm:gap-6 sm:pt-8">
            <div>
              <div className="font-display text-2xl font-bold text-white sm:text-3xl">
                AIR <AnimatedCounter target={1} />
              </div>
              <div className="mt-1 font-mono-tech text-[11px] text-zinc-500 sm:text-xs">
                HIGHEST RANK
              </div>
            </div>
            <div>
              <div className="font-display text-2xl font-bold text-white sm:text-3xl">
                <AnimatedCounter target={140} suffix="+" />
              </div>
              <div className="mt-1 font-mono-tech text-[11px] text-zinc-500 sm:text-xs">
                TOP 100 RANKS
              </div>
            </div>
            <div>
              <div className="font-display text-2xl font-bold text-white sm:text-3xl">
                <AnimatedCounter target={1500} suffix="+" />
              </div>
              <div className="mt-1 font-mono-tech text-[11px] text-zinc-500 sm:text-xs">
                TOP 1000 RANKS
              </div>
            </div>
            <div>
              <div className="font-display text-2xl font-bold text-white sm:text-3xl">
                <AnimatedCounter target={3} suffix=" YRS" />
              </div>
              <div className="mt-1 font-mono-tech text-[11px] text-zinc-500 sm:text-xs">
                PROVEN LEGACY
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 1. LARGE PW GATE WALLAH CELEBRATION CAROUSEL */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 sm:pt-14 lg:px-8">
        <SectionHeader
          code="// 01 · PW GATE WALLAH CELEBRATIONS"
          title="Result Celebrations & Felicitation"
          subtitle="Official Physics Wallah & GATE Wallah celebration highlights honoring our All India Rankers."
        />

        <div
          className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950"
          onMouseEnter={() => setCarouselPaused(true)}
          onMouseLeave={() => setCarouselPaused(false)}
          onTouchStart={() => setCarouselPaused(true)}
          onTouchEnd={() => setCarouselPaused(false)}
        >
          <div
            className="flex transition-transform duration-700 ease-out"
            style={{ transform: `translateX(-${slideIdx * 100}%)` }}
          >
            {PW_CELEBRATION_SLIDES.map((slide) => (
              <div
                key={slide.id}
                className="relative h-[260px] w-full shrink-0 sm:h-[380px] lg:h-[440px]"
              >
                <img
                  src={slide.imageUrl}
                  alt={slide.title}
                  className="h-full w-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-black/15" />

                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-8 lg:p-10">
                  <span className="inline-block rounded bg-white px-2.5 py-0.5 font-mono-tech text-[10px] font-bold text-black sm:text-xs">
                    {slide.badge}
                  </span>
                  <h3 className="mt-2 max-w-3xl font-display text-lg font-bold text-white sm:text-2xl lg:text-3xl">
                    {slide.title}
                  </h3>
                  <p className="mt-1.5 hidden max-w-2xl text-sm text-zinc-300 sm:block">
                    {slide.subtitle}
                  </p>
                  <div className="mt-3 sm:mt-4">
                    <button
                      type="button"
                      onClick={() => handleWatchCelebrationVideo(slide.youtubeVideoId)}
                      className="inline-flex min-h-[38px] items-center gap-2 rounded-lg bg-white px-4 py-2 text-xs font-semibold text-black transition-colors hover:bg-zinc-200"
                    >
                      <Play className="h-3.5 w-3.5 fill-black" />
                      Watch Celebration Video
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Carousel Controls */}
          <button
            type="button"
            onClick={() =>
              setSlideIdx(
                (prev) =>
                  (prev - 1 + PW_CELEBRATION_SLIDES.length) %
                  PW_CELEBRATION_SLIDES.length
              )
            }
            aria-label="Previous celebration slide"
            className="absolute top-1/2 left-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white backdrop-blur-sm transition hover:bg-white hover:text-black"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() =>
              setSlideIdx((prev) => (prev + 1) % PW_CELEBRATION_SLIDES.length)
            }
            aria-label="Next celebration slide"
            className="absolute top-1/2 right-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white backdrop-blur-sm transition hover:bg-white hover:text-black"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Dots */}
          <div className="absolute right-4 bottom-4 flex items-center gap-1.5 sm:right-8 sm:bottom-8">
            {PW_CELEBRATION_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSlideIdx(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all ${
                  idx === slideIdx ? 'w-6 bg-white' : 'w-2 bg-white/40 hover:bg-white/70'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 2. SMOOTH HORIZONTAL STUDENT RANKERS SLIDESHOW (SORTED BY RANK) */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <SectionHeader
          code="// 02 · TOP RANKERS HORIZONTAL SLIDESHOW"
          title={`All India Rankers (${filteredRankers.length} Verified)`}
          subtitle="Sorted from AIR 1 across all branches & years first, followed by subsequent ranks — swipe or let it glide."
        />

        {/* Branch Filter + Slideshow Controls */}
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 no-scrollbar sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
            {RANKER_BRANCH_FILTERS.map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => setRankerBranch(b)}
                className={`min-h-[38px] shrink-0 rounded-lg border px-3 py-1.5 font-mono-tech text-xs font-medium transition-all ${
                  rankerBranch === b
                    ? 'border-white bg-white text-black'
                    : 'border-zinc-800 bg-zinc-950 text-zinc-400 hover:border-zinc-600 hover:text-white'
                }`}
              >
                {b === 'ALL' ? 'All Branches' : b}
              </button>
            ))}
          </div>

          <div className="flex shrink-0 items-center gap-2 self-end sm:self-auto">
            <button
              type="button"
              onClick={() => setSlideshowPlaying((p) => !p)}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-1.5 font-mono-tech text-xs text-zinc-300 hover:border-zinc-600 hover:text-white"
            >
              {slideshowPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5" />
                  Pause Slide
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" />
                  Auto Slide
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => scrollTrackBy(-320)}
              aria-label="Scroll rankers left"
              className="flex h-[38px] w-[38px] items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-300 hover:border-white hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrackBy(320)}
              aria-label="Scroll rankers right"
              className="flex h-[38px] w-[38px] items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-300 hover:border-white hover:text-white"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Horizontal Slideshow Track */}
        <div
          ref={trackRef}
          onMouseEnter={() => setSlideshowHover(true)}
          onMouseLeave={() => setSlideshowHover(false)}
          onTouchStart={() => setSlideshowHover(true)}
          onTouchEnd={() => setSlideshowHover(false)}
          className="-mx-4 flex gap-4 overflow-x-auto px-4 pb-4 no-scrollbar sm:mx-0 sm:px-0"
        >
          {filteredRankers.map((ranker) => (
            <article
              key={ranker.id}
              className="group flex w-[230px] shrink-0 flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 transition-colors hover:border-zinc-500 sm:w-[250px]"
            >
              <div className="relative h-[220px] w-full overflow-hidden bg-black">
                <RankerPhoto ranker={ranker} />
                <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/90 to-transparent" />
                <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 font-mono-tech text-xs font-bold text-black shadow-md">
                  <Trophy className="h-3 w-3" />
                  AIR {ranker.rank}
                </span>
                <span className="absolute top-3 right-3 rounded border border-white/20 bg-black/75 px-2 py-0.5 font-mono-tech text-[11px] font-semibold text-white backdrop-blur-sm">
                  {ranker.branch}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <h3 className="line-clamp-1 font-display text-base font-bold text-white">
                    {ranker.name}
                  </h3>
                  <p className="mt-1 line-clamp-2 font-mono-tech text-[11px] leading-relaxed text-zinc-400">
                    {ranker.batch}
                  </p>
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-zinc-900 pt-2.5 font-mono-tech text-[10px] text-zinc-500">
                  <span>GATE · {ranker.branch}</span>
                  <a
                    href={ranker.photoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 text-zinc-300 hover:text-white"
                  >
                    Photo
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. OFFICIAL PW / GATE WALLAH YOUTUBE VIDEOS */}
      <section className="border-t border-zinc-800 bg-zinc-950/40">
        <div ref={playerRef} className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <SectionHeader
            code="// 03 · OFFICIAL PW YOUTUBE ARCHIVE"
            title="Topper Interviews & Result Ceremonies"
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
                        {activeVideo.branch === 'ALL'
                          ? 'ALL STREAMS'
                          : `GATE ${activeVideo.branch}`}{' '}
                        · {activeVideo.year}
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
      </section>

      {/* 4. GATE WALLAH APPRECIATION WALL */}
      <section className="border-t border-zinc-800 bg-zinc-950/60">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <SectionHeader
            code="// 04 · APPRECIATION WALL"
            title="Why Students Trust GATE Wallah"
            subtitle="Notes from rankers who built their foundation on our free YouTube playlists and structured mentorship."
          />

          <div className="grid gap-5 md:grid-cols-2">
            {filteredStories.map((story) => (
              <div
                key={story.id}
                className="rounded-2xl border border-zinc-800 bg-black p-5 sm:p-6"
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
