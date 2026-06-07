import { useTranslation } from 'react-i18next';
import SectionHeader from '../../components/SectionHeader.jsx';

export default function Events() {
  const { t } = useTranslation();
  
  return (
    <section className="admin-page">
      <SectionHeader
        title={t('admin.events.title', 'Events')}
        description={t('admin.events.description', 'Create and manage events')}
      />
      <div className="admin-grid">
        {/* Content here */}
      </div>
    </section>
  );
}
