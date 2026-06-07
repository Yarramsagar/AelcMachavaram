import { useTranslation } from 'react-i18next';
import SectionHeader from '../../components/SectionHeader.jsx';

export default function Members() {
  const { t } = useTranslation();
  
  return (
    <section className="admin-page">
      <SectionHeader
        title={t('admin.members.title', 'Members')}
        description={t('admin.members.description', 'Manage community members')}
      />
      <div className="admin-grid">
        {/* Content here */}
      </div>
    </section>
  );
}
