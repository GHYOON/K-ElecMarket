export function formatKrw(value: number): string {
  const rounded = Math.round(value);
  return rounded.toLocaleString("ko-KR");
}

export function formatPercent(value: number, digits = 0): string {
  return `${(value * 100).toFixed(digits)}%`;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}
