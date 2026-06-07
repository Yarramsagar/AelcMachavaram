import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import api from '../api/api.js';
import SectionHeader from '../components/SectionHeader.jsx';

export default function Events() {
  const { i18n, t } = useTranslation();
  const language = i18n.language?.startsWith('te') ? 'te' : 'en';
  const fallbackEvents = [
    { date: t('events.fallback.sun'), day: '09', title: t('events.fallback.sundayWorship'), time: '9:30 AM' },
    { date: t('events.fallback.wed'), day: '12', title: t('events.fallback.bibleStudy'), time: '7:00 PM' },
    { date: t('events.fallback.sat'), day: '15', title: t('events.fallback.youthFellowship'), time: '5:30 PM' }
  ];
  const [apiEvents, setApiEvents] = useState(null);
  const [status, setStatus] = useState('ready');
  const events = useMemo(() => {
    if (!apiEvents?.length) {
      return fallbackEvents;
    }

    return apiEvents.map((item) => {
      const startsAt = new Date(item.startsAt);
      return {
        date: startsAt.toLocaleDateString(language === 'te' ? 'te-IN' : 'en-IN', { weekday: 'short' }),
        day: startsAt.toLocaleDateString(language === 'te' ? 'te-IN' : 'en-IN', { day: '2-digit' }),
        title: language === 'te' ? item.titleTe || item.titleEn || item.title : item.titleEn || item.title,
        time: startsAt.toLocaleTimeString(language === 'te' ? 'te-IN' : 'en-IN', {
          hour: 'numeric',
          minute: '2-digit'
        })
      };
    });
  }, [apiEvents, fallbackEvents, language]);

  useEffect(() => {
    let isMounted = true;

    async function loadEvents() {
      try {
        setStatus('loading');
        const { data } = await api.get('/events');
        if (isMounted) {
          setApiEvents(data);
        }
        setStatus('ready');
      } catch {
        if (isMounted) {
          setApiEvents(null);
          setStatus('offline');
        }
      }
    }

    loadEvents();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section className="content-section page-section">
      <SectionHeader
        eyebrow={t('events.eyebrow')}
        title={t('events.title')}
        description={t('events.description')}
      />
      {status === 'offline' && <p className="helper-text">{t('events.offline')}</p>}
      <div className="event-list">
        {events.map((event) => (
          <article className="event-item" key={event.title}>
            <div className="date-tile">
              <span>{event.date}</span>
              <strong>{event.day}</strong>
            </div>
            <div>
              <h2>{event.title}</h2>
              <p>{event.time}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
