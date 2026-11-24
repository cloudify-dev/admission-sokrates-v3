/**
 * Excel-like series for drag-fill (autofill).
 *
 * Given the values of the cells the user dragged from (in order) and how many cells are being
 * filled, returns the values to write, or null to keep the plain copy of the pattern:
 * - numbers (or numeric text): 2+ values with a constant step continue the series
 *   (1, 2, 3 -> 4, 5, 6); a single number is copied, like Excel
 * - text ending in a number ("SPP 1"): counts up by 1, or by the constant step of 2+ values
 * - ISO dates (YYYY-MM-DD): count up by 1 day, or by the constant step of 2+ dates
 * Filling upwards continues the series backwards (3, 4, 5 dragged up -> 2, 1, 0).
 */
export function fillSeries(source: any[], count: number, direction: 'down' | 'up'): any[] | null {
  if (!source.length || count <= 0 || source.some((value) => value === null || value === undefined || value === '')) {
    return null;
  }
  const ordered = direction === 'down' ? source : [...source].reverse();
  const result = numberSeries(ordered, count) ?? dateSeries(ordered, count) ?? textNumberSeries(ordered, count);
  return result;
}

function numberSeries(values: any[], count: number): any[] | null {
  if (values.length < 2 || !values.every(isNumeric)) return null;
  const numbers = values.map(Number);
  const step = constantStep(numbers);
  if (step === null) return null;
  const asText = typeof values[values.length - 1] === 'string';
  const last = numbers[numbers.length - 1];
  return range(count).map((i) => {
    const next = roundFloat(last + step * (i + 1));
    return asText ? String(next) : next;
  });
}

function dateSeries(values: any[], count: number): any[] | null {
  if (!values.every((value) => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value))) return null;
  // Same day of month on every date (e.g. 2026-07-01, 2026-08-01): step by months, like Excel.
  const dayOfMonth = values[0].slice(8, 10);
  if (values.length > 1 && values.every((value) => value.slice(8, 10) === dayOfMonth)) {
    const months = values.map((value) => +value.slice(0, 4) * 12 + (+value.slice(5, 7) - 1));
    const monthStep = constantStep(months);
    if (monthStep) {
      const lastMonth = months[months.length - 1];
      return range(count).map((i) => {
        const month = lastMonth + monthStep * (i + 1);
        const year = Math.floor(month / 12);
        const monthIndex = month - year * 12;
        const lastDay = new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate();
        const day = Math.min(+dayOfMonth, lastDay);
        return `${String(year).padStart(4, '0')}-${String(monthIndex + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      });
    }
  }

  const days = values.map((value) => Date.UTC(+value.slice(0, 4), +value.slice(5, 7) - 1, +value.slice(8, 10)) / 86400000);
  if (days.some((day) => Number.isNaN(day))) return null;
  const step = values.length === 1 ? 1 : constantStep(days);
  if (step === null) return null;
  const last = days[days.length - 1];
  return range(count).map((i) => new Date((last + step * (i + 1)) * 86400000).toISOString().slice(0, 10));
}

function textNumberSeries(values: any[], count: number): any[] | null {
  const parts = values.map((value) => (typeof value === 'string' ? /^(.*\D)(\d+)$/.exec(value) : null));
  if (parts.some((part) => !part)) return null;
  const prefix = parts[0][1];
  if (parts.some((part) => part[1] !== prefix)) return null;
  const numbers = parts.map((part) => Number(part[2]));
  const step = values.length === 1 ? 1 : constantStep(numbers);
  if (step === null) return null;
  const width = parts[parts.length - 1][2].length;
  const last = numbers[numbers.length - 1];
  return range(count).map((i) => {
    const next = last + step * (i + 1);
    // Keep zero padding ("Item 01" -> "Item 02"); negative numbers stop the padding.
    return `${prefix}${next < 0 ? next : String(next).padStart(width, '0')}`;
  });
}

function constantStep(numbers: number[]): number | null {
  const step = roundFloat(numbers[1] - numbers[0]);
  for (let i = 2; i < numbers.length; i++) {
    if (roundFloat(numbers[i] - numbers[i - 1]) !== step) return null;
  }
  return step;
}

function isNumeric(value: any): boolean {
  if (typeof value === 'number') return Number.isFinite(value);
  return typeof value === 'string' && /^-?\d+(\.\d+)?$/.test(value.trim());
}

function roundFloat(value: number): number {
  return Math.round(value * 1e9) / 1e9;
}

function range(count: number): number[] {
  return Array.from({ length: count }, (_, i) => i);
}
