import Notification from '../models/Notification.js';

export async function createPublishNotification({ type, titleEn, titleTe, messageEn, messageTe, link }) {
  return Notification.create({
    type,
    titleEn,
    titleTe,
    messageEn,
    messageTe,
    link,
    isActive: true
  });
}
