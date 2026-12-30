/* Weekday (English name) and hour in Zurich, whatever the clock of the visitor says.
   The hour has decimals: 13.5 is half past one. Use it in the browser only. */
export function zurichTime() {
  const parts = new Intl.DateTimeFormat('en-GB', { weekday: 'long', hour: 'numeric', minute: 'numeric', hourCycle: 'h23', timeZone: 'Europe/Zurich' })
    .formatToParts(new Date());
  const get = (type) => parts.find((p) => p.type === type).value;
  return { day: get('weekday'), hour: Number(get('hour')) + Number(get('minute')) / 60 };
}
