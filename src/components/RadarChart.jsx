import React from 'react';
import { PILLARS } from '../data/curriculum';

export default function RadarChart({ ratings, size = 280 }) {
  const center = size / 2;
  const maxRadius = size * 0.34;
  const levels = [1, 2, 3, 4, 5];
  const angleStep = (Math.PI * 2) / PILLARS.length;

  const getPoint = (index, value) => {
    const angle = index * angleStep - Math.PI / 2;
    const r = (value / 5) * maxRadius;
    return {
      x: center + r * Math.cos(angle),
      y: center + r * Math.sin(angle),
    };
  };

  const dataPoints = PILLARS.map((pillar, i) => {
    const val = ratings[pillar.id] || 0;
    return getPoint(i, val);
  });

  const polygonPoints = dataPoints.map((p) => `${p.x},${p.y}`).join(' ');

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className="mx-auto overflow-visible"
      role="img"
      aria-label="7 F's Radar Chart"
    >
      {/* Concentric web rings */}
      {levels.map((lvl) => {
        const ringPoints = PILLARS.map((_, i) => getPoint(i, lvl))
          .map((p) => `${p.x},${p.y}`)
          .join(' ');
        return (
          <polygon
            key={lvl}
            points={ringPoints}
            fill={lvl % 2 === 0 ? '#FBF7EC' : 'none'}
            stroke="#DFCFA6"
            strokeWidth="1"
          />
        );
      })}

      {/* Axis spokes */}
      {PILLARS.map((pillar, i) => {
        const outer = getPoint(i, 5);
        const labelPos = getPoint(i, 6.2);
        return (
          <g key={pillar.id}>
            <line
              x1={center}
              y1={center}
              x2={outer.x}
              y2={outer.y}
              stroke="#DFCFA6"
              strokeWidth="1"
            />
            <text
              x={labelPos.x}
              y={labelPos.y}
              textAnchor="middle"
              dominantBaseline="middle"
              className="fill-[#3E1A5E] text-[11px] font-bold"
            >
              {pillar.shortName}
            </text>
          </g>
        );
      })}

      {/* Filled user profile */}
      <polygon
        points={polygonPoints}
        fill="rgba(62, 26, 94, 0.22)"
        stroke="#3E1A5E"
        strokeWidth="2.5"
      />

      {/* Vertex dots */}
      {dataPoints.map((p, idx) => (
        <circle
          key={PILLARS[idx].id}
          cx={p.x}
          cy={p.y}
          r="4.5"
          fill="#B8961E"
          stroke="#FFFFFF"
          strokeWidth="1.5"
        />
      ))}
    </svg>
  );
}
