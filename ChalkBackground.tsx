export function ChalkBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
      {/* SVG Filter for hand-drawn effect */}
      <svg width="0" height="0">
        <defs>
          <filter id="roughPaper">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="2" />
          </filter>
          <filter id="chalk">
            <feTurbulence type="fractalNoise" baseFrequency="2" numOctaves="3" result="turbulence" />
            <feDisplacementMap in="SourceGraphic" in2="turbulence" scale="1.5" xChannelSelector="R" yChannelSelector="G" />
            <feGaussianBlur stdDeviation="0.3" />
          </filter>
        </defs>
      </svg>

      {/* Top Right Large Leaf */}
      <svg
        className="absolute -top-20 -right-20"
        width="300"
        height="300"
        viewBox="0 0 300 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Leaf outline */}
        <path
          d="M 80 250 Q 80 80 150 40 Q 220 80 220 250 Q 190 280 150 280 Q 110 280 80 250"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.5"
          filter="url(#chalk)"
        />
        {/* Center vein */}
        <path
          d="M 150 40 L 150 280"
          stroke="#F5F5F5"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.4"
          filter="url(#chalk)"
        />
        {/* Left side veins */}
        <path
          d="M 150 80 Q 130 100 115 120"
          stroke="#EFEFEF"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.35"
          filter="url(#chalk)"
        />
        <path
          d="M 150 140 Q 130 160 110 180"
          stroke="#EFEFEF"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.35"
          filter="url(#chalk)"
        />
        <path
          d="M 150 200 Q 135 215 120 230"
          stroke="#EFEFEF"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.35"
          filter="url(#chalk)"
        />
        {/* Right side veins */}
        <path
          d="M 150 80 Q 170 100 185 120"
          stroke="#EFEFEF"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.35"
          filter="url(#chalk)"
        />
        <path
          d="M 150 140 Q 170 160 190 180"
          stroke="#EFEFEF"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.35"
          filter="url(#chalk)"
        />
        <path
          d="M 150 200 Q 165 215 180 230"
          stroke="#EFEFEF"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.35"
          filter="url(#chalk)"
        />
      </svg>

      {/* Left Side Vine with Tendrils */}
      <svg
        className="absolute top-1/4 -left-16"
        width="200"
        height="200"
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Main vine curve */}
        <path
          d="M 30 20 Q 40 60 50 100 Q 60 140 70 180"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.45"
          filter="url(#chalk)"
        />
        {/* Tendril 1 */}
        <path
          d="M 50 100 Q 80 95 100 90 Q 110 85 115 80"
          stroke="#F5F5F5"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.35"
          filter="url(#chalk)"
        />
        {/* Tendril 2 */}
        <path
          d="M 40 60 Q 60 50 75 45 Q 85 42 90 38"
          stroke="#F5F5F5"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.35"
          filter="url(#chalk)"
        />
        {/* Tendril 3 */}
        <path
          d="M 60 140 Q 85 135 105 130 Q 118 128 125 125"
          stroke="#EFEFEF"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.3"
          filter="url(#chalk)"
        />
        {/* Small leaves */}
        <ellipse
          cx="100"
          cy="90"
          rx="8"
          ry="12"
          stroke="#F5F5F5"
          strokeWidth="1.5"
          opacity="0.35"
          filter="url(#chalk)"
        />
        <ellipse
          cx="75"
          cy="45"
          rx="7"
          ry="10"
          stroke="#EFEFEF"
          strokeWidth="1.5"
          opacity="0.3"
          filter="url(#chalk)"
        />
        {/* Small buds */}
        <circle cx="50" cy="100" r="3" fill="#FFFFFF" opacity="0.4" />
        <circle cx="40" cy="60" r="2.5" fill="#F5F5F5" opacity="0.35" />
      </svg>

      {/* Bottom Right Fern Frond */}
      <svg
        className="absolute bottom-32 -right-12"
        width="250"
        height="250"
        viewBox="0 0 250 250"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Main stem */}
        <path
          d="M 125 30 L 125 220"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.45"
          filter="url(#chalk)"
        />
        {/* Left fronds - bottom to top */}
        <path
          d="M 125 180 Q 100 175 80 170"
          stroke="#F5F5F5"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.35"
          filter="url(#chalk)"
        />
        <path
          d="M 125 150 Q 95 145 70 140"
          stroke="#F5F5F5"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.35"
          filter="url(#chalk)"
        />
        <path
          d="M 125 120 Q 100 115 80 110"
          stroke="#EFEFEF"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.3"
          filter="url(#chalk)"
        />
        <path
          d="M 125 90 Q 105 85 90 82"
          stroke="#EFEFEF"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.3"
          filter="url(#chalk)"
        />
        <path
          d="M 125 60 Q 110 58 100 56"
          stroke="#EFEFEF"
          strokeWidth="1.3"
          strokeLinecap="round"
          opacity="0.25"
          filter="url(#chalk)"
        />
        {/* Right fronds - bottom to top */}
        <path
          d="M 125 180 Q 150 175 170 170"
          stroke="#F5F5F5"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.35"
          filter="url(#chalk)"
        />
        <path
          d="M 125 150 Q 155 145 180 140"
          stroke="#F5F5F5"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.35"
          filter="url(#chalk)"
        />
        <path
          d="M 125 120 Q 150 115 170 110"
          stroke="#EFEFEF"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.3"
          filter="url(#chalk)"
        />
        <path
          d="M 125 90 Q 145 85 160 82"
          stroke="#EFEFEF"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.3"
          filter="url(#chalk)"
        />
        <path
          d="M 125 60 Q 140 58 150 56"
          stroke="#EFEFEF"
          strokeWidth="1.3"
          strokeLinecap="round"
          opacity="0.25"
          filter="url(#chalk)"
        />
        {/* Tip curl */}
        <path
          d="M 125 30 Q 130 25 135 30"
          stroke="#FFFFFF"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.4"
          filter="url(#chalk)"
        />
      </svg>

      {/* Top Left Sprouting Seed */}
      <svg
        className="absolute top-16 left-8"
        width="150"
        height="150"
        viewBox="0 0 150 150"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Seed/bulb */}
        <ellipse
          cx="50"
          cy="80"
          rx="18"
          ry="22"
          stroke="#FFFFFF"
          strokeWidth="1.8"
          opacity="0.4"
          filter="url(#chalk)"
          strokeLinecap="round"
        />
        {/* Crack in seed */}
        <path
          d="M 50 60 L 50 100"
          stroke="#F5F5F5"
          strokeWidth="1.2"
          strokeDasharray="3 2"
          opacity="0.35"
          filter="url(#chalk)"
          strokeLinecap="round"
        />
        {/* Sprout emerging */}
        <path
          d="M 50 60 L 50 35"
          stroke="#FFFFFF"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.4"
          filter="url(#chalk)"
        />
        {/* Small leaves on sprout */}
        <path
          d="M 50 45 Q 40 42 35 40"
          stroke="#F5F5F5"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.35"
          filter="url(#chalk)"
        />
        <path
          d="M 50 45 Q 60 42 65 40"
          stroke="#F5F5F5"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.35"
          filter="url(#chalk)"
        />
        {/* Root */}
        <path
          d="M 50 100 Q 45 110 42 120"
          stroke="#EFEFEF"
          strokeWidth="1.2"
          opacity="0.3"
          strokeLinecap="round"
          filter="url(#chalk)"
        />
        <path
          d="M 50 100 Q 55 110 58 120"
          stroke="#EFEFEF"
          strokeWidth="1.2"
          opacity="0.3"
          strokeLinecap="round"
          filter="url(#chalk)"
        />
        {/* Center bud */}
        <circle cx="50" cy="35" r="2.5" fill="#FFFFFF" opacity="0.5" />
      </svg>

      {/* Middle Right Plant Stem */}
      <svg
        className="absolute top-1/2 -right-8"
        width="180"
        height="180"
        viewBox="0 0 180 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Main stem */}
        <path
          d="M 90 150 L 90 30"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.45"
          filter="url(#chalk)"
        />
        {/* Leaf 1 - bottom */}
        <path
          d="M 90 130 Q 60 125 45 120 Q 40 118 38 115"
          stroke="#F5F5F5"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.35"
          filter="url(#chalk)"
        />
        <ellipse
          cx="45"
          cy="120"
          rx="12"
          ry="8"
          stroke="#F5F5F5"
          strokeWidth="1.2"
          opacity="0.3"
          filter="url(#chalk)"
        />
        {/* Leaf 2 - middle */}
        <path
          d="M 90 90 Q 120 85 135 80 Q 140 78 142 75"
          stroke="#EFEFEF"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.35"
          filter="url(#chalk)"
        />
        <ellipse
          cx="135"
          cy="80"
          rx="12"
          ry="8"
          stroke="#EFEFEF"
          strokeWidth="1.2"
          opacity="0.3"
          filter="url(#chalk)"
        />
        {/* Leaf 3 - top */}
        <path
          d="M 90 50 Q 65 48 50 46 Q 45 45 43 43"
          stroke="#F5F5F5"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.35"
          filter="url(#chalk)"
        />
        <ellipse
          cx="50"
          cy="46"
          rx="10"
          ry="7"
          stroke="#F5F5F5"
          strokeWidth="1.2"
          opacity="0.3"
          filter="url(#chalk)"
        />
        {/* Flower bud at top */}
        <circle
          cx="90"
          cy="30"
          r="5"
          stroke="#FFFFFF"
          strokeWidth="1.5"
          opacity="0.45"
          filter="url(#chalk)"
        />
        <circle cx="90" cy="30" r="2.5" fill="#F5F5F5" opacity="0.4" />
      </svg>

      {/* Bottom Left Seeds and Berries */}
      <svg
        className="absolute bottom-20 left-4"
        width="120"
        height="120"
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Berry cluster 1 */}
        <circle cx="30" cy="30" r="4" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.45" filter="url(#chalk)" />
        <circle cx="31" cy="30" r="2.5" fill="#FFFFFF" opacity="0.3" />
        <circle cx="38" cy="35" r="3.5" stroke="#F5F5F5" strokeWidth="1.2" opacity="0.4" filter="url(#chalk)" />
        <circle cx="23" cy="36" r="3" stroke="#F5F5F5" strokeWidth="1.2" opacity="0.4" filter="url(#chalk)" />
        
        {/* Berry cluster 2 */}
        <circle cx="90" cy="29" r="4" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.45" filter="url(#chalk)" />
        <circle cx="91" cy="30" r="2.5" fill="#FFFFFF" opacity="0.3" />
        <circle cx="85" cy="35" r="3" stroke="#EFEFEF" strokeWidth="1.2" opacity="0.35" filter="url(#chalk)" />
        
        {/* Seeds */}
        <ellipse cx="60" cy="45" rx="3" ry="4" stroke="#F5F5F5" strokeWidth="1.2" opacity="0.4" filter="url(#chalk)" />
        <ellipse cx="45" cy="70" rx="2.5" ry="3.5" stroke="#EFEFEF" strokeWidth="1" opacity="0.35" filter="url(#chalk)" />
        <ellipse cx="75" cy="65" rx="3" ry="4" stroke="#F5F5F5" strokeWidth="1.2" opacity="0.4" filter="url(#chalk)" />
        <ellipse cx="100" cy="85" rx="2.5" ry="3" stroke="#F5F5F5" strokeWidth="1" opacity="0.4" filter="url(#chalk)" />
        
        {/* Connecting stems */}
        <path d="M 30 26 L 30 22 L 38 22 L 38 31" stroke="#F5F5F5" strokeWidth="1" opacity="0.3" strokeLinecap="round" filter="url(#chalk)" />
        <path d="M 90 25 L 90 20 L 85 20 L 85 32" stroke="#EFEFEF" strokeWidth="0.8" opacity="0.25" strokeLinecap="round" />
        
        {/* Small leaves on stems */}
        <path d="M 34 22 Q 36 20 38 22" stroke="#EFEFEF" strokeWidth="0.8" opacity="0.25" strokeLinecap="round" />
      </svg>

      {/* Bottom Left Growing Sapling */}
      <svg
        className="absolute bottom-8 left-8"
        width="140"
        height="180"
        viewBox="0 0 140 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Main trunk */}
        <path
          d="M 68 150 L 69 130 L 70 100 L 69 70 L 70 45 L 69 30"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity="0.45"
          filter="url(#chalk)"
        />
        
        {/* Left branch 1 */}
        <path
          d="M 69 80 Q 60 75 50 72"
          stroke="#F5F5F5"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.4"
          filter="url(#chalk)"
        />
        <ellipse
          cx="45"
          cy="70"
          rx="8"
          ry="12"
          stroke="#F5F5F5"
          strokeWidth="1.5"
          opacity="0.35"
          filter="url(#chalk)"
        />
        
        {/* Right branch 1 */}
        <path
          d="M 70 60 Q 80 55 90 52"
          stroke="#F5F5F5"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.4"
          filter="url(#chalk)"
        />
        <ellipse
          cx="95"
          cy="50"
          rx="8"
          ry="12"
          stroke="#F5F5F5"
          strokeWidth="1.5"
          opacity="0.35"
          filter="url(#chalk)"
        />
        
        {/* Left branch 2 */}
        <path
          d="M 69 100 Q 58 98 48 96"
          stroke="#EFEFEF"
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.35"
          filter="url(#chalk)"
        />
        <ellipse
          cx="43"
          cy="94"
          rx="7"
          ry="10"
          stroke="#EFEFEF"
          strokeWidth="1.3"
          opacity="0.3"
          filter="url(#chalk)"
        />
        
        {/* Top leaves */}
        <path
          d="M 69 40 Q 62 38 58 36"
          stroke="#F5F5F5"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.35"
          filter="url(#chalk)"
        />
        <ellipse
          cx="55"
          cy="35"
          rx="6"
          ry="9"
          stroke="#EFEFEF"
          strokeWidth="1.2"
          opacity="0.3"
          filter="url(#chalk)"
        />
        
        <path
          d="M 70 38 Q 76 36 80 34"
          stroke="#F5F5F5"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.35"
          filter="url(#chalk)"
        />
        <ellipse
          cx="83"
          cy="33"
          rx="6"
          ry="9"
          stroke="#EFEFEF"
          strokeWidth="1.2"
          opacity="0.3"
          filter="url(#chalk)"
        />
        
        {/* Top bud */}
        <circle
          cx="69"
          cy="30"
          r="4"
          stroke="#FFFFFF"
          strokeWidth="1.5"
          opacity="0.4"
          filter="url(#chalk)"
        />
        <circle cx="69" cy="30" r="2" fill="#FFFFFF" opacity="0.4" />
        
        {/* Ground/soil line */}
        <path
          d="M 45 152 Q 57 155 69 152 Q 81 155 93 152"
          stroke="#F5F5F5"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.35"
          filter="url(#chalk)"
        />
        
        {/* Small roots */}
        <path
          d="M 60 155 Q 55 165 52 172"
          stroke="#EFEFEF"
          strokeWidth="1.2"
          strokeDasharray="3 2"
          opacity="0.25"
          strokeLinecap="round"
          filter="url(#chalk)"
        />
        <path
          d="M 78 155 Q 83 165 86 172"
          stroke="#EFEFEF"
          strokeWidth="1.2"
          strokeDasharray="3 2"
          opacity="0.25"
          strokeLinecap="round"
          filter="url(#chalk)"
        />
      </svg>
    </div>
  );
}
