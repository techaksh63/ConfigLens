import React from 'react';

export default function DrupalLogo({ size = 24, glow = true }: { size?: number, glow?: boolean }) {
  return (
    <div style={{
      position: 'relative',
      width: size,
      height: size,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      filter: glow ? 'drop-shadow(0 0 8px rgba(0, 229, 255, 0.5))' : 'none'
    }}>
      <svg
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: '100%', height: '100%' }}
      >
        {/* The Drupal-style Drop Shape */}
        <path
          d="M16 2C16 2 6 12.5 6 20C6 25.5228 10.4772 30 16 30C21.5228 30 26 25.5228 26 20C26 12.5 16 2 16 2Z"
          fill="url(#drupalGradient)"
        />
        {/* The "Lens" eye in the middle - modified drop face */}
        <circle cx="16" cy="18" r="4" fill="white" fillOpacity="0.2" />
        <circle cx="16" cy="18" r="1.5" fill="white" />
        
        {/* Accent Shine */}
        <path
          d="M12 14C12 14 13 11 16 11"
          stroke="white"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeOpacity="0.4"
        />

        <defs>
          <linearGradient id="drupalGradient" x1="16" y1="2" x2="16" y2="30" gradientUnits="userSpaceOnUse">
            <stop stopColor="#00E5FF" />
            <stop offset="1" stopColor="#007BFF" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
