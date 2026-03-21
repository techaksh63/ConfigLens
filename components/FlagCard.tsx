"use client";
import React, { useEffect, useState } from 'react';
import { Flag } from '@/lib/prompt';

export default function FlagCard({ flag, index }: { flag: Flag, index: number }) {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  let accentColor = 'var(--text-hint)';
  let iconName = 'info';
  let iconColor = 'var(--text-hint)';

  if (flag.severity === 'error') {
    accentColor = 'var(--danger)'; iconName = 'error'; iconColor = 'var(--danger)';
  } else if (flag.severity === 'warning') {
    accentColor = 'var(--warn)'; iconName = 'warning'; iconColor = 'var(--warn)';
  } else if (flag.severity === 'info') {
    accentColor = 'var(--accent)'; iconName = 'info'; iconColor = 'var(--accent)';
  }

  if (!mounted) return null;

  return (
    <div style={{
      borderLeft: `3px solid ${accentColor}`,
      borderTop: '1px solid var(--border)',
      borderRight: '1px solid var(--border)',
      borderBottom: '1px solid var(--border)',
      backgroundColor: 'var(--surface-2)',
      padding: '16px',
      borderRadius: '6px',
      marginBottom: '12px',
      opacity: 0,
      animation: `shake 0.4s forwards`,
      animationDelay: `${index * 80}ms`,
      boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
      transition: 'border-color 0.2s'
    }}>
      <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
        <span className="material-symbols-outlined" style={{ color: iconColor, fontSize: '20px' }}>{iconName}</span>
        <div style={{ flex: 1 }}>
          <div className="mono" style={{ fontSize: '13px', color: 'var(--text)', marginBottom: '8px', fontWeight: 500 }}>{flag.key}</div>
          <div style={{ fontSize: '14px', color: 'var(--text)', marginBottom: '8px', fontFamily: "'DM Sans', sans-serif", lineHeight: 1.5 }}>{flag.issue}</div>
          {flag.suggestion && (
            <div style={{ 
              fontSize: '13px', color: 'var(--text-muted)', fontFamily: "'DM Sans', sans-serif", 
              backgroundColor: 'var(--bg)', padding: '8px 12px', borderRadius: '4px', border: '1px solid var(--border)'
            }}>
              <strong style={{ color: 'var(--text-hint)', fontWeight: 600, marginRight: '4px' }}>FIX:</strong> 
              {flag.suggestion}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
