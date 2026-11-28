import React from 'react';

export function SidebarIcon({ name }) {
  const props = {
    width: 16,
    height: 16,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  };

  switch (name) {
    case 'speedometer':
      return (
        <svg {...props}>
          <path d="M12 13l4-4" />
          <path d="M3.34 19a10 10 0 1 1 17.32 0" />
          <circle cx="12" cy="14" r="1.5" />
        </svg>
      );
    case 'apps':
      return (
        <svg {...props}>
          <rect x="3" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" />
          <rect x="14" y="14" width="7" height="7" rx="1.5" />
        </svg>
      );
    case 'layouts':
      return (
        <svg {...props}>
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M3 9h18" />
          <path d="M9 21V9" />
        </svg>
      );
    case 'userCircle':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="10" r="3" />
          <path d="M7 18.8a6.5 6.5 0 0 1 10 0" />
        </svg>
      );
    case 'pages':
      return (
        <svg {...props}>
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <path d="M14 2v6h6" />
          <path d="M8 13h8" />
          <path d="M8 17h5" />
        </svg>
      );
    case 'rocket':
      return (
        <svg {...props}>
          <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
          <path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
          <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
          <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
        </svg>
      );
    case 'pencilRuler':
      return (
        <svg {...props}>
          <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
          <path d="m15 5 4 4" />
        </svg>
      );
    case 'stack':
      return (
        <svg {...props}>
          <path d="m12 2 9 4.5-9 4.5-9-4.5L12 2z" />
          <path d="m3 12 9 4.5 9-4.5" />
          <path d="m3 17.5 9 4.5 9-4.5" />
        </svg>
      );
    case 'widgets':
    default:
      return (
        <svg {...props}>
          <rect x="3" y="3" width="8" height="10" rx="1.5" />
          <rect x="13" y="3" width="8" height="6" rx="1.5" />
          <rect x="13" y="11" width="8" height="10" rx="1.5" />
          <rect x="3" y="15" width="8" height="6" rx="1.5" />
        </svg>
      );
  }
}

export function KpiBoxIcon({ name, color }) {
  const props = {
    width: 22,
    height: 22,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: color,
    strokeWidth: 1.9,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  };

  switch (name) {
    case 'dollarCircle':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <path d="M14.8 9a2 2 0 0 0-1.8-1h-2a2 2 0 1 0 0 4h2a2 2 0 1 1 0 4h-2a2 2 0 0 1-1.8-1" />
          <path d="M12 6v2m0 8v2" />
        </svg>
      );
    case 'shoppingBag':
      return (
        <svg {...props}>
          <path d="M6 7h12l1 13H5L6 7z" />
          <path d="M9 7V6a3 3 0 0 1 6 0v1" />
        </svg>
      );
    case 'userCircle':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="9.5" r="2.7" />
          <path d="M7.5 18a5.5 5.5 0 0 1 9 0" />
        </svg>
      );
    case 'wallet':
    default:
      return (
        <svg {...props}>
          <rect x="3" y="6" width="18" height="13" rx="2" />
          <path d="M3 10h18" />
          <path d="M16 14h2" />
        </svg>
      );
  }
}

export function ProductThumb({ category, bg, color }) {
  const props = {
    width: 22,
    height: 22,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: color,
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  };

  let icon = null;
  if (category === 'tshirt') {
    icon = (
      <svg {...props} fill={color}>
        <path d="M6 4l3-1.5a3 3 0 0 0 6 0L18 4l3 3-2.5 2.5-1.5-1V20H7V8.5l-1.5 1L3 7l3-3z" />
      </svg>
    );
  } else if (category === 'chair') {
    icon = (
      <svg {...props}>
        <path d="M7 12h10v2H7z" fill={color} />
        <path d="M8 4h8v8H8z" />
        <path d="M8 14l-2 6m10-6l2 6" />
      </svg>
    );
  } else if (category === 'cup') {
    icon = (
      <svg {...props}>
        <path d="M7 7h10l-1.5 12h-7L7 7z" fill={color} fillOpacity="0.2" />
        <path d="M6 7h12M8.5 19h7" />
        <path d="M9 4h6" />
      </svg>
    );
  } else if (category === 'sofa') {
    icon = (
      <svg {...props}>
        <path d="M5 10V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3" />
        <rect x="3" y="10" width="18" height="6" rx="2" fill={color} fillOpacity="0.25" />
        <path d="M6 16v3m12-3v3" />
      </svg>
    );
  } else {
    icon = (
      <svg {...props}>
        <path d="M12 4a8 8 0 0 0-8 8v3a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3v-3a8 8 0 0 0-8-8z" fill={color} fillOpacity="0.2" />
        <path d="M7 12h10" />
      </svg>
    );
  }

  return (
    <span className="product-thumb-box" style={{ backgroundColor: bg }}>
      {icon}
    </span>
  );
}
