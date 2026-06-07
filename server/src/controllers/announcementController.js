import Announcement from '../models/Announcement.js';
import { createPublishNotification } from '../utils/notifications.js';

export async function listAnnouncements(req, res) {
  const query = req.user?.role === 'admin' ? { isActive: true } : { isActive: true, isPublished: true };
  const announcements = await Announcement.find(query).sort({ publishedAt: -1 });
  res.json(announcements);
}

export async function createAnnouncement(req, res) {
  const announcement = await Announcement.create(req.body);
  res.status(201).json(announcement);
}

export async function updateAnnouncement(req, res) {
  const announcement = await Announcement.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(announcement);
}

export async function deleteAnnouncement(req, res) {
  await Announcement.findByIdAndUpdate(req.params.id, { isActive: false });
  res.json({ message: 'Announcement deleted' });
}

export async function publishAnnouncement(req, res) {
  const announcement = await Announcement.findByIdAndUpdate(
    req.params.id,
    { isPublished: true, publishedAt: new Date() },
    { new: true }
  );
  await createPublishNotification({
    type: 'announcement',
    titleEn: 'New Announcement',
    titleTe: 'కొత్త ప్రకటన',
    messageEn: announcement.titleEn,
    messageTe: announcement.titleTe,
    link: '/announcements'
  });
  res.json(announcement);
}

export async function unpublishAnnouncement(req, res) {
  const announcement = await Announcement.findByIdAndUpdate(req.params.id, { isPublished: false }, { new: true });
  res.json(announcement);
}
