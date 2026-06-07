import mongoose from 'mongoose';

const quizAttemptSchema = new mongoose.Schema(
  {
    quiz: { type: mongoose.Schema.Types.ObjectId, ref: 'Quiz', required: true },
    member: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    answers: [
      {
        questionId: { type: String, required: true },
        answer: { type: mongoose.Schema.Types.Mixed },
        isCorrect: { type: Boolean, default: false },
        marksAwarded: { type: Number, default: 0 }
      }
    ],
    score: { type: Number, default: 0 },
    totalMarks: { type: Number, default: 0 },
    completedAt: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

export default mongoose.model('QuizAttempt', quizAttemptSchema);
