import { Link } from 'react-router-dom';

interface BrandLogoProps {
  compact?: boolean;
}

export function BrandLogo({ compact = false }: BrandLogoProps) {
  return (
    <Link to="/" className="group inline-flex items-center gap-2.5 sm:gap-3 focus:outline-none">
      <div className="relative flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full border border-[#5A4BDA]/50 bg-white p-1 shadow-[0_0_22px_rgba(90,75,218,0.35)] transition-transform duration-300 group-hover:scale-105">
        <img
          src="/assets/pw-logo.png"
          alt="Physics Wallah Logo"
          className="h-full w-full rounded-full object-contain"
        />
      </div>
      {!compact && (
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <span className="font-display text-sm sm:text-base font-bold tracking-tight text-white">
              GATE WALLAH
            </span>
            <span className="rounded-full border border-[#5A4BDA]/50 bg-[#5A4BDA]/20 px-2 py-0.5 font-mono-tech text-[9px] sm:text-[10px] font-semibold tracking-widest text-[#D2CCFF] uppercase">
              PW
            </span>
          </div>
          <span className="font-mono-tech text-[9px] sm:text-[10px] tracking-[0.12em] sm:tracking-[0.16em] text-zinc-400 uppercase">
            Physics Wallah · Engineering
          </span>
        </div>
      )}
    </Link>
  );
}
