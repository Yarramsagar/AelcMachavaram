import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import SectionHeader from '../components/SectionHeader.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function Register() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { register, logout, user, isAuthenticated } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [message, setMessage] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage('');

    if (form.password !== form.confirmPassword) {
      setMessage(t('auth.passwordMismatch'));
      return;
    }

    try {
      await register(form.name, form.email, form.password);
      setMessage(t('auth.registerSuccess'));
      navigate('/member');
    } catch {
      setMessage(t('auth.registerFailed'));
    }
  }

  if (isAuthenticated) {
    return (
      <section className="content-section page-section">
        <SectionHeader
          title={t('auth.memberRegister')}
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
        title={t('auth.memberRegister')}
        description={t('auth.registerDescription')}
      />
      <form className="login-form" onSubmit={handleSubmit}>
        <label>
          {t('auth.name')}
          <input
            type="text"
            value={form.name}
            onChange={(event) => setForm({ ...form, name: event.target.value })}
            required
          />
        </label>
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
            minLength={6}
            required
          />
        </label>
        <label>
          {t('auth.confirmPassword')}
          <input
            type="password"
            value={form.confirmPassword}
            onChange={(event) => setForm({ ...form, confirmPassword: event.target.value })}
            minLength={6}
            required
          />
        </label>
        <button className="primary-button" type="submit">
          {t('auth.createAccount')}
        </button>
        {message && <p className="form-message">{message}</p>}
        <p className="auth-link-text">
          {t('auth.alreadyAccount')} <Link to="/login">{t('nav.login')}</Link>
        </p>
      </form>
    </section>
  );
}
