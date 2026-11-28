import React, { useMemo } from 'react';
import { RECENT_ORDERS } from '../../data/dashboardData';

export default function RecentOrders({ searchQuery }) {
  const filteredOrders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return RECENT_ORDERS;
    return RECENT_ORDERS.filter(
      (o) =>
        o.id.toLowerCase().includes(q) ||
        o.customer.toLowerCase().includes(q) ||
        o.product.toLowerCase().includes(q) ||
        o.vendor.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const handleGenerateReport = () => {
    const csv = [
      'OrderID,Customer,Product,Amount,Vendor,Status,Rating',
      ...filteredOrders.map(
        (o) => `${o.id},${o.customer},${o.product},$${o.amount.toFixed(2)},${o.vendor},${o.status},${o.rating}`
      ),
    ].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'recent-orders-report.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  const getStatusClass = (status) => {
    if (status === 'Paid') return 'badge-soft-success';
    if (status === 'Pending') return 'badge-soft-warning';
    return 'badge-soft-danger';
  };

  return (
    <div className="vz-card h-100 mb-0">
      <div className="vz-card-header">
        <h5 className="vz-card-title">Recent Orders</h5>
        <button type="button" className="btn-soft-info" onClick={handleGenerateReport}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <path d="M14 2v6h6" />
          </svg>
          <span>Generate Report</span>
        </button>
      </div>

      <div className="table-responsive">
        <table className="vz-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Product</th>
              <th>Amount</th>
              <th>Vendor</th>
              <th>Status</th>
              <th>Rating</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.length === 0 ? (
              <tr>
                <td colSpan="7" className="text-center py-4 text-muted">
                  No matching orders found.
                </td>
              </tr>
            ) : (
              filteredOrders.map((order) => (
                <tr key={order.id}>
                  <td className="fw-medium" style={{ color: 'var(--vz-primary)' }}>
                    {order.id}
                  </td>
                  <td>
                    <div className="d-flex align-items-center gap-2">
                      <span
                        className="d-inline-flex align-items-center justify-content-center rounded-circle text-white fw-semibold"
                        style={{
                          width: 30,
                          height: 30,
                          fontSize: 11,
                          backgroundColor: order.avatarBg,
                          flexShrink: 0,
                        }}
                      >
                        {order.initials}
                      </span>
                      <span>{order.customer}</span>
                    </div>
                  </td>
                  <td>{order.product}</td>
                  <td className="fw-medium" style={{ color: '#0ab39c' }}>
                    ${order.amount.toFixed(2)}
                  </td>
                  <td>{order.vendor}</td>
                  <td>
                    <span className={getStatusClass(order.status)}>{order.status}</span>
                  </td>
                  <td>
                    <span className="fw-semibold">{order.rating}</span>{' '}
                    <span style={{ fontSize: 11.5, color: 'var(--vz-muted-color)' }}>
                      ({order.votes} votes)
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
