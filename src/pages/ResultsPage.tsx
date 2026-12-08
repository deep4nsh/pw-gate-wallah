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
import { SectionHeader } from '../components/EngineeringGraphics';
import { ConfettiCannons } from '../components/ConfettiCannons';
import { SkeletonImage, SkeletonYouTubeEmbed } from '../components/Skeleton';
import { AutoSlidingRow } from '../components/AutoSlidingRow';

const RANKER_BRANCH_FILTERS = [
  'ALL',
  'CE',
  'ME',
  'CS',
  'ECE',
  'IN',
  'DA',
  'CH',
  'EE',
  'AE',
  'ES',
  'PI',
  'RA',
  'XE',
] as const;

type RankerBranchFilter = (typeof RANKER_BRANCH_FILTERS)[number];

function mapToGateBranch(filter: RankerBranchFilter): GateBranch {
  if (filter === 'ALL' || filter === 'XE') return 'ALL';
  if (filter === 'ECE') return 'EC';
  return filter;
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
    <SkeletonImage
      src={thumbUrl}
      alt={`${ranker.name} - AIR ${ranker.rank}`}
      referrerPolicy="no-referrer"
      onErrorFallback={() => setFailed(true)}
      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
    />
  );
}

export function ResultsPage() {
  // Randomize celebration slides on mount so photos appear in a fresh random sequence
  const shuffledSlides = useMemo(() => {
    const arr = [...PW_CELEBRATION_SLIDES];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }, []);

  // Celebration Carousel State
  const [slideIdx, setSlideIdx] = useState(0);
  const [carouselPaused, setCarouselPaused] = useState(false);

  // Student Rankers Horizontal Slideshow State
  const [rankerBranch, setRankerBranch] = useState<RankerBranchFilter>('ALL');
  const [slideshowPlaying, setSlideshowPlaying] = useState(true);
  const [slideshowHover, setSlideshowHover] = useState(false);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const storiesTrackRef = useRef<HTMLDivElement | null>(null);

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
      setSlideIdx((prev) => (prev + 1) % shuffledSlides.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [carouselPaused, shuffledSlides.length]);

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

  const scrollStoriesBy = (delta: number) => {
    const el = storiesTrackRef.current;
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

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-black text-white">
      <ConfettiCannons />
      {/* Header Banner */}
      <section className="border-b border-zinc-800 bg-engineering-grid">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Past Results &amp; Rankers Showcase
            </h1>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:mt-4 sm:text-base">
              Verified All India Rankers across every GATE stream—from AIR 1 toppers to
              working professionals and 3rd-year students.
            </p>
          </div>
        </div>
      </section>

      {/* 1. LARGE PW GATE WALLAH CELEBRATION CAROUSEL */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 sm:pt-14 lg:px-8">
        <SectionHeader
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
            {shuffledSlides.map((slide, idx) => (
              <div
                key={slide.id}
                className="relative h-[230px] w-full shrink-0 sm:h-[420px] lg:h-[500px]"
              >
                <SkeletonImage
                  src={slide.imageUrl}
                  alt={slide.title}
                  eager={idx === 0}
                  className="h-full w-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-8 lg:p-10">
                  <span className="inline-block rounded-full bg-[#FBDE47] px-3 py-0.5 font-mono-tech text-[10px] font-bold text-[#1B2124] sm:text-xs">
                    {slide.badge}
                  </span>
                  <h3 className="mt-2 max-w-3xl font-display text-lg font-bold text-white sm:text-2xl lg:text-3xl">
                    {slide.title}
                  </h3>
                  <p className="mt-1.5 hidden max-w-2xl text-sm text-zinc-300 sm:block">
                    {slide.subtitle}
                  </p>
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
                  (prev - 1 + shuffledSlides.length) %
                  shuffledSlides.length
              )
            }
            aria-label="Previous celebration slide"
            className="absolute top-[36%] left-2.5 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/75 text-white backdrop-blur-sm transition hover:border-[#5A4BDA] hover:bg-[#5A4BDA] sm:top-1/2 sm:left-4 sm:h-10 sm:w-10"
          >
            <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>
          <button
            type="button"
            onClick={() =>
              setSlideIdx((prev) => (prev + 1) % shuffledSlides.length)
            }
            aria-label="Next celebration slide"
            className="absolute top-[36%] right-2.5 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/75 text-white backdrop-blur-sm transition hover:border-[#5A4BDA] hover:bg-[#5A4BDA] sm:top-1/2 sm:right-4 sm:h-10 sm:w-10"
          >
            <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>

          {/* Dots */}
            <div className="absolute top-3 left-1/2 flex max-w-[calc(100%-1.5rem)] -translate-x-1/2 items-center justify-center gap-1 rounded-full bg-black/50 px-2.5 py-1.5 backdrop-blur-sm sm:top-auto sm:right-8 sm:bottom-8 sm:left-auto sm:translate-x-0 sm:gap-1.5 sm:px-3 sm:py-2">
              {shuffledSlides.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSlideIdx(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all sm:h-2 ${idx === slideIdx
                      ? 'w-4 bg-[#5A4BDA] sm:w-6'
                      : 'w-1.5 bg-white/45 hover:bg-white/75 sm:w-2'
                    }`}
                />
              ))}
            </div>
          </div>
      </section>

      {/* 2. SMOOTH HORIZONTAL STUDENT RANKERS SLIDESHOW (SORTED BY RANK) */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <SectionHeader
          title={`All India Rankers (${filteredRankers.length} Verified)`}
        />

        {/* Branch Filter + Slideshow Controls */}
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <AutoSlidingRow
            speed={30}
            scrollStep={220}
            className="min-w-0 flex-1"
            trackClassName="gap-2"
            ariaLabel="Ranker branch filters"
          >
            {RANKER_BRANCH_FILTERS.map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => setRankerBranch(b)}
                className={`min-h-[38px] shrink-0 whitespace-nowrap rounded-full border px-3.5 py-1.5 font-mono-tech text-xs font-medium transition-all ${rankerBranch === b
                    ? 'border-[#5A4BDA] bg-[#5A4BDA] text-white shadow-[0_4px_14px_rgba(90,75,218,0.3)]'
                    : 'border-zinc-800 bg-[#1B2124]/60 text-zinc-400 hover:border-[#5A4BDA]/50 hover:text-[#D2CCFF]'
                  }`}
              >
                {b === 'ALL' ? 'All Branches' : b}
              </button>
            ))}
          </AutoSlidingRow>

          <div className="flex w-full shrink-0 items-center justify-between gap-2 sm:w-auto sm:justify-end">
            <button
              type="button"
              onClick={() => setSlideshowPlaying((p) => !p)}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-zinc-800 bg-[#1B2124]/60 px-3.5 py-1.5 font-mono-tech text-xs text-zinc-300 transition-colors hover:border-[#5A4BDA] hover:text-[#D2CCFF]"
            >
              {slideshowPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5 shrink-0" />
                  Pause Slide
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 shrink-0" />
                  Auto Slide
                </>
              )}
            </button>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollTrackBy(-320)}
                aria-label="Scroll rankers left"
                className="flex h-[38px] w-[38px] items-center justify-center rounded-full border border-zinc-800 bg-[#1B2124]/60 text-zinc-300 transition-colors hover:border-[#5A4BDA] hover:text-white"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollTrackBy(320)}
                aria-label="Scroll rankers right"
                className="flex h-[38px] w-[38px] items-center justify-center rounded-full border border-zinc-800 bg-[#1B2124]/60 text-zinc-300 transition-colors hover:border-[#5A4BDA] hover:text-white"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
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
              className="group flex w-[195px] shrink-0 flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 transition-colors hover:border-zinc-500 sm:w-[250px]"
            >
              <div className="relative h-[185px] w-full overflow-hidden bg-black sm:h-[220px]">
                <RankerPhoto ranker={ranker} />
                <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/90 to-transparent" />
                <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-[#FBDE47] px-2.5 py-1 font-mono-tech text-xs font-bold text-[#1B2124] shadow-md">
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
        <div ref={playerRef} className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
          <SectionHeader
            title="Topper Interviews & Result Ceremonies"
            subtitle="Watch verified Physics Wallah / GATE Wallah YouTube result ceremonies, AIR 1 interviews, and ranker journeys."
          />

          {/* Featured Inline Video Player */}
          {activeVideo && (
            <div className="-mx-4 mb-6 overflow-hidden border-y border-zinc-800 bg-zinc-950 sm:mx-0 sm:rounded-2xl sm:border">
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
                <div className="aspect-video w-full min-w-0 bg-black lg:col-span-8">
                  <SkeletonYouTubeEmbed
                    embedKey={`${activeVideo.youtubeVideoId}-${shouldAutoplay}`}
                    src={`https://www.youtube.com/embed/${activeVideo.youtubeVideoId}?autoplay=${shouldAutoplay ? 1 : 0
                      }&rel=0&modestbranding=1`}
                    title={activeVideo.title}
                  />
                </div>
                <div className="flex min-w-0 flex-col justify-between border-t border-zinc-800 p-4 sm:p-6 lg:col-span-4 lg:border-t-0 lg:border-l">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 font-mono-tech text-[11px]">
                      <span className="rounded-full bg-[#5A4BDA] px-2.5 py-0.5 font-bold text-white">
                        {activeVideo.category}
                      </span>
                      <span className="rounded-full border border-[#5A4BDA]/40 bg-[#5A4BDA]/10 px-2.5 py-0.5 text-[#D2CCFF]">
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
                  className={`group flex flex-col overflow-hidden rounded-2xl border text-left transition-all ${isSelected
                      ? 'border-[#5A4BDA] bg-[#5A4BDA]/10 shadow-[0_8px_24px_rgba(90,75,218,0.2)]'
                      : 'border-zinc-800 bg-[#111318] hover:border-[#5A4BDA]/50'
                    }`}
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-black">
                    <SkeletonImage
                      src={`https://i.ytimg.com/vi/${video.youtubeVideoId}/hqdefault.jpg`}
                      alt={video.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                      <span className="rounded-full bg-black/80 px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold text-white backdrop-blur-sm">
                        {video.branch === 'ALL' ? 'ALL' : video.branch} · {video.year}
                      </span>
                      <span className="rounded-full bg-[#5A4BDA] px-2.5 py-0.5 font-mono-tech text-[10px] font-bold text-white">
                        {video.category}
                      </span>
                    </div>
                    <div className="absolute right-3 bottom-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#5A4BDA] text-white shadow-lg transition-transform group-hover:scale-110">
                      <Play className="ml-0.5 h-4 w-4 fill-white" />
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
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
          <SectionHeader
            title="Why Students Trust GATE Wallah"
            subtitle="Notes from rankers who built their foundation on our free YouTube playlists and structured mentorship."
          />

          <div className="mb-4 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => scrollStoriesBy(-440)}
              aria-label="Previous testimonials"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-800 bg-black text-zinc-300 transition-colors hover:border-[#5A4BDA] hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollStoriesBy(440)}
              aria-label="Next testimonials"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-800 bg-black text-zinc-300 transition-colors hover:border-[#5A4BDA] hover:text-white"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <div
            ref={storiesTrackRef}
            className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 no-scrollbar sm:mx-0 sm:gap-5 sm:px-0"
          >
            {filteredStories.map((story) => (
              <div
                key={story.id}
                className="flex w-[86vw] shrink-0 snap-start flex-col justify-between rounded-2xl border border-zinc-800 bg-black p-5 sm:w-[420px] sm:p-6 lg:w-[460px]"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="inline-block rounded-full border border-[#5A4BDA]/40 bg-[#5A4BDA]/15 px-3 py-0.5 font-mono-tech text-[11px] text-[#D2CCFF]">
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
                </div>

                <div className="mt-5 border-t border-zinc-900 pt-3 font-mono-tech text-[11px] text-zinc-500">
                  {story.playlistUsed}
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
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full border border-[#5A4BDA]/40 bg-[#1B2124] px-6 py-3 text-sm font-semibold text-[#D2CCFF] hover:border-[#5A4BDA] hover:text-white sm:w-auto"
              >
                Explore Playlists
              </Link>
              <Link
                to="/start"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-full bg-[#5A4BDA] px-6 py-3 text-sm font-semibold text-white shadow-[0_6px_20px_rgba(90,75,218,0.35)] hover:bg-[#4938C8] sm:w-auto"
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
