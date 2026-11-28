import React from 'react';
import { KPI_CARDS } from '../../data/dashboardData';
import { KpiBoxIcon } from '../common/Icons';

export default function KpiCards({ onActionClick }) {
  return (
    <div className="row g-3 mb-1">
      {KPI_CARDS.map((card) => {
        const trendColor =
          card.trend === 'up'
            ? '#0ab39c'
            : card.trend === 'down'
              ? '#f06548'
              : '#878a99';

        return (
          <div key={card.id} className="col-xl-3 col-md-6">
            <div className="vz-card vz-card-animate mb-3">
              <div className="vz-card-body">
                <div className="d-flex align-items-center justify-content-between">
                  <p className="kpi-label">{card.label}</p>
                  <span className="kpi-trend" style={{ color: trendColor }}>
                    {card.trend === 'up' && (
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                        <path d="M7 17L17 7M10 7h7v7" />
                      </svg>
                    )}
                    {card.trend === 'down' && (
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                        <path d="M7 7l10 10M17 10v7h-7" />
                      </svg>
                    )}
                    <span>{card.change}</span>
                  </span>
                </div>

                <div className="d-flex align-items-end justify-content-between mt-3">
                  <div>
                    <h4 className="kpi-value mt-0 mb-3">{card.value}</h4>
                    <button
                      type="button"
                      className="kpi-link"
                      onClick={() => onActionClick?.(card.id)}
                    >
                      {card.linkText}
                    </button>
                  </div>
                  <div
                    className="kpi-avatar"
                    style={{ backgroundColor: card.iconBg }}
                  >
                    <KpiBoxIcon name={card.icon} color={card.iconColor} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
