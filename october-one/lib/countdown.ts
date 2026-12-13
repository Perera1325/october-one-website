/** The moment of release as a timestamp, or null when anything is missing, invalid or unconfirmed. */
export function releaseInstant(c: { confirmed: boolean; date: string; time: string; timeZone: string }): number | null {
  if (!c.confirmed || !/^\d{4}-\d{2}-\d{2}$/.test(c.date) || !/^([01]\d|2[0-3]):[0-5]\d$/.test(c.time) || !c.timeZone) return null;
  const wall = Date.parse(`${c.date}T${c.time}:00Z`);
  if (Number.isNaN(wall) || !new Date(wall).toISOString().startsWith(c.date)) return null;
  try {
    const format = new Intl.DateTimeFormat("en-US", { timeZone: c.timeZone, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", second: "numeric" });
    const offset = (at: number) => {
      const p = Object.fromEntries(format.formatToParts(at).map((x) => [x.type, Number(x.value)]));
      return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - at;
    };
    return wall - offset(wall - offset(wall)); // second pass handles daylight saving changes
  } catch {
    return null;
  }
}
