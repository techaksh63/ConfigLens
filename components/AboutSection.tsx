"use client";
import { useEffect, useRef, useState } from "react";

const stats = [
  { value: "8", unit: "wks", label: "drupal to this" },
  { value: "0", unit: "PRs", label: "contribution history" },
  { value: "1", unit: "tool", label: "that changes that" },
];

const timeline = [
  { key: "W1-2", text: "Learned Drupal's config system end-to-end. Cold." },
  { key: "W3-4", text: "Dug into ConfigFactory. How YAML becomes live PHP objects." },
  { key: "W5-6", text: "Traced every hook contributed modules use to register config." },
  { key: "W7-8", text: "Shipped this. Proof over promises." },
];

export default function AboutSection() {
  const [visible, setVisible] = useState(false);
  const [activeIdx, setActiveIdx] = useState(-1);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    timeline.forEach((_, i) => {
      setTimeout(() => setActiveIdx(i), 400 + i * 220);
    });
  }, [visible]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500&display=swap');

        .about-root {
          position: relative;
          max-width: 860px;
          margin: 80px auto;
          padding: 0 24px;
          font-family: 'DM Sans', sans-serif;
        }
        .about-root::before {
          content: '';
          display: block;
          width: 100%;
          height: 1px;
          background: linear-gradient(90deg, transparent, var(--accent, #00E5FF) 40%, transparent);
          margin-bottom: 56px;
          opacity: 0.3;
        }

        .about-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 32px;
          margin-bottom: 48px;
          flex-wrap: wrap;
        }

        .about-eyebrow {
          font-family: 'DM Mono', monospace;
          font-size: 11px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--accent, #00E5FF);
          margin-bottom: 10px;
          opacity: 0;
          transform: translateY(8px);
          transition: opacity 0.5s ease, transform 0.5s ease;
        }
        .about-eyebrow.show { opacity: 1; transform: none; }

        .about-name {
          font-family: 'Syne', sans-serif;
          font-size: clamp(32px, 5vw, 52px);
          font-weight: 800;
          line-height: 1.05;
          color: var(--text, #E8EDF5);
          margin: 0 0 8px;
          opacity: 0;
          transform: translateY(16px);
          transition: opacity 0.6s ease 0.1s, transform 0.6s ease 0.1s;
        }
        .about-name.show { opacity: 1; transform: none; }
        .about-name .hl { position: relative; display: inline-block; color: var(--accent, #00E5FF); }
        .about-name .hl::after {
          content: '';
          position: absolute;
          left: 0; bottom: -3px;
          height: 2px; width: 0;
          background: var(--accent, #00E5FF);
          transition: width 0.8s cubic-bezier(0.4,0,0.2,1) 0.7s;
        }
        .about-name.show .hl::after { width: 100%; }

        .about-pill {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          background: rgba(124,58,237,0.12);
          border: 1px solid rgba(124,58,237,0.35);
          color: #b79dff;
          font-family: 'DM Mono', monospace;
          font-size: 11px;
          letter-spacing: 0.07em;
          padding: 5px 13px;
          border-radius: 999px;
          margin-top: 14px;
          opacity: 0;
          transition: opacity 0.5s ease 0.35s;
        }
        .about-pill.show { opacity: 1; }
        .pulse-dot {
          width: 6px; height: 6px;
          border-radius: 50%;
          background: #7C3AED;
          animation: pdot 2.2s ease-in-out infinite;
        }
        @keyframes pdot {
          0%,100% { opacity:1; transform:scale(1); }
          50% { opacity:0.4; transform:scale(0.65); }
        }

        .about-stats {
          display: flex;
          flex-direction: column;
          gap: 10px;
          align-items: flex-end;
          opacity: 0;
          transform: translateX(16px);
          transition: opacity 0.6s ease 0.2s, transform 0.6s ease 0.2s;
        }
        .about-stats.show { opacity: 1; transform: none; }

        .stat-chip {
          display: flex;
          align-items: baseline;
          gap: 6px;
          background: var(--surface-2, #161B24);
          border: 1px solid var(--border, #1E2535);
          border-radius: 8px;
          padding: 8px 14px;
          transition: border-color 0.2s, transform 0.2s;
          cursor: default;
        }
        .stat-chip:hover {
          border-color: var(--accent, #00E5FF);
          transform: translateX(-4px);
        }
        .stat-v {
          font-family: 'Syne', sans-serif;
          font-size: 22px; font-weight: 800;
          color: var(--accent, #00E5FF);
          line-height: 1;
        }
        .stat-u {
          font-family: 'DM Mono', monospace;
          font-size: 11px;
          color: var(--text-muted, #6B7A99);
        }
        .stat-l {
          font-size: 11px;
          color: var(--text-muted, #6B7A99);
          margin-left: 2px;
        }

        .about-tl {
          position: relative;
          padding-left: 28px;
          margin-bottom: 40px;
        }
        .about-tl::before {
          content: '';
          position: absolute;
          left: 7px; top: 6px; bottom: 6px;
          width: 1px;
          background: linear-gradient(to bottom, var(--accent, #00E5FF), transparent);
          opacity: 0.2;
        }

        .tl-row {
          position: relative;
          display: flex;
          gap: 16px;
          align-items: flex-start;
          margin-bottom: 20px;
          opacity: 0;
          transform: translateX(-12px);
          transition: opacity 0.4s ease, transform 0.4s ease;
        }
        .tl-row.show { opacity: 1; transform: none; }
        .tl-row::before {
          content: '';
          position: absolute;
          left: -25px; top: 7px;
          width: 8px; height: 8px;
          border-radius: 50%;
          background: var(--surface-2, #161B24);
          border: 1.5px solid var(--border, #1E2535);
          transition: border-color 0.3s, background 0.3s, box-shadow 0.3s;
        }
        .tl-row.show::before {
          border-color: var(--accent, #00E5FF);
          background: rgba(0,229,255,0.15);
          box-shadow: 0 0 8px rgba(0,229,255,0.35);
        }
        .tl-key {
          font-family: 'DM Mono', monospace;
          font-size: 11px;
          color: var(--accent, #00E5FF);
          min-width: 40px;
          padding-top: 2px;
          letter-spacing: 0.05em;
        }
        .tl-text {
          font-size: 14px;
          color: var(--text-muted, #6B7A99);
          line-height: 1.55;
          transition: color 0.4s ease;
        }
        .tl-row.show .tl-text { color: var(--text, #E8EDF5); }

        .about-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 20px;
          opacity: 0;
          transform: translateY(10px);
          transition: opacity 0.6s ease 0.9s, transform 0.6s ease 0.9s;
        }
        .about-bottom.show { opacity: 1; transform: none; }

        .about-tagline {
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          color: var(--text-muted, #6B7A99);
          line-height: 1.65;
          max-width: 400px;
        }
        .about-tagline strong {
          color: var(--text, #E8EDF5);
          font-weight: 500;
          display: block;
          margin-bottom: 4px;
        }

        .zero-prs {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: rgba(255,179,0,0.07);
          border: 1px solid rgba(255,179,0,0.22);
          color: var(--warn, #FFB300);
          font-family: 'DM Mono', monospace;
          font-size: 11px;
          padding: 4px 10px;
          border-radius: 6px;
          letter-spacing: 0.06em;
          margin-bottom: 14px;
        }
        .zero-prs .material-symbols-outlined { font-size: 13px; }

        .about-links { display: flex; gap: 10px; }
        .about-link {
          display: flex;
          align-items: center;
          gap: 7px;
          padding: 8px 16px;
          border-radius: 8px;
          border: 1px solid var(--border, #1E2535);
          background: transparent;
          color: var(--text-muted, #6B7A99);
          font-family: 'DM Mono', monospace;
          font-size: 12px;
          text-decoration: none;
          transition: border-color 0.2s, color 0.2s, background 0.2s, transform 0.2s;
        }
        .about-link:hover {
          border-color: var(--accent, #00E5FF);
          color: var(--accent, #00E5FF);
          background: rgba(0,229,255,0.05);
          transform: translateY(-2px);
        }
        .about-link .material-symbols-outlined { font-size: 15px; }
      `}</style>

      <div className="about-root" ref={ref}>

        <div className="about-header">
          <div>
            <div className={`about-eyebrow ${visible ? "show" : ""}`}>builder</div>
            <h2 className={`about-name ${visible ? "show" : ""}`}>
              <span className="hl">Aksh</span> Darji
            </h2>
            <div className={`about-pill ${visible ? "show" : ""}`}>
              <span className="pulse-dot" />
              config system · figured it out!
            </div>
          </div>

          <div className={`about-stats ${visible ? "show" : ""}`}>
            {stats.map((s) => (
              <div className="stat-chip" key={s.label}>
                <span className="stat-v">{s.value}</span>
                <span className="stat-u">{s.unit}</span>
                <span className="stat-l">— {s.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="about-tl">
          {timeline.map((item, i) => (
            <div className={`tl-row ${activeIdx >= i ? "show" : ""}`} key={item.key}>
              <span className="tl-key">{item.key}</span>
              <span className="tl-text">{item.text}</span>
            </div>
          ))}
        </div>

        <div className={`about-bottom ${visible ? "show" : ""}`}>
          <div className="about-tagline">
            <span className="zero-prs">
              <span className="material-symbols-outlined">info</span>
              Zero PRs. Not zero knowledge.
            </span>
            <strong>Drupal was foreign to me 8 weeks ago.</strong>
            I did not wait to contribute. I built something instead.
          </div>

          <div className="about-links">
            <a href="https://github.com/AKSH2002" target="_blank" rel="noopener noreferrer" className="about-link">
              <span className="material-symbols-outlined">code</span>
              github
            </a>
            <a href="https://aksh2002.github.io/" target="_blank" rel="noopener noreferrer" className="about-link">
              <span className="material-symbols-outlined">open_in_new</span>
              portfolio
            </a>
          </div>
        </div>

      </div>
    </>
  );
}