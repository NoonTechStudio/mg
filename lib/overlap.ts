/** Desk hours are 9:00 to 19:00 India time. Everything is worked out in minutes. */
const DESK = { start: 9 * 60, end: 19 * 60 };
const DAY = 1440;

const zones = [
  { city: "Dubai", tz: "Asia/Dubai" },
  { city: "London", tz: "Europe/London" },
  { city: "Berlin", tz: "Europe/Berlin" },
  { city: "Singapore", tz: "Asia/Singapore" },
  { city: "Sydney", tz: "Australia/Sydney" },
  { city: "New York", tz: "America/New_York" },
];

function offsetMinutes(tz: string, date: Date) {
  const name = new Intl.DateTimeFormat("en-US", { timeZone: tz, timeZoneName: "longOffset" })
    .formatToParts(date)
    .find((p) => p.type === "timeZoneName")!.value;
  const m = name.match(/([+-])(\d{2}):(\d{2})/);
  return m ? (m[1] === "-" ? -1 : 1) * (Number(m[2]) * 60 + Number(m[3])) : 0;
}

const clock = (min: number) =>
  `${String(Math.floor(min / 60)).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;

export function deskHoursAbroad(date = new Date()) {
  const india = offsetMinutes("Asia/Kolkata", date);
  return zones.map(({ city, tz }) => {
    const shift = offsetMinutes(tz, date) - india;
    const start = (DESK.start + shift + DAY) % DAY;
    const end = (DESK.end + shift + DAY) % DAY;
    // A desk day that crosses midnight becomes two bars.
    const bars = start < end ? [[start, end]] : [[0, end], [start, DAY]];
    const shared = bars.reduce(
      (sum, [a, b]) => sum + Math.max(0, Math.min(b, 17 * 60) - Math.max(a, 9 * 60)),
      0,
    );
    return { city, from: clock(start), to: clock(end), bars, sharedHours: shared / 60 };
  });
}
