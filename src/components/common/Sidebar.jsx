import React from 'react';
import Logo from './Logo';
import Navbar from '../Navbar';

export default function Sidebar({ collapsed, activeNav, onSelectNav, onCloseMobile }) {
  return (
    <>
      <div className="sidebar-backdrop" onClick={onCloseMobile} />
      <aside className="sidebar_ri">
        <Logo collapsed={collapsed} />
        <Navbar activeNav={activeNav} onSelectNav={onSelectNav} />
      </aside>
    </>
  );
}
