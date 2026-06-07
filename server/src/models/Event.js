import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema(
  {
    titleEn: { type: String, required: true, trim: true },
    titleTe: { type: String, required: true, trim: true },
    descriptionEn: { type: String, trim: true },
    descriptionTe: { type: String, trim: true },
    startsAt: { type: Date, required: true },
    eventTime: { type: String, default: '' },
    location: { type: String, default: 'AELC Machavaram Church', trim: true },
    venue: { type: String, default: 'AELC Machavaram Church', trim: true },
    bannerImage: { type: String, default: '' },
    isPublished: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true }
  },
  { timestamps: true }
);

export default mongoose.model('Event', eventSchema);
