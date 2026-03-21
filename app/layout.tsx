"use client";
import React, { useState, useEffect } from 'react';
import './globals.css';

// 📲 Catchy Mobile/Tablet Restriction Component
const DeviceRestriction = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkSize = () => {
      // Blocking below 1280px as requested (Tablets/Mobile/Half-screens)
      setIsMobile(window.innerWidth < 1280);
    };

    checkSize();
    window.addEventListener('resize', checkSize);
    return () => window.removeEventListener('resize', checkSize);
  }, []);

  if (!isMobile) return null;

  return (
    <div className="mobile-overlay">
      <span className="material-symbols-outlined restriction-icon">
        desktop_windows
      </span>
      <h1 className="restriction-title">
        The Future is Big. <br /> Literally.
      </h1>
      <p className="restriction-desc">
        ConfigLens is a complex, pro-level workspace optimized for <strong>Desktop Views (1280px+)</strong>.
        <br />
        <br />
        Our mobile build is currently in the oven 🍕—until then, please switch to a larger screen to start decoding.
      </p>
      <div className="restriction-tag">
        Crafting Mobile Experience...
      </div>
    </div>
  );
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap" />
      </head>
      <body>
        <DeviceRestriction />
        {children}
      </body>
    </html>
  );
}
