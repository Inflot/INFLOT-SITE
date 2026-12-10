const calendar = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Europe/Moscow',
  month: 'numeric',
  day: 'numeric',
});

export function isChristmasIconSeason(date = new Date()): boolean {
  const parts = calendar.formatToParts(date);
  const month = Number(parts.find((part) => part.type === 'month')?.value);
  const day = Number(parts.find((part) => part.type === 'day')?.value);

  return (month === 12 && day >= 10) || (month === 1 && day <= 18);
}
