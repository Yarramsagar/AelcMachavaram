import { useTranslation } from 'react-i18next';
import SectionHeader from '../../components/SectionHeader.jsx';

export default function Analytics() {
  const { t } = useTranslation();
  
  return (
    <section className="admin-page">
      <SectionHeader
        title={t('admin.analytics.title', 'Quiz Analytics')}
        description={t('admin.analytics.description', 'View quiz performance and statistics')}
      />
      <div className="admin-grid">
        {/* Content here */}
      </div>
    </section>
  );
}
