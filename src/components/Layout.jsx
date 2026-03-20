import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import './Layout.css';

const Layout = () => {
  const navigate = useNavigate();

  const menuItems = [
    { path: '/dashboard', label: 'Dashboard', icon: '📊' },
    { path: '/monitoring', label: 'Monitoring', icon: '📍' },
    { path: '/ai-analysis', label: 'AI Analysis', icon: '🧠' },
    { path: '/command-center', label: 'Command Center', icon: '🖥️' },
    { path: '/market-crash', label: 'Market Crash', icon: '🚨' },
  ];

  return (
    <div className="app-container">
      <aside className="sidebar">
        <div className="sidebar-logo">
          <span className="logo-icon">🛡️</span>
          <div className="logo-text">
            <h3>AI INCOME</h3>
            <p>PROTECTION SYSTEM</p>
          </div>
        </div>

        <nav className="sidebar-nav">
          {menuItems.map((item) => (
            <NavLink 
              key={item.path} 
              to={item.path} 
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button className="btn btn-outline footer-btn" onClick={() => navigate('/')}>
            <span>🚪</span> Sign Out
          </button>
        </div>
      </aside>

      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
