import React from 'react';

// Professional Geometric 'A' Logo Construction
// Elements: Strong pillars, architectural precision, golden accent
const LogoIconSVG = ({ className, primaryColor = "#1A1A1A", accentColor = "#C9A24D" }) => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Left Pillar - Strong Foundation */}
    <path d="M20 90V30L50 10L50 45L35 55V90H20Z" fill={primaryColor} />
    
    {/* Right Pillar - Growth & Excellence */}
    <path d="M80 90V30L50 10L50 45L65 55V90H80Z" fill={accentColor} />
    
    {/* Cross Beam - Connection */}
    <path d="M35 55L50 45L65 55V65L50 55L35 65V55Z" fill={primaryColor} opacity="0.9" />
  </svg>
);

export const HeaderLogo = ({ className }) => (
  <div className={`flex items-center gap-3 ${className}`}>
    <LogoIconSVG className="h-10 w-10 md:h-12 md:w-12" />
    <div className="flex flex-col justify-center">
      <span className="text-xl md:text-2xl font-bold tracking-tight text-[#1A1A1A] leading-none font-display">
        ANEKA <span className="text-[#C9A24D]">INFRA</span>
      </span>
      <span className="text-[0.6rem] md:text-[0.7rem] tracking-[0.2em] text-gray-500 uppercase font-medium">
        Private Limited
      </span>
    </div>
  </div>
);

export const FooterLogo = ({ className }) => (
  <div className={`flex items-center gap-3 ${className}`}>
    <LogoIconSVG className="h-12 w-12 md:h-14 md:w-14" />
    <div className="flex flex-col justify-center">
      <span className="text-2xl md:text-3xl font-bold tracking-tight text-[#1A1A1A] leading-none font-display">
        ANEKA <span className="text-[#C9A24D]">INFRA</span>
      </span>
      <span className="text-xs tracking-[0.25em] text-gray-500 uppercase font-medium mt-1">
        Building Trust
      </span>
    </div>
  </div>
);

export const WhiteLogo = ({ className }) => (
  <div className={`flex items-center gap-3 ${className}`}>
    <LogoIconSVG className="h-10 w-10" primaryColor="#FFFFFF" accentColor="#C9A24D" />
    <div className="flex flex-col justify-center">
      <span className="text-xl font-bold tracking-tight text-white leading-none font-display">
        ANEKA <span className="text-[#C9A24D]">INFRA</span>
      </span>
    </div>
  </div>
);

export const IconLogo = ({ className }) => (
  <LogoIconSVG className={className} />
);