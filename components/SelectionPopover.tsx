"use client";
import React, { useEffect, useState, useRef, useCallback } from 'react';

export default function SelectionPopover({ fullYaml }: { fullYaml: string }) {
  const [selection, setSelection] = useState<{ text: string, top: number, left: number } | null>(null);
  const [question, setQuestion] = useState<string>('');
  const [answer, setAnswer] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const popoverRef = useRef<HTMLDivElement>(null);

  const closePopover = useCallback(() => {
    setSelection(null);
    setAnswer(null);
    setQuestion('');
    setLoading(false);
  }, []);

  const checkSelection = useCallback(() => {
    let text = '';
    let top = 0;
    let left = 0;

    const activeEl = document.activeElement as HTMLElement;

    // RESTRICTION: Only if the active element is a TEXTAREA (the editor)
    // or if the selection is contained within an element marked as 'editor-area'
    const sel = window.getSelection();
    const isSelectionInEditor = sel && sel.anchorNode &&
      (sel.anchorNode.parentElement?.closest('[data-editor-area="true"]') ||
        activeEl?.tagName === 'TEXTAREA');

    if (!isSelectionInEditor) {
      return;
    }

    if (activeEl && activeEl.tagName === 'TEXTAREA') {
      const textarea = activeEl as HTMLTextAreaElement;
      if (textarea.selectionStart !== textarea.selectionEnd) {
        text = textarea.value.substring(textarea.selectionStart, textarea.selectionEnd);
        const rect = textarea.getBoundingClientRect();
        top = rect.top + window.scrollY + 80;
        left = rect.left + window.scrollX + 40;
      }
    } else if (sel && sel.rangeCount > 0 && !sel.isCollapsed) {
      text = sel.toString();
      const rect = sel.getRangeAt(0).getBoundingClientRect();
      top = rect.bottom + 8 + window.scrollY;
      left = Math.min(rect.left, window.innerWidth - 340);
    }

    text = text.trim();
    if (text.length >= 3) {
      setSelection(prev => (prev?.text === text ? prev : { text, top, left }));
      setAnswer(null);
      setQuestion('');
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const handleMouseUp = () => {
      setTimeout(checkSelection, 10);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closePopover();
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        closePopover();
      }
    };

    document.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('keyup', handleMouseUp);
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('keyup', handleMouseUp);
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [checkSelection, closePopover]);

  const askCustomQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (question.trim()) {
      handleAsk(question);
    }
  };

  const handleAsk = async (q: string) => {
    if (!selection) return;
    setLoading(true);
    setAnswer(null);
    try {
      const res = await fetch('/api/context-explain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ selectedText: selection.text, fullYaml, question: q })
      });
      const data = await res.json();
      if (data.answer) {
        setAnswer(data.answer);
      } else {
        setAnswer("Could not generate an answer. Try again.");
      }
    } catch (e) {
      setAnswer("Error fetching insight.");
    } finally {
      setLoading(false);
    }
  };

  if (!selection) return null;

  const preSetQuestions = [
    "Why is this here?",
    "What if I remove this?",
    "Any alternatives?"
  ];

  return (
    <div
      ref={popoverRef}
      style={{
        position: 'absolute',
        top: selection.top,
        left: selection.left,
        width: '320px',
        maxHeight: '400px',
        backgroundColor: 'var(--surface-2)',
        border: '1px solid var(--border)',
        borderRadius: '12px',
        boxShadow: '0 8px 32px rgba(0,0,0,0.6), 0 0 0 1px rgba(0,229,255,0.08)',
        zIndex: 100,
        display: 'flex',
        flexDirection: 'column',
        animation: 'popoverIn 150ms ease-out forwards',
        overflow: 'hidden'
      }}
    >
      <div style={{ padding: '16px 16px 12px', borderBottom: '1px solid var(--border)', position: 'relative' }}>
        <button onClick={closePopover} style={{
          position: 'absolute', top: '12px', right: '12px', background: 'none', border: 'none', color: 'var(--text-hint)', cursor: 'pointer'
        }}>
          <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>close</span>
        </button>
        <div style={{ fontSize: '11px', color: 'var(--text-hint)', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.05em', fontFamily: "'DM Sans', sans-serif" }}>Selected context</div>
        <div className="mono" style={{
          fontSize: '13px', color: 'var(--text)', backgroundColor: 'var(--bg)', padding: '8px', borderRadius: '4px',
          display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden'
        }}>
          {selection.text}
        </div>
      </div>

      <div style={{ padding: '12px 16px', overflowY: 'auto', flex: 1 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}>
          {preSetQuestions.map((q, i) => (
            <button
              key={i}
              onClick={() => handleAsk(q)}
              style={{
                display: 'flex', alignItems: 'center', gap: '4px',
                padding: '4px 10px',
                backgroundColor: 'var(--border)',
                border: '1px solid transparent',
                borderRadius: '999px',
                color: 'var(--text)',
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '12px',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
              onMouseOver={e => { e.currentTarget.style.color = 'var(--accent)'; e.currentTarget.style.borderColor = 'var(--accent)'; }}
              onMouseOut={e => { e.currentTarget.style.color = 'var(--text)'; e.currentTarget.style.borderColor = 'transparent'; }}
            >
              <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>touch_app</span>
              {q}
            </button>
          ))}
        </div>

        {(loading || answer) && (
          <div style={{ backgroundColor: 'var(--bg)', padding: '12px', borderRadius: '6px' }}>
            <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '8px', fontFamily: "'DM Sans', sans-serif" }}>Quick answer</div>
            {loading ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <div className="shimmer-active" style={{ height: '14px', width: '90%', borderRadius: '2px' }} />
                <div className="shimmer-active" style={{ height: '14px', width: '70%', borderRadius: '2px' }} />
                <div className="shimmer-active" style={{ height: '14px', width: '80%', borderRadius: '2px' }} />
              </div>
            ) : (
              <div style={{ fontSize: '13px', color: 'var(--text)', lineHeight: '1.5', fontFamily: "'DM Sans', sans-serif" }}>
                {answer}
              </div>
            )}
          </div>
        )}
      </div>

      <form onSubmit={askCustomQuestion} style={{ padding: '12px 16px', borderTop: '1px solid var(--border)', display: 'flex', gap: '8px' }}>
        <input
          value={question}
          onChange={e => setQuestion(e.target.value)}
          placeholder="Ask anything about this..."
          style={{
            flex: 1,
            backgroundColor: 'var(--bg)',
            border: '1px solid var(--border)',
            borderRadius: '6px',
            padding: '8px 12px',
            color: 'var(--text)',
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '13px',
            outline: 'none'
          }}
          onFocus={e => e.target.style.borderColor = 'var(--accent)'}
          onBlur={e => e.target.style.borderColor = 'var(--border)'}
        />
        <button type="submit" style={{
          backgroundColor: 'var(--border)',
          border: 'none',
          borderRadius: '6px',
          width: '32px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--text)',
          cursor: 'pointer'
        }} onMouseOver={e => e.currentTarget.style.backgroundColor = 'var(--accent-dim)'} onMouseOut={e => e.currentTarget.style.backgroundColor = 'var(--border)'}>
          <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>send</span>
        </button>
      </form>
    </div>
  );
}
