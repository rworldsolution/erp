import React, { useState } from 'react';
import { REVENUE_TIMEFRAMES } from '../../data/dashboardData';

const Y_TICKS = [120, 100, 80, 60, 40, 20, 0];

export default function RevenueChart() {
  const [timeframe, setTimeframe] = useState('ALL');
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [visibleSeries, setVisibleSeries] = useState({
    orders: true,
    earnings: true,
    refunds: true,
  });

  const activeData = REVENUE_TIMEFRAMES[timeframe];
  const { months, earnings, orders, refunds, summary } = activeData;

  const svgWidth = 680;
  const svgHeight = 290;
  const padLeft = 46;
  const padRight = 18;
  const padTop = 16;
  const padBottom = 34;
  const plotW = svgWidth - padLeft - padRight;
  const plotH = svgHeight - padTop - padBottom;

  const maxY = 120;
  const stepX = plotW / months.length;

  const getX = (i) => padLeft + stepX * i + stepX / 2;
  const getY = (val) => padTop + plotH - (val / maxY) * plotH;

  const ordersPath = orders
    .map((v, i) => `${i === 0 ? 'M' : 'L'} ${getX(i).toFixed(1)} ${getY(v).toFixed(1)}`)
    .join(' ');

  const ordersAreaPath = `${ordersPath} L ${getX(months.length - 1).toFixed(1)} ${(padTop + plotH).toFixed(1)} L ${getX(0).toFixed(1)} ${(padTop + plotH).toFixed(1)} Z`;

  const refundsPath = refunds
    .map((v, i) => `${i === 0 ? 'M' : 'L'} ${getX(i).toFixed(1)} ${getY(v).toFixed(1)}`)
    .join(' ');

  const toggleSeries = (key) => {
    setVisibleSeries((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="vz-card h-100 mb-0">
      <div className="vz-card-header">
        <h5 className="vz-card-title">Revenue</h5>
        <div className="timeframe-tabs">
          {Object.keys(REVENUE_TIMEFRAMES).map((tf) => (
            <button
              key={tf}
              type="button"
              className={`timeframe-btn ${timeframe === tf ? 'active' : ''}`}
              onClick={() => setTimeframe(tf)}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>

      <div className="revenue-stat-strip">
        <div className="revenue-stat-cell">
          <h5 className="revenue-stat-num">{summary.orders}</h5>
          <p className="revenue-stat-label">Orders</p>
        </div>
        <div className="revenue-stat-cell">
          <h5 className="revenue-stat-num">{summary.earnings}</h5>
          <p className="revenue-stat-label">Earnings</p>
        </div>
        <div className="revenue-stat-cell">
          <h5 className="revenue-stat-num">{summary.refunds}</h5>
          <p className="revenue-stat-label">Refunds</p>
        </div>
        <div className="revenue-stat-cell">
          <h5 className="revenue-stat-num" style={{ color: '#0ab39c' }}>
            {summary.conversionRatio}
          </h5>
          <p className="revenue-stat-label">Conversation Ratio</p>
        </div>
      </div>

      <div className="vz-card-body pt-3 pb-2">
        <div className="position-relative">
          <svg
            viewBox={`0 0 ${svgWidth} ${svgHeight}`}
            className="w-100"
            style={{ height: 'auto', minHeight: 240, display: 'block', overflow: 'visible' }}
            onMouseLeave={() => setHoveredIdx(null)}
          >
            {/* Horizontal grid lines & Y-axis labels */}
            {Y_TICKS.map((tick) => {
              const y = getY(tick);
              return (
                <g key={tick}>
                  <line
                    x1={padLeft}
                    y1={y}
                    x2={svgWidth - padRight}
                    y2={y}
                    stroke="#eef0f7"
                    strokeDasharray={tick === 0 ? undefined : '3 3'}
                    strokeWidth="1"
                  />
                  <text
                    x={padLeft - 8}
                    y={y + 3.5}
                    textAnchor="end"
                    fontSize="10.5"
                    fill="#878a99"
                  >
                    {tick.toFixed(2)}
                  </text>
                </g>
              );
            })}

            {/* Orders shaded area */}
            {visibleSeries.orders && (
              <path d={ordersAreaPath} fill="rgba(64, 81, 137, 0.1)" />
            )}

            {/* Earnings rounded-top bars */}
            {visibleSeries.earnings &&
              earnings.map((val, i) => {
                const barW = 19;
                const x = getX(i) - barW / 2;
                const y = getY(val);
                const h = padTop + plotH - y;
                const isHovered = hoveredIdx === i;
                return (
                  <rect
                    key={`bar-${months[i]}`}
                    x={x}
                    y={y}
                    width={barW}
                    height={Math.max(0, h)}
                    rx="2.5"
                    fill={isHovered ? '#099885' : '#26b59f'}
                    style={{ transition: 'all 0.2s ease' }}
                  />
                );
              })}

            {/* Orders line */}
            {visibleSeries.orders && (
              <path
                d={ordersPath}
                fill="none"
                stroke="#405189"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            )}

            {/* Refunds dashed line */}
            {visibleSeries.refunds && (
              <path
                d={refundsPath}
                fill="none"
                stroke="#f06548"
                strokeWidth="1.7"
                strokeDasharray="4 4"
              />
            )}

            {/* Hover points & interactive columns */}
            {months.map((m, i) => {
              const cx = getX(i);
              const isHovered = hoveredIdx === i;
              return (
                <g key={`col-${m}`}>
                  {isHovered && (
                    <line
                      x1={cx}
                      y1={padTop}
                      x2={cx}
                      y2={padTop + plotH}
                      stroke="#ced4da"
                      strokeDasharray="3 3"
                    />
                  )}
                  {isHovered && visibleSeries.orders && (
                    <circle cx={cx} cy={getY(orders[i])} r="4" fill="#405189" stroke="#fff" strokeWidth="1.5" />
                  )}
                  {isHovered && visibleSeries.refunds && (
                    <circle cx={cx} cy={getY(refunds[i])} r="3.5" fill="#f06548" stroke="#fff" strokeWidth="1.5" />
                  )}
                  <text
                    x={cx}
                    y={svgHeight - 10}
                    textAnchor="middle"
                    fontSize="11"
                    fill={isHovered ? '#405189' : '#878a99'}
                    fontWeight={isHovered ? '600' : '400'}
                  >
                    {m}
                  </text>
                  <rect
                    x={padLeft + i * stepX}
                    y={padTop}
                    width={stepX}
                    height={plotH}
                    fill="transparent"
                    style={{ cursor: 'pointer' }}
                    onMouseEnter={() => setHoveredIdx(i)}
                  />
                </g>
              );
            })}
          </svg>

          {hoveredIdx !== null && (
            <div
              style={{
                position: 'absolute',
                top: 10,
                left: `${Math.min(72, Math.max(8, (hoveredIdx / 11) * 74 + 8))}%`,
                background: 'var(--vz-card-bg)',
                border: '1px solid var(--vz-border-color)',
                borderRadius: 5,
                padding: '7px 10px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                fontSize: 11.5,
                pointerEvents: 'none',
                zIndex: 5,
              }}
            >
              <div className="fw-semibold mb-1">{months[hoveredIdx]}</div>
              {visibleSeries.orders && (
                <div className="d-flex align-items-center gap-2">
                  <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#405189', display: 'inline-block' }} />
                  <span>Orders: <strong>{orders[hoveredIdx]}</strong></span>
                </div>
              )}
              {visibleSeries.earnings && (
                <div className="d-flex align-items-center gap-2">
                  <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#0ab39c', display: 'inline-block' }} />
                  <span>Earnings: <strong>${earnings[hoveredIdx].toFixed(2)}k</strong></span>
                </div>
              )}
              {visibleSeries.refunds && (
                <div className="d-flex align-items-center gap-2">
                  <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#f06548', display: 'inline-block' }} />
                  <span>Refunds: <strong>{refunds[hoveredIdx]}</strong></span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Legend */}
        <div className="d-flex align-items-center justify-content-center gap-4 pt-1 pb-2">
          {[
            { key: 'orders', label: 'Orders', color: '#405189' },
            { key: 'earnings', label: 'Earnings', color: '#0ab39c' },
            { key: 'refunds', label: 'Refunds', color: '#f06548' },
          ].map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => toggleSeries(item.key)}
              className="border-0 bg-transparent d-inline-flex align-items-center gap-2 p-0"
              style={{
                fontSize: 12,
                color: 'var(--vz-body-color)',
                opacity: visibleSeries[item.key] ? 1 : 0.4,
                cursor: 'pointer',
              }}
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
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
