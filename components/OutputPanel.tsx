"use client";
import React, { useState, useEffect } from 'react';
import FieldCard from './FieldCard';
import FlagCard from './FlagCard';
import Image from 'next/image';
import { ExplainResponse } from '@/lib/prompt';

const FALLBACK_DOCS = [
  { title: "Drupal Configuration API Overview", url: "https://www.drupal.org/docs/drupal-apis/configuration-api" },
  { title: "Configuration Management in Drupal 10/11", url: "https://www.drupal.org/docs/vbo/managing-configuration" },
  { title: "Defining Configuration Schemas", url: "https://www.drupal.org/docs/drupal-apis/configuration-api/configuration-schemametadata" },
  { title: "Drupal.org Community Support", url: "https://www.slack.com/archives/C1BM6V58B" } // Drupal Slack
];

export default function OutputPanel({ data, loading, isCollapsed }: { data: ExplainResponse | null, loading: boolean, isCollapsed?: boolean }) {
  const [activeTab, setActiveTab] = useState<'fields' | 'flags' | 'docs'>('fields');

  // Automatically switch to flags if there are any and we just finished loading
  useEffect(() => {
    if (!loading && data) {
      const flagsExist = Array.isArray(data.flags) && data.flags.length > 0;
      if (flagsExist) {
        setActiveTab('flags');
      } else if (Array.isArray(data.fields) && data.fields.length > 0) {
        setActiveTab('fields');
      } else {
        setActiveTab('docs');
      }
    }
  }, [loading, data]);

  if (loading) {
    return (
      <div style={{ position: 'relative', height: '100%', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div style={{ height: '4px', backgroundColor: 'var(--surface-2)', borderRadius: '2px', overflow: 'hidden' }}>
          <div style={{ backgroundColor: 'var(--accent)', height: '100%', width: '100%', animation: 'progressBar 2s infinite ease-in-out' }} />
        </div>
        {[...Array(5)].map((_, i) => (
          <div key={i} className="shimmer-active" style={{ height: '100px', borderRadius: '4px', opacity: 1 - i * 0.15 }} />
        ))}
      </div>
    );
  }

  if (!data) {
    return (
      <div style={{
        height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        padding: '24px', color: 'var(--text-hint)', fontFamily: "'DM Sans', sans-serif", position: 'relative'
      }}>
        {/* Stylized Headline */}
        <div style={{
          textAlign: 'center',
          maxWidth: '500px',
          animation: 'fadeInUp 0.8s forwards',
          opacity: 0
        }}>
          <h1 style={{
            fontSize: '32px',
            fontWeight: 800,
            color: 'var(--text)',
            marginBottom: '16px',
            background: 'linear-gradient(45deg, var(--accent), var(--violet))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            letterSpacing: '-0.02em',
            lineHeight: 1.2
          }}>
            So, what are we <br /> decoding today?
          </h1>
          <div style={{ fontSize: '15px', color: 'var(--text-hint)', fontWeight: 500, marginBottom: '16px' }}>
            Select specific text to know in detail explaination!
            <span
              className="material-symbols-outlined"
              style={{
                fontSize: '20px',
                marginLeft: '5px',
                background: 'linear-gradient(135deg, #FF6B00, #FFD700)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                filter: 'drop-shadow(0 0 8px rgba(255, 165, 0, 0.6))',
              }}
            >
              bolt
            </span>
          </div>

        </div>

        {/* Simplified Icon */}

        <div style={{
          width: '100%',
          maxWidth: '700px',
          aspectRatio: '1.2 / 1',
          borderRadius: '12px',
          overflow: 'hidden',
          position: 'relative',
          opacity: 0.9
        }}>
          <Image
            src="/screenshots/popover-cropped.png"
            alt="Contextual Explainer Popover"
            fill
            priority
            sizes="(max-width: 1280px) 100vw, 700px"
            style={{ objectFit: 'contain', backgroundColor: 'var(--surface)' }}
          />
        </div>
      </div>
    );
  }

  const flags = Array.isArray(data.flags) ? data.flags : [];
  const fields = Array.isArray(data.fields) ? data.fields : [];
  const docs = Array.isArray(data.related_docs) ? data.related_docs : [];

  const hasFlags = flags.length > 0;
  const hasFields = fields.length > 0;
  const hasDocs = docs.length > 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', paddingBottom: '32px' }}>
      <div style={{
        position: 'sticky', top: 0, zIndex: 40, backgroundColor: 'var(--bg)', padding: '0 0 16px 0',
        display: 'flex', flexDirection: 'column', gap: '12px'
      }}>
        <div style={{
          backgroundColor: 'var(--surface-2)', borderLeft: '4px solid var(--accent)',
          borderTop: '1px solid var(--border)', borderRight: '1px solid var(--border)', borderBottom: '1px solid var(--border)',
          padding: isCollapsed ? '12px 20px' : '20px 24px', borderRadius: '8px', position: 'relative',
          boxShadow: '0 8px 24px rgba(0,0,0,0.15)', transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          maxHeight: isCollapsed ? '60px' : '400px', overflow: 'hidden'
        }}>
          {data.config_type && !isCollapsed && (
            <div style={{
              position: 'absolute', top: '20px', right: '24px',
              backgroundColor: 'var(--violet)', color: '#fff', fontSize: '12px',
              fontWeight: 600, padding: '4px 12px', borderRadius: '999px',
              fontFamily: "'DM Sans', sans-serif"
            }}>
              {data.config_type}
            </div>
          )}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <h2 style={{ margin: '0', fontSize: isCollapsed ? '15px' : '18px', fontFamily: "'DM Sans', sans-serif", transition: 'font-size 0.3s' }}>
              {isCollapsed ? 'Summary' : 'Configuration Summary'}
            </h2>
            {isCollapsed && data.config_type && (
              <span style={{ fontSize: '11px', color: 'var(--violet)', fontWeight: 600, fontFamily: "'DM Mono', monospace" }}>[{data.config_type}]</span>
            )}
          </div>
          <p style={{
            margin: '12px 0 0 0', fontSize: '14px', color: 'var(--text)',
            lineHeight: '1.5', fontFamily: "'DM Sans', sans-serif",
            opacity: isCollapsed ? 0 : 1, transition: 'opacity 0.2s, margin 0.3s', pointerEvents: isCollapsed ? 'none' : 'auto'
          }}>
            {data.summary}
          </p>
        </div>

        <div style={{
          display: 'flex', gap: '4px', backgroundColor: 'var(--surface-2)', padding: '4px',
          borderRadius: '8px', border: '1px solid var(--border)', boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
        }}>
          <button onClick={() => setActiveTab('flags')} style={{ flex: 1, padding: '8px', border: 'none', borderRadius: '6px', cursor: 'pointer', backgroundColor: activeTab === 'flags' ? 'var(--surface)' : 'transparent', color: activeTab === 'flags' ? (hasFlags ? 'var(--warn)' : 'var(--text-hint)') : 'var(--text-hint)', fontFamily: "'DM Sans', sans-serif", fontSize: '13px', fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', transition: 'all 0.2s' }}>
            <span className="material-symbols-outlined" style={{ fontSize: '18px', color: hasFlags ? 'var(--warn)' : 'inherit' }}>{hasFlags ? 'warning' : 'check_circle'}</span> Flags {hasFlags ? `(${flags.length})` : '(0)'}
          </button>
          <button onClick={() => setActiveTab('fields')} style={{ flex: 1, padding: '8px', border: 'none', borderRadius: '6px', cursor: 'pointer', backgroundColor: activeTab === 'fields' ? 'var(--surface)' : 'transparent', color: activeTab === 'fields' ? 'var(--accent)' : 'var(--text-hint)', fontFamily: "'DM Sans', sans-serif", fontSize: '13px', fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', transition: 'all 0.2s' }}>
            <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>list_alt</span> Fields {hasFields ? `(${fields.length})` : '(0)'}
          </button>
          <button onClick={() => setActiveTab('docs')} style={{ flex: 1, padding: '8px', border: 'none', borderRadius: '6px', cursor: 'pointer', backgroundColor: activeTab === 'docs' ? 'var(--surface)' : 'transparent', color: activeTab === 'docs' ? 'var(--violet)' : 'var(--text-hint)', fontFamily: "'DM Sans', sans-serif", fontSize: '13px', fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', transition: 'all 0.2s' }}>
            <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>library_books</span> Docs
          </button>
        </div>
      </div>

      <div style={{ marginTop: '8px' }}>
        {activeTab === 'flags' && (
          <div style={{ animation: 'fadeInUp 0.3s forwards' }}>
            {!hasFlags ? (
              <div style={{ padding: '64px 0', textAlign: 'center', color: 'var(--text-hint)', backgroundColor: 'var(--surface-2)', borderRadius: '8px', border: '1px solid var(--border)' }}>
                <span className="material-symbols-outlined" style={{ fontSize: '48px', marginBottom: '12px', opacity: 0.3, color: 'var(--success)' }}>verified_user</span>
                <div style={{ fontSize: '14px' }}>All checks passed. No issues detected.</div>
              </div>
            ) : (
              flags.map((flag, i) => <FlagCard key={i} flag={flag} index={i} />)
            )}
          </div>
        )}
        {activeTab === 'fields' && (
          <div style={{ animation: 'fadeInUp 0.3s forwards' }}>
            {!hasFields ? (
              <div style={{ padding: '64px 0', textAlign: 'center', color: 'var(--text-hint)', backgroundColor: 'var(--surface-2)', borderRadius: '8px', border: '1px solid var(--border)' }}>
                <div style={{ fontSize: '14px' }}>No field explanations available.</div>
              </div>
            ) : (
              fields.map((field, i) => <FieldCard key={i} field={field} index={i} />)
            )}
          </div>
        )}
        {activeTab === 'docs' && (
          <div style={{ animation: 'fadeInUp 0.3s forwards' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[...(hasDocs ? docs : []), ...FALLBACK_DOCS].map((doc, i) => (
                <a key={i} href={doc.url} target="_blank" rel="noopener noreferrer" style={{
                  backgroundColor: 'var(--surface-2)', padding: '16px', borderRadius: '8px', border: '1px solid var(--border)',
                  display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--accent)', fontSize: '14px',
                  fontFamily: "'DM Sans', sans-serif", textDecoration: 'none', transition: 'all 0.2s',
                  position: 'relative', overflow: 'hidden'
                }} onMouseOver={e => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.boxShadow = '0 0 0 1px var(--accent)'; }} onMouseOut={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.boxShadow = 'none'; }}>
                  <span className="material-symbols-outlined" style={{ color: 'var(--violet)' }}>open_in_new</span>
                  <div style={{ flex: 1 }}>{doc.title}{i >= (hasDocs ? docs.length : 0) && <span style={{ fontSize: '10px', marginLeft: '8px', color: 'var(--text-hint)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Explore</span>}</div>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
