import React from 'react';

interface UnjverseLogoProps {
  variant?: 'light' | 'dark';
  showTagline?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const UnjverseWordmarkSvg: React.FC<{
  variant?: 'light' | 'dark';
  sizeClass?: string;
  className?: string;
}> = ({ variant = 'light', sizeClass = 'text-[1.45rem]', className = '' }) => {
  const verseTextClass = variant === 'light' ? 'text-white' : 'text-[#0B5E3C]';
  const verseFill = variant === 'light' ? '#FFFFFF' : '#0B5E3C';

  return (
    <span
      className={`inline-flex items-baseline font-display italic font-extrabold tracking-tight leading-none select-none whitespace-nowrap ${sizeClass} ${className}`}
      aria-label="UNJVERSE"
    >
      <span className="text-[#E5AC00]">UNJ</span>
      {/* Sweeping V with curved shooting-star tail & 4-point star */}
      <span className="relative inline-block ml-[-0.02em]">
        <svg
          viewBox="0 0 120 76"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="inline-block h-[1.18em] w-auto align-baseline -mb-[0.21em] overflow-visible"
          aria-hidden="true"
        >
          {/* Left stroke of V (cap height y=16 to baseline y=62) */}
          <path d="M4 16H17.5L23.5 62H11.5L4 16Z" fill={verseFill} />
          {/* Right sweeping stroke of V curving up over ERSE */}
          <path
            d="M11.5 62H19.5C34 40 60 19 96 8C67 19 42 39 24.5 62H11.5Z"
            fill={verseFill}
          />
          {/* Golden shooting-star trail beside the sweeping V */}
          <path
            d="M21.5 62H27.5C42 42 66 21 98 8C71 15 44 33 21.5 62Z"
            fill="#E5AC00"
          />
          <path
            d="M34 41C51 25 73 13 96 7.5C75 10 53 21 34 41Z"
            fill="#F7D84A"
          />
          {/* Main 4-point golden star at tip of swoop */}
          <path
            d="M104 0L106.8 6.4L113.5 9L106.8 11.6L104 18L101.2 11.6L94.5 9L101.2 6.4L104 0Z"
            fill="#F7D84A"
          />
          {/* Subtle mini sparkle stars */}
          <path
            d="M84 1L85 3.5L87.5 4.5L85 5.5L84 8L83 5.5L80.5 4.5L83 3.5L84 1Z"
            fill="#F7D84A"
          />
          <path
            d="M91 14L91.8 16L93.8 16.8L91.8 17.6L91 19.6L90.2 17.6L88.2 16.8L90.2 16L91 14Z"
            fill="#F7D84A"
          />
        </svg>
      </span>
      <span className={`relative ${verseTextClass} -ml-[1.28em]`}>ERSE</span>
    </span>
  );
};

export const UnjverseLogo: React.FC<UnjverseLogoProps> = ({
  variant = 'light',
  showTagline = false,
  size = 'md',
  className = '',
}) => {
  const emblemHeights = {
    sm: 'h-7 sm:h-9 w-auto',
    md: 'h-9 sm:h-11 w-auto',
    lg: 'h-10 sm:h-14 w-auto',
  };

  const wordmarkHeights = {
    sm: 'h-5 sm:h-7 w-auto',
    md: 'h-7 sm:h-9 w-auto',
    lg: 'h-8 sm:h-11 w-auto',
  };

  const wordmarkSizeClasses = {
    sm: 'text-[1.05rem] sm:text-[1.25rem]',
    md: 'text-[1.25rem] sm:text-[1.5rem]',
    lg: 'text-[1.45rem] sm:text-[2.1rem]',
  };

  const taglineColor = variant === 'light' ? 'text-[#F7D84A]' : 'text-[#C69310]';

  return (
    <div className={`inline-flex items-center gap-2 select-none ${className}`}>
      <img
        src="/assets/aistudio/unjverse_emblem.png"
        alt="Logo Emblem UNJVERSE"
        referrerPolicy="no-referrer"
        className={`${emblemHeights[size]} shrink-0 object-contain`}
      />

      {variant === 'dark' ? (
        <img
          src={
            showTagline
              ? '/assets/aistudio/unjverse_wordmark.png'
              : '/assets/aistudio/unjverse_wordmark_only.png'
          }
          alt="UNJVERSE — Every Events, One Universe."
          referrerPolicy="no-referrer"
          className={`${wordmarkHeights[size]} shrink-0 object-contain`}
        />
      ) : (
        <div className="flex flex-col leading-none">
          <UnjverseWordmarkSvg variant={variant} sizeClass={wordmarkSizeClasses[size]} />
          {showTagline && (
            <span
              className={`text-[11px] font-semibold tracking-wide mt-0.5 whitespace-nowrap ${taglineColor}`}
            >
              Every Events, One Universe.
            </span>
          )}
        </div>
      )}
    </div>
  );
};

interface WaveDividerProps {
  variant?: 'hero' | 'section' | 'footer';
  className?: string;
}

export const WaveDivider: React.FC<WaveDividerProps> = ({ variant = 'hero', className = '' }) => {
  if (variant === 'footer') {
    return (
      <div className={`w-full overflow-hidden leading-none pointer-events-none ${className}`} aria-hidden="true">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-10 sm:h-20 md:h-24 block"
          preserveAspectRatio="none"
        >
          <path
            d="M0 44C240 104 480 8 760 54C1020 96 1250 18 1440 48V120H0V44Z"
            fill="#F7D84A"
          />
          <path
            d="M0 64C280 18 520 108 820 56C1080 12 1280 74 1440 36V120H0V64Z"
            fill="#00845E"
          />
          <path
            d="M0 78C320 42 580 112 900 72C1140 42 1320 88 1440 62V120H0V78Z"
            fill="#006B4F"
          />
        </svg>
      </div>
    );
  }

  if (variant === 'section') {
    return (
      <div className={`w-full overflow-hidden leading-none pointer-events-none ${className}`} aria-hidden="true">
        <svg
          viewBox="0 0 1440 90"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-9 sm:h-14 block"
          preserveAspectRatio="none"
        >
          <path
            d="M0 32C290 78 620 4 960 44C1180 70 1330 28 1440 40V90H0V32Z"
            fill="#F7D84A"
            fillOpacity="0.9"
          />
          <path
            d="M0 48C340 12 680 84 1040 42C1230 20 1350 54 1440 32V90H0V48Z"
            fill="#00845E"
          />
          <path
            d="M0 64C400 32 720 88 1120 52C1280 38 1380 62 1440 48V90H0V64Z"
            fill="#006B4F"
          />
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`w-full overflow-hidden leading-none pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-24 sm:h-40 md:h-48 lg:h-56 block"
        preserveAspectRatio="none"
      >
        <path
          d="M0 106C250 186 520 34 860 98C1130 148 1310 26 1440 44V220H0V106Z"
          fill="#F7D84A"
        />
        <path
          d="M0 132C290 66 600 188 940 112C1180 58 1340 108 1440 72V220H0V132Z"
          fill="#00845E"
        />
        <path
          d="M0 158C350 108 670 198 1020 136C1240 96 1365 138 1440 108V220H0V158Z"
          fill="#006B4F"
        />
        <path
          d="M0 198C420 176 880 212 1440 186V220H0V198Z"
          fill="#FFFFFF"
        />
      </svg>
    </div>
  );
};

export const CampusIllustration: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div
      className={`relative w-full overflow-hidden rounded-3xl border border-[#DFF1E9] bg-gradient-to-b from-[#EAF6F1] via-[#F5FBF8] to-[#DFF1E9] shadow-[0_24px_60px_-20px_rgba(0,107,79,0.18)] ${className}`}
    >
      <svg
        viewBox="0 0 800 480"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto block"
        role="img"
        aria-label="Ilustrasi arsitektur gedung kampus Universitas Negeri Jakarta yang dikelilingi pepohonan hijau"
      >
        <defs>
          <linearGradient id="skyGrad" x1="400" y1="0" x2="400" y2="380" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#D7EFE5" />
            <stop offset="55%" stopColor="#F2FAF6" />
            <stop offset="100%" stopColor="#FFFFFF" />
          </linearGradient>
          <linearGradient id="glassFacade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#00845E" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#006B4F" stopOpacity="0.96" />
          </linearGradient>
          <linearGradient id="sunGlow" x1="650" y1="40" x2="650" y2="200" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F7D84A" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#F7D84A" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Sky Backdrop */}
        <rect width="800" height="480" fill="url(#skyGrad)" />
        <circle cx="655" cy="96" r="76" fill="url(#sunGlow)" />
        <circle cx="655" cy="96" r="28" fill="#F7D84A" fillOpacity="0.85" />

        {/* Soft architectural clouds */}
        <path
          d="M110 92C110 78.7 120.7 68 134 68C144.6 68 153.6 74.8 156.8 84.3C159.4 83.4 162.1 83 165 83C177.7 83 188 93.3 188 106H110V92Z"
          fill="#FFFFFF"
          fillOpacity="0.82"
        />
        <path
          d="M460 72C460 61.5 468.5 53 479 53C487.3 53 494.4 58.3 497 65.8C499.1 65.2 501.3 64.8 503.6 64.8C513.8 64.8 522 73 522 83.2H460V72Z"
          fill="#FFFFFF"
          fillOpacity="0.7"
        />

        {/* Distant Campus Hills & Foliage */}
        <path
          d="M0 328C120 296 240 314 380 302C520 290 660 278 800 304V410H0V328Z"
          fill="#BCE3D2"
        />

        {/* Left Campus Wing */}
        <rect x="86" y="196" width="184" height="162" rx="6" fill="#FFFFFF" stroke="#C5E4D6" strokeWidth="2" />
        <rect x="86" y="184" width="184" height="16" rx="4" fill="#006B4F" />
        {/* Left Wing Windows */}
        {[214, 248, 282, 316].map((y, idx) => (
          <g key={`lw-${idx}`}>
            <rect x="104" y={y} width="32" height="22" rx="3" fill="url(#glassFacade)" />
            <rect x="148" y={y} width="32" height="22" rx="3" fill="url(#glassFacade)" />
            <rect x="192" y={y} width="32" height="22" rx="3" fill="url(#glassFacade)" />
            <rect x="236" y={y} width="20" height="22" rx="3" fill="url(#glassFacade)" />
          </g>
        ))}

        {/* Main Rectorate / Campus Building */}
        <rect x="252" y="128" width="296" height="234" rx="8" fill="#FFFFFF" stroke="#B6DEC9" strokeWidth="2.5" />
        {/* Roof Crown */}
        <rect x="242" y="114" width="316" height="18" rx="5" fill="#006B4F" />
        <rect x="330" y="96" width="140" height="20" rx="5" fill="#00845E" />
        {/* UNJ Campus Emblem Accent on Roof */}
        <circle cx="400" cy="106" r="7" fill="#F7D84A" />

        {/* Glass Curtain Wall Center */}
        <rect x="278" y="148" width="244" height="148" rx="6" fill="#EAF6F1" />
        {[154, 190, 226, 262].map((y, row) => (
          <g key={`cw-${row}`}>
            <rect x="286" y={y} width="48" height="28" rx="3" fill="url(#glassFacade)" />
            <rect x="344" y={y} width="50" height="28" rx="3" fill="url(#glassFacade)" />
            <rect x="406" y={y} width="50" height="28" rx="3" fill="url(#glassFacade)" />
            <rect x="466" y={y} width="48" height="28" rx="3" fill="url(#glassFacade)" />
          </g>
        ))}

        {/* Grand Entrance Canopy & Pillars */}
        <rect x="312" y="298" width="176" height="14" rx="4" fill="#F7D84A" />
        <rect x="326" y="312" width="12" height="50" fill="#E6F3ED" />
        <rect x="368" y="312" width="12" height="50" fill="#E6F3ED" />
        <rect x="420" y="312" width="12" height="50" fill="#E6F3ED" />
        <rect x="462" y="312" width="12" height="50" fill="#E6F3ED" />
        <rect x="378" y="320" width="44" height="42" rx="4" fill="#006B4F" />

        {/* Right Campus Wing */}
        <rect x="530" y="188" width="184" height="172" rx="6" fill="#FFFFFF" stroke="#C5E4D6" strokeWidth="2" />
        <rect x="530" y="174" width="184" height="16" rx="4" fill="#006B4F" />
        {[206, 240, 274, 308].map((y, idx) => (
          <g key={`rw-${idx}`}>
            <rect x="546" y={y} width="32" height="22" rx="3" fill="url(#glassFacade)" />
            <rect x="590" y={y} width="32" height="22" rx="3" fill="url(#glassFacade)" />
            <rect x="634" y={y} width="32" height="22" rx="3" fill="url(#glassFacade)" />
            <rect x="678" y={y} width="20" height="22" rx="3" fill="url(#glassFacade)" />
          </g>
        ))}

        {/* Campus Plaza & Ground */}
        <rect x="0" y="358" width="800" height="122" fill="#DFF1E9" />
        <path d="M342 362H458L504 428H296L342 362Z" fill="#FFFFFF" />

        {/* Lush Campus Trees Left */}
        <g>
          <rect x="54" y="316" width="10" height="48" rx="4" fill="#00553E" />
          <circle cx="59" cy="290" r="38" fill="#00845E" />
          <circle cx="38" cy="304" r="26" fill="#006B4F" />
          <circle cx="80" cy="306" r="24" fill="#189A72" />
        </g>
        <g>
          <rect x="206" y="328" width="8" height="36" rx="3" fill="#00553E" />
          <circle cx="210" cy="312" r="26" fill="#189A72" />
          <circle cx="194" cy="322" r="18" fill="#006B4F" />
        </g>

        {/* Lush Campus Trees Right */}
        <g>
          <rect x="586" y="328" width="8" height="36" rx="3" fill="#00553E" />
          <circle cx="590" cy="310" r="27" fill="#189A72" />
          <circle cx="608" cy="322" r="19" fill="#006B4F" />
        </g>
        <g>
          <rect x="728" y="312" width="10" height="52" rx="4" fill="#00553E" />
          <circle cx="733" cy="284" r="40" fill="#00845E" />
          <circle cx="710" cy="302" r="26" fill="#006B4F" />
          <circle cx="754" cy="300" r="24" fill="#189A72" />
        </g>

        {/* Signature Abstract Yellow & Green Foreground Waves */}
        <path
          d="M0 392C160 354 310 434 500 392C650 358 740 392 800 374V480H0V392Z"
          fill="#F7D84A"
        />
        <path
          d="M0 412C190 376 340 452 540 406C670 376 750 412 800 392V480H0V412Z"
          fill="#00845E"
        />
        <path
          d="M0 432C220 402 410 462 620 422C710 405 765 424 800 414V480H0V432Z"
          fill="#006B4F"
        />
      </svg>
    </div>
  );
};
