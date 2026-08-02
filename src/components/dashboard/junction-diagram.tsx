export type JunctionLayout =
  | "cross"
  | "offset"
  | "t"
  | "y"
  | "five-arm"
  | "slip"
  | "compact"
  | "arterial"
  | "t-reverse"
  | "skew"
  | "roundabout"
  | "large";

const layoutArms: Record<JunctionLayout, number[]> = {
  cross: [0, 90, 180, 270],
  offset: [0, 80, 180, 260],
  t: [0, 180, 270],
  "t-reverse": [90, 180, 0],
  y: [30, 150, 270],
  "five-arm": [0, 72, 144, 216, 288],
  slip: [0, 90, 180, 270, 315],
  compact: [0, 90, 180, 270],
  arterial: [0, 90, 180, 270],
  skew: [10, 100, 190, 280],
  roundabout: [0, 90, 180, 270],
  large: [0, 60, 120, 180, 240, 300],
};

const CENTER = 100;
const ARM_LENGTH = 84;

function armEndpoint(angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: CENTER + ARM_LENGTH * Math.cos(rad),
    y: CENTER + ARM_LENGTH * Math.sin(rad),
  };
}

export function JunctionDiagram({
  layout,
  phaseLabels,
  siteLabel,
  siteType,
  phaseCount,
}: {
  layout: JunctionLayout;
  phaseLabels: string[];
  siteLabel: string;
  siteType: string;
  phaseCount: number;
}) {
  const angles = layoutArms[layout] ?? layoutArms.cross;
  const isRoundabout = layout === "roundabout";

  return (
    <div className="flex flex-col items-center gap-2">
      <svg viewBox="0 0 200 200" className="w-full max-w-72" aria-hidden>
        {angles.map((angle) => {
          const end = armEndpoint(angle);
          return (
            <line
              key={angle}
              x1={CENTER}
              y1={CENTER}
              x2={end.x}
              y2={end.y}
              stroke="var(--color-border)"
              strokeWidth={14}
              strokeLinecap="round"
            />
          );
        })}

        {isRoundabout ? (
          <circle
            cx={CENTER}
            cy={CENTER}
            r={26}
            fill="var(--color-muted)"
            stroke="var(--color-border)"
            strokeWidth={3}
          />
        ) : null}

        <circle
          cx={CENTER}
          cy={CENTER}
          r={isRoundabout ? 14 : 22}
          fill="var(--color-accent)"
        />

        {angles.map((angle, index) => {
          const end = armEndpoint(angle);
          const label = phaseLabels[index % phaseLabels.length];
          return (
            <g key={`node-${angle}`}>
              <circle cx={end.x} cy={end.y} r={13} fill="var(--color-card)" stroke="var(--color-accent)" strokeWidth={2.5} />
              <text
                x={end.x}
                y={end.y + 4}
                textAnchor="middle"
                fontSize={12}
                fontWeight={700}
                fill="var(--color-foreground)"
              >
                {label}
              </text>
            </g>
          );
        })}
      </svg>
      <div className="text-center">
        <div className="text-xs font-bold text-accent">
          {siteLabel} · {phaseCount} phases
        </div>
        <div className="text-xs text-muted-foreground">{siteType}</div>
      </div>
    </div>
  );
}
