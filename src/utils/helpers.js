export const quotes = [
  'Discipline is choosing what you want most over what you want now.',
  'Small focus sessions build big outcomes.',
  'Consistency beats intensity when intensity is inconsistent.',
  'One session at a time. Momentum compounds.'
];

export const formatTimer = (seconds) => {
  const mins = String(Math.floor(seconds / 60)).padStart(2, '0');
  const secs = String(seconds % 60).padStart(2, '0');
  return `${mins}:${secs}`;
};
