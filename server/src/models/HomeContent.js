import mongoose from 'mongoose';

const localizedTextSchema = new mongoose.Schema(
  {
    en: { type: String, default: '' },
    te: { type: String, default: '' }
  },
  { _id: false }
);

const homeContentSchema = new mongoose.Schema(
  {
    welcomeTitle: localizedTextSchema,
    welcomeDescription: localizedTextSchema,
    heroBanner: localizedTextSchema,
    heroBannerImage: { type: String, default: '' },
    pastorMessage: localizedTextSchema,
    vision: localizedTextSchema,
    mission: localizedTextSchema,
    address: localizedTextSchema,
    phone: { type: String, default: '' },
    email: { type: String, default: '' },
    socialLinks: {
      facebook: { type: String, default: '' },
      youtube: { type: String, default: '' },
      instagram: { type: String, default: '' }
    },
    footerContent: localizedTextSchema
  },
  { timestamps: true }
);

export default mongoose.model('HomeContent', homeContentSchema);
