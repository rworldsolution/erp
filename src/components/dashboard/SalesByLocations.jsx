import React, { useState } from 'react';
import { LOCATION_SALES } from '../../data/dashboardData';

export default function SalesByLocations() {
  const [activeLoc, setActiveLoc] = useState(null);

  const handleExport = () => {
    const csv = [
      'Country,SalesPercentage',
      ...LOCATION_SALES.map((l) => `${l.name},${l.percent}%`),
    ].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'sales-by-locations.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  const progressLocations = LOCATION_SALES.filter((loc) => loc.showInBars !== false);

  return (
    <div className="vz-card h-100 mb-0">
      <div className="vz-card-header">
        <h5 className="vz-card-title">Sales by Locations</h5>
        <button type="button" className="btn-soft-secondary" onClick={handleExport}>
          Export Report
        </button>
      </div>

      <div className="vz-card-body d-flex flex-column justify-content-between">
        {/* World Map SVG */}
        <div className="position-relative mb-3" style={{ minHeight: 205 }}>
          <svg viewBox="0 0 640 250" className="w-100" style={{ height: 'auto', display: 'block' }}>
            {/* Simplified clean world continent silhouettes */}
            <g fill="#e6eaf4" stroke="#ffffff" strokeWidth="1.1">
              {/* North America */}
              <path d="M55,58 L112,42 L182,42 L226,64 L232,88 L204,104 L188,128 L166,136 L142,130 L125,146 L112,138 L104,116 L76,94 L50,76 Z" />
              {/* Greenland */}
              <path d="M242,24 L318,22 L334,46 L310,72 L268,70 L246,48 Z" />
              {/* South America */}
              <path d="M168,148 L206,154 L232,174 L220,214 L196,236 L178,222 L172,184 Z" />
              {/* Europe */}
              <path d="M342,58 L398,48 L422,68 L412,92 L374,98 L342,88 Z" />
              {/* Africa */}
              <path d="M338,108 L398,104 L430,132 L426,166 L398,208 L374,206 L364,168 L334,140 Z" />
              {/* Asia & Russia */}
              <path d="M412,50 L492,38 L576,48 L602,78 L578,108 L544,132 L512,148 L480,152 L456,136 L422,126 L412,96 Z" />
              {/* Southeast Islands */}
              <path d="M518,162 L548,164 L554,176 L524,174 Z" />
              {/* Australia */}
              <path d="M524,186 L576,184 L588,214 L562,226 L530,216 Z" />
            </g>

            {/* Location Markers */}
            {LOCATION_SALES.map((loc) => {
              const isActive = activeLoc === loc.id;
              return (
                <g
                  key={loc.id}
                  style={{ cursor: 'pointer' }}
                  onMouseEnter={() => setActiveLoc(loc.id)}
                  onMouseLeave={() => setActiveLoc(null)}
                >
                  <circle
                    cx={loc.mapX}
                    cy={loc.mapY}
                    r={isActive ? 11 : 8}
                    fill={loc.dotColor}
                    fillOpacity="0.22"
                    style={{ transition: 'r 0.15s ease' }}
                  />
                  <circle
                    cx={loc.mapX}
                    cy={loc.mapY}
                    r="4.2"
                    fill={loc.dotColor}
                    stroke="#ffffff"
                    strokeWidth="1.5"
                  />
                  <text
                    x={loc.mapX + 10}
                    y={loc.mapY + 3.5}
                    fontSize="11.5"
                    fontWeight={isActive ? '700' : '600'}
                    fill="var(--vz-heading-color)"
                  >
                    {loc.name}
                    {isActive ? ` (${loc.percent}%)` : ''}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Progress Bars */}
        <div className="d-flex flex-column gap-3">
          {progressLocations.map((loc) => (
            <div
              key={loc.id}
              onMouseEnter={() => setActiveLoc(loc.id)}
              onMouseLeave={() => setActiveLoc(null)}
              style={{ cursor: 'pointer' }}
            >
              <div className="d-flex justify-content-between align-items-center" style={{ fontSize: 12.5 }}>
                <span className="fw-medium">{loc.name}</span>
                <span className="fw-medium">{loc.percent}%</span>
              </div>
              <div className="vz-progress">
                <div
                  className="vz-progress-bar"
                  style={{ width: `${loc.percent}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
