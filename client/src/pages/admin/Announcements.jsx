import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import api from '../../api/api.js';
import SectionHeader from '../../components/SectionHeader.jsx';
import AdminPanel from '../../components/AdminPanel.jsx';

const emptyAnnouncement = {
  titleEn: '',
  titleTe: '',
  descriptionEn: '',
  descriptionTe: '',
  priority: 'normal',
  expiryDate: '',
  imageUrl: ''
};

export default function Announcements() {
  const { t } = useTranslation();
  const [announcements, setAnnouncements] = useState([]);
  const [announcementForm, setAnnouncementForm] = useState(emptyAnnouncement);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);

  async function loadAnnouncements() {
    try {
      setLoading(true);
      const { data } = await api.get('/announcements');
      setAnnouncements(data);
      setMessage('');
    } catch (error) {
      console.error('Failed to load announcements:', error);
      setMessage('Failed to load announcements');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAnnouncements();
  }, []);

  async function createAnnouncement(event) {
    event.preventDefault();
    try {
      await api.post('/announcements', announcementForm);
      setAnnouncementForm(emptyAnnouncement);
      setMessage('Announcement created successfully');
      await loadAnnouncements();
    } catch (error) {
      console.error('Failed to create announcement:', error);
      setMessage('Failed to create announcement');
    }
  }

  async function publish(id, isPublished) {
    try {
      await api.post(`/announcements/${id}/${isPublished ? 'unpublish' : 'publish'}`);
      setMessage(isPublished ? 'Announcement unpublished' : 'Announcement published');
      await loadAnnouncements();
    } catch (error) {
      console.error('Failed to publish/unpublish announcement:', error);
      setMessage('Failed to publish/unpublish announcement');
    }
  }

  async function deleteAnnouncement(id) {
    if (!window.confirm('Are you sure you want to delete this announcement?')) {
      return;
    }
    try {
      await api.delete(`/announcements/${id}`);
      setMessage('Announcement deleted successfully');
      await loadAnnouncements();
    } catch (error) {
      console.error('Failed to delete announcement:', error);
      setMessage('Failed to delete announcement');
    }
  }

  return (
    <section className="admin-page">
      <SectionHeader
        title={t('admin.announcements.title', 'Announcements')}
        description={t('admin.announcements.description', 'Create and manage announcements')}
      />

      {message && <p className="helper-text">{message}</p>}

      <div className="admin-grid">
        <AdminPanel title={t('admin.announcements.create', 'Create Announcement')}>
          <form className="cms-form" onSubmit={createAnnouncement}>
            <label>
              {t('admin.announcements.titleEn', 'Title EN')}
              <input
                value={announcementForm.titleEn}
                onChange={(e) => setAnnouncementForm({ ...announcementForm, titleEn: e.target.value })}
                required
              />
            </label>
            <label>
              {t('admin.announcements.titleTe', 'Title TE')}
              <input
                value={announcementForm.titleTe}
                onChange={(e) => setAnnouncementForm({ ...announcementForm, titleTe: e.target.value })}
                required
              />
            </label>
            <label>
              {t('admin.announcements.descriptionEn', 'Description EN')}
              <textarea
                value={announcementForm.descriptionEn}
                onChange={(e) => setAnnouncementForm({ ...announcementForm, descriptionEn: e.target.value })}
                required
              />
            </label>
            <label>
              {t('admin.announcements.descriptionTe', 'Description TE')}
              <textarea
                value={announcementForm.descriptionTe}
                onChange={(e) => setAnnouncementForm({ ...announcementForm, descriptionTe: e.target.value })}
                required
              />
            </label>
            <label>
              {t('admin.announcements.priority', 'Priority')}
              <select
                value={announcementForm.priority}
                onChange={(e) => setAnnouncementForm({ ...announcementForm, priority: e.target.value })}
              >
                <option value="low">{t('admin.announcements.priorityLow', 'Low')}</option>
                <option value="normal">{t('admin.announcements.priorityNormal', 'Normal')}</option>
                <option value="high">{t('admin.announcements.priorityHigh', 'High')}</option>
              </select>
            </label>
            <label>
              {t('admin.announcements.expiryDate', 'Expiry Date')}
              <input
                type="date"
                value={announcementForm.expiryDate}
                onChange={(e) => setAnnouncementForm({ ...announcementForm, expiryDate: e.target.value })}
              />
            </label>
            <label>
              {t('admin.announcements.imageUrl', 'Image URL')}
              <input
                value={announcementForm.imageUrl}
                onChange={(e) => setAnnouncementForm({ ...announcementForm, imageUrl: e.target.value })}
              />
            </label>
            <button className="primary-button" type="submit">
              {t('admin.announcements.create', 'Create Announcement')}
            </button>
          </form>
        </AdminPanel>

        <AdminPanel title={t('admin.announcements.list', 'Announcements List')}>
          {loading ? (
            <p>{t('common.loading', 'Loading...')}</p>
          ) : announcements.length === 0 ? (
            <p>{t('admin.announcements.noAnnouncements', 'No announcements yet')}</p>
          ) : (
            <div className="content-list">
              {announcements.map((announcement) => (
                <article key={announcement._id}>
                  <div>
                    <strong>{announcement.titleEn}</strong>
                    <span>{announcement.isPublished ? 'Published' : 'Draft'}</span>
                    <span className={`priority priority-${announcement.priority}`}>{announcement.priority}</span>
                    {announcement.expiryDate && <span className="expiry">Expires: {new Date(announcement.expiryDate).toLocaleDateString()}</span>}
                  </div>
                  <div className="row-actions">
                    <button type="button" onClick={() => publish(announcement._id, announcement.isPublished)}>
                      {announcement.isPublished ? 'Unpublish' : 'Publish'}
                    </button>
                    <button type="button" onClick={() => deleteAnnouncement(announcement._id)}>Delete</button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </AdminPanel>
      </div>
    </section>
  );
}
