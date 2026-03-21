"use client";
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Header from '@/components/Header';
import AboutSection from '@/components/AboutSection';

export default function LandingPage() {
  return (
    <>
      <Header />
      <main style={{ paddingTop: '56px', backgroundColor: 'var(--bg)' }}>

        {/* HERO SECTION */}
        <section style={{
          padding: '120px 24px 80px',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* Background Glow */}
          <div style={{
            position: 'absolute',
            top: '0',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '600px',
            height: '400px',
            background: 'radial-gradient(circle, rgba(0,229,255,0.1) 0%, transparent 70%)',
            zIndex: 0,
            pointerEvents: 'none'
          }} />

          <div style={{ position: 'relative', zIndex: 1, maxWidth: '900px', margin: '0 auto' }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor: 'var(--surface-2)',
              border: '1px solid var(--border)',
              padding: '6px 16px',
              borderRadius: '999px',
              fontSize: '12px',
              color: 'var(--accent)',
              fontFamily: "'JetBrains Mono', monospace",
              marginBottom: '24px'
            }}>
              <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>hotel_class</span>
              Next-Gen Drupal Navigator
            </div>

            <h1 style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: 'clamp(40px, 8vw, 72px)',
              fontWeight: 800,
              lineHeight: 1.1,
              marginBottom: '24px',
              color: 'var(--text)',
              letterSpacing: '-0.02em'
            }}>
              Master Drupal Config <br />
              <span style={{
                background: 'linear-gradient(90deg, var(--accent) 0%, #7C3AED 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>Without the Friction.</span>
            </h1>

            <p style={{
              fontSize: 'clamp(16px, 2vw, 20px)',
              color: 'var(--text-muted)',
              marginBottom: '40px',
              maxWidth: '650px',
              margin: '0 auto 48px',
              lineHeight: 1.6
            }}>
              ConfigLens is an AI-powered workspace for Drupal developers. Upload YAML,
              generate configurations from descriptions, and get instant contextual answers
              with a single click.
            </p>

            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href="/lens" style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--bg)',
                padding: '16px 32px',
                borderRadius: '8px',
                fontSize: '16px',
                fontWeight: 600,
                fontFamily: "'JetBrains Mono', monospace",
                textDecoration: 'none',
                transition: 'transform 0.2s, box-shadow 0.2s',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }} onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,229,255,0.4)'; }} onMouseOut={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}>
                Try Configuration Lens Now
                <span className="material-symbols-outlined">arrow_forward</span>
              </Link>
            </div>
          </div>
        </section>

        {/* FEATURES GRID */}
        <section id="features" style={{ padding: '80px 24px', maxWidth: '1200px', margin: '0 auto' }}>
          <div className="feature-grid">
            {[
              {
                icon: 'auto_fix_high',
                title: 'Plain English. Finally.',
                desc: 'Paste any Drupal YAML and get a straight-up breakdown of what every field does - and what breaks if you touch it.',
                screenshot: '/screenshots/fields.png',
                accent: 'var(--accent)',
              },
              {
                icon: 'ads_click',
                title: 'Select. Ask. Done.',
                desc: 'Highlight any key or value right in the editor. A popover fires instantly - why this exists, what removing it does, what else to try.',
                screenshot: '/screenshots/popover.png',
                accent: '#7C3AED',
              },
              {
                icon: 'magic_button',
                title: 'Describe It. Get YAML.',
                desc: '"I need a content type for recipes with an image field." Done. Compliant Drupal config, ready to drop in.',
                screenshot: '/screenshots/generate.png',
                accent: '#00E096',
              },
              {
                icon: 'library_books',
                title: 'Docs Without the Hunt.',
                desc: 'Every analysis surfaces the exact Drupal.org pages you actually need - not a search results page, the answer.',
                screenshot: '/screenshots/docs.png',
                accent: '#FFB300',
              },
            ].map((feature, i) => (
              <div key={i} className="feature-card" onMouseOver={e => e.currentTarget.style.borderColor = feature.accent} onMouseOut={e => e.currentTarget.style.borderColor = 'var(--border)'}>
                <div style={{ padding: '32px' }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '10px',
                    backgroundColor: `${feature.accent}1a`,
                    color: feature.accent,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '20px'
                  }}>
                    <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>{feature.icon}</span>
                  </div>
                  <h3 style={{
                    fontFamily: "'Syne', sans-serif",
                    fontSize: '22px',
                    marginBottom: '12px'
                  }}>{feature.title}</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '15px', lineHeight: '1.6', marginBottom: '0' }}>{feature.desc}</p>
                </div>

                {/* Image Container */}
                <div style={{
                  flex: 1,
                  backgroundColor: 'rgba(0,0,0,0.2)',
                  borderTop: '1px solid var(--border)',
                  overflow: 'hidden',
                  position: 'relative',
                  minHeight: '400px'
                }}>
                  <Image
                    src={feature.screenshot}
                    alt={feature.title}
                    fill
                    priority={i < 2} // Preload top screenshots for LCP
                    sizes="(max-width: 1280px) 100vw, 50vw"
                    style={{
                      objectFit: 'cover',
                      opacity: 0.8,
                      filter: 'grayscale(0.2)',
                      transition: 'all 0.4s'
                    }}
                    onMouseOver={e => { e.currentTarget.style.opacity = '1'; e.currentTarget.style.filter = 'none'; e.currentTarget.style.transform = 'scale(1.05)'; }}
                    onMouseOut={e => { e.currentTarget.style.opacity = '0.8'; e.currentTarget.style.filter = 'grayscale(0.2)'; e.currentTarget.style.transform = 'scale(1)'; }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        <AboutSection />

        <footer style={{
          padding: '64px 24px',
          textAlign: 'center',
          borderTop: '1px solid var(--border)',
          color: 'var(--text-hint)',
          fontSize: '13px',
          fontFamily: "'DM Mono', monospace"
        }}>
          &copy; 2026 CONFIGLENS &bull; Aksh Darji
        </footer>

      </main>
    </>
  );
}
