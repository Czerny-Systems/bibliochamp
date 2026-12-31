/**
 * Purpose: reusable Bibliochamp UI primitives — neumorphic sapphire cards (pressed out), gold
 * buttons, badges, stats, progress, and simple SVG charts.
 * Why: one shared design system so every view looks like the same arena.
 * Built by Czerny Systems (https://www.czernysystems.com).
 */
// ===== Imports =====
import type { ButtonHTMLAttributes, ReactNode } from "react"; // React prop types.

// ===== Constants =====
const DONUT_RADIUS = 42; // SVG donut radius in viewBox units.
const DONUT_CIRCUMFERENCE = 2 * Math.PI * DONUT_RADIUS; // Donut stroke length.

// ===== Types / Interfaces =====
export interface ChartDatum { label: string; value: number }

// ===== Core Logic =====
/** Neumorphic raised panel that frames most content. */
export function GlassCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`glass-card ${className}`}>{children}</section>;
}
/** Majestic section heading with a gold rule. */
export function SectionTitle({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: ReactNode }) {
  return (
    <header className="section-title">
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2>{title}</h2>
      {children ? <div className="section-title-body">{children}</div> : null}
    </header>
  );
}
/** Primary gold / ghost button. */
export function GoldButton({ variant = "gold", className = "", ...props }:
  ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "gold" | "ghost" | "danger" }) {
  return <button type="button" className={`btn btn-${variant} ${className}`} {...props} />;
}
/** Small pill label (difficulty, demo marker, testament...). */
export function Badge({ children, tone = "gold" }: { children: ReactNode; tone?: "gold" | "sapphire" | "muted" | "dim" }) {
  return <span className={`badge badge-${tone}`}>{children}</span>;
}
/** Big number with a caption, for scoreboards and stats. */
export function Stat({ label, value, sub }: { label: string; value: ReactNode; sub?: string }) {
  return (
    <div className="stat">
      <span className="stat-value">{value}</span>
      <span className="stat-label">{label}</span>
      {sub ? <span className="stat-sub">{sub}</span> : null}
    </div>
  );
}
/** Horizontal progress bar with accessible value. */
export function ProgressBar({ percent, label }: { percent: number; label: string }) {
  const clamped = Math.min(100, Math.max(0, percent)); // Keep within the track.
  return (
    <div className="progress" role="progressbar" aria-label={label} aria-valuenow={Math.round(clamped)} aria-valuemin={0} aria-valuemax={100}>
      <div className="progress-fill" style={{ width: `${clamped}%` }} />
    </div>
  );
}
/** Attempt pips: filled = attempt available, hollow = spent. */
export function AttemptPips({ left, total = 3 }: { left: number; total?: number }) {
  return (
    <span className="pips" aria-label={`${left} of ${total} attempts left`}>
      {Array.from({ length: total }, (_, i) => (
        <span key={i} className={i < left ? "pip pip-live" : "pip pip-spent"} />
      ))}
    </span>
  );
}
/** Empty-state panel with an optional action. */
export function EmptyState({ title, body, action }: { title: string; body: string; action?: ReactNode }) {
  return (
    <GlassCard className="empty-state">
      <h3>{title}</h3><p>{body}</p>{action}
    </GlassCard>
  );
}
/** Simple SVG vertical bar chart. */
export function BarChart({ data, height = 140 }: { data: ChartDatum[]; height?: number }) {
  const max = Math.max(1, ...data.map((d) => d.value)); // Scale guard.
  const width = Math.max(280, data.length * 44); // Room per bar.
  const barWidth = width / Math.max(1, data.length);
  return (
    <svg className="chart" viewBox={`0 0 ${width} ${height + 28}`} role="img" aria-label="Bar chart">
      {data.map((d, i) => {
        const barHeight = (d.value / max) * height; // Scaled bar height.
        return (
          <g key={`${d.label}-${i}`}>
            <rect x={i * barWidth + 6} y={height - barHeight} width={barWidth - 12} height={barHeight} rx={5} className="chart-bar" />
            <text x={i * barWidth + barWidth / 2} y={height - barHeight - 6} textAnchor="middle" className="chart-value">{d.value}</text>
            <text x={i * barWidth + barWidth / 2} y={height + 18} textAnchor="middle" className="chart-label">{d.label}</text>
          </g>
        );
      })}
    </svg>
  );
}
/** Simple SVG donut for a single percentage (e.g. accuracy). */
export function DonutChart({ percent, label }: { percent: number; label: string }) {
  const clamped = Math.min(100, Math.max(0, percent));
  const dash = (clamped / 100) * DONUT_CIRCUMFERENCE; // Filled arc length.
  return (
    <figure className="donut">
      <svg viewBox="0 0 100 100" role="img" aria-label={`${label}: ${Math.round(clamped)} percent`}>
        <circle cx={50} cy={50} r={DONUT_RADIUS} className="donut-track" />
        <circle cx={50} cy={50} r={DONUT_RADIUS} className="donut-fill"
          strokeDasharray={`${dash} ${DONUT_CIRCUMFERENCE}`} transform="rotate(-90 50 50)" />
        <text x={50} y={55} textAnchor="middle" className="donut-text">{Math.round(clamped)}%</text>
      </svg>
      <figcaption>{label}</figcaption>
    </figure>
  );
}
/** Crown / laurel ornament used across the arena. */
export function CrownMark({ size = 44 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="crown-mark">
      <path d="M8 44 L14 20 L26 34 L32 14 L38 34 L50 20 L56 44 Z" fill="currentColor" />
      <rect x={10} y={47} width={44} height={6} rx={3} fill="currentColor" />
      <circle cx={14} cy={16} r={3.4} fill="currentColor" />
      <circle cx={32} cy={10} r={3.8} fill="currentColor" />
      <circle cx={50} cy={16} r={3.4} fill="currentColor" />
    </svg>
  );
}

/** Stroke icons for the mobile floating navbar (sapphire/gold via currentColor). */
export function NavIcon({ name, size = 24 }: { name: "arena" | "daily" | "play" | "study" | "profile"; size?: number }) {
  const paths: Record<string, ReactNode> = {
    arena: <path d="M4 18 L6.5 8 L11 13 L12 6 L13 13 L17.5 8 L20 18 Z M5 21 H19" />,
    daily: <><circle cx="12" cy="12" r="4" /><path d="M12 2.5 V5 M12 19 V21.5 M2.5 12 H5 M19 12 H21.5 M5 5 L6.8 6.8 M17.2 17.2 L19 19 M19 5 L17.2 6.8 M6.8 17.2 L5 19" /></>,
    play: <path d="M5 4 L19 12 L5 20 Z" />,
    study: <path d="M5 4 H11 V20 H5 Z M13 4 H19 V20 H13 Z M11 4 C11.7 3.2 12.3 3.2 13 4 M11 20 C11.7 19.2 12.3 19.2 13 20" />,
    profile: <><circle cx="12" cy="8" r="4" /><path d="M4.5 20.5 C6 16.5 9 14.8 12 14.8 C15 14.8 18 16.5 19.5 20.5" /></>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {paths[name]}
    </svg>
  );
}

// ===== Exports =====
// Components are exported inline above.
