import mongoose from 'mongoose';

const quizSchema = new mongoose.Schema(
  {
    titleEn: { type: String, required: true, trim: true },
    titleTe: { type: String, required: true, trim: true },
    descriptionEn: { type: String, default: '', trim: true },
    descriptionTe: { type: String, default: '', trim: true },
    startDate: { type: Date },
    endDate: { type: Date },
    timeLimitMinutes: { type: Number, default: 0 },
    totalMarks: { type: Number, default: 0 },
    showScore: { type: Boolean, default: true },
    isPublished: { type: Boolean, default: false },
    questions: [
      {
        type: {
          type: String,
          enum: ['multipleChoice', 'trueFalse', 'fillBlank', 'shortAnswer'],
          default: 'multipleChoice'
        },
        questionEn: { type: String, required: true, trim: true },
        questionTe: { type: String, required: true, trim: true },
        options: [
          {
            labelEn: { type: String, default: '', trim: true },
            labelTe: { type: String, default: '', trim: true },
            value: { type: String, default: '', trim: true }
          }
        ],
        answer: { type: String, required: true, trim: true },
        marks: { type: Number, default: 1 },
        order: { type: Number, default: 0 }
      }
    ],
    reference: { type: String, default: '', trim: true },
    isActive: { type: Boolean, default: true }
  },
  { timestamps: true }
);

export default mongoose.model('Quiz', quizSchema);
