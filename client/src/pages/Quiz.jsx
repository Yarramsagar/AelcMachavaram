import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import api from '../api/api.js';
import SectionHeader from '../components/SectionHeader.jsx';
import { localized } from '../utils/localized.js';

export default function Quiz() {
  const { i18n, t } = useTranslation();
  const language = i18n.language?.startsWith('te') ? 'te' : 'en';
  const fallbackQuestion = {
    text: t('quiz.sampleQuestion'),
    options: [
      { labelEn: 'Matthew', labelTe: t('quiz.options.matthew'), value: 'Matthew' },
      { labelEn: 'Mark', labelTe: t('quiz.options.mark'), value: 'Mark' },
      { labelEn: 'Luke', labelTe: t('quiz.options.luke'), value: 'Luke' },
      { labelEn: 'John', labelTe: t('quiz.options.john'), value: 'John' }
    ],
    answer: 'Matthew',
    reference: 'Matthew 1'
  };
  const [selected, setSelected] = useState('');
  const [apiQuizzes, setApiQuizzes] = useState([]);
  const [selectedQuizId, setSelectedQuizId] = useState('');
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [status, setStatus] = useState('ready');
  const selectedApiQuiz = apiQuizzes.find((quiz) => quiz._id === selectedQuizId) || apiQuizzes[0] || null;
  const question = useMemo(() => {
    if (!selectedApiQuiz) {
      return fallbackQuestion;
    }

    return {
      id: selectedApiQuiz._id,
      title: localized(selectedApiQuiz, 'titleEn', 'titleTe', language),
      description: localized(selectedApiQuiz, 'descriptionEn', 'descriptionTe', language),
      questions: selectedApiQuiz.questions || [],
      reference: selectedApiQuiz.reference,
      showScore: selectedApiQuiz.showScore
    };
  }, [selectedApiQuiz, fallbackQuestion, language]);

  useEffect(() => {
    let isMounted = true;

    async function loadQuiz() {
      try {
        const { data } = await api.get('/quizzes');
        if (isMounted) {
          setApiQuizzes(data);
          setSelectedQuizId(data[0]?._id || '');
        }
      } catch {
        if (isMounted) {
          setApiQuizzes([]);
          setStatus('offline');
        }
      }
    }

    loadQuiz();
    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    setSelected('');
    setResult(null);
  }, [language]);

  async function chooseAnswer(option) {
    const answerValue = typeof option === 'string' ? option : option.value || option.labelEn;
    setSelected(answerValue);

    if (!question.id) {
      setResult({
        isCorrect: answerValue === question.answer,
        reference: question.reference
      });
      return;
    }

    try {
      const { data } = await api.post(`/quizzes/${question.id}/submit`, { answer: answerValue });
      setResult(data);
    } catch {
      setResult({ isCorrect: false, reference: question.reference });
    }
  }

  function optionLabel(option) {
    if (typeof option === 'string') {
      return option;
    }
    return language === 'te' ? option.labelTe || option.labelEn || option.value : option.labelEn || option.value;
  }

  async function submitAttempt(event) {
    event.preventDefault();
    if (!selectedApiQuiz) {
      return;
    }
    const { data } = await api.post(`/quizzes/${selectedApiQuiz._id}/attempts`, { answers });
    setResult(data);
  }

  if (selectedApiQuiz) {
    return (
      <section className="content-section page-section">
        <SectionHeader eyebrow={t('quiz.eyebrow')} title={t('quiz.title')} description={t('quiz.description')} />
        <div className="quiz-card">
          <label className="quiz-select">
            Available Quizzes
            <select value={selectedQuizId} onChange={(event) => setSelectedQuizId(event.target.value)}>
              {apiQuizzes.map((quiz) => (
                <option key={quiz._id} value={quiz._id}>
                  {localized(quiz, 'titleEn', 'titleTe', language)}
                </option>
              ))}
            </select>
          </label>
          <h2>{question.title}</h2>
          <p>{question.description}</p>
          <form className="attempt-form" onSubmit={submitAttempt}>
            {question.questions.map((quizQuestion) => (
              <fieldset key={quizQuestion._id}>
                <legend>{localized(quizQuestion, 'questionEn', 'questionTe', language)}</legend>
                {quizQuestion.type === 'multipleChoice' || quizQuestion.type === 'trueFalse' ? (
                  <div className="option-list">
                    {quizQuestion.options.map((option) => (
                      <button
                        className={answers[quizQuestion._id] === (option.value || option.labelEn) ? 'selected' : ''}
                        key={option._id || option.value || option.labelEn}
                        type="button"
                        onClick={() => setAnswers({ ...answers, [quizQuestion._id]: option.value || option.labelEn })}
                      >
                        {optionLabel(option)}
                      </button>
                    ))}
                  </div>
                ) : (
                  <input
                    value={answers[quizQuestion._id] || ''}
                    onChange={(event) => setAnswers({ ...answers, [quizQuestion._id]: event.target.value })}
                  />
                )}
              </fieldset>
            ))}
            <button className="primary-button" type="submit">Submit Quiz</button>
          </form>
          {result && (
            <p className="quiz-result success">
              Score: {result.score ?? 'Submitted'} / {result.totalMarks}
            </p>
          )}
        </div>
      </section>
    );
  }

  return (
    <section className="content-section page-section">
      <SectionHeader
        eyebrow={t('quiz.eyebrow')}
        title={t('quiz.title')}
        description={t('quiz.description')}
      />
      {status === 'offline' && <p className="helper-text">{t('quiz.offline')}</p>}
      <div className="quiz-card">
        <h2>{question.text}</h2>
        <div className="option-list">
          {question.options.map((option) => (
            <button
              className={selected === (typeof option === 'string' ? option : option.value || option.labelEn) ? 'selected' : ''}
              key={typeof option === 'string' ? option : option.value || option.labelEn}
              type="button"
              onClick={() => chooseAnswer(option)}
            >
              {optionLabel(option)}
            </button>
          ))}
        </div>
        {result && (
          <p className={result.isCorrect ? 'quiz-result success' : 'quiz-result warning'}>
            {result.isCorrect
              ? t('quiz.correct')
              : t('quiz.tryAgain', { reference: result.reference || t('quiz.passage') })}
          </p>
        )}
      </div>
    </section>
  );
}
