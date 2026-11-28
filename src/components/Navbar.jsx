import React, { useState } from 'react';
import { SIDEBAR_SECTIONS } from '../data/dashboardData';
import { SidebarIcon } from './common/Icons';

export default function Navbar({ activeNav, onSelectNav }) {
  const [expandedGroups, setExpandedGroups] = useState({ dashboards: true });

  const toggleGroup = (id) => {
    setExpandedGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <nav className="sidebar-scroll" aria-label="Sidebar Navigation">
      {SIDEBAR_SECTIONS.map((section) => (
        <div key={section.title}>
          <p className="sidebar-section-title">{section.title}</p>
          <ul className="sidebar-menu">
            {section.items.map((item) => {
              const isExpanded = !!expandedGroups[item.id];
              const isGroupActive =
                activeNav === item.id ||
                (item.children && item.children.some((child) => child.id === activeNav));

              return (
                <li key={item.id} className="nav-item-ri">
                  <button
                    type="button"
                    className={`nav-link-ri ${isGroupActive ? 'active' : ''}`}
                    title={item.label}
                    onClick={() => {
                      if (item.children) {
                        toggleGroup(item.id);
                      } else {
                        onSelectNav(item.id);
                      }
                    }}
                  >
                    <span className="nav-link-left">
                      <SidebarIcon name={item.icon} />
                      <span className="sidebar-label">{item.label}</span>
                    </span>
                    <span className="nav-link-right">
                      {item.badge && (
                        <span className={`sidebar-badge badge-${item.badge.variant}`}>
                          {item.badge.text}
                        </span>
                      )}
                      {(item.children || item.hasChildren) && (
                        <span className="sidebar-chevron" aria-hidden="true">
                          {isExpanded ? (
                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                              <path d="m6 9 6 6 6-6" />
                            </svg>
                          ) : (
                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                              <path d="m9 6 6 6-6 6" />
                            </svg>
                          )}
                        </span>
                      )}
                    </span>
                  </button>

                  {item.children && isExpanded && (
                    <ul className="sidebar-submenu">
                      {item.children.map((child) => (
                        <li key={child.id}>
                          <button
                            type="button"
                            className={`sidebar-sublink ${activeNav === child.id ? 'active' : ''}`}
                            onClick={() => onSelectNav(child.id)}
                          >
                            <span className="sidebar-sublink-inner">
                              <span>{child.label}</span>
                              {child.badge && (
                                <span className={`sidebar-badge badge-${child.badge.variant}`}>
                                  {child.badge.text}
                                </span>
                              )}
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}
