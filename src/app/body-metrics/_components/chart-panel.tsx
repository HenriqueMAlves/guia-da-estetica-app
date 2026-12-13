import { getTicks, scaleLinear } from "./chart-scale";

const PANEL_HEIGHT = 170;
const PADDING_Y = 10;
const MAX_DOTS = 30;
export const PLOT_LEFT = 40;
export const PLOT_RIGHT = 14;

type Props = {
  label: string;
  width: number;
  points: { id: string; date: number; value: number }[];
  activeId?: string;
  activeX?: number;
  x: (date: number) => number;
  format: (value: number) => string;
  colorClass: string;
};

export default function ChartPanel({
  label,
  width,
  points,
  activeId,
  activeX,
  x,
  format,
  colorClass,
}: Props) {
  const ticks = getTicks(points.map((point) => point.value));
  const bottom = PANEL_HEIGHT - PADDING_Y;
  const y = scaleLinear(
    [ticks[0], ticks[ticks.length - 1]],
    [bottom, PADDING_Y],
  );
  const line = points
    .map((point, i) => `${i ? "L" : "M"}${x(point.date)},${y(point.value)}`)
    .join("");
  const first = points[0];
  const last = points[points.length - 1];
  const dots = points.filter(
    (point) =>
      points.length <= MAX_DOTS || point === last || point.id === activeId,
  );

  return (
    <svg
      role="img"
      aria-label={label}
      width={width}
      height={PANEL_HEIGHT}
      className="block"
    >
      {ticks.map((tick) => (
        <g key={tick}>
          <line
            x1={PLOT_LEFT}
            x2={width - PLOT_RIGHT}
            y1={y(tick)}
            y2={y(tick)}
            className="stroke-foreground/10"
          />
          <text
            x={PLOT_LEFT - 8}
            y={y(tick)}
            textAnchor="end"
            dominantBaseline="central"
            className="fill-muted-foreground text-[11px] tabular-nums"
          >
            {format(tick)}
          </text>
        </g>
      ))}

      {activeX !== undefined && (
        <line
          x1={activeX}
          x2={activeX}
          y1={0}
          y2={PANEL_HEIGHT}
          className="stroke-foreground/40"
        />
      )}

      <g className={colorClass}>
        {points.length > 1 && (
          <>
            <path
              d={`${line}L${x(last.date)},${bottom}L${x(first.date)},${bottom}Z`}
              fill="currentColor"
              opacity={0.1}
            />
            <path
              d={line}
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        )}
        {dots.map((point) => (
          <circle
            key={point.id}
            cx={x(point.date)}
            cy={y(point.value)}
            r={point.id === activeId ? 7 : 5}
            fill="currentColor"
            strokeWidth={2}
            className="stroke-card"
          />
        ))}
      </g>
    </svg>
  );
}
