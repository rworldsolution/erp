import React, { useState, useMemo } from 'react';
import { TOP_SELLERS } from '../../data/dashboardData';

const PAGE_SIZE = 5;

export default function TopSellers({ searchQuery }) {
  const [page, setPage] = useState(2);
  const [reportFilter, setReportFilter] = useState('Report');

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = q
      ? TOP_SELLERS.filter(
          (s) =>
            s.company.toLowerCase().includes(q) ||
            s.owner.toLowerCase().includes(q) ||
            s.category.toLowerCase().includes(q)
        )
      : [...TOP_SELLERS];

    if (reportFilter === 'Top Revenue') {
      list.sort((a, b) => b.amount - a.amount);
    } else if (reportFilter === 'Top Growth') {
      list.sort((a, b) => b.growth - a.growth);
    }
    return list;
  }, [searchQuery, reportFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const visibleRows = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  return (
    <div className="vz-card h-100 mb-0 d-flex flex-column">
      <div className="vz-card-header">
        <h5 className="vz-card-title">Top Sellers</h5>
        <select
          className="border-0 bg-transparent"
          style={{ color: 'var(--vz-muted-color)', fontSize: 12, outline: 'none', cursor: 'pointer' }}
          value={reportFilter}
          onChange={(e) => {
            setReportFilter(e.target.value);
            setPage(1);
          }}
          aria-label="Seller report filter"
        >
          <option value="Report">Report</option>
          <option value="Top Revenue">Top Revenue</option>
          <option value="Top Growth">Top Growth</option>
        </select>
      </div>

      <div className="table-responsive flex-grow-1">
        <table className="vz-table">
          <tbody>
            {visibleRows.length === 0 ? (
              <tr>
                <td colSpan="5" className="text-center py-4 text-muted">
                  No matching sellers found.
                </td>
              </tr>
            ) : (
              visibleRows.map((s) => (
                <tr key={s.id}>
                  <td style={{ minWidth: 185 }}>
                    <div className="d-flex align-items-center gap-3">
                      <span
                        className="seller-logo-box fw-bold"
                        style={{
                          color: s.color,
                          backgroundColor: `${s.color}18`,
                          fontSize: 12,
                        }}
                      >
                        {s.badge}
                      </span>
                      <div>
                        <div className="fw-medium" style={{ fontSize: 13.5, color: 'var(--vz-heading-color)' }}>
                          {s.company}
                        </div>
                        <div style={{ fontSize: 11.5, color: 'var(--vz-muted-color)' }}>{s.owner}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ color: 'var(--vz-muted-color)', fontSize: 12.5 }}>{s.category}</td>
                  <td>
                    <div>{s.stock}</div>
                    <div style={{ fontSize: 11.5, color: 'var(--vz-muted-color)' }}>Stock</div>
                  </td>
                  <td style={{ color: 'var(--vz-muted-color)' }}>${s.amount}</td>
                  <td>
                    <div className="d-inline-flex align-items-center gap-2 fw-medium">
                      <span>{s.growth}%</span>
                      <svg width="16" height="14" viewBox="0 0 16 14" fill="none">
                        <rect x="1" y="7" width="3" height="6" rx="0.8" fill="#0ab39c" />
                        <rect x="6" y="4" width="3" height="9" rx="0.8" fill="#0ab39c" />
                        <rect x="11" y="1" width="3" height="12" rx="0.8" fill="#0ab39c" />
                      </svg>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="vz-card-footer">
        <div style={{ fontSize: 12.5, color: 'var(--vz-muted-color)' }}>
          Showing <strong style={{ color: 'var(--vz-heading-color)' }}>{visibleRows.length}</strong> of{' '}
          <strong style={{ color: 'var(--vz-heading-color)' }}>25</strong> Results
        </div>
        <ul className="vz-pagination">
          <li>
            <button
              type="button"
              className="vz-page-btn"
              disabled={currentPage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              aria-label="Previous seller page"
            >
              ←
            </button>
          </li>
          {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((n) => (
            <li key={n}>
              <button
                type="button"
                className={`vz-page-btn ${currentPage === n ? 'active' : ''}`}
                onClick={() => setPage(n)}
              >
                {n}
              </button>
            </li>
          ))}
          <li>
            <button
              type="button"
              className="vz-page-btn"
              disabled={currentPage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              aria-label="Next seller page"
            >
              →
            </button>
          </li>
        </ul>
      </div>
    </div>
  );
}
