import { useEffect, useState } from 'react';

function moscowTime(): string {
  try {
    return new Intl.DateTimeFormat('ru-RU', {
      timeZone: 'Europe/Moscow',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return '--:--:--';
  }
}

export function useClock(): string {
  const [time, setTime] = useState(moscowTime);

  useEffect(() => {
    const id = window.setInterval(() => setTime(moscowTime()), 1000);
    return () => window.clearInterval(id);
  }, []);

  return time;
}
