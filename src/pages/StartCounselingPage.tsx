import { useState } from 'react';
import { CheckCircle2, Clock } from 'lucide-react';
import { CounselingFormCard } from '../components/CounselingFormCard';

export function StartCounselingPage() {
  const [targetYear, setTargetYear] = useState<'2028' | '2029'>('2028');

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-black bg-engineering-grid text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-6 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left on desktop, below form on mobile: Value Prop */}
        <div className="order-2 min-w-0 lg:order-1 lg:col-span-6">
          <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Get Your Personalized GATE {targetYear} Roadmap.
          </h1>

          <p className="mt-4 text-base leading-relaxed text-zinc-400">
            Whether you&apos;re starting from our free YouTube playlists or aiming for a
            structured Parakram / Shreshth batch, get a 1-on-1 branch-specific strategy plan
            from PW GATE mentors.
          </p>

          <ul className="mt-8 space-y-4">
            {[
              'Branch-wise YouTube playlist sequence & chapter checklist',
              'Subject weightage & safe-score target for IITs and PSUs',
              'PYQ & Mock Test schedule tailored to college or working hours',
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-zinc-300">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#5A4BDA]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {/* What Happens Next Box */}
          <div className="mt-10 rounded-2xl border border-zinc-800 bg-zinc-950/90 p-5">
            <div className="flex items-center gap-2 font-mono-tech text-xs font-semibold text-white uppercase">
              <Clock className="h-4 w-4" />
              What Happens Next
            </div>
            <div className="mt-3 space-y-2.5 text-xs text-zinc-400">
              <p>
                <span className="font-mono-tech text-white">1. INSTANT</span> — Get direct links
                to your stream&apos;s free GATE Wallah YouTube playlists.
              </p>
              <p>
                <span className="font-mono-tech text-white">2. WITHIN 24 HRS</span> — A PW GATE
                academic mentor calls you to map your subject order &amp; daily hours.
              </p>
              <p>
                <span className="font-mono-tech text-white">3. ZERO PRESSURE</span> — Free
                guidance whether you study via YouTube or join a batch.
              </p>
            </div>
          </div>
        </div>

        {/* Right on desktop, first on mobile: Lead Form */}
        <div className="order-1 min-w-0 lg:order-2 lg:col-span-6">
          <CounselingFormCard
            leadSource="Free Counseling"
            onTargetYearChange={setTargetYear}
          />
        </div>
      </div>
    </div>
  );
}
