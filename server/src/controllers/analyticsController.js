import Quiz from '../models/Quiz.js';
import QuizAttempt from '../models/QuizAttempt.js';
import User from '../models/User.js';

export async function getQuizAnalytics(req, res) {
  const [totalMembers, totalAttempts, quizzes, attempts] = await Promise.all([
    User.countDocuments({ role: 'member' }),
    QuizAttempt.countDocuments(),
    Quiz.find({ isActive: true }),
    QuizAttempt.find().populate('member', 'name email')
  ]);

  const averageScore =
    attempts.length === 0 ? 0 : attempts.reduce((sum, attempt) => sum + attempt.score, 0) / attempts.length;
  const publishedQuizCount = quizzes.filter((quiz) => quiz.isPublished).length || 1;
  const completionRate = totalMembers === 0 ? 0 : (totalAttempts / (totalMembers * publishedQuizCount)) * 100;

  const leaderboard = attempts
    .map((attempt) => ({
      memberName: attempt.member?.name || 'Member',
      score: attempt.score,
      totalMarks: attempt.totalMarks,
      completedAt: attempt.completedAt
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 10);

  res.json({
    totalMembers,
    totalAttempts,
    averageScore: Number(averageScore.toFixed(2)),
    completionRate: Number(completionRate.toFixed(2)),
    weeklyLeaderboard: leaderboard,
    monthlyLeaderboard: leaderboard,
    questionAnalytics: [],
    memberReports: leaderboard,
    nonAttemptedMembers: []
  });
}
