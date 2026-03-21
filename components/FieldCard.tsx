"use client";
import React, { useEffect, useState } from 'react';
import { Field } from '@/lib/prompt';

export default function FieldCard({ field, index }: { field: Field, index: number }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const accentColor = field.importance === 'high' ? 'var(--accent)' :
    field.importance === 'medium' ? 'var(--warn)' : 'var(--border)';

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
      animation: `fadeInUp 0.4s forwards`,
      animationDelay: `${index * 80}ms`,
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', alignItems: 'flex-start' }}>
        <div className="mono" style={{ fontSize: '13px', color: 'var(--accent)', wordBreak: 'break-all', paddingRight: '12px', fontWeight: 500 }}>{field.key}</div>
        <div className="mono" style={{ fontSize: '12px', color: 'var(--text-muted)', maxWidth: '40%', textAlign: 'right', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }} title={String(field.value)}>
          {String(field.value)}
        </div>
      </div>
      <div style={{ fontSize: '14px', color: 'var(--text)', lineHeight: '1.5', fontFamily: "'DM Sans', sans-serif" }}>
        {field.explanation}
      </div>
    </div>
  );
}
