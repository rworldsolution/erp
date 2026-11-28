import React, { useState } from 'react';
import { DATE_RANGES, INITIAL_BEST_SELLING_PRODUCTS } from '../../data/dashboardData';
import KpiCards from '../dashboard/KpiCards';
import RevenueChart from '../dashboard/RevenueChart';
import SalesByLocations from '../dashboard/SalesByLocations';
import BestSellingProducts from '../dashboard/BestSellingProducts';
import TopSellers from '../dashboard/TopSellers';
import StoreVisitsChart from '../dashboard/StoreVisitsChart';
import RecentOrders from '../dashboard/RecentOrders';
import AddProductModal from '../dashboard/AddProductModal';

export default function Content({ searchQuery, activeNav }) {
  const [selectedDateRange, setSelectedDateRange] = useState(DATE_RANGES[0]);
  const [products, setProducts] = useState(INITIAL_BEST_SELLING_PRODUCTS);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showLiveToast, setShowLiveToast] = useState(false);

  const handleAddProduct = (newProduct) => {
    setProducts((prev) => [newProduct, ...prev]);
  };

  return (
    <main className="content-wrapper">
      <div className="container-fluid px-0">
        {/* Greeting & Actions Row */}
        <div className="greeting-bar">
          <div>
            <h4 className="greeting-title">Good Morning, Anna!</h4>
            <p className="greeting-subtitle">
              Here&apos;s what&apos;s happening with your store today.
              {activeNav !== 'ecommerce' && (
                <span className="ms-2 badge-soft-info text-capitalize">{activeNav}</span>
              )}
            </p>
          </div>

          <div className="greeting-actions">
            <div className="vz-daterange-group">
              <select
                className="vz-daterange-select"
                value={selectedDateRange}
                onChange={(e) => setSelectedDateRange(e.target.value)}
                aria-label="Select date range"
              >
                {DATE_RANGES.map((range) => (
                  <option key={range} value={range}>
                    {range}
                  </option>
                ))}
              </select>
              <span className="vz-daterange-icon" aria-hidden="true">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <path d="M16 2v4M8 2v4M3 10h18" />
                </svg>
              </span>
            </div>

            <button
              type="button"
              className="btn-soft-success"
              onClick={() => setShowAddModal(true)}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 8v8M8 12h8" />
              </svg>
              <span>Add Product</span>
            </button>

            <button
              type="button"
              className="btn-soft-info-icon"
              title="Live Store Activity"
              onClick={() => setShowLiveToast((v) => !v)}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
              </svg>
            </button>
          </div>
        </div>

        {showLiveToast && (
          <div className="alert alert-info py-2 px-3 mb-3 d-flex justify-content-between align-items-center" style={{ fontSize: 12.5 }}>
            <span>
              <strong>Live Store Pulse:</strong> 148 active visitors browsing right now · {selectedDateRange}
            </span>
            <button
              type="button"
              className="btn-close"
              style={{ fontSize: 10 }}
              aria-label="Close"
              onClick={() => setShowLiveToast(false)}
            />
          </div>
        )}

        {/* Row 1: KPI Cards */}
        <KpiCards />

        {/* Row 2: Revenue Chart + Sales by Locations */}
        <div className="row g-3 mb-3">
          <div className="col-xl-8">
            <RevenueChart />
          </div>
          <div className="col-xl-4">
            <SalesByLocations />
          </div>
        </div>

        {/* Row 3: Best Selling Products + Top Sellers */}
        <div className="row g-3 mb-3">
          <div className="col-xl-6">
            <BestSellingProducts products={products} searchQuery={searchQuery} />
          </div>
          <div className="col-xl-6">
            <TopSellers searchQuery={searchQuery} />
          </div>
        </div>

        {/* Row 4: Store Visits by Source + Recent Orders */}
        <div className="row g-3 mb-2">
          <div className="col-xl-4">
            <StoreVisitsChart />
          </div>
          <div className="col-xl-8">
            <RecentOrders searchQuery={searchQuery} />
          </div>
        </div>
      </div>

      <AddProductModal
        show={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAddProduct={handleAddProduct}
      />
    </main>
  );
}
