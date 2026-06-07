import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import api from '../api/api.js';
import AdminPanel from '../components/AdminPanel.jsx';
import SectionHeader from '../components/SectionHeader.jsx';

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

const emptyAnnouncement = {
  titleEn: '',
  titleTe: '',
  descriptionEn: '',
  descriptionTe: '',
  priority: 'normal',
  expiryDate: '',
  attachmentUrl: '',
  imageUrl: ''
};

const emptyEvent = {
  titleEn: '',
  titleTe: '',
  descriptionEn: '',
  descriptionTe: '',
  startsAt: '',
  eventTime: '',
  venue: '',
  bannerImage: ''
};

const emptyQuiz = {
  titleEn: '',
  titleTe: '',
  descriptionEn: '',
  descriptionTe: '',
  timeLimitMinutes: 0,
  showScore: true,
  questions: [
    {
      type: 'multipleChoice',
      questionEn: '',
      questionTe: '',
      answer: '',
      marks: 1,
      order: 0,
      options: [
        { labelEn: '', labelTe: '', value: '' },
        { labelEn: '', labelTe: '', value: '' }
      ]
    }
  ]
};

export default function AdminDashboard() {
  const { t } = useTranslation();
  const [home, setHome] = useState(emptyHome);
  const [announcements, setAnnouncements] = useState([]);
  const [events, setEvents] = useState([]);
  const [quizzes, setQuizzes] = useState([]);
  const [members, setMembers] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [announcementForm, setAnnouncementForm] = useState(emptyAnnouncement);
  const [eventForm, setEventForm] = useState(emptyEvent);
  const [quizForm, setQuizForm] = useState(emptyQuiz);
  const [message, setMessage] = useState('');

  async function loadAdminData() {
    const [homeRes, announcementsRes, eventsRes, quizzesRes, membersRes, analyticsRes] = await Promise.all([
      api.get('/home'),
      api.get('/announcements'),
      api.get('/events'),
      api.get('/quizzes'),
      api.get('/members'),
      api.get('/analytics/quizzes')
    ]);
    setHome({ ...emptyHome, ...homeRes.data });
    setAnnouncements(announcementsRes.data);
    setEvents(eventsRes.data);
    setQuizzes(quizzesRes.data);
    setMembers(membersRes.data);
    setAnalytics(analyticsRes.data);
  }

  useEffect(() => {
    loadAdminData().catch(() => setMessage('Unable to load admin data.'));
  }, []);

  async function saveHome(event) {
    event.preventDefault();
    const { data } = await api.put('/home', home);
    setHome(data);
    setMessage('Home page content saved.');
  }

  async function createAnnouncement(event) {
    event.preventDefault();
    await api.post('/announcements', announcementForm);
    setAnnouncementForm(emptyAnnouncement);
    await loadAdminData();
  }

  async function createEvent(event) {
    event.preventDefault();
    await api.post('/events', { ...eventForm, startsAt: eventForm.startsAt || new Date() });
    setEventForm(emptyEvent);
    await loadAdminData();
  }

  async function createQuiz(event) {
    event.preventDefault();
    const questions = quizForm.questions.map((question, index) => ({
      ...question,
      order: index,
      options: question.options.map((option) => ({
        ...option,
        value: option.value || option.labelEn
      }))
    }));
    await api.post('/quizzes', { ...quizForm, questions });
    setQuizForm(emptyQuiz);
    await loadAdminData();
  }

  async function publish(path, id, isPublished) {
    await api.post(`/${path}/${id}/${isPublished ? 'unpublish' : 'publish'}`);
    await loadAdminData();
  }

  async function remove(path, id) {
    await api.delete(`/${path}/${id}`);
    await loadAdminData();
  }

  async function duplicateQuiz(id) {
    await api.post(`/quizzes/${id}/duplicate`);
    await loadAdminData();
  }

  function updateQuestion(index, patch) {
    setQuizForm((current) => ({
      ...current,
      questions: current.questions.map((question, questionIndex) =>
        questionIndex === index ? { ...question, ...patch } : question
      )
    }));
  }

  function addQuestion() {
    setQuizForm((current) => ({
      ...current,
      questions: [...current.questions, { ...emptyQuiz.questions[0], order: current.questions.length }]
    }));
  }

  return (
    <section className="content-section page-section">
      <SectionHeader
        eyebrow={t('auth.members')}
        title="Admin Dashboard"
        description="Manage home page content, announcements, events, quizzes, members, and analytics."
      />
      {message && <p className="helper-text">{message}</p>}

      <div className="admin-grid">
        <AdminPanel title="Dashboard Overview">
          <div className="stats-grid">
            <strong>{members.length}<span>Total Members</span></strong>
            <strong>{announcements.length}<span>Announcements</span></strong>
            <strong>{events.length}<span>Events</span></strong>
            <strong>{quizzes.length}<span>Quizzes</span></strong>
          </div>
        </AdminPanel>

        <AdminPanel title="Home Page Editor" description="Every member-facing home page field can be edited here.">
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
            <label>Footer EN<input value={home.footerContent?.en || ''} onChange={(e) => setHome({ ...home, footerContent: { ...home.footerContent, en: e.target.value } })} /></label>
            <label>Footer TE<input value={home.footerContent?.te || ''} onChange={(e) => setHome({ ...home, footerContent: { ...home.footerContent, te: e.target.value } })} /></label>
            <button className="primary-button" type="submit">Save Home Content</button>
          </form>
        </AdminPanel>

        <AdminPanel title="Announcements Management">
          <form className="cms-form" onSubmit={createAnnouncement}>
            <label>Title EN<input value={announcementForm.titleEn} onChange={(e) => setAnnouncementForm({ ...announcementForm, titleEn: e.target.value })} required /></label>
            <label>Title TE<input value={announcementForm.titleTe} onChange={(e) => setAnnouncementForm({ ...announcementForm, titleTe: e.target.value })} required /></label>
            <label>Description EN<textarea value={announcementForm.descriptionEn} onChange={(e) => setAnnouncementForm({ ...announcementForm, descriptionEn: e.target.value })} required /></label>
            <label>Description TE<textarea value={announcementForm.descriptionTe} onChange={(e) => setAnnouncementForm({ ...announcementForm, descriptionTe: e.target.value })} required /></label>
            <label>Priority<select value={announcementForm.priority} onChange={(e) => setAnnouncementForm({ ...announcementForm, priority: e.target.value })}><option value="normal">Normal</option><option value="high">High</option><option value="low">Low</option></select></label>
            <label>Expiry Date<input type="date" value={announcementForm.expiryDate} onChange={(e) => setAnnouncementForm({ ...announcementForm, expiryDate: e.target.value })} /></label>
            <label>Attachment/Image URL<input value={announcementForm.imageUrl} onChange={(e) => setAnnouncementForm({ ...announcementForm, imageUrl: e.target.value })} /></label>
            <button className="primary-button" type="submit">Create Announcement</button>
          </form>
          <ContentList items={announcements} path="announcements" onPublish={publish} onDelete={remove} />
        </AdminPanel>

        <AdminPanel title="Events Management">
          <form className="cms-form" onSubmit={createEvent}>
            <label>Event Title EN<input value={eventForm.titleEn} onChange={(e) => setEventForm({ ...eventForm, titleEn: e.target.value })} required /></label>
            <label>Event Title TE<input value={eventForm.titleTe} onChange={(e) => setEventForm({ ...eventForm, titleTe: e.target.value })} required /></label>
            <label>Description EN<textarea value={eventForm.descriptionEn} onChange={(e) => setEventForm({ ...eventForm, descriptionEn: e.target.value })} /></label>
            <label>Description TE<textarea value={eventForm.descriptionTe} onChange={(e) => setEventForm({ ...eventForm, descriptionTe: e.target.value })} /></label>
            <label>Event Date<input type="date" value={eventForm.startsAt} onChange={(e) => setEventForm({ ...eventForm, startsAt: e.target.value })} /></label>
            <label>Event Time<input value={eventForm.eventTime} onChange={(e) => setEventForm({ ...eventForm, eventTime: e.target.value })} /></label>
            <label>Venue<input value={eventForm.venue} onChange={(e) => setEventForm({ ...eventForm, venue: e.target.value })} /></label>
            <label>Banner Image URL<input value={eventForm.bannerImage} onChange={(e) => setEventForm({ ...eventForm, bannerImage: e.target.value })} /></label>
            <button className="primary-button" type="submit">Create Event</button>
          </form>
          <ContentList items={events} path="events" onPublish={publish} onDelete={remove} />
        </AdminPanel>

        <AdminPanel title="Google Forms-style Quiz Builder">
          <form className="cms-form" onSubmit={createQuiz}>
            <label>Quiz Title EN<input value={quizForm.titleEn} onChange={(e) => setQuizForm({ ...quizForm, titleEn: e.target.value })} required /></label>
            <label>Quiz Title TE<input value={quizForm.titleTe} onChange={(e) => setQuizForm({ ...quizForm, titleTe: e.target.value })} required /></label>
            <label>Description EN<textarea value={quizForm.descriptionEn} onChange={(e) => setQuizForm({ ...quizForm, descriptionEn: e.target.value })} /></label>
            <label>Description TE<textarea value={quizForm.descriptionTe} onChange={(e) => setQuizForm({ ...quizForm, descriptionTe: e.target.value })} /></label>
            <label>Time Limit Minutes<input type="number" value={quizForm.timeLimitMinutes} onChange={(e) => setQuizForm({ ...quizForm, timeLimitMinutes: Number(e.target.value) })} /></label>
            {quizForm.questions.map((question, index) => (
              <div className="question-builder" key={index}>
                <label>Question Type<select value={question.type} onChange={(e) => updateQuestion(index, { type: e.target.value })}><option value="multipleChoice">Multiple Choice</option><option value="trueFalse">True / False</option><option value="fillBlank">Fill in the Blank</option><option value="shortAnswer">Short Answer</option></select></label>
                <label>Question EN<input value={question.questionEn} onChange={(e) => updateQuestion(index, { questionEn: e.target.value })} required /></label>
                <label>Question TE<input value={question.questionTe} onChange={(e) => updateQuestion(index, { questionTe: e.target.value })} required /></label>
                <label>Answer<input value={question.answer} onChange={(e) => updateQuestion(index, { answer: e.target.value })} required /></label>
                <label>Marks<input type="number" value={question.marks} onChange={(e) => updateQuestion(index, { marks: Number(e.target.value) })} /></label>
                {question.options.map((option, optionIndex) => (
                  <label key={optionIndex}>Option {optionIndex + 1}<input value={option.labelEn} onChange={(e) => updateQuestion(index, { options: question.options.map((item, itemIndex) => itemIndex === optionIndex ? { ...item, labelEn: e.target.value, value: e.target.value } : item) })} /></label>
                ))}
              </div>
            ))}
            <button className="secondary-button" type="button" onClick={addQuestion}>Add Question</button>
            <button className="primary-button" type="submit">Create Quiz</button>
          </form>
          <ContentList items={quizzes} path="quizzes" onPublish={publish} onDelete={remove} onDuplicate={duplicateQuiz} />
        </AdminPanel>

        <AdminPanel title="Quiz Analytics">
          <div className="stats-grid">
            <strong>{analytics?.totalMembers ?? 0}<span>Total Members</span></strong>
            <strong>{analytics?.totalAttempts ?? 0}<span>Total Attempts</span></strong>
            <strong>{analytics?.averageScore ?? 0}<span>Average Score</span></strong>
            <strong>{analytics?.completionRate ?? 0}%<span>Completion Rate</span></strong>
          </div>
        </AdminPanel>

        <AdminPanel title="Members Management">
          <div className="content-list">
            {members.map((member) => (
              <article key={member._id}>
                <strong>{member.name}</strong>
                <span>{member.email}</span>
              </article>
            ))}
          </div>
        </AdminPanel>
      </div>
    </section>
  );
}

function ContentList({ items, path, onPublish, onDelete, onDuplicate }) {
  return (
    <div className="content-list">
      {items.map((item) => (
        <article key={item._id}>
          <strong>{item.titleEn}</strong>
          <span>{item.isPublished ? 'Published' : 'Draft'}</span>
          <div className="row-actions">
            <button type="button" onClick={() => onPublish(path, item._id, item.isPublished)}>
              {item.isPublished ? 'Unpublish' : 'Publish'}
            </button>
            {onDuplicate && <button type="button" onClick={() => onDuplicate(item._id)}>Duplicate</button>}
            <button type="button" onClick={() => onDelete(path, item._id)}>Delete</button>
          </div>
        </article>
      ))}
    </div>
  );
}
