'use client';

import { motion } from 'framer-motion';

type Series = {
  label: string;
  color: string;
  values: number[];
};

export function TrendChart({
  series,
  labels,
  height = 220,
}: {
  series: Series[];
  labels: string[];
  height?: number;
}) {
  const width = 640;
  const padX = 28;
  const padY = 20;
  const innerW = width - padX * 2;
  const innerH = height - padY * 2;

  const xFor = (i: number) => padX + (innerW * i) / (labels.length - 1);
  const yFor = (v: number) => padY + innerH - (innerH * v) / 100;

  return (
    <div>
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full" preserveAspectRatio="xMidYMid meet">
        {[0, 25, 50, 75, 100].map((tick) => (
          <line
            key={tick}
            x1={padX}
            x2={width - padX}
            y1={yFor(tick)}
            y2={yFor(tick)}
            stroke="#e2e8f0"
            strokeWidth={1}
          />
        ))}

        {series.map((s) => {
          const d = s.values.map((v, i) => `${i === 0 ? 'M' : 'L'} ${xFor(i)} ${yFor(v)}`).join(' ');
          return (
            <motion.path
              key={s.label}
              d={d}
              fill="none"
              stroke={s.color}
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: 'easeOut' }}
            />
          );
        })}

        {series.map((s) =>
          s.values.map((v, i) => (
            <motion.circle
              key={`${s.label}-${i}`}
              cx={xFor(i)}
              cy={yFor(v)}
              r={i === s.values.length - 1 ? 4 : 2.5}
              fill="white"
              stroke={s.color}
              strokeWidth={2}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.6 + i * 0.08 }}
            />
          )),
        )}

        {labels.map((label, i) => (
          <text
            key={label}
            x={xFor(i)}
            y={height - 2}
            textAnchor="middle"
            fontSize={10}
            fill="#94a3b8"
          >
            {label}
          </text>
        ))}
      </svg>

      <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5">
        {series.map((s) => (
          <span key={s.label} className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: s.color }} />
            {s.label}
          </span>
        ))}
      </div>
    </div>
  );
}
