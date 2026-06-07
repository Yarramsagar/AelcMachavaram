import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';

export default function AdminSidebar() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const location = useLocation();
  const { logout } = useAuth();

  const navItems = [
    { label: 'Dashboard', path: '/admin', icon: '📊' },
    { label: 'Home CMS', path: '/admin/home', icon: '🏠' },
    { label: 'Announcements', path: '/admin/announcements', icon: '📢' },
    { label: 'Events', path: '/admin/events', icon: '📅' },
    { label: 'Quiz Builder', path: '/admin/quiz-builder', icon: '❓' },
    { label: 'Quiz Analytics', path: '/admin/analytics', icon: '📈' },
    { label: 'Members', path: '/admin/members', icon: '👥' },
    { label: 'Notifications', path: '/admin/notifications', icon: '🔔' },
    { label: 'Settings', path: '/admin/settings', icon: '⚙️' },
  ];

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    logout();
    window.location.href = '/login';
  };

  const closeMobileMenu = () => {
    setIsMobileOpen(false);
  };

  return (
    <>
      <button
        className="admin-sidebar-mobile-toggle"
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        aria-label="Toggle menu"
      >
        {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      <aside className={`admin-sidebar ${isMobileOpen ? 'mobile-open' : ''}`}>
        <div className="admin-sidebar-content">
          <nav className="admin-nav">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`admin-nav-item ${isActive(item.path) ? 'active' : ''}`}
                onClick={closeMobileMenu}
              >
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-label">{item.label}</span>
              </Link>
            ))}
          </nav>

          <div className="admin-sidebar-footer">
            <button
              onClick={handleLogout}
              className="logout-button"
            >
              🚪 Logout
            </button>
          </div>
        </div>
      </aside>

      {isMobileOpen && (
        <div
          className="admin-sidebar-overlay"
          onClick={closeMobileMenu}
        />
      )}
    </>
  );
}
