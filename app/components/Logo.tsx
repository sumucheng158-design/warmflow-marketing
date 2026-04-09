"use client";
export default function Logo({ size = 40 }: { size?: number }) {
  return (
    <svg width={size * 3.2} height={size} viewBox="0 0 160 50" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Core ripple dot */}
      <circle cx="18" cy="25" r="6" fill="url(#lg1)" />
      {/* Wave rings */}
      <circle cx="18" cy="25" r="11" fill="none" stroke="url(#lg1)" strokeWidth="1.2" opacity="0.55" />
      <circle cx="18" cy="25" r="17" fill="none" stroke="url(#lg1)" strokeWidth="0.7" opacity="0.28" />
      {/* Flow lines */}
      <path d="M29 21 Q44 17 55 22" stroke="url(#lg1)" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      <path d="M29 25 Q48 24 58 25" stroke="url(#lg1)" strokeWidth="1.3" strokeLinecap="round" fill="none" opacity="0.7" />
      <path d="M29 29 Q44 33 54 28" stroke="url(#lg1)" strokeWidth="0.9" strokeLinecap="round" fill="none" opacity="0.4" />
      {/* Brand text */}
      <text x="64" y="33" fontFamily="'Noto Sans TC', sans-serif" fontSize="22" fontWeight="700" fill="url(#lg1)" letterSpacing="1">暖流</text>
      <defs>
        <linearGradient id="lg1" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FF6B35" />
          <stop offset="100%" stopColor="#FFB347" />
        </linearGradient>
      </defs>
    </svg>
  );
}
