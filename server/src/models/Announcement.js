import mongoose from 'mongoose';

const announcementSchema = new mongoose.Schema(
  {
    titleEn: { type: String, required: true, trim: true },
    titleTe: { type: String, required: true, trim: true },
    descriptionEn: { type: String, required: true, trim: true },
    descriptionTe: { type: String, required: true, trim: true },
    priority: { type: String, enum: ['low', 'normal', 'high'], default: 'normal' },
    expiryDate: { type: Date },
    attachmentUrl: { type: String, default: '' },
    imageUrl: { type: String, default: '' },
    isPublished: { type: Boolean, default: false },
    category: { type: String, default: 'General', trim: true },
    publishedAt: { type: Date, default: Date.now },
    isActive: { type: Boolean, default: true }
  },
  { timestamps: true }
);

export default mongoose.model('Announcement', announcementSchema);
