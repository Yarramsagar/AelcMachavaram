import { Outlet, NavLink, Link } from 'react-router-dom';
import { Bell, CalendarDays, HelpCircle, Home, LayoutDashboard, LogIn, UserPlus } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from './LanguageSwitcher.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import logoOne from '../assets/aelc-logo-1.png';
import logoTwo from '../assets/aelc-logo-2.png';

const navItems = [
  { to: '/', labelKey: 'nav.home', icon: Home },
  { to: '/announcements', labelKey: 'nav.announcements', icon: Bell },
  { to: '/events', labelKey: 'nav.events', icon: CalendarDays },
  { to: '/quiz', labelKey: 'nav.quiz', icon: HelpCircle }
];

export default function Layout() {
  const { t } = useTranslation();
  const { isAuthenticated, user } = useAuth();

  return (
    <div className="app-shell">
      <header className="site-header">
        <Link className="brand" to="/">
          <img className="brand-logo" src={logoOne} alt={`${t('app.brand')} logo`} />
          <span>
            <strong>{t('app.brand')}</strong>
            <small>{t('app.connect')}</small>
          </span>
        </Link>
        <div className="header-actions">
          <LanguageSwitcher />
          {isAuthenticated ? (
            <Link className="login-link" to={user?.role === 'admin' ? '/admin' : '/member'}>
              <LayoutDashboard size={18} />
              Dashboard
            </Link>
          ) : (
            <>
              <Link className="login-link" to="/login">
                <LogIn size={18} />
                {t('nav.login')}
              </Link>
              <Link className="login-link" to="/register">
                <UserPlus size={18} />
                {t('nav.register')}
              </Link>
            </>
          )}
        </div>
        <img className="header-end-logo" src={logoTwo} alt="AELC church emblem" />
      </header>

      <main className="main-content">
        <Outlet />
      </main>

      <nav className="bottom-nav" aria-label={t('nav.home')}>
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink key={item.to} to={item.to} end={item.to === '/'}>
              <Icon size={20} />
              <span>{t(item.labelKey)}</span>
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
}
