import React from 'react';

export default function Logo({ collapsed }) {
  return (
    <div className="logo_ri">
      <div className="velzon-brand">
        <span className="velzon-brand-mark" aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path d="M4 5h4.2l3.8 10.2L15.8 5H20l-6.3 14h-3.4L4 5z" fill="#ffffff" />
            <circle cx="12" cy="5.5" r="1.6" fill="#0ab39c" />
          </svg>
        </span>
        {!collapsed && <span className="velzon-brand-text">VELZON</span>}
      </div>
    </div>
  );
}
