import mongoose from 'mongoose';

const notificationSchema = new mongoose.Schema(
  {
    titleEn: { type: String, required: true, trim: true },
    titleTe: { type: String, default: '', trim: true },
    messageEn: { type: String, required: true, trim: true },
    messageTe: { type: String, default: '', trim: true },
    type: { type: String, enum: ['announcement', 'event', 'quiz', 'general'], default: 'general' },
    link: { type: String, default: '' },
    isActive: { type: Boolean, default: true }
  },
  { timestamps: true }
);

export default mongoose.model('Notification', notificationSchema);
