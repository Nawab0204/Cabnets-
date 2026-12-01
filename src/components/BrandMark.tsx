interface BrandMarkProps {
  inverted?: boolean;
  onClick?: () => void;
}

export function BrandMark({ inverted = false, onClick }: BrandMarkProps) {
  const strokeColor = inverted ? '#F7F5F0' : '#242522';
  const accentColor = inverted ? '#A68B69' : '#76563F';
  const textColor = inverted ? 'text-[#F7F5F0]' : 'text-[#242522]';

  return (
    <a
      href="/"
      onClick={(e) => {
        if (onClick) {
          e.preventDefault();
          onClick();
        }
      }}
      className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 group focus-visible:outline-2 focus-visible:outline-[#76563F] rounded-sm ${textColor}`}
      aria-label="Devine Timberworks — Home"
    >
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 transition-transform duration-200 group-hover:scale-[1.03]"
      >
        <rect x="2.5" y="2.5" width="19" height="19" stroke={strokeColor} strokeWidth="1.25" />
        <line x1="9" y1="2.5" x2="9" y2="21.5" stroke={strokeColor} strokeWidth="1.25" />
        <line x1="15" y1="2.5" x2="15" y2="21.5" stroke={accentColor} strokeWidth="1.25" />
        <line x1="9" y1="12" x2="21.5" y2="12" stroke={strokeColor} strokeWidth="1.25" />
      </svg>
      <span className="font-serif text-[21px] sm:text-[22px] font-semibold tracking-[-0.01em] leading-none">
        Devine Timberworks
      </span>
    </a>
  );
}
