import Quiz from '../models/Quiz.js';
import QuizAttempt from '../models/QuizAttempt.js';
import { createPublishNotification } from '../utils/notifications.js';

export async function listQuizzes(req, res) {
  const query = req.user?.role === 'admin' ? { isActive: true } : { isActive: true, isPublished: true };
  const quizzes = await Quiz.find(query).sort({ createdAt: -1 });
  res.json(quizzes);
}

export async function createQuiz(req, res) {
  const quiz = await Quiz.create(req.body);
  res.status(201).json(quiz);
}

export async function updateQuiz(req, res) {
  const quiz = await Quiz.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(quiz);
}

export async function deleteQuiz(req, res) {
  await Quiz.findByIdAndUpdate(req.params.id, { isActive: false });
  res.json({ message: 'Quiz deleted' });
}

export async function duplicateQuiz(req, res) {
  const quiz = await Quiz.findById(req.params.id);
  if (!quiz) {
    return res.status(404).json({ message: 'Quiz not found' });
  }
  const copy = quiz.toObject();
  delete copy._id;
  copy.titleEn = `${copy.titleEn} Copy`;
  copy.titleTe = `${copy.titleTe} కాపీ`;
  copy.isPublished = false;
  const duplicated = await Quiz.create(copy);
  res.status(201).json(duplicated);
}

export async function publishQuiz(req, res) {
  const quiz = await Quiz.findByIdAndUpdate(req.params.id, { isPublished: true }, { new: true });
  await createPublishNotification({
    type: 'quiz',
    titleEn: 'New Quiz Available',
    titleTe: 'కొత్త క్విజ్ అందుబాటులో ఉంది',
    messageEn: quiz.titleEn,
    messageTe: quiz.titleTe,
    link: '/quiz'
  });
  res.json(quiz);
}

export async function unpublishQuiz(req, res) {
  const quiz = await Quiz.findByIdAndUpdate(req.params.id, { isPublished: false }, { new: true });
  res.json(quiz);
}

export async function submitQuizAttempt(req, res) {
  const quiz = await Quiz.findById(req.params.id);

  if (!quiz || !quiz.isPublished) {
    return res.status(404).json({ message: 'Quiz not found' });
  }

  const submittedAnswers = req.body.answers || {};
  const answers = quiz.questions.map((question) => {
    const submitted = String(submittedAnswers[question._id] || '').trim();
    const expected = String(question.answer || '').trim();
    const isCorrect = submitted.toLowerCase() === expected.toLowerCase();
    return {
      questionId: String(question._id),
      answer: submitted,
      isCorrect,
      marksAwarded: isCorrect ? question.marks : 0
    };
  });

  const score = answers.reduce((sum, answer) => sum + answer.marksAwarded, 0);
  const totalMarks = quiz.questions.reduce((sum, question) => sum + question.marks, 0);

  const attempt = await QuizAttempt.create({
    quiz: quiz._id,
    member: req.user._id,
    answers,
    score,
    totalMarks
  });

  res.status(201).json({ attempt, score: quiz.showScore ? score : null, totalMarks });
}

export async function submitQuizAnswer(req, res) {
  const quiz = await Quiz.findById(req.params.id);

  if (!quiz) {
    return res.status(404).json({ message: 'Quiz not found' });
  }

  const firstQuestion = quiz.questions?.[0];
  const isCorrect = firstQuestion?.answer.toLowerCase() === String(req.body.answer || '').toLowerCase();
  res.json({ isCorrect, reference: quiz.reference });
}
