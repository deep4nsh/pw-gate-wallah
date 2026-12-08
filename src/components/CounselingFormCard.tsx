import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ChevronDown, Play } from 'lucide-react';
import { trackLead } from '../lib/metaPixel';
import { sanitizeIndianPhone } from '../utils/phone';
import type { GateBranch } from '../types/gate';

interface CounselingFormCardProps {
  leadSource?: string;
  onBranchChange?: (branch: Exclude<GateBranch, 'ALL'>) => void;
  onTargetYearChange?: (year: '2028' | '2029') => void;
}

export function CounselingFormCard({
  leadSource = 'Free Counseling',
  onBranchChange,
  onTargetYearChange,
}: CounselingFormCardProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [branch, setBranch] = useState<Exclude<GateBranch, 'ALL'>>('CS');
  const [targetYear, setTargetYear] = useState<'2028' | '2029'>('2028');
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
      content_name: `GATE ${branch} ${leadSource}`,
      branch,
      targetYear,
    });

    setSubmitted(true);
  };

  return (
    <div className="rounded-3xl border border-[#5A4BDA]/35 bg-[#111318] p-4 shadow-[0_12px_40px_rgba(90,75,218,0.12)] sm:p-8">
      {submitted ? (
        <div className="py-8 text-center">
          <CheckCircle2 className="mx-auto h-12 w-12 text-[#5A4BDA]" />
          <h3 className="mt-4 font-display text-2xl font-bold text-white">
            Counseling Slot Reserved!
          </h3>
          <p className="mt-2 text-sm text-zinc-400">
            Thank you, <span className="font-semibold text-white">{name}</span>. Our GATE{' '}
            {branch} counseling team will reach out on{' '}
            <span className="font-mono-tech text-white">{phone}</span>.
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
              Takes less than 20 seconds. Zero spam.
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
                Target GATE Branch
              </label>
              <div className="relative">
                <select
                  value={branch}
                  onChange={(e) => {
                    const next = e.target.value as Exclude<GateBranch, 'ALL'>;
                    setBranch(next);
                    onBranchChange?.(next);
                  }}
                  className="min-h-[48px] w-full appearance-none rounded-xl border border-zinc-800 bg-black py-3 pr-10 pl-4 text-base text-white focus:border-white focus:outline-none sm:text-sm"
                >
                  <option value="CE">Civil (CE)</option>
                  <option value="ME">Mechanical (ME)</option>
                  <option value="CS">Computer Science (CS)</option>
                  <option value="EC">Electronics (EC)</option>
                  <option value="IN">Instrumentation (IN)</option>
                  <option value="DA">Data Science &amp; AI (DA)</option>
                  <option value="CH">Chemical (CH)</option>
                  <option value="EE">Electrical (EE)</option>
                  <option value="AE">Aerospace Engineering (AE)</option>
                  <option value="ES">Environmental Science &amp; Engg (ES)</option>
                  <option value="PI">Production Engineering (PI)</option>
                  <option value="RA">Robotics &amp; Automation (RA)</option>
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
                  onChange={(e) => {
                    const next = e.target.value as '2028' | '2029';
                    setTargetYear(next);
                    onTargetYearChange?.(next);
                  }}
                  className="min-h-[48px] w-full appearance-none rounded-xl border border-zinc-800 bg-black py-3 pr-10 pl-4 text-base text-white focus:border-white focus:outline-none sm:text-sm"
                >
                  <option value="2028">GATE 2028</option>
                  <option value="2029">GATE 2029</option>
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
  );
}
