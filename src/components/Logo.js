"use client";

export function Logo({ size = 32, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Outer construction circle */}
      <circle cx="32" cy="32" r="30" stroke="currentColor" strokeOpacity="0.15" strokeWidth="0.5" />
      <circle cx="32" cy="32" r="26" stroke="currentColor" strokeOpacity="0.1" strokeWidth="0.5" strokeDasharray="1 2" />

      {/* Main S-curve: two interlocking half-discs */}
      <path
        d="M 32 8
           A 12 12 0 0 1 44 20
           L 44 32
           L 32 32
           A 12 12 0 0 0 20 44
           L 20 32
           A 12 12 0 0 1 32 20
           Z"
        fill="currentColor"
        opacity="0.95"
      />
      <path
        d="M 32 56
           A 12 12 0 0 1 20 44
           L 20 32
           L 32 32
           A 12 12 0 0 0 44 20
           L 44 32
           A 12 12 0 0 1 32 44
           Z"
        fill="currentColor"
        opacity="0.95"
      />

      {/* Center crosshair marker */}
      <circle cx="32" cy="32" r="1" fill="currentColor" opacity="0.6" />
    </svg>
  );
}
