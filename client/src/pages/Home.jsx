import { useEffect, useState } from 'react';
import { Bell, CalendarDays, HeartHandshake, HelpCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import api from '../api/api.js';
import SectionHeader from '../components/SectionHeader.jsx';
import InfoCard from '../components/InfoCard.jsx';
import { localizedBlock } from '../utils/localized.js';

export default function Home() {
  const { i18n, t } = useTranslation();
  const language = i18n.language?.startsWith('te') ? 'te' : 'en';
  const [homeContent, setHomeContent] = useState(null);

  useEffect(() => {
    api.get('/home').then(({ data }) => setHomeContent(data)).catch(() => setHomeContent(null));
  }, []);

  const highlights = [
    {
      label: t('home.highlights.sundayLabel'),
      title: t('home.highlights.sundayTitle'),
      description: localizedBlock(homeContent?.pastorMessage, language, t('home.highlights.sundayDescription')),
      meta: t('home.highlights.sundayMeta'),
      tone: 'blue'
    },
    {
      label: t('home.highlights.updateLabel'),
      title: localizedBlock(homeContent?.vision, language, t('home.highlights.updateTitle')),
      description: localizedBlock(homeContent?.mission, language, t('home.highlights.updateDescription')),
      meta: t('home.highlights.updateMeta'),
      tone: 'green'
    }
  ];

  const quickLinks = [
    { title: t('nav.announcements'), icon: Bell, text: t('home.quick.announcements') },
    { title: t('nav.events'), icon: CalendarDays, text: t('home.quick.events') },
    { title: t('nav.quiz'), icon: HelpCircle, text: t('home.quick.quiz') },
    { title: t('home.quick.communityTitle'), icon: HeartHandshake, text: t('home.quick.community') }
  ];

  return (
    <>
      <section className="hero">
        {homeContent?.heroBannerImage && (
          <img className="hero-image" src={homeContent.heroBannerImage} alt={localizedBlock(homeContent.heroBanner, language, t('app.brand'))} />
        )}
        <div className="hero-content">
          <span className="welcome-pill">{localizedBlock(homeContent?.heroBanner, language, t('home.welcome'))}</span>
          <h1>{localizedBlock(homeContent?.welcomeTitle, language, t('home.title'))}</h1>
          <p>{localizedBlock(homeContent?.welcomeDescription, language, t('home.description'))}</p>
        </div>
      </section>

      <section className="content-section">
        <SectionHeader
          eyebrow={t('home.eyebrow')}
          title={t('home.updatesTitle')}
          description={t('home.updatesDescription')}
        />
        <div className="card-grid">
          {highlights.map((item) => (
            <InfoCard key={item.title} {...item} />
          ))}
        </div>
      </section>

      <section className="content-section">
        <SectionHeader title={t('home.exploreTitle')} description={t('home.exploreDescription')} />
        <div className="quick-grid">
          {quickLinks.map((link) => {
            const Icon = link.icon;
            return (
              <div className="quick-card" key={link.title}>
                <Icon size={28} />
                <h2>{link.title}</h2>
                <p>{link.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="content-section">
        <SectionHeader title="Contact" description={localizedBlock(homeContent?.address, language, t('app.brand'))} />
        <div className="quick-grid">
          <div className="quick-card">
            <h2>{homeContent?.phone || 'Phone'}</h2>
            <p>{homeContent?.email || 'Email'}</p>
          </div>
          <div className="quick-card">
            <h2>Footer</h2>
            <p>{localizedBlock(homeContent?.footerContent, language, t('app.connect'))}</p>
          </div>
        </div>
      </section>
    </>
  );
}
