export const mockAlerts = [
  { id: '2024AA0101', timeAgo: '10 min ago' },
  { id: '2025AB7121', timeAgo: '10 min ago' },
  { id: '2026AM5784', timeAgo: '10 min ago' },
];

export const mockMessages = [
  {
    id: 1,
    sender: 'system', // 'system', 'user', or 'client'
    text: 'There is a critical individual who needs help! Press 0 to decline and 1 to connect.',
    isOwn: false,
  },
  {
    id: 2,
    sender: 'user',
    text: '1',
    isOwn: true,
  },
  {
    id: 3,
    sender: 'client',
    text: 'Hello doctor. I feel anxious.',
    isOwn: false,
  },
];

export const mockProfile = {
  name: 'Dr. Chandrashekhar Verma',
  email: 'cverma2020@mannrakshak.com',
  mobile: '67*** **547',
  role: 'Counsellor',
};
