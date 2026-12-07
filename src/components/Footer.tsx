import { Link } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';
import { DownloadPwAppButton } from './DownloadPwAppButton';

export function Footer() {
  return (
    <footer className="border-t border-zinc-800 bg-black text-zinc-400">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4 md:gap-10">
          <div className="sm:col-span-2">
            <BrandLogo />
            <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-400">
              High-precision GATE preparation by Physics Wallah. Structured YouTube playlists,
              chapter-wise lecture indexing, and proven All India Rankers across CS, EC, EE, ME &amp; DA.
            </p>
            <div className="mt-5">
              <DownloadPwAppButton className="min-h-[42px] px-5 py-2.5" />
            </div>
          </div>

          <div>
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

          <div>
            <h3 className="font-mono-tech text-xs font-semibold tracking-widest text-white uppercase">
              GATE Streams
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/playlists/cs-data-structures" className="hover:text-white">
                  Computer Science (CS &amp; IT)
                </Link>
              </li>
              <li>
                <Link to="/playlists/ec-digital-electronics" className="hover:text-white">
                  Electronics (ECE)
                </Link>
              </li>
              <li>
                <Link to="/playlists/ee-network-theory" className="hover:text-white">
                  Electrical (EE)
                </Link>
              </li>
              <li>
                <Link to="/playlists/me-thermodynamics" className="hover:text-white">
                  Mechanical (ME)
                </Link>
              </li>
              <li>
                <Link to="/playlists/da-linear-algebra" className="hover:text-white">
                  Data Science &amp; AI (DA)
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-zinc-900 pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} GATE Wallah · Physics Wallah. Built for GATE Aspirants.</p>
          <p>Physics Wallah · GATE Wallah</p>
        </div>
      </div>
    </footer>
  );
}
