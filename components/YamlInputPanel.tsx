"use client";
import React, { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { parseYamlContent } from '@/lib/parseYaml';

export default function YamlInputPanel({
  yamlText,
  setYamlText,
  error,
  setError
}: {
  yamlText: string,
  setYamlText: (t: string) => void,
  error: string | null,
  setError: (e: string | null) => void
}) {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [mode, setMode] = useState<'paste' | 'upload' | 'generate'>('paste');
  const [isDragging, setIsDragging] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [genDescription, setGenDescription] = useState('');
  const [genLoading, setGenLoading] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const lineCount = yamlText.split('\n').length || 1;
  const lines = Array.from({ length: lineCount }, (_, i) => i + 1);

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const lineNumRef = useRef<HTMLDivElement>(null);

  const handleScroll = () => {
    if (textareaRef.current && lineNumRef.current) {
      lineNumRef.current.scrollTop = textareaRef.current.scrollTop;
    }
  };

  const handleFileDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  const handleFile = (file: File) => {
    if (!file.name.endsWith('.yml') && !file.name.endsWith('.yaml')) {
      setError('Only .yml or .yaml files are accepted');
      return;
    }
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = (ev) => {
      const text = ev.target?.result as string;
      setYamlText(text);
      const testParse = parseYamlContent(text);
      if (testParse.error) {
        setError(testParse.error);
      } else {
        setError(null);
      }
    };
    reader.readAsText(file);
  };

  const handleGenerate = async () => {
    if (!genDescription.trim()) return;
    setGenLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ description: genDescription })
      });
      const data = await res.json();
      if (data.yaml) {
        setYamlText(data.yaml);
        setMode('paste');
      } else {
        setError(data.error || "Failed to generate YAML");
      }
    } catch (err: any) {
      setError("Error calling generator API");
    } finally {
      setGenLoading(false);
    }
  };

  const templates = [
    { title: "Article Entity", desc: "A standard Article content type with image and tags." },
    { title: "Recipe Type", desc: "Content type for Recipes with cooking time and difficulty." },
    { title: "Recent Views", desc: "A view showing 5 most recent published articles." },
    { title: "Image Style", desc: "A 400x400 cropped image style for thumbnails." }
  ];

  if (!mounted) return <div style={{ minHeight: '400px', backgroundColor: 'var(--surface)', borderRadius: '8px' }} />;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', height: '100%', minHeight: '400px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        {/* TAB SWITCHER BAR */}
        <div style={{
          display: 'flex', backgroundColor: 'var(--surface-2)', borderRadius: '999px', padding: '3px', position: 'relative', width: '280px', border: '1px solid var(--border)'
        }}>
          <div style={{
            position: 'absolute', top: '3px', bottom: '3px',
            left: mode === 'paste' ? '3px' : mode === 'upload' ? 'calc(33.33% + 1px)' : 'calc(66.66% - 1px)',
            width: 'calc(33.33% - 2px)', backgroundColor: 'var(--surface)', borderRadius: '999px',
            transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)', boxShadow: '0 2px 8px rgba(0,0,0,0.4)', zIndex: 1
          }} />
          <button onClick={() => setMode('paste')} style={{
            flex: 1, padding: '8px 0', border: 'none', background: 'none', color: mode === 'paste' ? 'var(--text)' : 'var(--text-hint)',
            fontFamily: "'JetBrains Mono', monospace", fontSize: '13px', fontWeight: 600, position: 'relative', zIndex: 2, cursor: 'pointer', outline: 'none'
          }}>Paste</button>
          <button onClick={() => setMode('upload')} style={{
            flex: 1, padding: '8px 0', border: 'none', background: 'none', color: mode === 'upload' ? 'var(--text)' : 'var(--text-hint)',
            fontFamily: "'JetBrains Mono', monospace", fontSize: '13px', fontWeight: 600, position: 'relative', zIndex: 2, cursor: 'pointer', outline: 'none'
          }}>Upload</button>
          <button onClick={() => setMode('generate')} style={{
            flex: 1, padding: '8px 0', border: 'none', background: 'none', color: mode === 'generate' ? 'var(--text)' : 'var(--text-hint)',
            fontFamily: "'JetBrains Mono', monospace", fontSize: '13px', fontWeight: 600, position: 'relative', zIndex: 2, cursor: 'pointer', outline: 'none'
          }}>Generate</button>
        </div>

        {/* HOME BUTTON (NEW LOCATION) */}
        <button
          onClick={() => router.push('/')}
          title="Back to Home"
          style={{
            marginLeft: 'auto',
            width: '38px', height: '38px', borderRadius: '50%', border: '1px solid var(--border)',
            backgroundColor: 'var(--surface-2)', display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', color: 'var(--text-hint)', transition: 'all 0.2s', position: 'relative'
          }}
          onMouseOver={e => { e.currentTarget.style.color = 'var(--accent)'; e.currentTarget.style.borderColor = 'var(--accent)'; }}
          onMouseOut={e => { e.currentTarget.style.color = 'var(--text-hint)'; e.currentTarget.style.borderColor = 'var(--border)'; }}
        >
          <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>home</span>
        </button>
      </div>

      {mode === 'paste' && (
        <div data-editor-area="true" style={{
          flex: 1, backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '8px', display: 'flex', overflow: 'hidden', position: 'relative'
        }}>
          <div ref={lineNumRef} className="scrollbar-hide" style={{
            padding: '16px 12px', backgroundColor: 'var(--surface-2)', color: 'var(--text-hint)', borderRight: '1px solid var(--border)', fontFamily: "'JetBrains Mono', monospace", fontSize: '14px', lineHeight: '1.5', textAlign: 'right', userSelect: 'none', overflowY: 'hidden'
          }}>
            {lines.map(n => <div key={n}>{n}</div>)}
          </div>
          <textarea
            ref={textareaRef}
            value={yamlText}
            onChange={(e) => { setYamlText(e.target.value); if (error) setError(null); }}
            onScroll={handleScroll}
            placeholder="Paste Drupal YAML here..."
            spellCheck={false}
            style={{
              flex: 1, padding: '16px', border: 'none', background: 'none', color: 'var(--text)', fontFamily: "'JetBrains Mono', monospace", fontSize: '14px', lineHeight: '1.5', resize: 'none', outline: 'none', caretColor: 'var(--accent)', overflowY: 'auto'
            }}
          />
        </div>
      )}

      {mode === 'upload' && (
        <div
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleFileDrop}
          style={{
            flex: 1, backgroundColor: isDragging ? 'var(--surface-2)' : 'var(--surface)', border: `2px dashed ${isDragging ? 'var(--accent)' : 'var(--border)'}`, borderRadius: '8px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '12px', transition: 'all 0.2s'
          }}
        >
          <input type="file" accept=".yml,.yaml" onChange={handleFileChange} style={{ display: 'none' }} id="file-upload" />
          {fileName ? (
            <div style={{ backgroundColor: 'var(--surface-2)', padding: '8px 16px', borderRadius: '999px', display: 'flex', alignItems: 'center', gap: '8px', border: '1px solid var(--border)' }}>
              <span className="material-symbols-outlined" style={{ color: 'var(--success)', fontSize: '18px' }}>check_circle</span>
              <span style={{ fontSize: '14px' }}>{fileName}</span>
            </div>
          ) : (
            <>
              <span className="material-symbols-outlined" style={{ fontSize: '48px', color: isDragging ? 'var(--accent)' : 'var(--text-hint)' }}>upload_file</span>
              <span style={{ color: 'var(--text-muted)' }}>Drop your .yml or .yaml file</span>
              <label htmlFor="file-upload" style={{ cursor: 'pointer', color: 'var(--accent)', fontSize: '14px', fontWeight: 600 }}>or browse files</label>
            </>
          )}
        </div>
      )}

      {mode === 'generate' && (
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '8px', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            <textarea
              value={genDescription}
              onChange={(e) => setGenDescription(e.target.value)}
              placeholder="Describe the Drupal configuration you need... (e.g. 'A content type for Blog Posts')"
              style={{
                width: '100%', height: '120px', padding: '16px', border: 'none', background: 'none', color: 'var(--text)', fontFamily: "'DM Sans', sans-serif", fontSize: '14px', lineHeight: '1.5', resize: 'none', outline: 'none', caretColor: 'var(--accent)'
              }}
            />
            <div style={{ padding: '8px 16px', borderTop: '1px solid var(--border)', backgroundColor: 'var(--surface-2)', display: 'flex', justifyContent: 'flex-end' }}>
              <button
                onClick={handleGenerate}
                disabled={genLoading || !genDescription.trim()}
                className="shimmer-button"
                style={{
                  backgroundColor: 'var(--accent)', color: 'var(--bg)', border: 'none', borderRadius: '6px', padding: '8px 16px', fontSize: '13px', fontWeight: 600, fontFamily: "'JetBrains Mono', monospace", cursor: genLoading ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', gap: '8px', transition: 'opacity 0.2s', opacity: genLoading ? 0.7 : 1
                }}
              >
                {genLoading ? <span className="material-symbols-outlined" style={{ animation: 'shimmer 1s infinite' }}>auto_fix_high</span> : <span className="material-symbols-outlined">magic_button</span>}
                {genLoading ? 'Generating...' : 'Generate YAML'}
              </button>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
            {templates.map((tpl, i) => (
              <button key={i} onClick={() => setGenDescription(tpl.desc)} style={{
                textAlign: 'left', backgroundColor: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: '8px', padding: '12px', cursor: 'pointer', transition: 'all 0.2s'
              }} onMouseOver={e => e.currentTarget.style.borderColor = 'var(--accent)'} onMouseOut={e => e.currentTarget.style.borderColor = 'var(--border)'}>
                <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--accent)', marginBottom: '4px' }}>{tpl.title}</div>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)', lineHeight: '1.4' }}>{tpl.desc}</div>
              </button>
            ))}
          </div>
        </div>
      )}

      {error && (
        <div style={{ backgroundColor: 'rgba(255, 77, 77, 0.1)', borderLeft: '4px solid var(--danger)', padding: '12px 16px', borderRadius: '4px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span className="material-symbols-outlined" style={{ color: 'var(--danger)' }}>error</span>
          <span style={{ color: 'var(--danger)', fontSize: '14px', fontFamily: "'DM Sans', sans-serif" }}>{error}</span>
        </div>
      )}
    </div>
  );
}
