import { Link } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';
import { DownloadPwAppButton } from './DownloadPwAppButton';

export function Footer() {
  return (
    <footer className="border-t border-zinc-800 bg-black text-zinc-400">
      <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-8 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-4">
            <BrandLogo />
            <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-400">
              High-precision GATE preparation by Physics Wallah. Structured Parakram, Shreshth
              &amp; Nirman batches, Khazana lectures, DPPs &amp; Test Series, and proven All India
              Rankers across multiple branches.
            </p>
            <div className="mt-5">
              <DownloadPwAppButton className="min-h-[42px] px-5 py-2.5" />
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-mono-tech text-xs font-semibold tracking-widest text-white uppercase">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-white">
                  Home &amp; Chapters
                </Link>
              </li>
              <li>
                <Link to="/playlists" className="hover:text-white">
                  Playlists &amp; YT Player
                </Link>
              </li>
              <li>
                <Link to="/results" className="hover:text-white">
                  Past Results &amp; Appreciation
                </Link>
              </li>
              <li>
                <Link to="/faqs" className="hover:text-white">
                  Student FAQs
                </Link>
              </li>
              <li>
                <Link to="/start" className="hover:text-white">
                  Free GATE Counseling
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-mono-tech text-xs font-semibold tracking-widest text-white uppercase">
              GATE Exams &amp; Info
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href="https://www.pw.live/gate/exams"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  GATE Exams Hub
                </a>
              </li>
              <li>
                <a
                  href="https://www.pw.live/gate/exams/gate-2027"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  GATE 2027 Exam
                </a>
              </li>
              <li>
                <a
                  href="https://www.pw.live/gate/exams/gate-2027-important-dates"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  GATE 2027 Important Dates
                </a>
              </li>
              <li>
                <a
                  href="https://www.pw.live/gate/exams/gate-syllabus"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  GATE Syllabus
                </a>
              </li>
              <li>
                <a
                  href="https://www.pw.live/gate/exams/gate-eligibility-criteria"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  GATE Eligibility Criteria
                </a>
              </li>
              <li>
                <a
                  href="https://www.pw.live/gate/exams/psu-recruitment-through-gate"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  PSU Through GATE
                </a>
              </li>
              <li>
                <a
                  href="https://www.pw.live/gate/exams/upsc-ese-2027"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  UPSC ESE 2027
                </a>
              </li>
              <li>
                <a
                  href="https://www.pw.live/gate/batches"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  PW GATE Batches
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="font-mono-tech text-xs font-semibold tracking-widest text-white uppercase">
              GATE Branches
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              <li>
                <a
                  href="https://www.pw.live/gate/civil/batches"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  Civil (CE)
                </a>
              </li>
              <li>
                <Link to="/playlists/me-engineering-mechanics" className="hover:text-white">
                  Mechanical (ME)
                </Link>
              </li>
              <li>
                <Link to="/playlists/cs-toc-100-days" className="hover:text-white">
                  Computer Science (CS)
                </Link>
              </li>
              <li>
                <Link to="/playlists/ec-digital-electronics" className="hover:text-white">
                  Electronics (EC)
                </Link>
              </li>
              <li>
                <a
                  href="https://www.pw.live/gate/instrumentation/batches"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  Instrumentation (IN)
                </a>
              </li>
              <li>
                <Link to="/playlists/da-engineering-mathematics" className="hover:text-white">
                  Data Science &amp; AI (DA)
                </Link>
              </li>
              <li>
                <a
                  href="https://www.pw.live/gate/chemical/batches"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  Chemical (CH)
                </a>
              </li>
              <li>
                <Link to="/playlists/ee-network-theory" className="hover:text-white">
                  Electrical (EE)
                </Link>
              </li>
              <li>
                <Link to="/#playlists" className="hover:text-white">
                  Aerospace (AE)
                </Link>
              </li>
              <li>
                <Link to="/#playlists" className="hover:text-white">
                  Environmental (ES)
                </Link>
              </li>
              <li>
                <Link to="/#playlists" className="hover:text-white">
                  Production (PI)
                </Link>
              </li>
              <li>
                <Link to="/#playlists" className="hover:text-white">
                  Robotics &amp; Automation (RA)
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-7 flex flex-col items-start justify-between gap-4 border-t border-zinc-900 pt-5 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} GATE Wallah · Physics Wallah. Built for GATE Aspirants.</p>
          <div className="flex flex-wrap items-center gap-2">
            <a
              href="https://www.pw.live/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              Physics Wallah (pw.live)
            </a>
            <span>·</span>
            <a
              href="https://www.pw.live/gate"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              GATE Wallah
            </a>
            <span>·</span>
            <a
              href="https://www.pw.live/gate/batches"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              GATE Batches
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
