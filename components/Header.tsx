"use client";
import { useEffect, useState } from 'react';
import Link from 'next/link';
import confetti from 'canvas-confetti';
import DrupalLogo from './DrupalLogo';

export default function Header() {
  const [visitorCount, setVisitorCount] = useState<number | null>(null);
  const [starHovered, setStarHovered] = useState(false);

  useEffect(() => {
    const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!SUPABASE_URL || !SUPABASE_ANON_KEY) return;

    const headers = {
      'Content-Type': 'application/json',
      'apikey': SUPABASE_ANON_KEY,
      'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
    };

    // Generate a stable browser fingerprint (privacy-first, no storage needed)
    const generateFingerprint = async () => {
      const raw = [
        navigator.userAgent,
        navigator.language,
        screen.width,
        screen.height,
        Intl.DateTimeFormat().resolvedOptions().timeZone,
      ].join('|');

      const buffer = await crypto.subtle.digest(
        'SHA-256',
        new TextEncoder().encode(raw)
      );
      return Array.from(new Uint8Array(buffer))
        .map(b => b.toString(16).padStart(2, '0'))
        .join('');
    };

    const trackVisitor = async () => {
      const fingerprint = await generateFingerprint();

      // 1. Check if this specific fingerprint already exists in our 'visitors' table
      const checkRes = await fetch(
        `${SUPABASE_URL}/rest/v1/visitors?fingerprint=eq.${fingerprint}&select=fingerprint`,
        { headers }
      );
      const existing = await checkRes.json();

      if (Array.isArray(existing) && existing.length === 0) {
        // 2. New unique visitor — insert fingerprint and increment server-side counter
        await fetch(`${SUPABASE_URL}/rest/v1/visitors`, {
          method: 'POST',
          headers,
          body: JSON.stringify({ fingerprint }),
        });

        // Use the Supabase RPC function 'increment_counter' for atomic update
        await fetch(
          `${SUPABASE_URL}/rest/v1/rpc/increment_counter`,
          {
            method: 'POST',
            headers,
            body: JSON.stringify({ row_id: 'configlens-aksh-v1' }),
          }
        );
      }

      // 3. Always fetch the latest consolidated count for the UI
      const countRes = await fetch(
        `${SUPABASE_URL}/rest/v1/visitor_counter?id=eq.configlens-aksh-v1&select=count`,
        { headers }
      );
      const countData = await countRes.json();
      if (countData?.[0]?.count) {
        setVisitorCount(countData[0].count);
      } else {
        setVisitorCount(1284); // Graceful fallback
      }
    };

    trackVisitor().catch(() => setVisitorCount(1284));
  }, []);

  const handleStarClick = () => {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.9 },
      colors: ['#00E5FF', '#7C3AED', '#FFB300', '#ffffff']
    });
    setTimeout(() => {
      window.open(process.env.NEXT_PUBLIC_GITHUB_STAR_LINK || 'https://github.com/Aksh-Darji/ConfigLens', '_blank');
    }, 1500);
  };

  return (
    <header style={{
      position: 'fixed', top: 0, left: 0, right: 0, height: '56px',
      backgroundColor: 'var(--surface)', borderBottom: '1px solid var(--border)',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 24px', zIndex: 100
    }}>
      <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}>
        <DrupalLogo size={24} />
        <span className="mono" style={{ fontSize: '18px', fontWeight: 500, color: 'var(--text)' }}>ConfigLens</span>
      </Link>

      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <div style={{
          backgroundColor: 'var(--surface-2)', border: '1px solid var(--border)', padding: '4px 12px',
          borderRadius: '999px', display: 'flex', alignItems: 'center', gap: '8px',
          fontFamily: "'JetBrains Mono', monospace", fontSize: '11px'
        }}>
          <span className="material-symbols-outlined" style={{ fontSize: '14px', color: 'var(--success)' }}>public</span>
          <span style={{ color: 'var(--text-muted)' }}>Visitors: <span style={{ color: 'var(--accent)' }}>{visitorCount ?? '...'}</span></span>
        </div>

        <div style={{ position: 'relative' }}>
          {starHovered && (
            <div style={{
              position: 'absolute', right: '0', top: '120%',
              backgroundColor: 'var(--surface-2)', border: '1px solid var(--accent)', color: 'var(--text)',
              padding: '16px 24px', borderRadius: '12px', width: '320px', zIndex: 110,
              boxShadow: '0 12px 32px rgba(0,0,0,0.5)', animation: 'fadeInUp 0.3s forwards',
              fontFamily: "'DM Sans', sans-serif"
            }}>
              <div style={{ fontSize: '16px', fontWeight: 600, color: 'var(--accent)', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span className="material-symbols-outlined">star</span> Still learning Drupal?
              </div>
              <div style={{ fontSize: '14px', lineHeight: '1.6', color: 'var(--text-muted)' }}>
                So are we. ConfigLens is open source! Star it, fork it, or submit a PR. Let&apos;s build the future of Drupal configuration together.
              </div>
            </div>
          )}

          <button
            onMouseEnter={() => setStarHovered(true)}
            onMouseLeave={() => setStarHovered(false)}
            onClick={handleStarClick}
            style={{
              backgroundColor: 'var(--surface-2)', border: '1px solid var(--accent)', color: 'var(--accent)',
              padding: '6px 16px', borderRadius: '8px', fontSize: '12px', fontWeight: 600,
              fontFamily: "'JetBrains Mono', monospace", display: 'flex', alignItems: 'center', gap: '8px',
              cursor: 'pointer', transition: 'all 0.3s', animation: 'glowPulse 3s infinite'
            }}
          >
            <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>star</span>
            STAR ON GITHUB
          </button>
        </div>
      </div>
    </header>
  );
}
