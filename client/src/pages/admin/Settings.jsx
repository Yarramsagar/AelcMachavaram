import { useTranslation } from 'react-i18next';
import SectionHeader from '../../components/SectionHeader.jsx';

export default function Settings() {
  const { t } = useTranslation();
  
  return (
    <section className="admin-page">
      <SectionHeader
        title={t('admin.settings.title', 'Settings')}
        description={t('admin.settings.description', 'Configure admin settings')}
      />
      <div className="admin-grid">
        {/* Content here */}
      </div>
    </section>
  );
}
