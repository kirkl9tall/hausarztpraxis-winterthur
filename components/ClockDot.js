'use client';
import { useEffect, useState } from 'react';
import { OPEN_DAYS } from '@/data/siteData';
import { zurichTime } from '@/utils/zurichTime';

/* The green dot of the logo at the present time on the clock, on open days only.
   From 6 to 21 h: at other times a clock of twelve hours would put it on an open hour. */
export default function ClockDot({ radius }) {
  const [hour, setHour] = useState(null);
  useEffect(() => {
    const update = () => {
      const now = zurichTime();
      const show = OPEN_DAYS.some((d) => d.day === now.day) && now.hour >= 6 && now.hour < 21;
      setHour(show ? now.hour : null);
    };
    update();
    const timer = setInterval(update, 60000);
    return () => clearInterval(timer);
  }, []);
  if (hour === null) return null;
  return <circle className="clockDot" cy={-radius} r="9" transform={`rotate(${hour * 30})`} />;
}
