import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import api from '../../api/api.js';
import SectionHeader from '../../components/SectionHeader.jsx';
import AdminPanel from '../../components/AdminPanel.jsx';

const emptyHome = {
  welcomeTitle: { en: '', te: '' },
  welcomeDescription: { en: '', te: '' },
  heroBanner: { en: '', te: '' },
  heroBannerImage: '',
  pastorMessage: { en: '', te: '' },
  vision: { en: '', te: '' },
  mission: { en: '', te: '' },
  address: { en: '', te: '' },
  phone: '',
  email: '',
  socialLinks: { facebook: '', youtube: '', instagram: '' },
  footerContent: { en: '', te: '' }
};

export default function HomeCms() {
  const { t } = useTranslation();
  const [home, setHome] = useState(emptyHome);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState(''); // 'success' or 'error'

  useEffect(() => {
    loadHomeContent();
  }, []);

  async function loadHomeContent() {
    try {
      setLoading(true);
      const { data } = await api.get('/home');
      setHome({ ...emptyHome, ...data });
      setMessage('');
    } catch (error) {
      console.error('Failed to load home content:', error);
      setMessage(t('admin.home_cms.loadError', 'Unable to load home page content'));
      setMessageType('error');
    } finally {
      setLoading(false);
    }
  }

  async function saveHome(event) {
    event.preventDefault();
    try {
      const { data } = await api.put('/home', home);
      setHome(data);
      setMessage(t('admin.home_cms.saveSuccess', 'Home page content saved successfully'));
      setMessageType('success');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      console.error('Failed to save home content:', error);
      setMessage(t('admin.home_cms.saveError', 'Failed to save home page content'));
      setMessageType('error');
    }
  }

  if (loading) {
    return (
      <section className="admin-page">
        <SectionHeader
          title={t('admin.home_cms.title', 'Home CMS')}
          description={t('admin.home_cms.description', 'Manage home page content')}
        />
        <p>{t('common.loading', 'Loading...')}</p>
      </section>
    );
  }

  return (
    <section className="admin-page">
      <SectionHeader
        title={t('admin.home_cms.title', 'Home CMS')}
        description={t('admin.home_cms.description', 'Manage home page content')}
      />
      
      {message && <p className={`helper-text ${messageType}`}>{message}</p>}
      
      <div className="admin-grid">
        <AdminPanel title="Home Page Editor" description="Edit every member-facing home page field here.">
          <form className="cms-form" onSubmit={saveHome}>
            <label>Welcome Title EN<input value={home.welcomeTitle?.en || ''} onChange={(e) => setHome({ ...home, welcomeTitle: { ...home.welcomeTitle, en: e.target.value } })} /></label>
            <label>Welcome Title TE<input value={home.welcomeTitle?.te || ''} onChange={(e) => setHome({ ...home, welcomeTitle: { ...home.welcomeTitle, te: e.target.value } })} /></label>
            <label>Welcome Description EN<textarea value={home.welcomeDescription?.en || ''} onChange={(e) => setHome({ ...home, welcomeDescription: { ...home.welcomeDescription, en: e.target.value } })} /></label>
            <label>Welcome Description TE<textarea value={home.welcomeDescription?.te || ''} onChange={(e) => setHome({ ...home, welcomeDescription: { ...home.welcomeDescription, te: e.target.value } })} /></label>
            <label>Hero Banner Image URL<input value={home.heroBannerImage || ''} onChange={(e) => setHome({ ...home, heroBannerImage: e.target.value })} /></label>
            <label>Pastor Message EN<textarea value={home.pastorMessage?.en || ''} onChange={(e) => setHome({ ...home, pastorMessage: { ...home.pastorMessage, en: e.target.value } })} /></label>
            <label>Pastor Message TE<textarea value={home.pastorMessage?.te || ''} onChange={(e) => setHome({ ...home, pastorMessage: { ...home.pastorMessage, te: e.target.value } })} /></label>
            <label>Vision EN<textarea value={home.vision?.en || ''} onChange={(e) => setHome({ ...home, vision: { ...home.vision, en: e.target.value } })} /></label>
            <label>Vision TE<textarea value={home.vision?.te || ''} onChange={(e) => setHome({ ...home, vision: { ...home.vision, te: e.target.value } })} /></label>
            <label>Mission EN<textarea value={home.mission?.en || ''} onChange={(e) => setHome({ ...home, mission: { ...home.mission, en: e.target.value } })} /></label>
            <label>Mission TE<textarea value={home.mission?.te || ''} onChange={(e) => setHome({ ...home, mission: { ...home.mission, te: e.target.value } })} /></label>
            <label>Address EN<textarea value={home.address?.en || ''} onChange={(e) => setHome({ ...home, address: { ...home.address, en: e.target.value } })} /></label>
            <label>Address TE<textarea value={home.address?.te || ''} onChange={(e) => setHome({ ...home, address: { ...home.address, te: e.target.value } })} /></label>
            <label>Phone<input value={home.phone || ''} onChange={(e) => setHome({ ...home, phone: e.target.value })} /></label>
            <label>Email<input value={home.email || ''} onChange={(e) => setHome({ ...home, email: e.target.value })} /></label>
            <label>Facebook<input value={home.socialLinks?.facebook || ''} onChange={(e) => setHome({ ...home, socialLinks: { ...home.socialLinks, facebook: e.target.value } })} /></label>
            <label>YouTube<input value={home.socialLinks?.youtube || ''} onChange={(e) => setHome({ ...home, socialLinks: { ...home.socialLinks, youtube: e.target.value } })} /></label>
            <label>Instagram<input value={home.socialLinks?.instagram || ''} onChange={(e) => setHome({ ...home, socialLinks: { ...home.socialLinks, instagram: e.target.value } })} /></label>
            <label>Footer EN<input value={home.footerContent?.en || ''} onChange={(e) => setHome({ ...home, footerContent: { ...home.footerContent, en: e.target.value } })} /></label>
            <label>Footer TE<input value={home.footerContent?.te || ''} onChange={(e) => setHome({ ...home, footerContent: { ...home.footerContent, te: e.target.value } })} /></label>
            <button className="primary-button" type="submit">Save Home Content</button>
          </form>
        </AdminPanel>
      </div>
    </section>
  );
}
