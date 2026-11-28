import React, { useState, useRef, useEffect } from 'react';
import UserImg from '../../assets/img/NoPath.png';
import { NOTIFICATIONS } from '../../data/dashboardData';

export default function User({ darkMode, onToggleDarkMode, cartCount }) {
  const [openMenu, setOpenMenu] = useState(null);
  const [language, setLanguage] = useState('US');
  const containerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  return (
    <div className="header-actions" ref={containerRef}>
      {/* Language Flag */}
      <div className="position-relative">
        <button
          type="button"
          className="header-icon-btn"
          title="Select Language"
          onClick={() => setOpenMenu(openMenu === 'lang' ? null : 'lang')}
        >
          <span
            style={{
              width: 20,
              height: 14,
              borderRadius: 2,
              overflow: 'hidden',
              display: 'inline-flex',
              border: '1px solid rgba(0,0,0,0.08)',
            }}
          >
            {language === 'US' ? (
              <svg width="20" height="14" viewBox="0 0 20 14">
                <rect width="20" height="14" fill="#b22234" />
                <path d="M0 2h20M0 5h20M0 8h20M0 11h20" stroke="#fff" strokeWidth="1.2" />
                <rect width="9" height="7.5" fill="#3c3b6e" />
              </svg>
            ) : (
              <svg width="20" height="14" viewBox="0 0 20 14">
                <rect width="20" height="14" fill="#012169" />
                <path d="M0 0l20 14M20 0L0 14" stroke="#fff" strokeWidth="2" />
                <path d="M10 0v14M0 7h20" stroke="#c8102e" strokeWidth="2.2" />
              </svg>
            )}
          </span>
        </button>
        {openMenu === 'lang' && (
          <div className="vz-dropdown-menu" style={{ minWidth: 150 }}>
            <button
              type="button"
              className="dropdown-item py-2 px-3 small"
              onClick={() => {
                setLanguage('US');
                setOpenMenu(null);
              }}
            >
              English (US)
            </button>
            <button
              type="button"
              className="dropdown-item py-2 px-3 small"
              onClick={() => {
                setLanguage('UK');
                setOpenMenu(null);
              }}
            >
              English (UK)
            </button>
          </div>
        )}
      </div>

      {/* Web Apps Grid */}
      <button type="button" className="header-icon-btn" title="Web Apps">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
        </svg>
      </button>

      {/* Shopping Bag */}
      <button type="button" className="header-icon-btn" title="My Cart">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M6 7h12l1 13H5L6 7z" />
          <path d="M9 7V6a3 3 0 0 1 6 0v1" />
        </svg>
        <span className="header-badge header-badge-info">{cartCount}</span>
      </button>

      {/* Fullscreen */}
      <button type="button" className="header-icon-btn d-none d-sm-inline-flex" title="Toggle Fullscreen" onClick={toggleFullscreen}>
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
        </svg>
      </button>

      {/* Dark/Light Mode */}
      <button type="button" className="header-icon-btn" title="Toggle Theme" onClick={onToggleDarkMode}>
        {darkMode ? (
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
          </svg>
        ) : (
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </svg>
        )}
      </button>

      {/* Notifications */}
      <div className="position-relative">
        <button
          type="button"
          className="header-icon-btn"
          title="Notifications"
          onClick={() => setOpenMenu(openMenu === 'notif' ? null : 'notif')}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
          </svg>
          <span className="header-badge header-badge-danger">{NOTIFICATIONS.length}</span>
        </button>

        {openMenu === 'notif' && (
          <div className="vz-dropdown-menu" style={{ width: 280 }}>
            <div className="px-3 py-2 border-bottom d-flex justify-content-between align-items-center">
              <span className="fw-semibold" style={{ fontSize: 13 }}>Notifications</span>
              <span className="badge-soft-info" style={{ fontSize: 11 }}>{NOTIFICATIONS.length} New</span>
            </div>
            {NOTIFICATIONS.map((n) => (
              <div key={n.id} className="px-3 py-2 border-bottom small">
                <div className="fw-medium">{n.title}</div>
                <div style={{ fontSize: 11, color: 'var(--vz-muted-color)' }}>{n.time}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* User Profile */}
      <div className="position-relative">
        <button
          type="button"
          className="header-user-btn"
          onClick={() => setOpenMenu(openMenu === 'user' ? null : 'user')}
        >
          <img src={UserImg} alt="Anna Adame" className="header-user-avatar" />
          <div className="d-none d-md-block">
            <p className="header-user-name">Anna Adame</p>
            <p className="header-user-role">Founder</p>
          </div>
        </button>

        {openMenu === 'user' && (
          <div className="vz-dropdown-menu" style={{ minWidth: 210 }}>
            <div className="px-3 py-2 border-bottom">
              <div className="small text-muted">Welcome Anna!</div>
            </div>
            <button type="button" className="dropdown-item py-2 px-3 small" onClick={() => setOpenMenu(null)}>
              Profile
            </button>
            <button type="button" className="dropdown-item py-2 px-3 small" onClick={() => setOpenMenu(null)}>
              Messages
            </button>
            <button type="button" className="dropdown-item py-2 px-3 small" onClick={() => setOpenMenu(null)}>
              Settings
            </button>
            <div className="dropdown-divider my-1" />
            <button type="button" className="dropdown-item py-2 px-3 small text-danger" onClick={() => setOpenMenu(null)}>
              Logout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
