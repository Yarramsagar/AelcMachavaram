import User from '../models/User.js';

export async function listMembers(req, res) {
  const members = await User.find({ role: 'member' }).select('-password').sort({ createdAt: -1 });
  res.json(members);
}
