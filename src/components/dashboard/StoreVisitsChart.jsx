import React, { useState } from 'react';
import { STORE_VISITS } from '../../data/dashboardData';

function polarToCartesian(cx, cy, r, angleDeg) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describeDonutArc(cx, cy, outerR, innerR, startAngle, endAngle) {
  const startOuter = polarToCartesian(cx, cy, outerR, endAngle);
  const endOuter = polarToCartesian(cx, cy, outerR, startAngle);
  const startInner = polarToCartesian(cx, cy, innerR, endAngle);
  const endInner = polarToCartesian(cx, cy, innerR, startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1';

  return [
    'M', startOuter.x, startOuter.y,
    'A', outerR, outerR, 0, largeArcFlag, 0, endOuter.x, endOuter.y,
    'L', endInner.x, endInner.y,
    'A', innerR, innerR, 0, largeArcFlag, 1, startInner.x, startInner.y,
    'Z',
  ].join(' ');
}

export default function StoreVisitsChart() {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [period, setPeriod] = useState('Report');

  const cx = 130;
  const cy = 130;
  const outerR = 104;
  const innerR = 62;

  const slices = STORE_VISITS.reduce((acc, item, index) => {
    const startAngle = index === 0 ? 0 : acc[index - 1].endAngle;
    const sweep = (item.percent / 100) * 360;
    const endAngle = startAngle + sweep;
    const midAngle = startAngle + sweep / 2;
    const labelPos = polarToCartesian(cx, cy, (outerR + innerR) / 2, midAngle);
    acc.push({ ...item, startAngle, endAngle, labelPos });
    return acc;
  }, []);

  return (
    <div className="vz-card h-100 mb-0">
      <div className="vz-card-header">
        <h5 className="vz-card-title">Store Visits by Source</h5>
        <select
          className="border-0 bg-transparent"
          style={{ color: 'var(--vz-muted-color)', fontSize: 12, outline: 'none', cursor: 'pointer' }}
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
          aria-label="Store visits report period"
        >
          <option value="Report">Report</option>
          <option value="This Week">This Week</option>
          <option value="This Month">This Month</option>
        </select>
      </div>

      <div className="vz-card-body d-flex flex-column align-items-center justify-content-between">
        <svg viewBox="0 0 260 260" style={{ width: '100%', maxWidth: 235, height: 'auto' }}>
          {slices.map((slice, idx) => {
            const isHovered = hoveredIdx === idx;
            return (
              <g
                key={slice.label}
                style={{
                  cursor: 'pointer',
                  transform: isHovered ? 'scale(1.03)' : 'scale(1)',
                  transformOrigin: `${cx}px ${cy}px`,
                  transition: 'transform 0.18s ease',
                }}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
              >
                <path
                  d={describeDonutArc(cx, cy, outerR, innerR, slice.startAngle, slice.endAngle)}
                  fill={slice.color}
                  stroke="#ffffff"
                  strokeWidth="1.5"
                />
                <text
                  x={slice.labelPos.x}
                  y={slice.labelPos.y + 3.5}
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="600"
                  fill="#ffffff"
                  style={{ pointerEvents: 'none' }}
                >
                  {slice.percent.toFixed(1)}%
                </text>
              </g>
            );
          })}

          {hoveredIdx !== null && (
            <g>
              <text x={cx} y={cy - 4} textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--vz-heading-color)">
                {slices[hoveredIdx].label}
              </text>
              <text x={cx} y={cy + 14} textAnchor="middle" fontSize="14" fontWeight="700" fill={slices[hoveredIdx].color}>
                {slices[hoveredIdx].percent.toFixed(1)}%
              </text>
            </g>
          )}
        </svg>

        <div className="d-flex flex-wrap align-items-center justify-content-center gap-3 pt-2">
          {STORE_VISITS.map((item, idx) => (
            <div
              key={item.label}
              className="d-inline-flex align-items-center gap-1"
              style={{
                fontSize: 12,
                color: 'var(--vz-body-color)',
                cursor: 'pointer',
                fontWeight: hoveredIdx === idx ? 600 : 400,
              }}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
            >
              <span
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: '50%',
                  backgroundColor: item.color,
                  display: 'inline-block',
                }}
              />
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
