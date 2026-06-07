import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import api from '../api/api.js';
import SectionHeader from '../components/SectionHeader.jsx';
import InfoCard from '../components/InfoCard.jsx';

export default function Announcements() {
  const { i18n, t } = useTranslation();
  const language = i18n.language?.startsWith('te') ? 'te' : 'en';
  const fallbackAnnouncements = [
    {
      label: t('announcements.fallback.prayer'),
      title: t('announcements.fallback.eveningPrayer'),
      description: t('announcements.fallback.eveningPrayerDescription'),
      meta: t('announcements.fallback.eveningPrayerMeta'),
      tone: 'blue'
    },
    {
      label: t('announcements.fallback.notice'),
      title: t('announcements.fallback.choir'),
      description: t('announcements.fallback.choirDescription'),
      meta: t('announcements.fallback.choirMeta'),
      tone: 'orange'
    },
    {
      label: t('announcements.fallback.service'),
      title: t('announcements.fallback.communion'),
      description: t('announcements.fallback.communionDescription'),
      meta: t('announcements.fallback.communionMeta'),
      tone: 'green'
    }
  ];
  const [apiAnnouncements, setApiAnnouncements] = useState(null);
  const [status, setStatus] = useState('ready');
  const announcements = useMemo(() => {
    if (!apiAnnouncements?.length) {
      return fallbackAnnouncements;
    }

    return apiAnnouncements.map((item) => ({
      label: item.category || t('common.notice'),
      title: language === 'te' ? item.titleTe || item.titleEn || item.title : item.titleEn || item.title,
      description:
        language === 'te'
          ? item.descriptionTe || item.descriptionEn || item.message
          : item.descriptionEn || item.message,
      meta: new Date(item.publishedAt).toLocaleDateString(language === 'te' ? 'te-IN' : 'en-IN'),
      tone: 'blue'
    }));
  }, [apiAnnouncements, fallbackAnnouncements, language, t]);

  useEffect(() => {
    let isMounted = true;

    async function loadAnnouncements() {
      try {
        setStatus('loading');
        const { data } = await api.get('/announcements');
        if (isMounted) {
          setApiAnnouncements(data);
        }
        setStatus('ready');
      } catch {
        if (isMounted) {
          setApiAnnouncements(null);
          setStatus('offline');
        }
      }
    }

    loadAnnouncements();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section className="content-section page-section">
      <SectionHeader
        eyebrow={t('announcements.eyebrow')}
        title={t('announcements.title')}
        description={t('announcements.description')}
      />
      {status === 'offline' && <p className="helper-text">{t('announcements.offline')}</p>}
      <div className="card-grid">
        {announcements.map((item) => (
          <InfoCard key={item.title} {...item} />
        ))}
      </div>
    </section>
  );
}
