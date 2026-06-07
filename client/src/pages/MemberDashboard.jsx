import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import api from '../api/api.js';
import SectionHeader from '../components/SectionHeader.jsx';
import InfoCard from '../components/InfoCard.jsx';
import { localized } from '../utils/localized.js';

export default function MemberDashboard() {
  const { i18n, t } = useTranslation();
  const language = i18n.language?.startsWith('te') ? 'te' : 'en';
  const [notifications, setNotifications] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [events, setEvents] = useState([]);
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadDashboardData() {
      try {
        setLoading(true);
        const [notifRes, announcementsRes, eventsRes, quizzesRes] = await Promise.all([
          api.get('/notifications').catch(() => ({ data: [] })),
          api.get('/announcements').catch(() => ({ data: [] })),
          api.get('/events').catch(() => ({ data: [] })),
          api.get('/quizzes').catch(() => ({ data: [] }))
        ]);

        setNotifications(notifRes.data);
        setAnnouncements(announcementsRes.data.slice(0, 3));
        setEvents(eventsRes.data.slice(0, 3));
        setQuizzes(quizzesRes.data.slice(0, 3));
      } finally {
        setLoading(false);
      }
    }

    loadDashboardData();
  }, []);

  const recentAnnouncements = announcements.map((item) => ({
    label: item.category || t('common.notice'),
    title: language === 'te' ? item.titleTe || item.titleEn || item.title : item.titleEn || item.title,
    description: language === 'te'
      ? item.descriptionTe || item.descriptionEn || item.message
      : item.descriptionEn || item.message,
    meta: new Date(item.publishedAt).toLocaleDateString(language === 'te' ? 'te-IN' : 'en-IN'),
    tone: 'blue'
  }));

  const upcomingEvents = events.map((item) => {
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

  return (
    <section className="content-section page-section">
      <SectionHeader
        eyebrow={t('member.eyebrow')}
        title={t('member.title')}
        description={t('member.description')}
      />
      <div className="quick-grid">
        <Link className="quick-card" to="/announcements"><h2>{t('nav.announcements')}</h2><p>{t('member.quick.announcements')}</p></Link>
        <Link className="quick-card" to="/events"><h2>{t('nav.events')}</h2><p>{t('member.quick.events')}</p></Link>
        <Link className="quick-card" to="/quiz"><h2>{t('nav.quiz')}</h2><p>{t('member.quick.quiz')}</p></Link>
      </div>

      {!loading && announcements.length > 0 && (
        <section className="content-section">
          <SectionHeader
            title={t('member.recentAnnouncements')}
            description={t('member.recentAnnouncementsDesc')}
          />
          <div className="card-grid">
            {recentAnnouncements.map((item) => (
              <InfoCard key={item.title} {...item} />
            ))}
          </div>
          <Link to="/announcements" className="view-all-link">{t('member.viewAll')}</Link>
        </section>
      )}

      {!loading && events.length > 0 && (
        <section className="content-section">
          <SectionHeader
            title={t('member.upcomingEvents')}
            description={t('member.upcomingEventsDesc')}
          />
          <div className="event-list">
            {upcomingEvents.map((event) => (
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
          <Link to="/events" className="view-all-link">{t('member.viewAll')}</Link>
        </section>
      )}

      {!loading && quizzes.length > 0 && (
        <section className="content-section">
          <SectionHeader
            title={t('member.availableQuizzes')}
            description={t('member.availableQuizzesDesc')}
          />
          <div className="card-grid">
            {quizzes.map((quiz) => (
              <InfoCard
                key={quiz._id}
                label={t('quiz.eyebrow')}
                title={language === 'te' ? quiz.titleTe || quiz.titleEn : quiz.titleEn}
                description={language === 'te'
                  ? quiz.descriptionTe || quiz.descriptionEn
                  : quiz.descriptionEn}
                meta={`${quiz.timeLimitMinutes || 0} mins`}
                tone="green"
              />
            ))}
          </div>
          <Link to="/quiz" className="view-all-link">{t('member.viewAll')}</Link>
        </section>
      )}

      <section className="content-section">
        <SectionHeader title={t('member.notifications')} description={t('member.notificationsDesc')} />
        <div className="content-list">
          {notifications.map((notification) => (
            <article key={notification._id}>
              <strong>{localized(notification, 'titleEn', 'titleTe', language)}</strong>
              <span>{localized(notification, 'messageEn', 'messageTe', language)}</span>
              {notification.link && <Link to={notification.link}>{t('member.open')}</Link>}
            </article>
          ))}
          {!notifications.length && <p className="helper-text">{t('member.noNotifications')}</p>}
        </div>
      </section>
    </section>
  );
}
