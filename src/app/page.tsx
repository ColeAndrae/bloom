"use client";

import { useState, useEffect } from "react";
import { JetBrains_Mono } from "next/font/google";

const jet = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-jet",
});

// ── Data ────────────────────────────────────────────────────────────────

const DOMAINS = [
  { id: "science", label: "Science", xp: 1420, maxXp: 2000, level: 7, idx: "01" },
  { id: "art", label: "Art & Design", xp: 890, maxXp: 1500, level: 5, idx: "02" },
  { id: "tech", label: "Technology", xp: 2150, maxXp: 3000, level: 9, idx: "03" },
  { id: "philosophy", label: "Philosophy", xp: 560, maxXp: 1000, level: 4, idx: "04" },
];

const LOG = [
  { domain: "03", text: "Rust ownership model — memory safety without GC", pts: 28, ts: "16:42" },
  { domain: "02", text: "Dieter Rams — Less but better, design principles", pts: 22, ts: "15:18" },
  { domain: "01", text: "Quantum entanglement — non-local correlations", pts: 15, ts: "14:03" },
  { domain: "04", text: "Stoicism — Seneca, Letters from a Stoic ep. 47", pts: 18, ts: "12:30" },
  { domain: "01", text: "MIT OCW — Molecular biology, gene expression", pts: 32, ts: "11:15" },
  { domain: "03", text: "LLM agents — tool use, chain-of-thought prompting", pts: 12, ts: "09:44" },
];

const STATS = [
  { label: "Sessions", value: "147" },
  { label: "Streak", value: "23d" },
  { label: "Sources", value: "312" },
  { label: "Domains", value: "4" },
];

// ── Primitives ──────────────────────────────────────────────────────────

function MinimalBar({ pct, delay = 0 }: { pct: number; delay?: number }) {
  const [w, setW] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setW(pct), 60 + delay);
    return () => clearTimeout(t);
  }, [pct, delay]);

  return (
    <div style={{ width: "100%", height: 2, background: "#1a1a1a" }}>
      <div
        style={{
          height: "100%",
          width: `${w}%`,
          background: "#525252",
          transition: "width 1.2s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      />
    </div>
  );
}

function CountUp({ value, duration = 1100 }: { value: number; duration?: number }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    const t0 = performance.now();
    function tick(now: number) {
      const p = Math.min((now - t0) / duration, 1);
      setN(Math.round(p * p * value));
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }, [value, duration]);
  return <>{n.toLocaleString()}</>;
}

// ── Extracted component so hooks are valid ──────────────────────────────

function LogItem({
  item,
  mounted,
  index,
}: {
  item: (typeof LOG)[0];
  mounted: boolean;
  index: number;
}) {
  const [h, setH] = useState(false);

  return (
    <div
      onMouseEnter={() => setH(true)}
      onMouseLeave={() => setH(false)}
      style={{
        display: "grid",
        gridTemplateColumns: "32px 1fr auto auto",
        gap: "0 16px",
        alignItems: "baseline",
        padding: "12px 0",
        opacity: mounted ? 1 : 0,
        transition: `opacity 0.5s ease ${0.4 + index * 0.06}s`,
      }}
    >
      <span style={{ fontSize: 11, color: "#2a2a2a" }}>{item.domain}</span>
      <span
        style={{
          fontSize: 13,
          color: h ? "#b3b3b3" : "#555",
          transition: "color 0.2s",
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
          letterSpacing: "-0.01em",
        }}
      >
        {item.text}
      </span>
      <span
        style={{
          fontSize: 12,
          color: h ? "#999" : "#3a3a3a",
          fontWeight: 500,
          transition: "color 0.2s",
          marginLeft: 16,
        }}
      >
        +{item.pts}
      </span>
      <span style={{ fontSize: 11, color: "#252525", marginLeft: 12 }}>{item.ts}</span>
    </div>
  );
}

// ── Main Dashboard ──────────────────────────────────────────────────────

export default function BloomDashboard() {
  const [m, setM] = useState(false);
  const [hoveredDomain, setHoveredDomain] = useState<string | null>(null);
  useEffect(() => setM(true), []);

  const totalXp = DOMAINS.reduce((s, d) => s + d.xp, 0);
  const totalMax = DOMAINS.reduce((s, d) => s + d.maxXp, 0);

  return (
    <div
      className={jet.variable}
      style={{
        minHeight: "100vh",
        background: "#0c0c0c",
        color: "#e5e5e5",
        fontFamily: "var(--font-jet), 'SF Mono', monospace",
        padding: "56px 32px",
      }}
    >
      <div
        style={{
          maxWidth: 800,
          margin: "0 auto",
          opacity: m ? 1 : 0,
          transition: "opacity 0.8s ease",
        }}
      >
        {/* ── Header ── */}
        <div style={{ marginBottom: 80 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <h1
              style={{
                fontSize: 11,
                fontWeight: 400,
                color: "#525252",
                margin: 0,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
              }}
            >
              Bloom
            </h1>
            <span style={{ fontSize: 11, color: "#333", letterSpacing: "0.04em" }}>v0.1.0</span>
          </div>

          <div style={{ marginTop: 32 }}>
            <h2
              style={{
                fontSize: 40,
                fontWeight: 300,
                color: "#e5e5e5",
                margin: 0,
                letterSpacing: "-0.03em",
                lineHeight: 1.1,
              }}
            >
              Cole Andrae
            </h2>
            <p
              style={{
                fontSize: 13,
                color: "#404040",
                margin: "10px 0 0",
                letterSpacing: "0.02em",
                fontWeight: 400,
              }}
            >
              Knowledge cartographer — Session 147 — 23 day streak
            </p>
          </div>
        </div>

        {/* ── Aggregate stat ── */}
        <div style={{ marginBottom: 64 }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 6 }}>
            <span
              style={{
                fontSize: 72,
                fontWeight: 700,
                color: "#e5e5e5",
                letterSpacing: "-0.04em",
                lineHeight: 1,
              }}
            >
              <CountUp value={totalXp} />
            </span>
            <span style={{ fontSize: 14, color: "#404040", fontWeight: 400 }}>
              / {totalMax.toLocaleString()} xp
            </span>
          </div>
          <div style={{ maxWidth: 400 }}>
            <MinimalBar pct={Math.round((totalXp / totalMax) * 100)} />
          </div>
        </div>

        {/* ── Domains ── */}
        <div style={{ marginBottom: 72 }}>
          {/* Column headers */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "32px 1fr 80px 60px 100px",
              gap: "0 16px",
              alignItems: "center",
              paddingBottom: 12,
              marginBottom: 4,
            }}
          >
            {["#", "DOMAIN", "XP", "LVL", "PROGRESS"].map((h, i) => (
              <span
                key={h}
                style={{
                  fontSize: 10,
                  color: "#333",
                  letterSpacing: "0.08em",
                  textAlign: i >= 2 ? "right" : "left",
                }}
              >
                {h}
              </span>
            ))}
          </div>

          {/* Rows */}
          {DOMAINS.map((d, i) => {
            const pct = Math.round((d.xp / d.maxXp) * 100);
            const isHovered = hoveredDomain === d.id;
            return (
              <div
                key={d.id}
                onMouseEnter={() => setHoveredDomain(d.id)}
                onMouseLeave={() => setHoveredDomain(null)}
                style={{
                  display: "grid",
                  gridTemplateColumns: "32px 1fr 80px 60px 100px",
                  gap: "0 16px",
                  alignItems: "center",
                  padding: "18px 16px",
                  margin: "0 -16px",
                  background: isHovered ? "#111111" : "transparent",
                  cursor: "default",
                  opacity: m ? 1 : 0,
                  transform: m ? "none" : "translateX(-8px)",
                  transitionProperty: "background, opacity, transform",
                  transitionDuration: "0.2s, 0.5s, 0.5s",
                  transitionDelay: `0s, ${0.2 + i * 0.08}s, ${0.2 + i * 0.08}s`,
                  transitionTimingFunction: "ease, ease, cubic-bezier(0.16, 1, 0.3, 1)",
                }}
              >
                <span style={{ fontSize: 12, color: "#333" }}>{d.idx}</span>
                <span
                  style={{
                    fontSize: 15,
                    color: isHovered ? "#e5e5e5" : "#999",
                    fontWeight: isHovered ? 500 : 400,
                    transition: "all 0.2s",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {d.label}
                </span>
                <span
                  style={{
                    fontSize: 13,
                    color: isHovered ? "#d4d4d4" : "#555",
                    textAlign: "right",
                    fontWeight: 500,
                    transition: "color 0.2s",
                  }}
                >
                  {d.xp.toLocaleString()}
                </span>
                <span
                  style={{
                    fontSize: 13,
                    color: isHovered ? "#d4d4d4" : "#444",
                    textAlign: "right",
                    fontWeight: 700,
                    transition: "color 0.2s",
                  }}
                >
                  {d.level}
                </span>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 8 }}>
                  <div style={{ width: 60, height: 2, background: "#1a1a1a" }}>
                    <div
                      style={{
                        height: "100%",
                        width: `${pct}%`,
                        background: isHovered ? "#737373" : "#404040",
                        transition: "background 0.2s",
                      }}
                    />
                  </div>
                  <span style={{ fontSize: 11, color: "#444", minWidth: 28, textAlign: "right" }}>{pct}%</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* ── Activity log ── */}
        <div style={{ marginBottom: 72 }}>
          <span
            style={{
              fontSize: 10,
              color: "#333",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              display: "block",
              marginBottom: 20,
            }}
          >
            Recent activity
          </span>
          {LOG.map((l, i) => (
            <LogItem key={i} item={l} mounted={m} index={i} />
          ))}
        </div>

        {/* ── Stat blocks ── */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 0 }}>
          {STATS.map((s, i) => (
            <div
              key={s.label}
              style={{
                padding: "28px 0",
                background: i % 2 === 0 ? "#0f0f0f" : "transparent",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontSize: 28,
                  fontWeight: 700,
                  color: "#737373",
                  letterSpacing: "-0.03em",
                  lineHeight: 1,
                  marginBottom: 6,
                }}
              >
                {s.value}
              </div>
              <div style={{ fontSize: 10, color: "#333", letterSpacing: "0.1em", textTransform: "uppercase" }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {/* ── Footer ── */}
        <div style={{ marginTop: 80, paddingTop: 20, display: "flex", justifyContent: "space-between" }}>
          <span style={{ fontSize: 10, color: "#1a1a1a", letterSpacing: "0.06em" }}>
            bloom — passive knowledge tracking
          </span>
          <span style={{ fontSize: 10, color: "#1a1a1a", letterSpacing: "0.06em" }}>2026</span>
        </div>
      </div>
    </div>
  );
}
