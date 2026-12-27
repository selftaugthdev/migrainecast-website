/** NIST conventional inHg = 3386.389 Pa = 33.86389 hPa. */
export const HPA_PER_INHG = 33.86389;
export const pressureUnits = ["hPa", "mbar", "inHg"] as const;
export type PressureUnit = typeof pressureUnits[number];
export type Reading = { id: number; value: string; unit: PressureUnit; timestamp: string };
export type Point = Reading & { hpa: number; time: number | null };
const HOUR_MS = 3600000;
const DAY_MS = 24 * HOUR_MS;

export function toHpa(value: string, unit: PressureUnit): number | null {
  const clean = value.trim().replace(",", ".");
  if (!/^\d+(?:\.\d+)?$/.test(clean)) return null;
  const n = Number(clean);
  const hpa = unit === "inHg" ? n * HPA_PER_INHG : n;
  // Broad technical input bound for surface/station atmospheric readings,
  // not a weather or health warning threshold.
  return Number.isFinite(hpa) && hpa > 0 && hpa <= 2000 ? hpa : null;
}
export function fromHpa(hpa: number, unit: PressureUnit): number {
  return unit === "inHg" ? hpa / HPA_PER_INHG : hpa;
}
/** Input is explicitly UTC; no local timezone or daylight-saving ambiguity. */
export function parseUtc(timestamp: string): number | null {
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(timestamp)) return null;
  const ms = Date.parse(timestamp + ":00Z");
  return Number.isFinite(ms) && new Date(ms).toISOString().slice(0, 16) === timestamp ? ms : null;
}
export function calculatePressure(readings: Reading[]) {
  const points: Point[] = [];
  const invalidIds: number[] = [];
  for (const reading of readings) {
    const hpa = toHpa(reading.value, reading.unit);
    if (hpa === null) invalidIds.push(reading.id);
    else points.push({ ...reading, hpa, time: parseUtc(reading.timestamp) });
  }
  const timed = points.length > 1 && points.every(p => p.time !== null) &&
    new Set(points.map(p => p.time)).size === points.length && invalidIds.length === 0;
  if (timed) points.sort((a,b) => a.time! - b.time!);
  const complete = points.length >= 2 && invalidIds.length === 0;
  const first = points[0];
  const last = points.at(-1);
  const change = complete ? last!.hpa - first.hpa : null;
  const hours = complete && timed ? (last!.time! - first.time!) / HOUR_MS : null;
  const meanRate = change !== null && hours !== null ? change / hours : null;
  const earlier = timed && last ? points.find(p => p.time === last.time! - DAY_MS) : undefined;
  const exact24HourChange = earlier && last ? last.hpa - earlier.hpa : null;
  return { points, invalidIds, timed, complete, change, hours, meanRate, exact24HourChange };
}
