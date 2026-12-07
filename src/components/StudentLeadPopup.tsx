import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Smartphone, Sparkles, X } from 'lucide-react';
import { trackLead } from '../lib/metaPixel';
import { sanitizeIndianPhone } from '../pages/StartCounselingPage';
import type { GateBranch } from '../types/gate';

const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=xyz.penpencil.physicswala';
const APP_STORE_URL =
  'https://apps.apple.com/in/app/pw-indias-learning-platform/id1629852780';
const POPUP_DISMISSED_KEY = 'pw_gate_lead_popup_dismissed';
const POPUP_DELAY_MS = 20_000;

type MobilePlatform = 'android' | 'ios' | 'desktop';

function detectMobilePlatform(): MobilePlatform {
  if (typeof navigator === 'undefined') return 'desktop';
  const ua = navigator.userAgent || '';
  const isIOS =
    /iPad|iPhone|iPod/i.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (isIOS) return 'ios';
  if (/Android/i.test(ua)) return 'android';
  return 'desktop';
}

export function StudentLeadPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [platform] = useState<MobilePlatform>(() => detectMobilePlatform());
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [branch, setBranch] = useState<Exclude<GateBranch, 'ALL'>>('CS');
  const [targetYear, setTargetYear] = useState<'2027' | '2028'>('2027');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(POPUP_DISMISSED_KEY) === '1') {
        return;
      }
    } catch {
      // ignore storage errors
    }

    const timer = window.setTimeout(() => {
      setIsOpen(true);
    }, POPUP_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleClose = () => {
    setIsOpen(false);
    try {
      sessionStorage.setItem(POPUP_DISMISSED_KEY, '1');
    } catch {
      // ignore storage errors
    }
  };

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
      setPhoneError('Enter a valid 10-digit mobile number (without 0 or +91).');
      return;
    }

    trackLead({
      content_name: `GATE ${branch} 20s Popup Lead`,
      branch,
      targetYear,
    });

    try {
      sessionStorage.setItem(POPUP_DISMISSED_KEY, '1');
    } catch {
      // ignore storage errors
    }

    setSubmitted(true);
  };

  if (!isOpen) return null;

  const primaryAppUrl = platform === 'ios' ? APP_STORE_URL : PLAY_STORE_URL;
  const appStoreBadge =
    platform === 'ios'
      ? 'App Store'
      : platform === 'android'
        ? 'Google Play'
        : 'Android & iOS';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="student-popup-title"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-md max-h-[92dvh] overflow-y-auto rounded-2xl border border-[#5A4BDA]/45 bg-[#111318] p-5 text-white shadow-[0_24px_64px_rgba(0,0,0,0.85)] sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close popup"
          className="absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-full border border-zinc-800 bg-black/70 text-zinc-400 transition-colors hover:border-zinc-600 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        {submitted ? (
          <div className="py-4 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#5A4BDA] text-white shadow-[0_8px_24px_rgba(90,75,218,0.4)]">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h2
              id="student-popup-title"
              className="mt-4 font-display text-xl font-bold text-white sm:text-2xl"
            >
              Details Submitted!
            </h2>
            <p className="mt-2 text-sm text-zinc-400">
              Thanks, <span className="font-medium text-white">{name}</span>. Our GATE {branch}{' '}
              mentor will reach out on{' '}
              <span className="font-mono-tech text-white">{phone}</span>.
            </p>

            <div className="mt-6 space-y-2.5">
              <a
                href={primaryAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#FBDE47] px-5 py-3 text-sm font-bold text-[#1B2124] shadow-[0_6px_20px_rgba(251,222,71,0.25)] transition-transform hover:scale-[1.01]"
              >
                <Smartphone className="h-4 w-4" />
                Get PW App ({appStoreBadge})
              </a>
              {platform === 'desktop' && (
                <div className="flex items-center justify-center gap-4 pt-1 text-xs text-zinc-400">
                  <a
                    href={PLAY_STORE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-zinc-700 underline-offset-4 hover:text-white"
                  >
                    Google Play (Android)
                  </a>
                  <span aria-hidden="true">·</span>
                  <a
                    href={APP_STORE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-zinc-700 underline-offset-4 hover:text-white"
                  >
                    App Store (iPhone)
                  </a>
                </div>
              )}
              <button
                type="button"
                onClick={handleClose}
                className="w-full rounded-full border border-zinc-800 px-5 py-2.5 text-xs font-semibold text-zinc-400 transition-colors hover:border-zinc-600 hover:text-white"
              >
                Continue Browsing
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="pr-8">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#5A4BDA]/40 bg-[#5A4BDA]/15 px-2.5 py-1 font-mono-tech text-[10px] text-[#D2CCFF]">
                <Sparkles className="h-3 w-3 text-[#FBDE47]" />
                PW GATE COUNSELING
              </div>
              <h2
                id="student-popup-title"
                className="mt-2.5 font-display text-xl font-bold text-white sm:text-2xl"
              >
                Get Your Free GATE Roadmap
              </h2>
              <p className="mt-1 text-xs text-zinc-400">
                Enter your details for branch-wise playlists, PYQ strategy &amp; mentor guidance.
              </p>
            </div>

            <div>
              <label
                htmlFor="popup-student-name"
                className="mb-1 block font-mono-tech text-[11px] text-zinc-400 uppercase"
              >
                Full Name
              </label>
              <input
                id="popup-student-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Aarav Kulkarni"
                className="min-h-[44px] w-full rounded-xl border border-zinc-800 bg-black px-3.5 py-2.5 text-base text-white placeholder-zinc-600 focus:border-[#5A4BDA] focus:outline-none sm:text-sm"
              />
            </div>

            <div>
              <label
                htmlFor="popup-student-phone"
                className="mb-1 block font-mono-tech text-[11px] text-zinc-400 uppercase"
              >
                WhatsApp / Phone (10 Digits)
              </label>
              <input
                id="popup-student-phone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                pattern="[1-9][0-9]{9}"
                required
                value={phone}
                onChange={(e) => handlePhoneChange(e.target.value)}
                placeholder="9876543210"
                className="min-h-[44px] w-full rounded-xl border border-zinc-800 bg-black px-3.5 py-2.5 font-mono-tech text-base text-white placeholder-zinc-600 focus:border-[#5A4BDA] focus:outline-none sm:text-sm"
              />
              {phoneError && (
                <p className="mt-1 text-[11px] text-red-400">{phoneError}</p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="popup-student-branch"
                  className="mb-1 block font-mono-tech text-[11px] text-zinc-400 uppercase"
                >
                  Stream
                </label>
                <select
                  id="popup-student-branch"
                  value={branch}
                  onChange={(e) =>
                    setBranch(e.target.value as Exclude<GateBranch, 'ALL'>)
                  }
                  className="min-h-[44px] w-full rounded-xl border border-zinc-800 bg-black px-3 py-2.5 text-base text-white focus:border-[#5A4BDA] focus:outline-none sm:text-sm"
                >
                  <option value="CS">CS &amp; IT</option>
                  <option value="EC">ECE</option>
                  <option value="EE">EE</option>
                  <option value="ME">ME</option>
                  <option value="DA">DA</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="popup-student-year"
                  className="mb-1 block font-mono-tech text-[11px] text-zinc-400 uppercase"
                >
                  Target Year
                </label>
                <select
                  id="popup-student-year"
                  value={targetYear}
                  onChange={(e) => setTargetYear(e.target.value as '2027' | '2028')}
                  className="min-h-[44px] w-full rounded-xl border border-zinc-800 bg-black px-3 py-2.5 text-base text-white focus:border-[#5A4BDA] focus:outline-none sm:text-sm"
                >
                  <option value="2027">GATE 2027</option>
                  <option value="2028">GATE 2028</option>
                </select>
              </div>
            </div>

            <div className="space-y-2.5 pt-1">
              <button
                type="submit"
                className="min-h-[46px] w-full rounded-full bg-[#5A4BDA] px-5 py-3 text-sm font-bold text-white shadow-[0_8px_24px_rgba(90,75,218,0.35)] transition-colors hover:bg-[#4938C8]"
              >
                Submit Details →
              </button>

              <a
                href={primaryAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#FBDE47] px-5 py-3 text-sm font-bold text-[#1B2124] shadow-[0_6px_20px_rgba(251,222,71,0.2)] transition-transform hover:scale-[1.01]"
              >
                <Smartphone className="h-4 w-4" />
                Get PW App ({appStoreBadge})
              </a>

              {platform === 'desktop' && (
                <div className="flex items-center justify-center gap-3 text-[11px] text-zinc-400">
                  <a
                    href={PLAY_STORE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-zinc-700 underline-offset-4 hover:text-white"
                  >
                    Google Play (Android)
                  </a>
                  <span aria-hidden="true">·</span>
                  <a
                    href={APP_STORE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-zinc-700 underline-offset-4 hover:text-white"
                  >
                    App Store (iPhone)
                  </a>
                </div>
              )}
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
