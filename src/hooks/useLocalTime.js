import { useEffect, useState } from 'react';

/**
 * Current time in a given IANA zone, re-rendering once per minute,
 * aligned to the minute boundary so the clock never drifts.
 */
export function useLocalTime(timeZone) {
  const format = () =>
    new Intl.DateTimeFormat('en-GB', { timeZone, hour: '2-digit', minute: '2-digit' }).format(
      new Date()
    );
  const [time, setTime] = useState(format);

  useEffect(() => {
    let interval;
    const tick = () => setTime(format());
    const timeout = setTimeout(
      () => {
        tick();
        interval = setInterval(tick, 60_000);
      },
      60_000 - (Date.now() % 60_000)
    );
    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeZone]);

  return time;
}
