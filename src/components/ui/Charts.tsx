"use client";

import { motion } from "framer-motion";
import { EASE_OUT } from "./MotionPrimitives";

export function AnimatedLineChart({
  data,
  unit = "$",
  height = 190,
}: {
  data: { month: string; value: number }[];
  unit?: string;
  height?: number;
}) {
  const w = 480;
  const h = height;
  const padX = 24;
  const padY = 20;
  const maxVal = Math.max(...data.map((d) => d.value), 1) * 1.12;
  const minVal = 0;

  const pts = data.map((d, i) => {
    const x = padX + (i / Math.max(data.length - 1, 1)) * (w - padX * 2);
    const y = h - padY - ((d.value - minVal) / (maxVal - minVal)) * (h - padY * 2);
    return { x, y, ...d };
  });

  const linePath = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
  const areaPath = `${linePath} L${pts[pts.length - 1].x.toFixed(1)} ${h - padY} L${pts[0].x.toFixed(1)} ${h - padY} Z`;

  return (
    <div className="w-full">
      <svg viewBox={`0 0 ${w} ${h}`} className="h-auto w-full overflow-visible" role="img" aria-label="Trend line chart">
        <defs>
          <linearGradient id="fmLineGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#7C3AED" />
            <stop offset="55%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#22D3EE" />
          </linearGradient>
          <linearGradient id="fmAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#22D3EE" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75, 1].map((t) => {
          const y = padY + (1 - t) * (h - padY * 2);
          return <line key={t} x1={padX} y1={y} x2={w - padX} y2={y} stroke="currentColor" strokeOpacity="0.08" strokeDasharray="4 4" />;
        })}
        <motion.path
          d={areaPath}
          fill="url(#fmAreaGrad)"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2 }}
        />
        <motion.path
          d={linePath}
          fill="none"
          stroke="url(#fmLineGrad)"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.25, ease: EASE_OUT }}
        />
        {pts.map((p, i) => (
          <g key={p.month}>
            <motion.circle
              cx={p.x}
              cy={p.y}
              r="5"
              fill="#0F1629"
              stroke="#22D3EE"
              strokeWidth="2.5"
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: 0.2 + i * 0.1 }}
            >
              <title>
                {p.month}: {unit}
                {p.value.toLocaleString()}
              </title>
            </motion.circle>
          </g>
        ))}
      </svg>
      <div className="mt-2 flex justify-between px-4 text-[11px] font-medium text-[var(--fm-muted)]">
        {data.map((d) => (
          <span key={d.month}>{d.month}</span>
        ))}
      </div>
    </div>
  );
}

export function AnimatedBarChart({
  data,
  height = 175,
}: {
  data: { label: string; value: number }[];
  height?: number;
}) {
  const maxVal = Math.max(...data.map((d) => d.value), 1);
  return (
    <div className="flex flex-col">
      <div className="flex items-end justify-between gap-2.5" style={{ height }}>
        {data.map((d, i) => {
          const pct = Math.max(8, Math.round((d.value / maxVal) * 100));
          return (
            <div key={d.label} className="group flex h-full flex-1 flex-col items-center justify-end gap-2">
              <span className="text-[10px] font-semibold tabular-nums text-[var(--fm-muted)] opacity-0 transition-opacity group-hover:opacity-100">
                {d.value}
              </span>
              <motion.div
                initial={{ height: 0 }}
                whileInView={{ height: `${pct}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.75, delay: i * 0.06, ease: EASE_OUT }}
                className="w-full max-w-[38px] rounded-t-lg bg-gradient-to-t from-violet-600 via-blue-500 to-cyan-400 shadow-[0_0_20px_rgba(59,130,246,0.28)] transition-opacity group-hover:opacity-90"
              />
            </div>
          );
        })}
      </div>
      <div className="mt-2.5 flex justify-between gap-2.5 text-[11px] font-medium text-[var(--fm-muted)]">
        {data.map((d) => (
          <span key={d.label} className="flex-1 text-center">
            {d.label}
          </span>
        ))}
      </div>
    </div>
  );
}

export function AnimatedDonutChart({
  data,
  size = 152,
}: {
  data: { label: string; value: number; color: string }[];
  size?: number;
}) {
  const total = data.reduce((sum, d) => sum + d.value, 0) || 1;
  const r = 54;
  const c = 2 * Math.PI * r;
  let offset = 0;

  return (
    <div className="flex flex-wrap items-center gap-6">
      <div className="relative" style={{ width: size, height: size }}>
        <svg viewBox="0 0 140 140" className="h-full w-full -rotate-90" role="img" aria-label="Category share donut chart">
          <circle cx="70" cy="70" r={r} fill="none" stroke="currentColor" strokeOpacity="0.08" strokeWidth="18" />
          {data.map((seg, i) => {
            const len = (seg.value / total) * c;
            const segOffset = offset;
            offset += len;
            return (
              <motion.circle
                key={seg.label}
                cx="70"
                cy="70"
                r={r}
                fill="none"
                stroke={seg.color}
                strokeWidth="18"
                strokeLinecap="round"
                strokeDasharray={`${len} ${c - len}`}
                strokeDashoffset={-segOffset}
                initial={{ opacity: 0, strokeDasharray: `0 ${c}` }}
                whileInView={{ opacity: 1, strokeDasharray: `${len} ${c - len}` }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: i * 0.12, ease: EASE_OUT }}
              />
            );
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-display text-xl font-bold text-[var(--fm-ink)]">100%</span>
          <span className="text-[10px] font-medium text-[var(--fm-muted)]">Volume</span>
        </div>
      </div>
      <div className="space-y-2.5">
        {data.map((seg) => (
          <div key={seg.label} className="flex items-center gap-2.5 text-sm">
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: seg.color }} />
            <span className="text-[var(--fm-ink-soft)]">{seg.label}</span>
            <span className="ml-auto font-semibold tabular-nums text-[var(--fm-ink)]">{seg.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
