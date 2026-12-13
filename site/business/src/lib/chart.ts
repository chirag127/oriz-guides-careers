const PREFIX_UNITS = new Set(['₹', '$', '€', '£']);

export function formatValue(value: number, unit?: string): string {
  const number = value.toLocaleString('en-IN');
  if (!unit) return number;
  if (PREFIX_UNITS.has(unit)) return `${unit}${number}`;
  if (unit === '%') return `${number}%`;
  return `${number} ${unit}`;
}
