import { scaleLinear } from "@/app/body-metrics/_components/chart-scale";
import { cn } from "@/lib/utils";

const WIDTH = 96;
const HEIGHT = 36;
const PADDING = 5;

export default function Sparkline({
  values,
  colorClass,
}: {
  values: number[];
  colorClass: string;
}) {
  if (values.length < 2) return null;

  const x = scaleLinear([0, values.length - 1], [PADDING, WIDTH - PADDING]);
  const y = scaleLinear(
    [Math.min(...values), Math.max(...values)],
    [HEIGHT - PADDING, PADDING],
  );
  const lastIndex = values.length - 1;

  return (
    <svg
      aria-hidden
      width={WIDTH}
      height={HEIGHT}
      className={cn("shrink-0", colorClass)}
    >
      <polyline
        points={values.map((value, i) => `${x(i)},${y(value)}`).join(" ")}
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx={x(lastIndex)}
        cy={y(values[lastIndex])}
        r={4}
        fill="currentColor"
      />
    </svg>
  );
}
