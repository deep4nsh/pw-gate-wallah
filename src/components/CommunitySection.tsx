import { ArrowUpRight, Instagram, Play, Youtube } from 'lucide-react';

const PW_YT_CHANNELS = [
  {
    name: 'GATE Wallah',
    handle: '@GATEWallahbyPW',
    subs: '680K',
    url: 'https://www.youtube.com/@GATEWallahbyPW',
  },
  {
    name: 'GATE Wallah CSE & DA',
    handle: '@gatewallah_cse_da',
    subs: '324K',
    url: 'https://www.youtube.com/@gatewallah_cse_da',
  },
  {
    name: 'GATE Wallah ME, CE, XE, CH, PI & ES',
    handle: '@gatewallah_me_ce_xe_ch',
    subs: '255K',
    url: 'https://www.youtube.com/@gatewallah_me_ce_xe_ch',
  },
  {
    name: 'GATE Wallah (English)',
    handle: '@gatewallahenglish',
    subs: '199K',
    url: 'https://www.youtube.com/@gatewallahenglish',
  },
  {
    name: 'GATE Wallah ECE, EE, IN',
    handle: '@GATEWallah_ECE_EE_IN',
    subs: '22.9K',
    url: 'https://www.youtube.com/@GATEWallah_ECE_EE_IN',
  },
];

const IG_HIGHLIGHTS = ['Why GATE?', 'Relatables', 'How To?', 'Motivation'];

export function CommunitySection() {
  return (
    <section className="border-t border-zinc-800 bg-black">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Left Card: All 5 PW GATE Wallah YouTube Channels */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-zinc-800/90 bg-[#111318] p-6 sm:p-8">
            <div className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(239,68,68,0.16),transparent_70%)] blur-2xl" />

            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-600/15 text-red-500 ring-1 ring-red-500/30">
                <Youtube className="h-6 w-6" />
              </div>

              <div className="mt-5 font-mono-tech text-[11px] font-semibold tracking-wider text-zinc-400 uppercase">
                PW GATE Wallah on YouTube
              </div>
              <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Keep learning, completely free.
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                Watch structured GATE lectures, 100 Days 100 Marks series, and PYQ marathons
                across all 5 official PW GATE Wallah channels.
              </p>

              <div className="mt-5 flex items-baseline gap-3">
                <span className="font-display text-3xl font-bold text-white sm:text-4xl">
                  1.48M+
                </span>
                <span className="font-mono-tech text-[11px] text-zinc-500 uppercase">
                  Combined Subscribers · 5 Channels
                </span>
              </div>

              {/* Associated Channels List */}
              <div className="mt-5 space-y-2">
                {PW_YT_CHANNELS.map((ch) => (
                  <a
                    key={ch.handle}
                    href={ch.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 rounded-xl border border-zinc-800/80 bg-black/55 px-3.5 py-2.5 transition-colors hover:border-[#5A4BDA]/60 hover:bg-[#1B2124]/70"
                  >
                    <div className="min-w-0">
                      <div className="truncate text-xs font-semibold text-zinc-100 group-hover:text-white sm:text-sm">
                        {ch.name}
                      </div>
                      <div className="truncate font-mono-tech text-[10px] text-zinc-500">
                        {ch.handle}
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <span className="rounded-full border border-zinc-800 bg-zinc-950 px-2.5 py-0.5 font-mono-tech text-[11px] font-semibold text-zinc-200">
                        {ch.subs}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <a
                href="https://www.youtube.com/@GATEWallahbyPW"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#5A4BDA]/45 bg-[#5A4BDA]/15 px-5 py-2.5 text-xs font-semibold text-[#D2CCFF] transition-colors hover:border-[#5A4BDA] hover:bg-[#5A4BDA] hover:text-white"
              >
                Visit Main YouTube
                <Play className="h-3 w-3 fill-current" />
              </a>
            </div>
          </div>

          {/* Right Card: PW GATE Wallah on Instagram */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-zinc-800/90 bg-[#111318] p-6 sm:p-8">
            <div className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(217,70,239,0.16),transparent_70%)] blur-2xl" />

            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-fuchsia-500/20 via-pink-500/20 to-amber-500/20 text-pink-400 ring-1 ring-pink-500/30">
                <Instagram className="h-6 w-6" />
              </div>

              <div className="mt-5 font-mono-tech text-[11px] font-semibold tracking-wider text-zinc-400 uppercase">
                PW GATE Wallah on Instagram
              </div>
              <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Learn with us, every day.
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                GATE — One Exam Many Opportunities. Daily exam alerts, quick concept reels,
                study motivation, and topper moments from <span className="text-zinc-200">@pwgatewallah</span>.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-4 rounded-2xl border border-zinc-800/80 bg-black/55 p-4 sm:p-5">
                <div>
                  <div className="font-display text-3xl font-bold text-white sm:text-4xl">
                    110K
                  </div>
                  <div className="mt-1 font-mono-tech text-[11px] text-zinc-500 uppercase">
                    Followers
                  </div>
                </div>
                <div className="border-l border-zinc-800 pl-4">
                  <div className="font-display text-3xl font-bold text-white sm:text-4xl">
                    2,799
                  </div>
                  <div className="mt-1 font-mono-tech text-[11px] text-zinc-500 uppercase">
                    Posts &amp; Reels
                  </div>
                </div>
              </div>

              <div className="mt-5">
                <div className="mb-2.5 font-mono-tech text-[10px] tracking-wider text-zinc-500 uppercase">
                  Story Highlights
                </div>
                <div className="flex flex-wrap gap-2">
                  {IG_HIGHLIGHTS.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-zinc-800 bg-black/60 px-3.5 py-1.5 text-xs font-medium text-zinc-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6">
              <a
                href="https://www.instagram.com/pwgatewallah/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#5A4BDA]/45 bg-[#5A4BDA]/15 px-5 py-2.5 text-xs font-semibold text-[#D2CCFF] transition-colors hover:border-[#5A4BDA] hover:bg-[#5A4BDA] hover:text-white"
              >
                Visit Instagram (@pwgatewallah)
                <Play className="h-3 w-3 fill-current" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
