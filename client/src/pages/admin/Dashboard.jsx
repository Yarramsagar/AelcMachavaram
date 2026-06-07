import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import api from '../../api/api.js';
import SectionHeader from '../../components/SectionHeader.jsx';
import AdminPanel from '../../components/AdminPanel.jsx';

export default function Dashboard() {
  const { t } = useTranslation();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStats() {
      try {
        const [members, announcements, events, quizzes] = await Promise.all([
          api.get('/members'),
          api.get('/announcements'),
          api.get('/events'),
          api.get('/quizzes')
        ]);
        
        setStats({
          totalMembers: members.data.length,
          totalAnnouncements: announcements.data.length,
          totalEvents: events.data.length,
          totalQuizzes: quizzes.data.length
        });
      } catch (error) {
        console.error('Failed to load stats:', error);
      } finally {
        setLoading(false);
      }
    }

    loadStats();
  }, []);

  return (
    <section className="admin-page">
      <SectionHeader 
        title={t('admin.dashboard.title', 'Dashboard')}
        description={t('admin.dashboard.description', 'Overview of your admin panel')}
      />
      
      {loading ? (
        <p>{t('common.loading', 'Loading statistics...')}</p>
      ) : (
        <div className="admin-grid">
          <AdminPanel title={t('admin.dashboard.quickStats', 'Quick Stats')}>
            <div className="stats-grid">
              <strong>{stats?.totalMembers || 0}<span>{t('admin.dashboard.totalMembers', 'Total Members')}</span></strong>
              <strong>{stats?.totalAnnouncements || 0}<span>{t('admin.dashboard.announcements', 'Announcements')}</span></strong>
              <strong>{stats?.totalEvents || 0}<span>{t('admin.dashboard.events', 'Events')}</span></strong>
              <strong>{stats?.totalQuizzes || 0}<span>{t('admin.dashboard.quizzes', 'Quizzes')}</span></strong>
            </div>
          </AdminPanel>
          
          <AdminPanel title={t('admin.dashboard.quickActions', 'Quick Actions')}>
            <div className="quick-links">
              <a href="/admin/home" className="quick-link">{t('admin.dashboard.editHomePage', 'Edit Home Page')}</a>
              <a href="/admin/announcements" className="quick-link">{t('admin.dashboard.manageAnnouncements', 'Manage Announcements')}</a>
              <a href="/admin/events" className="quick-link">{t('admin.dashboard.manageEvents', 'Manage Events')}</a>
              <a href="/admin/quiz-builder" className="quick-link">{t('admin.dashboard.createQuiz', 'Create Quiz')}</a>
            </div>
          </AdminPanel>
        </div>
      )}
    </section>
  );
}
