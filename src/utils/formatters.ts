export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatRelativeTime(minutesAgo: number): string {
  if (minutesAgo < 60) return `${minutesAgo} mins ago`;
  const hrs = Math.floor(minutesAgo / 60);
  return `${hrs} hr${hrs > 1 ? 's' : ''} ago`;
}
