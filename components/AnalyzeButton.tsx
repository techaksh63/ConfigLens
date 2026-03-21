"use client";
import React from 'react';

export default function AnalyzeButton({
  onClick,
  loading,
  isAttentionSeeking
}: {
  onClick: () => void,
  loading: boolean,
  isAttentionSeeking?: boolean
}) {
  return (
    <button
      onClick={onClick}
      disabled={loading}
      className={loading ? "" : "shimmer-button"}
      style={{
        width: '100%',
        backgroundColor: 'var(--accent)',
        color: 'var(--bg)',
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: '15px',
        fontWeight: 600,
        height: '48px',
        border: 'none',
        borderRadius: '8px',
        cursor: loading ? 'not-allowed' : 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        opacity: loading ? 0.9 : 1,
        // Continuous glow if attention seeking
        animation: isAttentionSeeking ? 'glowPulse 2s infinite ease-in-out' : 'none',
        boxShadow: isAttentionSeeking ? '0 0 20px rgba(0, 229, 255, 0.5)' : 'none',
        transform: isAttentionSeeking ? 'scale(1.02)' : 'scale(1)'
      }}
    >
      {loading ? (
        <>
          <span className="material-symbols-outlined" style={{ animation: 'shimmer 1s infinite linear' }}>auto_fix_high</span>
          Analyzing...
        </>
      ) : (
        <>
          <span className="material-symbols-outlined">auto_fix_high</span>
          Analyze YAML
        </>
      )}
    </button>
  );
}
