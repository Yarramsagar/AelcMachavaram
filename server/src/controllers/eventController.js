import Event from '../models/Event.js';
import { createPublishNotification } from '../utils/notifications.js';

export async function listEvents(req, res) {
  const query =
    req.user?.role === 'admin'
      ? { isActive: true }
      : { isActive: true, isPublished: true, startsAt: { $gte: new Date() } };
  const events = await Event.find(query).sort({
    startsAt: 1
  });
  res.json(events);
}

export async function createEvent(req, res) {
  const event = await Event.create(req.body);
  res.status(201).json(event);
}

export async function updateEvent(req, res) {
  const event = await Event.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(event);
}

export async function deleteEvent(req, res) {
  await Event.findByIdAndUpdate(req.params.id, { isActive: false });
  res.json({ message: 'Event deleted' });
}

export async function publishEvent(req, res) {
  const event = await Event.findByIdAndUpdate(req.params.id, { isPublished: true }, { new: true });
  await createPublishNotification({
    type: 'event',
    titleEn: 'New Event Published',
    titleTe: 'కొత్త కార్యక్రమం ప్రచురించబడింది',
    messageEn: event.titleEn,
    messageTe: event.titleTe,
    link: '/events'
  });
  res.json(event);
}

export async function unpublishEvent(req, res) {
  const event = await Event.findByIdAndUpdate(req.params.id, { isPublished: false }, { new: true });
  res.json(event);
}
