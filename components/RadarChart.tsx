'use client';

import { motion } from 'framer-motion';

type Axis = {
  label: string;
  value: number;
};

export function RadarChart({
  axes,
  size = 240,
  color = '#2563eb',
}: {
  axes: Axis[];
  size?: number;
  color?: string;
}) {
  const center = size / 2;
  const radius = size / 2 - 28;
  const levels = [0.25, 0.5, 0.75, 1];
  const angleFor = (i: number) => -90 + (360 / axes.length) * i;
  const pointFor = (i: number, ratio: number) => {
    const angle = (angleFor(i) * Math.PI) / 180;
    return {
      x: center + radius * ratio * Math.cos(angle),
      y: center + radius * ratio * Math.sin(angle),
    };
  };

  const dataPoints = axes.map((axis, i) => pointFor(i, Math.max(0, Math.min(100, axis.value)) / 100));
  const dataPath = dataPoints.map((p) => `${p.x},${p.y}`).join(' ');

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {levels.map((level) => (
        <polygon
          key={level}
          points={axes.map((_, i) => {
            const p = pointFor(i, level);
            return `${p.x},${p.y}`;
          }).join(' ')}
          fill="none"
          stroke="#e2e8f0"
          strokeWidth={1}
        />
      ))}
      {axes.map((_, i) => {
        const p = pointFor(i, 1);
        return (
          <line key={i} x1={center} y1={center} x2={p.x} y2={p.y} stroke="#e2e8f0" strokeWidth={1} />
        );
      })}
      <motion.polygon
        initial={{ opacity: 0, scale: 0.85 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        points={dataPath}
        fill={color}
        fillOpacity={0.18}
        stroke={color}
        strokeWidth={2}
        style={{ transformOrigin: `${center}px ${center}px` }}
      />
      {dataPoints.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={3} fill={color} />
      ))}
      {axes.map((axis, i) => {
        const p = pointFor(i, 1.32);
        const angle = angleFor(i);
        const cos = Math.cos((angle * Math.PI) / 180);
        const textAnchor = cos > 0.3 ? 'start' : cos < -0.3 ? 'end' : 'middle';
        return (
          <text
            key={axis.label}
            x={p.x}
            y={p.y}
            textAnchor={textAnchor}
            dominantBaseline="middle"
            className="fill-slate-500"
            fontSize={11}
            fontWeight={700}
          >
            {axis.label} {axis.value}
          </text>
        );
      })}
    </svg>
  );
}
