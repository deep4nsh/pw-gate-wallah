import { Link } from 'react-router-dom';

interface BrandLogoProps {
  compact?: boolean;
}

export function BrandLogo({ compact = false }: BrandLogoProps) {
  return (
    <Link to="/" className="group inline-flex items-center focus:outline-none">
      <img
        src="/assets/gate-wallah-logo.png"
        alt="GATE Wallah — Physics Wallah"
        className={`w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03] ${
          compact ? 'h-7 sm:h-8' : 'h-8 sm:h-10'
        }`}
      />
    </Link>
  );
}
