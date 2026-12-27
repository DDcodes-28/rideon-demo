import React from 'react';

interface RideOnLogoProps {
  onClick?: () => void;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const RideOnLogo: React.FC<RideOnLogoProps> = ({
  onClick,
  className = '',
  size = 'md',
}) => {
  const widthClass =
    size === 'sm' ? 'w-28' : size === 'lg' ? 'w-44' : 'w-36';

  const content = (
    <svg
      viewBox="0 0 210 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${widthClass} h-auto select-none ${className}`}
      aria-label="RIDEON"
    >
      {/* Dynamic speed lines */}
      <path
        d="M8 24H42M16 19H50M24 29H36"
        stroke="#1E5AE0"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.7"
      />
      {/* Sleek sports car roof silhouette */}
      <path
        d="M36 27C49 18 68 8 98 6C125 4 146 11 162 18C178 15 191 17 200 25C192 22 181 20 168 21C154 16 132 10 100 11C74 12 56 19 42 28L36 27Z"
        fill="#0B1F44"
      />
      <path
        d="M54 22C70 13 89 9 112 9C132 9 149 13 160 19C144 17 125 14 102 15C83 16 68 20 54 25V22Z"
        fill="#0066FF"
      />
      <path
        d="M170 21C180 20 190 22 197 26C191 25 182 25 174 26L170 21Z"
        fill="#0066FF"
      />
      {/* RIDEON bold italic wordmark */}
      <text
        x="18"
        y="47"
        fill="#081529"
        fontFamily="Outfit, Plus Jakarta Sans, sans-serif"
        fontWeight="900"
        fontStyle="italic"
        fontSize="30"
        letterSpacing="1.2"
      >
        RIDE
      </text>
      <text
        x="114"
        y="47"
        fill="#0B5BFF"
        fontFamily="Outfit, Plus Jakarta Sans, sans-serif"
        fontWeight="900"
        fontStyle="italic"
        fontSize="30"
        letterSpacing="1"
      >
        ON
      </text>
      {/* Subtle bottom accent swoosh */}
      <path
        d="M28 52H172C182 52 189 51 195 49"
        stroke="url(#rideon_underline)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <defs>
        <linearGradient
          id="rideon_underline"
          x1="28"
          y1="52"
          x2="195"
          y2="52"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#081529" stopOpacity="0.1" />
          <stop offset="0.45" stopColor="#0B5BFF" />
          <stop offset="1" stopColor="#0095FF" stopOpacity="0.2" />
        </linearGradient>
      </defs>
    </svg>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="inline-flex items-center focus-visible:outline-[#1449A8] rounded-md transition-opacity hover:opacity-85 shrink-0"
        aria-label="Go to RIDEON home"
      >
        {content}
      </button>
    );
  }

  return content;
};
