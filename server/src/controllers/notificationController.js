import Notification from '../models/Notification.js';

export async function listNotifications(req, res) {
  const notifications = await Notification.find({ isActive: true }).sort({ createdAt: -1 }).limit(50);
  res.json(notifications);
}

export async function createNotification(req, res) {
  const notification = await Notification.create(req.body);
  res.status(201).json(notification);
}

export async function deleteNotification(req, res) {
  await Notification.findByIdAndDelete(req.params.id);
  res.json({ message: 'Notification deleted' });
}
