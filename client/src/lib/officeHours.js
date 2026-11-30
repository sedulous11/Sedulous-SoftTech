/* India time and whether the office is open (Mon–Fri, 10 AM – 6 PM IST) */
const fmt = new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true });
const parts = new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Kolkata", weekday: "short", hour: "numeric", hour12: false });

export function readOffice(now) {
  const p = Object.fromEntries(fmt.formatToParts(now).map((x) => [x.type, x.value]));
  const q = Object.fromEntries(parts.formatToParts(now).map((x) => [x.type, x.value]));
  const hour = Number(q.hour) % 24;
  const open = !["Sat", "Sun"].includes(q.weekday) && hour >= 10 && hour < 18;
  return { time: `${p.hour}:${p.minute}:${p.second}`, ampm: (p.dayPeriod || "").toUpperCase(), open };
}

