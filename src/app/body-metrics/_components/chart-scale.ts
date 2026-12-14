export type ChartPoint = {
  id: string;
  date: number;
  weight: number;
  bodyFat: number | null;
};

// Marcas em números redondos que cobrem todos os valores
export function getTicks(values: number[], count = 4): number[] {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const rawStep = Math.max(max - min, 2) / (count - 1);
  const magnitude = 10 ** Math.floor(Math.log10(rawStep));
  const step =
    [1, 2, 5, 10].map((n) => n * magnitude).find((n) => n >= rawStep) ??
    rawStep;

  let first = Math.floor(min / step);
  let last = Math.ceil(max / step);
  if (first === last) {
    first -= 1;
    last += 1;
  }

  return Array.from({ length: last - first + 1 }, (_, i) =>
    Number(((first + i) * step).toFixed(2)),
  );
}

export function scaleLinear(
  [min, max]: [number, number],
  [start, end]: [number, number],
) {
  return (value: number) =>
    max === min
      ? (start + end) / 2
      : start + ((value - min) / (max - min)) * (end - start);
}
