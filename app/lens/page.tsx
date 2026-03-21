"use client";
import React, { useState } from 'react';
import Header from '@/components/Header';
import YamlInputPanel from '@/components/YamlInputPanel';
import AnalyzeButton from '@/components/AnalyzeButton';
import OutputPanel from '@/components/OutputPanel';
import SelectionPopover from '@/components/SelectionPopover';
import { ExplainResponse } from '@/lib/prompt';

const DEMO_YAML = `langcode: en
status: true
dependencies:
  module:
    - user
id: article
label: Article
description: 'Use articles for time-sensitive content like news, press releases or blog posts.'
help: ''
new_revision: false
preview_mode: 1
display_submitted: true`;

export default function LensPage() {
  const [yamlText, setYamlText] = useState(DEMO_YAML);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [outputData, setOutputData] = useState<ExplainResponse | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  const handleAnalyze = async () => {
    if (!yamlText.trim()) {
      setError("Please paste or upload a YAML file to analyze.");
      return;
    }
    setError(null);
    setLoading(true);

    try {
      const res = await fetch('/api/explain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ yamlContent: yamlText })
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to analyze YAML.");
      }

      setOutputData(data);
    } catch (e: any) {
      setError(e.message || "An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const top = e.currentTarget.scrollTop;
    setIsScrolled(top > 40);
  };

  return (
    <>
      <Header />
      <main style={{
        paddingTop: '56px',
        backgroundColor: 'var(--bg)',
        height: '100vh',
        display: 'flex',
        flexDirection: 'column'
      }}>
        <div style={{
          flex: 1,
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 45fr) minmax(0, 55fr)',
          gap: '24px',
          padding: '24px',
          overflow: 'hidden'
        }} className="desktop-layout">

          {/* LEFT COLUMN: Input & Action */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            height: '100%',
            overflow: 'hidden'
          }}>
            <div style={{ flex: 1, overflow: 'hidden' }}>
              <YamlInputPanel
                yamlText={yamlText}
                setYamlText={setYamlText}
                error={error}
                setError={setError}
              />
            </div>
            <div style={{ flexShrink: 0 }}>
              <AnalyzeButton
                onClick={handleAnalyze}
                loading={loading}
                isAttentionSeeking={!outputData && !loading}
              />
            </div>
          </div>

          {/* RIGHT COLUMN: Results */}
          <div
            onScroll={handleScroll}
            style={{
              height: '100%',
              overflowY: 'auto',
              backgroundColor: outputData ? 'transparent' : 'var(--surface)',
              border: outputData || loading ? 'none' : '1px dashed var(--border)',
              borderRadius: '12px',
              padding: outputData || loading ? '0' : '24px',
              scrollPaddingTop: '20px',
              position: 'relative'
            }} className="scrollbar-hide-styled">
            <OutputPanel data={outputData} loading={loading} isCollapsed={isScrolled} />
          </div>

        </div>

      </main>

      <SelectionPopover fullYaml={yamlText} />

      <style jsx global>{`
        .scrollbar-hide-styled::-webkit-scrollbar {
          width: 6px;
        }
        .scrollbar-hide-styled::-webkit-scrollbar-track {
          background: transparent;
        }
        .scrollbar-hide-styled::-webkit-scrollbar-thumb {
          background: var(--border);
          border-radius: 10px;
        }
        @media (max-width: 1024px) {
          main { height: auto !important; overflow: auto !important; }
          .desktop-layout {
            grid-template-columns: 1fr !important;
            grid-template-rows: auto auto;
            height: auto !important;
            overflow: visible !important;
            padding: 16px !important;
          }
          .scrollbar-hide-styled { overflow-y: visible !important; }
        }
      `}</style>
    </>
  );
}
