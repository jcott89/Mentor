export function ChalkTarget({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <filter id="chalkIcon">
          <feTurbulence type="fractalNoise" baseFrequency="3.5" numOctaves="3" result="turbulence" />
          <feDisplacementMap in="SourceGraphic" in2="turbulence" scale="1.5" xChannelSelector="R" yChannelSelector="G" />
          <feGaussianBlur stdDeviation="0.3" />
        </filter>
      </defs>
      {/* Outer circle */}
      <ellipse
        cx="24"
        cy="24.5"
        rx="19"
        ry="18.5"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.9"
        filter="url(#chalkIcon)"
      />
      {/* Middle circle */}
      <circle
        cx="24"
        cy="24"
        r="13"
        stroke="#F5F5F5"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.85"
        filter="url(#chalkIcon)"
      />
      {/* Inner circle */}
      <ellipse
        cx="24"
        cy="24"
        rx="7"
        ry="6.5"
        stroke="#EFEFEF"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.8"
        filter="url(#chalkIcon)"
      />
      {/* Center dot */}
      <circle cx="24" cy="24" r="2.5" fill="#FFFFFF" opacity="0.9" />
      <circle cx="24.5" cy="24" r="2" fill="#FFFFFF" opacity="0.6" />
    </svg>
  );
}

export function ChalkTrendingUp({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <filter id="chalkIcon2">
          <feTurbulence type="fractalNoise" baseFrequency="3.5" numOctaves="3" result="turbulence" />
          <feDisplacementMap in="SourceGraphic" in2="turbulence" scale="1.5" xChannelSelector="R" yChannelSelector="G" />
          <feGaussianBlur stdDeviation="0.3" />
        </filter>
      </defs>
      {/* Main arrow shaft */}
      <path
        d="M 10 38 L 38 10"
        stroke="#FFFFFF"
        strokeWidth="3.5"
        strokeLinecap="round"
        opacity="0.9"
        filter="url(#chalkIcon2)"
      />
      {/* Arrow head - right side */}
      <path
        d="M 38 10 L 30 14"
        stroke="#F5F5F5"
        strokeWidth="3.5"
        strokeLinecap="round"
        opacity="0.85"
        filter="url(#chalkIcon2)"
      />
      {/* Arrow head - bottom side */}
      <path
        d="M 38 10 L 34 18"
        stroke="#F5F5F5"
        strokeWidth="3.5"
        strokeLinecap="round"
        opacity="0.85"
        filter="url(#chalkIcon2)"
      />
    </svg>
  );
}

export function ChalkSparkles({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <filter id="chalkIcon3">
          <feTurbulence type="fractalNoise" baseFrequency="3.5" numOctaves="3" result="turbulence" />
          <feDisplacementMap in="SourceGraphic" in2="turbulence" scale="1.5" xChannelSelector="R" yChannelSelector="G" />
          <feGaussianBlur stdDeviation="0.3" />
        </filter>
      </defs>
      {/* Large sparkle */}
      <path
        d="M 24 4 L 25 12 L 26 20"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.9"
        filter="url(#chalkIcon3)"
      />
      <path
        d="M 24 28 L 25 36 L 26 44"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.9"
        filter="url(#chalkIcon3)"
      />
      <path
        d="M 4 24 L 12 25 L 20 26"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.9"
        filter="url(#chalkIcon3)"
      />
      <path
        d="M 28 24 L 36 25 L 44 26"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.9"
        filter="url(#chalkIcon3)"
      />
      {/* Center dot */}
      <circle cx="24" cy="24" r="3.5" fill="#FFFFFF" opacity="0.85" />
      <circle cx="25" cy="24" r="2.5" fill="#FFFFFF" opacity="0.6" />
      
      {/* Small sparkle top right */}
      <path
        d="M 38 10 L 38 14"
        stroke="#F5F5F5"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.8"
        filter="url(#chalkIcon3)"
      />
      <path
        d="M 36 12 L 40 12"
        stroke="#F5F5F5"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.8"
        filter="url(#chalkIcon3)"
      />
      
      {/* Small sparkle bottom left */}
      <path
        d="M 10 34 L 10 38"
        stroke="#EFEFEF"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.75"
        filter="url(#chalkIcon3)"
      />
      <path
        d="M 8 36 L 12 36"
        stroke="#EFEFEF"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.75"
        filter="url(#chalkIcon3)"
      />
    </svg>
  );
}

export function ChalkBookOpen({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <filter id="chalkIcon4">
          <feTurbulence type="fractalNoise" baseFrequency="3.5" numOctaves="3" result="turbulence" />
          <feDisplacementMap in="SourceGraphic" in2="turbulence" scale="1.5" xChannelSelector="R" yChannelSelector="G" />
          <feGaussianBlur stdDeviation="0.3" />
        </filter>
      </defs>
      {/* Left page */}
      <path
        d="M 24 10 Q 18 12 12 12 L 11 12 L 11 36 L 12 36 Q 18 36 24 38"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.9"
        filter="url(#chalkIcon4)"
      />
      {/* Right page */}
      <path
        d="M 24 10 Q 30 12 36 12 L 37 12 L 37 36 L 36 36 Q 30 36 24 38"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.9"
        filter="url(#chalkIcon4)"
      />
      {/* Center spine */}
      <path
        d="M 24 10 L 24 38"
        stroke="#F5F5F5"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.7"
        filter="url(#chalkIcon4)"
      />
      {/* Left page lines */}
      <line x1="14" y1="18" x2="21" y2="18" stroke="#EFEFEF" strokeWidth="1.2" opacity="0.6" strokeLinecap="round" />
      <line x1="14" y1="22" x2="20" y2="22" stroke="#EFEFEF" strokeWidth="1.2" opacity="0.6" strokeLinecap="round" />
      <line x1="14" y1="26" x2="21" y2="26" stroke="#EFEFEF" strokeWidth="1.2" opacity="0.6" strokeLinecap="round" />
      {/* Right page lines */}
      <line x1="27" y1="18" x2="34" y2="18" stroke="#EFEFEF" strokeWidth="1.2" opacity="0.6" strokeLinecap="round" />
      <line x1="28" y1="22" x2="34" y2="22" stroke="#EFEFEF" strokeWidth="1.2" opacity="0.6" strokeLinecap="round" />
      <line x1="27" y1="26" x2="34" y2="26" stroke="#EFEFEF" strokeWidth="1.2" opacity="0.6" strokeLinecap="round" />
    </svg>
  );
}

export function ChalkBriefcase({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <filter id="chalkIcon5">
          <feTurbulence type="fractalNoise" baseFrequency="3.5" numOctaves="3" result="turbulence" />
          <feDisplacementMap in="SourceGraphic" in2="turbulence" scale="1.5" xChannelSelector="R" yChannelSelector="G" />
          <feGaussianBlur stdDeviation="0.3" />
        </filter>
      </defs>
      {/* Main briefcase body */}
      <rect
        x="8"
        y="18"
        width="32"
        height="20"
        rx="1"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.9"
        filter="url(#chalkIcon5)"
      />
      {/* Handle top */}
      <path
        d="M 18 18 L 18 14 Q 18 11 21 11 L 27 11 Q 30 11 30 14 L 30 18"
        stroke="#F5F5F5"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.85"
        filter="url(#chalkIcon5)"
      />
      {/* Lock/clasp */}
      <rect
        x="22"
        y="26"
        width="4"
        height="3"
        stroke="#EFEFEF"
        strokeWidth="2"
        opacity="0.75"
        filter="url(#chalkIcon5)"
      />
      {/* Horizontal line detail */}
      <line x1="8" y1="28" x2="40" y2="28" stroke="#FFFFFF" strokeWidth="2" opacity="0.7" strokeLinecap="round" />
    </svg>
  );
}

export function ChalkUsers({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <filter id="chalkIcon6">
          <feTurbulence type="fractalNoise" baseFrequency="3.5" numOctaves="3" result="turbulence" />
          <feDisplacementMap in="SourceGraphic" in2="turbulence" scale="1.5" xChannelSelector="R" yChannelSelector="G" />
          <feGaussianBlur stdDeviation="0.3" />
        </filter>
      </defs>
      {/* First person - head */}
      <circle
        cx="18"
        cy="16"
        r="5"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.9"
        filter="url(#chalkIcon6)"
      />
      {/* First person - body */}
      <path
        d="M 10 38 Q 10 28 18 28 Q 26 28 26 38"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.9"
        filter="url(#chalkIcon6)"
      />
      {/* Second person - head */}
      <circle
        cx="30"
        cy="16"
        r="5"
        stroke="#F5F5F5"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.85"
        filter="url(#chalkIcon6)"
      />
      {/* Second person - body */}
      <path
        d="M 22 38 Q 22 28 30 28 Q 38 28 38 38"
        stroke="#F5F5F5"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.85"
        filter="url(#chalkIcon6)"
      />
    </svg>
  );
}

export function ChalkZap({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <filter id="chalkIcon7">
          <feTurbulence type="fractalNoise" baseFrequency="3.5" numOctaves="3" result="turbulence" />
          <feDisplacementMap in="SourceGraphic" in2="turbulence" scale="1.5" xChannelSelector="R" yChannelSelector="G" />
          <feGaussianBlur stdDeviation="0.3" />
        </filter>
      </defs>
      {/* Lightning bolt */}
      <path
        d="M 26 6 L 28 7 L 18 24 L 19 25 L 28 25 L 27 26 L 20 42 L 19 41 L 29 24 L 28 23 L 20 23 L 21 22 Z"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="#FFFFFF"
        fillOpacity="0.3"
        opacity="0.9"
        filter="url(#chalkIcon7)"
      />
      {/* Inner highlight */}
      <path
        d="M 24 12 L 21 20 L 26 20 L 23 32"
        stroke="#F5F5F5"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.6"
        filter="url(#chalkIcon7)"
      />
    </svg>
  );
}

export function ChalkLightbulb({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <filter id="chalkIcon8">
          <feTurbulence type="fractalNoise" baseFrequency="3.5" numOctaves="3" result="turbulence" />
          <feDisplacementMap in="SourceGraphic" in2="turbulence" scale="1.5" xChannelSelector="R" yChannelSelector="G" />
          <feGaussianBlur stdDeviation="0.3" />
        </filter>
      </defs>
      {/* Bulb */}
      <path
        d="M 24 8 Q 16 8 16 16 Q 16 22 18 26 L 30 26 Q 32 22 32 16 Q 32 8 24 8"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.9"
        filter="url(#chalkIcon8)"
      />
      {/* Base lines */}
      <line x1="18" y1="30" x2="30" y2="30" stroke="#F5F5F5" strokeWidth="2.5" opacity="0.8" strokeLinecap="round" />
      <line x1="19" y1="34" x2="29" y2="34" stroke="#F5F5F5" strokeWidth="2.5" opacity="0.8" strokeLinecap="round" />
      {/* Bottom cap */}
      <path
        d="M 21 38 L 22 38 L 26 38 L 27 38"
        stroke="#EFEFEF"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.85"
        filter="url(#chalkIcon8)"
      />
      {/* Filament */}
      <path
        d="M 24 15 L 24 20"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.7"
        filter="url(#chalkIcon8)"
      />
      <circle cx="24" cy="20" r="2.5" fill="#FFFFFF" opacity="0.6" />
    </svg>
  );
}

export function ChalkMegaphone({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <filter id="chalkIcon9">
          <feTurbulence type="fractalNoise" baseFrequency="3.5" numOctaves="3" result="turbulence" />
          <feDisplacementMap in="SourceGraphic" in2="turbulence" scale="1.5" xChannelSelector="R" yChannelSelector="G" />
          <feGaussianBlur stdDeviation="0.3" />
        </filter>
      </defs>
      {/* Main megaphone cone */}
      <path
        d="M 10 18 L 11 17 L 28 12 L 30 12 L 30 36 L 28 36 L 11 31 L 10 30 Z"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.9"
        filter="url(#chalkIcon9)"
      />
      {/* Handle */}
      <path
        d="M 10 30 L 9 31 L 9 37 L 10 38 L 16 38 L 17 37 L 14 30"
        stroke="#F5F5F5"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.85"
        filter="url(#chalkIcon9)"
      />
      {/* Sound waves */}
      <path
        d="M 34 18 Q 36 20 36 24 Q 36 28 34 30"
        stroke="#EFEFEF"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.8"
        filter="url(#chalkIcon9)"
      />
      <path
        d="M 38 14 Q 42 18 42 24 Q 42 30 38 34"
        stroke="#EFEFEF"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.7"
        filter="url(#chalkIcon9)"
      />
      {/* Center line detail */}
      <line x1="10" y1="24" x2="28" y2="24" stroke="#F5F5F5" strokeWidth="1.5" opacity="0.6" strokeLinecap="round" />
    </svg>
  );
}

export function ChalkBook({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <filter id="chalkIcon10">
          <feTurbulence type="fractalNoise" baseFrequency="3.5" numOctaves="3" result="turbulence" />
          <feDisplacementMap in="SourceGraphic" in2="turbulence" scale="1.5" xChannelSelector="R" yChannelSelector="G" />
          <feGaussianBlur stdDeviation="0.3" />
        </filter>
      </defs>
      {/* Book cover */}
      <path
        d="M 12 10 L 36 10 L 36 38 L 12 38 L 12 10 Z"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.9"
        filter="url(#chalkIcon10)"
      />
      {/* Spine */}
      <line x1="16" y1="10" x2="16" y2="38" stroke="#F5F5F5" strokeWidth="2.5" opacity="0.85" strokeLinecap="round" filter="url(#chalkIcon10)" />
      {/* Pages */}
      <line x1="20" y1="18" x2="32" y2="18" stroke="#EFEFEF" strokeWidth="2" opacity="0.7" strokeLinecap="round" filter="url(#chalkIcon10)" />
      <line x1="20" y1="24" x2="32" y2="24" stroke="#EFEFEF" strokeWidth="2" opacity="0.7" strokeLinecap="round" filter="url(#chalkIcon10)" />
      <line x1="20" y1="30" x2="28" y2="30" stroke="#EFEFEF" strokeWidth="2" opacity="0.7" strokeLinecap="round" filter="url(#chalkIcon10)" />
    </svg>
  );
}

export function ChalkHeart({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <filter id="chalkIcon11">
          <feTurbulence type="fractalNoise" baseFrequency="3.5" numOctaves="3" result="turbulence" />
          <feDisplacementMap in="SourceGraphic" in2="turbulence" scale="1.5" xChannelSelector="R" yChannelSelector="G" />
          <feGaussianBlur stdDeviation="0.3" />
        </filter>
      </defs>
      {/* Heart shape */}
      <path
        d="M 24 38 L 12 26 Q 8 22 8 17 Q 8 12 12 12 Q 16 12 20 16 L 24 20 L 28 16 Q 32 12 36 12 Q 40 12 40 17 Q 40 22 36 26 Z"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.9"
        filter="url(#chalkIcon11)"
      />
      {/* Inner detail */}
      <path
        d="M 24 22 L 24 32"
        stroke="#F5F5F5"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.6"
        filter="url(#chalkIcon11)"
      />
    </svg>
  );
}

export function ChalkCompass({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <filter id="chalkIcon12">
          <feTurbulence type="fractalNoise" baseFrequency="3.5" numOctaves="3" result="turbulence" />
          <feDisplacementMap in="SourceGraphic" in2="turbulence" scale="1.5" xChannelSelector="R" yChannelSelector="G" />
          <feGaussianBlur stdDeviation="0.3" />
        </filter>
      </defs>
      {/* Outer circle */}
      <circle
        cx="24"
        cy="24"
        r="14"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        opacity="0.9"
        filter="url(#chalkIcon12)"
      />
      {/* North arrow */}
      <path
        d="M 24 10 L 24 16 M 24 10 L 21 14 M 24 10 L 27 14"
        stroke="#F5F5F5"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.85"
        filter="url(#chalkIcon12)"
      />
      {/* Compass needle */}
      <path
        d="M 24 24 L 20 30 L 24 28 L 28 30 Z"
        stroke="#EFEFEF"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.8"
        filter="url(#chalkIcon12)"
      />
      {/* Center dot */}
      <circle cx="24" cy="24" r="2" fill="#FFFFFF" opacity="0.7" />
    </svg>
  );
}

export function ChalkStar({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <filter id="chalkIcon13">
          <feTurbulence type="fractalNoise" baseFrequency="3.5" numOctaves="3" result="turbulence" />
          <feDisplacementMap in="SourceGraphic" in2="turbulence" scale="1.5" xChannelSelector="R" yChannelSelector="G" />
          <feGaussianBlur stdDeviation="0.3" />
        </filter>
      </defs>
      {/* Star shape */}
      <path
        d="M 24 8 L 27 18 L 38 18 L 29 25 L 32 36 L 24 29 L 16 36 L 19 25 L 10 18 L 21 18 Z"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.9"
        filter="url(#chalkIcon13)"
      />
      {/* Inner sparkle */}
      <circle cx="24" cy="24" r="3" fill="#FFFFFF" opacity="0.6" />
      {/* Small accent lines */}
      <line x1="24" y1="12" x2="24" y2="15" stroke="#F5F5F5" strokeWidth="2" opacity="0.7" strokeLinecap="round" />
      <line x1="24" y1="33" x2="24" y2="36" stroke="#F5F5F5" strokeWidth="2" opacity="0.7" strokeLinecap="round" />
    </svg>
  );
}

export function ChalkCheck({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <filter id="chalkIcon14">
          <feTurbulence type="fractalNoise" baseFrequency="3.5" numOctaves="3" result="turbulence" />
          <feDisplacementMap in="SourceGraphic" in2="turbulence" scale="1.5" xChannelSelector="R" yChannelSelector="G" />
          <feGaussianBlur stdDeviation="0.3" />
        </filter>
      </defs>
      {/* Outer circle */}
      <circle
        cx="24"
        cy="24"
        r="16"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        opacity="0.9"
        filter="url(#chalkIcon14)"
      />
      {/* Checkmark */}
      <path
        d="M 15 24 L 21 30 L 33 16"
        stroke="#F5F5F5"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.85"
        filter="url(#chalkIcon14)"
      />
    </svg>
  );
}

export function ChalkSprout({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <filter id="chalkIcon15">
          <feTurbulence type="fractalNoise" baseFrequency="3.5" numOctaves="3" result="turbulence" />
          <feDisplacementMap in="SourceGraphic" in2="turbulence" scale="1.5" xChannelSelector="R" yChannelSelector="G" />
          <feGaussianBlur stdDeviation="0.3" />
        </filter>
      </defs>
      {/* Main stem */}
      <path
        d="M 24 38 L 24 20"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.9"
        filter="url(#chalkIcon15)"
      />
      {/* Left leaf */}
      <path
        d="M 24 28 Q 16 26 14 20 Q 14 18 16 18 Q 20 18 24 22"
        stroke="#F5F5F5"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.85"
        filter="url(#chalkIcon15)"
      />
      {/* Right leaf */}
      <path
        d="M 24 24 Q 32 22 34 16 Q 34 14 32 14 Q 28 14 24 18"
        stroke="#F5F5F5"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.85"
        filter="url(#chalkIcon15)"
      />
      {/* Top bud */}
      <circle
        cx="24"
        cy="16"
        r="3"
        stroke="#EFEFEF"
        strokeWidth="2"
        opacity="0.8"
        filter="url(#chalkIcon15)"
      />
      {/* Soil line */}
      <path
        d="M 16 38 Q 20 40 24 38 Q 28 40 32 38"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.7"
        filter="url(#chalkIcon15)"
      />
    </svg>
  );
}

export function ChalkLeaf({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <filter id="chalkIcon16">
          <feTurbulence type="fractalNoise" baseFrequency="3.5" numOctaves="3" result="turbulence" />
          <feDisplacementMap in="SourceGraphic" in2="turbulence" scale="1.5" xChannelSelector="R" yChannelSelector="G" />
          <feGaussianBlur stdDeviation="0.3" />
        </filter>
      </defs>
      {/* Leaf outline */}
      <path
        d="M 12 36 Q 12 12 24 8 Q 36 12 36 36 Q 30 40 24 40 Q 18 40 12 36"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.9"
        filter="url(#chalkIcon16)"
      />
      {/* Center vein */}
      <path
        d="M 24 8 L 24 40"
        stroke="#F5F5F5"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.7"
        filter="url(#chalkIcon16)"
      />
      {/* Left veins */}
      <path
        d="M 24 16 Q 20 18 18 20"
        stroke="#EFEFEF"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.6"
        filter="url(#chalkIcon16)"
      />
      <path
        d="M 24 24 Q 20 26 17 28"
        stroke="#EFEFEF"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.6"
        filter="url(#chalkIcon16)"
      />
      {/* Right veins */}
      <path
        d="M 24 16 Q 28 18 30 20"
        stroke="#EFEFEF"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.6"
        filter="url(#chalkIcon16)"
      />
      <path
        d="M 24 24 Q 28 26 31 28"
        stroke="#EFEFEF"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.6"
        filter="url(#chalkIcon16)"
      />
    </svg>
  );
}

export function ChalkVine({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <filter id="chalkIcon17">
          <feTurbulence type="fractalNoise" baseFrequency="3.5" numOctaves="3" result="turbulence" />
          <feDisplacementMap in="SourceGraphic" in2="turbulence" scale="1.5" xChannelSelector="R" yChannelSelector="G" />
          <feGaussianBlur stdDeviation="0.3" />
        </filter>
      </defs>
      {/* Main vine curve */}
      <path
        d="M 10 38 Q 12 28 18 24 Q 24 20 30 24 Q 36 28 38 10"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.9"
        filter="url(#chalkIcon17)"
      />
      {/* Small leaf 1 */}
      <path
        d="M 18 24 Q 14 22 12 20 Q 14 18 16 20 Q 18 22 18 24"
        stroke="#F5F5F5"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.8"
        filter="url(#chalkIcon17)"
      />
      {/* Small leaf 2 */}
      <path
        d="M 24 20 Q 24 16 26 14 Q 28 16 28 18 Q 26 20 24 20"
        stroke="#F5F5F5"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.8"
        filter="url(#chalkIcon17)"
      />
      {/* Small leaf 3 */}
      <path
        d="M 30 24 Q 34 22 36 20 Q 34 18 32 20 Q 30 22 30 24"
        stroke="#EFEFEF"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.75"
        filter="url(#chalkIcon17)"
      />
      {/* Tendril curl */}
      <path
        d="M 38 10 Q 40 8 42 10 Q 42 12 40 12"
        stroke="#EFEFEF"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.7"
        filter="url(#chalkIcon17)"
      />
    </svg>
  );
}

export function ChalkFlower({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <filter id="chalkIcon18">
          <feTurbulence type="fractalNoise" baseFrequency="3.5" numOctaves="3" result="turbulence" />
          <feDisplacementMap in="SourceGraphic" in2="turbulence" scale="1.5" xChannelSelector="R" yChannelSelector="G" />
          <feGaussianBlur stdDeviation="0.3" />
        </filter>
      </defs>
      {/* Center circle */}
      <circle
        cx="24"
        cy="20"
        r="4"
        stroke="#FFFFFF"
        strokeWidth="2"
        opacity="0.9"
        filter="url(#chalkIcon18)"
      />
      {/* Top petal */}
      <ellipse
        cx="24"
        cy="10"
        rx="4"
        ry="6"
        stroke="#F5F5F5"
        strokeWidth="2.5"
        opacity="0.85"
        filter="url(#chalkIcon18)"
      />
      {/* Bottom petal */}
      <ellipse
        cx="24"
        cy="30"
        rx="4"
        ry="6"
        stroke="#F5F5F5"
        strokeWidth="2.5"
        opacity="0.85"
        filter="url(#chalkIcon18)"
      />
      {/* Left petal */}
      <ellipse
        cx="14"
        cy="20"
        rx="6"
        ry="4"
        stroke="#EFEFEF"
        strokeWidth="2.5"
        opacity="0.8"
        filter="url(#chalkIcon18)"
      />
      {/* Right petal */}
      <ellipse
        cx="34"
        cy="20"
        rx="6"
        ry="4"
        stroke="#EFEFEF"
        strokeWidth="2.5"
        opacity="0.8"
        filter="url(#chalkIcon18)"
      />
      {/* Stem */}
      <path
        d="M 24 30 L 24 38"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.9"
        filter="url(#chalkIcon18)"
      />
      {/* Small leaf on stem */}
      <path
        d="M 24 34 Q 20 34 18 36"
        stroke="#EFEFEF"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.7"
        filter="url(#chalkIcon18)"
      />
    </svg>
  );
}