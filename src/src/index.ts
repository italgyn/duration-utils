const UNITS = [
  ["d", 86_400_000],
  ["h", 3_600_000],
  ["m", 60_000],
  ["s", 1_000],
  ["ms", 1],
] as const;

const UNIT_MS = new Map<string, number>(UNITS);

/** Parse a duration such as "1h 30m" into milliseconds. */
export function parseDuration(input: string): number {
  const text = input.trim().toLowerCase();

  if (!/^(\d+(\.\d+)?\s*(ms|d|h|m|s)\s*)+$/.test(text)) {
    throw new TypeError(`Invalid duration: "${input}"`);
  }

  let total = 0;
  for (const [, value, unit] of text.matchAll(/(\d+(?:\.\d+)?)\s*(ms|d|h|m|s)/g)) {
    total += Number(value) * UNIT_MS.get(unit)!;
  }
  return total;
}

/** Format milliseconds as a duration such as "1h 30m". */
export function formatDuration(ms: number): string {
  if (!Number.isFinite(ms) || ms < 0) {
    throw new RangeError("Duration must be a non-negative finite number");
  }

  let remaining = Math.round(ms);
  const parts: string[] = [];

  for (const [unit, size] of UNITS) {
    const count = Math.floor(remaining / size);
    if (count > 0) {
      parts.push(`${count}${unit}`);
      remaining -= count * size;
    }
  }
  return parts.join(" ") || "0ms";
}
