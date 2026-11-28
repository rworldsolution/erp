import React, { useState, useMemo } from 'react';
import { ProductThumb } from '../common/Icons';

const PAGE_SIZE = 5;

export default function BestSellingProducts({ products, searchQuery }) {
  const [page, setPage] = useState(2);
  const [sortBy, setSortBy] = useState('Today');

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = q
      ? products.filter((p) => p.name.toLowerCase().includes(q))
      : [...products];

    if (sortBy === 'Price') {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'Orders') {
      list.sort((a, b) => b.orders - a.orders);
    } else if (sortBy === 'Amount') {
      list.sort((a, b) => b.amount - a.amount);
    }
    return list;
  }, [products, searchQuery, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const visibleRows = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  return (
    <div className="vz-card h-100 mb-0 d-flex flex-column">
      <div className="vz-card-header">
        <h5 className="vz-card-title">Best Selling Products</h5>
        <div className="d-flex align-items-center gap-1" style={{ fontSize: 12 }}>
          <span className="fw-semibold text-uppercase" style={{ color: 'var(--vz-heading-color)', fontSize: 11 }}>
            SORT BY:
          </span>
          <select
            className="border-0 bg-transparent fw-normal"
            style={{ color: 'var(--vz-muted-color)', fontSize: 12, outline: 'none', cursor: 'pointer' }}
            value={sortBy}
            onChange={(e) => {
              setSortBy(e.target.value);
              setPage(1);
            }}
            aria-label="Sort best selling products"
          >
            <option value="Today">Today</option>
            <option value="Price">Price</option>
            <option value="Orders">Orders</option>
            <option value="Amount">Amount</option>
          </select>
        </div>
      </div>

      <div className="table-responsive flex-grow-1">
        <table className="vz-table">
          <tbody>
            {visibleRows.length === 0 ? (
              <tr>
                <td colSpan="5" className="text-center py-4 text-muted">
                  No matching products found.
                </td>
              </tr>
            ) : (
              visibleRows.map((p) => (
                <tr key={p.id}>
                  <td style={{ minWidth: 195 }}>
                    <div className="d-flex align-items-center gap-3">
                      <ProductThumb category={p.category} bg={p.bg} color={p.color} />
                      <div>
                        <div className="fw-medium" style={{ fontSize: 13.5, color: 'var(--vz-heading-color)' }}>
                          {p.name}
                        </div>
                        <div style={{ fontSize: 11.5, color: 'var(--vz-muted-color)' }}>{p.date}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="fw-normal">${Number.isInteger(p.price) ? p.price : p.price.toFixed(2)}</div>
                    <div style={{ fontSize: 11.5, color: 'var(--vz-muted-color)' }}>Price</div>
                  </td>
                  <td>
                    <div className="fw-normal">{p.orders}</div>
                    <div style={{ fontSize: 11.5, color: 'var(--vz-muted-color)' }}>Orders</div>
                  </td>
                  <td>
                    {p.stock === 0 ? (
                      <span className="badge-soft-danger">Out of stock</span>
                    ) : (
                      <div>{p.stock}</div>
                    )}
                    <div style={{ fontSize: 11.5, color: 'var(--vz-muted-color)' }}>Stock</div>
                  </td>
                  <td>
                    <div className="fw-normal">${p.amount.toLocaleString()}</div>
                    <div style={{ fontSize: 11.5, color: 'var(--vz-muted-color)' }}>Amount</div>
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
              aria-label="Previous page"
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
              aria-label="Next page"
            >
              →
            </button>
          </li>
        </ul>
      </div>
    </div>
  );
}
