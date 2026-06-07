import { useTranslation } from 'react-i18next';
import SectionHeader from '../../components/SectionHeader.jsx';

export default function Notifications() {
  const { t } = useTranslation();
  
  return (
    <section className="admin-page">
      <SectionHeader
        title={t('admin.notifications.title', 'Notifications')}
        description={t('admin.notifications.description', 'Send notifications to members')}
      />
      <div className="admin-grid">
        {/* Content here */}
      </div>
    </section>
  );
}
