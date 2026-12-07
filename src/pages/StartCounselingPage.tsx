import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ChevronDown, Clock, Play, Sparkles } from 'lucide-react';
import { trackLead } from '../lib/metaPixel';
import type { GateBranch } from '../types/gate';

export function sanitizeIndianPhone(raw: string): string {
  // Remove leading "+91" explicitly if present (even before full 10 digits are typed/pasted)
  const withoutPlus91 = raw.trim().startsWith('+91') ? raw.trim().slice(3) : raw;
  // Keep digits only
  let digits = withoutPlus91.replace(/\D/g, '');
  // Strip any leading zeros
  digits = digits.replace(/^0+/, '');
  // If browser autofill/paste included "91" country code (e.g. 919876543210), strip it
  if (digits.length > 10 && digits.startsWith('91')) {
    digits = digits.slice(2).replace(/^0+/, '');
  }
  return digits.slice(0, 10);
}

export function StartCounselingPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [branch, setBranch] = useState<Exclude<GateBranch, 'ALL'>>('CS');
  const [targetYear, setTargetYear] = useState<'2027' | '2028'>('2027');
  const [submitted, setSubmitted] = useState(false);

  const handlePhoneChange = (value: string) => {
    const cleaned = sanitizeIndianPhone(value);
    setPhone(cleaned);
    if (phoneError && cleaned.length === 10) {
      setPhoneError('');
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    if (phone.length !== 10) {
      setPhoneError('Please enter a valid 10-digit mobile number (without 0 or +91).');
      return;
    }

    trackLead({
      content_name: `GATE ${branch} Free Counseling`,
      branch,
      targetYear,
    });

    setSubmitted(true);
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-black bg-engineering-grid text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-6 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left on desktop, below form on mobile: Value Prop */}
        <div className="order-2 min-w-0 lg:order-1 lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#5A4BDA]/40 bg-[#5A4BDA]/15 px-3 py-1 font-mono-tech text-[10px] text-[#D2CCFF] sm:px-3.5 sm:py-1.5 sm:text-xs">
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#FBDE47]" />
            PW GATE WALLAH · ADMISSION &amp; ROADMAP DESK
          </div>

          <h1 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:mt-6 sm:text-5xl">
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
          <div className="rounded-2xl border border-[#5A4BDA]/35 bg-[#111318] p-6 shadow-[0_16px_48px_rgba(90,75,218,0.12)] sm:p-8">
            {submitted ? (
              <div className="py-8 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#5A4BDA] text-white shadow-[0_8px_24px_rgba(90,75,218,0.4)]">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h2 className="mt-5 font-display text-2xl font-bold text-white">
                  Roadmap Request Confirmed
                </h2>
                <p className="mt-2 text-sm text-zinc-400">
                  Thank you, <span className="text-white font-medium">{name}</span>. Our GATE{' '}
                  {branch} counseling team will reach out on{' '}
                  <span className="text-white font-mono-tech">{phone}</span>.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <Link
                    to="/playlists"
                    className="inline-flex items-center gap-2 rounded-full bg-[#5A4BDA] px-6 py-3 text-sm font-semibold text-white hover:bg-[#4938C8]"
                  >
                    <Play className="h-4 w-4 fill-white" />
                    Start Watching {branch} Playlists
                  </Link>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="rounded-full border border-zinc-700 px-6 py-3 text-sm font-semibold text-zinc-300 hover:border-[#5A4BDA] hover:text-white"
                  >
                    Submit Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h2 className="font-display text-2xl font-bold text-white">
                    Book Free GATE Counseling
                  </h2>
                  <p className="mt-1 text-xs text-zinc-400">
                    Takes 20 seconds. Zero spam.
                  </p>
                </div>

                <div>
                  <label className="mb-1.5 block font-mono-tech text-xs text-zinc-400 uppercase">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Aarav Kulkarni"
                    className="min-h-[48px] w-full rounded-xl border border-zinc-800 bg-black px-4 py-3 text-base text-white placeholder-zinc-600 focus:border-white focus:outline-none sm:text-sm"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block font-mono-tech text-xs text-zinc-400 uppercase">
                    WhatsApp / Phone Number (10 Digits)
                  </label>
                  <input
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    pattern="[1-9][0-9]{9}"
                    required
                    value={phone}
                    onChange={(e) => handlePhoneChange(e.target.value)}
                    placeholder="9876543210"
                    className="min-h-[48px] w-full rounded-xl border border-zinc-800 bg-black px-4 py-3 font-mono-tech text-base text-white placeholder-zinc-600 focus:border-white focus:outline-none sm:text-sm"
                  />
                  <div className="mt-1.5 flex items-center justify-between text-[11px]">
                    <span className={phoneError ? 'text-red-400' : 'text-zinc-500'}>
                      {phoneError || 'Enter 10 digits only (no leading 0 or +91).'}
                    </span>
                    <span className="font-mono-tech text-zinc-500">{phone.length}/10</span>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block font-mono-tech text-xs text-zinc-400 uppercase">
                      Target GATE Stream
                    </label>
                    <div className="relative">
                      <select
                        value={branch}
                        onChange={(e) =>
                          setBranch(e.target.value as Exclude<GateBranch, 'ALL'>)
                        }
                        className="min-h-[48px] w-full appearance-none rounded-xl border border-zinc-800 bg-black py-3 pr-10 pl-4 text-base text-white focus:border-white focus:outline-none sm:text-sm"
                      >
                        <option value="CS">CS &amp; IT</option>
                        <option value="EC">Electronics (ECE)</option>
                        <option value="EE">Electrical (EE)</option>
                        <option value="ME">Mechanical (ME)</option>
                        <option value="DA">Data Science &amp; AI (DA)</option>
                      </select>
                      <ChevronDown
                        aria-hidden="true"
                        className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-zinc-400"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block font-mono-tech text-xs text-zinc-400 uppercase">
                      Target Exam Year
                    </label>
                    <div className="relative">
                      <select
                        value={targetYear}
                        onChange={(e) => setTargetYear(e.target.value as '2027' | '2028')}
                        className="min-h-[48px] w-full appearance-none rounded-xl border border-zinc-800 bg-black py-3 pr-10 pl-4 text-base text-white focus:border-white focus:outline-none sm:text-sm"
                      >
                        <option value="2027">GATE 2027</option>
                        <option value="2028">GATE 2028</option>
                      </select>
                      <ChevronDown
                        aria-hidden="true"
                        className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-zinc-400"
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="min-h-[48px] w-full rounded-full bg-[#5A4BDA] px-6 py-3.5 text-sm font-bold text-white shadow-[0_8px_24px_rgba(90,75,218,0.35)] transition-all hover:bg-[#4938C8]"
                >
                  Get Free GATE {branch} Roadmap →
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
