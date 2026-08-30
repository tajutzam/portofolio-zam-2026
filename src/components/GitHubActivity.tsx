type Contribution = {
  count: number;
  date: string;
  level: 0 | 1 | 2 | 3 | 4;
};

type ApiResponse = {
  contributions: Contribution[];
  total: { lastYear: number };
};

// level → background color (matches GitHub's palette, adapted to dark theme)
const LEVEL_COLORS: Record<number, string> = {
  0: "var(--border)",
  1: "#0e4429",
  2: "#006d32",
  3: "#26a641",
  4: "#39d353",
};

const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const DAYS = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

function buildWeeks(contributions: Contribution[]): (Contribution | null)[][] {
  if (!contributions.length) return [];

  // pad the start so first day falls on correct weekday
  const firstDate = new Date(contributions[0].date + "T00:00:00Z");
  const startPad = firstDate.getUTCDay(); // 0 = Sun

  const cells: (Contribution | null)[] = [
    ...Array(startPad).fill(null),
    ...contributions,
  ];

  const weeks: (Contribution | null)[][] = [];
  for (let i = 0; i < cells.length; i += 7) {
    weeks.push(cells.slice(i, i + 7));
  }
  return weeks;
}

function buildMonthLabels(weeks: (Contribution | null)[][]): { label: string; col: number }[] {
  const seen = new Set<string>();
  const labels: { label: string; col: number }[] = [];

  weeks.forEach((week, col) => {
    const firstReal = week.find((d) => d !== null) as Contribution | undefined;
    if (!firstReal) return;
    const d = new Date(firstReal.date + "T00:00:00Z");
    const key = `${d.getUTCFullYear()}-${d.getUTCMonth()}`;
    if (!seen.has(key)) {
      seen.add(key);
      labels.push({ label: MONTHS[d.getUTCMonth()], col });
    }
  });

  return labels;
}

async function fetchContributions(): Promise<ApiResponse | null> {
  try {
    const res = await fetch(
      "https://github-contributions-api.jogruber.de/v4/tajutzam?y=last",
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

export default async function GitHubActivity() {
  const data = await fetchContributions();

  if (!data) {
    return null; // fail silently — section just disappears if API is down
  }

  const weeks = buildWeeks(data.contributions);
  const monthLabels = buildMonthLabels(weeks);
  const total = data.total.lastYear;

  const CELL = 13; // px — cell size + gap combined
  const GAP = 3;
  const SIZE = CELL - GAP; // actual square size

  return (
    <section
      id="activity"
      className="border-t"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="max-w-5xl mx-auto px-6 py-16 sm:py-24">
        <div className="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-10 sm:gap-20">

          <div className="flex flex-col gap-2">
            <span className="label">Activity</span>
          </div>

          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-1">
              <p className="text-sm" style={{ color: "var(--fg-dim)" }}>
                <span style={{ color: "var(--fg)" }} className="font-medium">{total.toLocaleString()}</span>{" "}
                contributions in the last year
              </p>
              <a
                href="https://github.com/tajutzam"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[11px] transition-colors duration-200 hover:text-[var(--accent)]"
                style={{ color: "var(--fg-dimmer)", letterSpacing: "0.08em" }}
              >
                github.com/tajutzam ↗
              </a>
            </div>

            {/* heatmap */}
            <div style={{ overflowX: "auto", overflowY: "hidden" }}>
              <svg
                width={weeks.length * CELL + 32}
                height={7 * CELL + 20}
                style={{ display: "block" }}
              >
                {/* month labels */}
                {monthLabels.map(({ label, col }) => (
                  <text
                    key={`${label}-${col}`}
                    x={col * CELL + 32}
                    y={10}
                    fontSize={9}
                    fill="var(--fg-dimmer)"
                    fontFamily="var(--font-geist-mono), monospace"
                  >
                    {label}
                  </text>
                ))}

                {/* day-of-week labels (Mon / Wed / Fri) */}
                {[1, 3, 5].map((dayIndex) => (
                  <text
                    key={dayIndex}
                    x={0}
                    y={20 + dayIndex * CELL + SIZE / 2 + 3}
                    fontSize={9}
                    fill="var(--fg-dimmer)"
                    fontFamily="var(--font-geist-mono), monospace"
                  >
                    {DAYS[dayIndex].slice(0, 3)}
                  </text>
                ))}

                {/* cells */}
                {weeks.map((week, colIdx) =>
                  week.map((day, rowIdx) => {
                    if (!day) return null;
                    return (
                      <rect
                        key={day.date}
                        x={colIdx * CELL + 32}
                        y={20 + rowIdx * CELL}
                        width={SIZE}
                        height={SIZE}
                        rx={2}
                        ry={2}
                        fill={LEVEL_COLORS[day.level]}
                        style={{ cursor: "default" }}
                      >
                        <title>
                          {day.count === 0
                            ? `No contributions on ${day.date}`
                            : `${day.count} contribution${day.count > 1 ? "s" : ""} on ${day.date}`}
                        </title>
                      </rect>
                    );
                  })
                )}
              </svg>
            </div>

            {/* legend */}
            <div className="flex items-center gap-2">
              <span
                className="font-mono"
                style={{ fontSize: "10px", color: "var(--fg-dimmer)", letterSpacing: "0.06em" }}
              >
                Less
              </span>
              {[0, 1, 2, 3, 4].map((level) => (
                <svg key={level} width={SIZE} height={SIZE}>
                  <rect
                    width={SIZE}
                    height={SIZE}
                    rx={2}
                    ry={2}
                    fill={LEVEL_COLORS[level]}
                  />
                </svg>
              ))}
              <span
                className="font-mono"
                style={{ fontSize: "10px", color: "var(--fg-dimmer)", letterSpacing: "0.06em" }}
              >
                More
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
