import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import SectionHeader from '../components/SectionHeader.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function Login() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { login, logout, user, isAuthenticated } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });
  const [message, setMessage] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage('');
    try {
      await login(form.email, form.password);
      setMessage(t('auth.loginSuccess'));
      const stored = JSON.parse(localStorage.getItem('aelc_user') || '{}');
      navigate(stored.role === 'admin' ? '/admin' : '/member');
    } catch {
      setMessage(t('auth.loginFailed'));
    }
  }

  if (isAuthenticated) {
    return (
      <section className="content-section page-section">
        <SectionHeader
          title={t('auth.memberLogin')}
          description={t('auth.signedIn', { name: user?.name || t('auth.member') })}
        />
        <button className="primary-button" type="button" onClick={logout}>
          {t('nav.logout')}
        </button>
      </section>
    );
  }

  return (
    <section className="content-section page-section">
      <SectionHeader
        eyebrow={t('auth.members')}
        title={t('auth.memberLogin')}
        description={t('auth.description')}
      />
      <form className="login-form" onSubmit={handleSubmit}>
        <label>
          {t('auth.email')}
          <input
            type="email"
            value={form.email}
            onChange={(event) => setForm({ ...form, email: event.target.value })}
            required
          />
        </label>
        <label>
          {t('auth.password')}
          <input
            type="password"
            value={form.password}
            onChange={(event) => setForm({ ...form, password: event.target.value })}
            required
          />
        </label>
        <button className="primary-button" type="submit">
          {t('nav.login')}
        </button>
        {message && <p className="form-message">{message}</p>}
        <p className="auth-link-text">
          {t('auth.noAccount')} <Link to="/register">{t('nav.register')}</Link>
        </p>
      </form>
    </section>
  );
}
