'use client';
import { useEffect, useState } from 'react';

/* The green dot of the logo, only on a day when the practice is open. The day comes from the clock
   in Zurich, in the visitor's browser, because the pages are built once and not every morning. */
export default function Today({ day }) {
  const [today, setToday] = useState(false);
  useEffect(() => {
    const name = new Intl.DateTimeFormat('en-US', { weekday: 'long', timeZone: 'Europe/Zurich' }).format(new Date());
    setToday(name === day);
  }, [day]);
  return today ? <span className="today">Heute</span> : null;
}
