import { useTranslation } from 'react-i18next';
import SectionHeader from '../../components/SectionHeader.jsx';

export default function QuizBuilder() {
  const { t } = useTranslation();
  
  return (
    <section className="admin-page">
      <SectionHeader
        title={t('admin.quiz_builder.title', 'Quiz Builder')}
        description={t('admin.quiz_builder.description', 'Create and edit quizzes')}
      />
      <div className="admin-grid">
        {/* Content here */}
      </div>
    </section>
  );
}
