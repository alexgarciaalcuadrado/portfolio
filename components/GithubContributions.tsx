import Link from "next/link";
import SectionHeader from "@/components/ui/SectionHeader";
import { githubUsername } from "@/lib/data";

interface Contribution {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface ContributionsResponse {
  total: { lastYear: number };
  contributions: Contribution[];
}

interface Week {
  // Always 7 slots (Sunday → Saturday); null = day outside the range.
  days: (Contribution | null)[];
  monthLabel: string | null;
  // Number of week columns in this month's block (label is centered over it).
  monthSpan: number;
}

const LEVEL_COLORS = [
  "bg-[#2a2a2a]",
  "bg-purple-900",
  "bg-purple-700",
  "bg-purple-500",
  "bg-orange-400",
];

const CELL = "w-[11px] h-[11px] rounded-[2px]";

// Dates are plain "YYYY-MM-DD"; parse as UTC so the weekday never shifts.
const parseDate = (date: string) => new Date(`${date}T00:00:00Z`);

const formatLong = (date: string) =>
  parseDate(date).toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const buildWeeks = (contributions: Contribution[]): Week[] => {
  const weeks: Week[] = [];
  let days: (Contribution | null)[] = Array(
    parseDate(contributions[0].date).getUTCDay(),
  ).fill(null);

  const flush = () => {
    if (days.length) {
      while (days.length < 7) days.push(null);
      weeks.push({ days, monthLabel: null, monthSpan: 1 });
      days = [];
    }
  };

  contributions.forEach((day) => {
    days.push(day);
    if (days.length === 7) flush();
  });
  flush();

  // Assign each week to the month that holds most of it (its Thursday), group
  // consecutive weeks into month blocks, and label each block once, centered
  // over its columns.
  const monthOf = (w: Week) => {
    const ref = w.days[4] ?? [...w.days].reverse().find(Boolean) ?? w.days.find(Boolean);
    return ref ? parseDate(ref.date).getUTCMonth() : -1;
  };
  let start = 0;
  weeks.forEach((_, i) => {
    const isEnd = i === weeks.length - 1 || monthOf(weeks[i + 1]) !== monthOf(weeks[i]);
    if (!isEnd) return;
    const span = i - start + 1;
    // A 1-column block at the very start has no room for a label.
    if (!(start === 0 && span < 2)) {
      weeks[start].monthLabel = MONTH_NAMES[monthOf(weeks[start])];
      weeks[start].monthSpan = span;
    }
    start = i + 1;
  });
  return weeks;
};

// Public, token-less proxy of GitHub's contribution calendar.
const getContributions = async (): Promise<ContributionsResponse | null> => {
  try {
    const res = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${githubUsername}?y=last`,
      { next: { revalidate: 60 * 60 * 12 } },
    );
    if (!res.ok) return null;
    const data: ContributionsResponse = await res.json();
    return data.contributions?.length ? data : null;
  } catch {
    return null;
  }
};

const tooltipText = (day: Contribution) =>
  day.count === 0
    ? `No contributions on ${formatLong(day.date)}`
    : `${day.count} contribution${day.count === 1 ? "" : "s"} on ${formatLong(day.date)}`;

const GithubContributions = async () => {
  const data = await getContributions();
  const profileUrl = `https://github.com/${githubUsername}`;
  const weeks = data ? buildWeeks(data.contributions) : [];

  return (
    // relative + z-[2]: the fixed star canvas (z-[1]) would otherwise cover this section and swallow hover/click.
    <section id="github" className="relative z-[2]">
      <SectionHeader title="GITHUB" subtitle="CODE CONTRIBUTIONS" />
      <div className="container mx-auto 2xl">
        {data ? (
          <>
            <p className="text-gray-300 text-center pb-5">
              <span className="font-semibold text-white">
                {data.total.lastYear.toLocaleString("en-US")}
              </span>{" "}
              contributions in the last year
            </p>

            {/* pt-14 leaves room for tooltips above the top row (scroll box clips overflow) */}
            <div className="overflow-x-auto pt-14 pb-2 pr-6">
              <div className="flex w-max mx-auto gap-[3px] text-xs text-gray-400">
                {/* Weekday labels */}
                <div className="flex flex-col gap-[3px] pr-2">
                  <div className="h-4" aria-hidden />
                  {["", "Mon", "", "Wed", "", "Fri", ""].map((label, i) => (
                    <div key={i} className="h-[11px] leading-[11px] text-right">
                      {label}
                    </div>
                  ))}
                </div>

                {weeks.map((week, wi) => {
                  const tooltipAlign =
                    wi < 3
                      ? "left-0"
                      : wi >= weeks.length - 3
                        ? "right-0"
                        : "left-1/2 -translate-x-1/2";
                  return (
                    <div key={wi} className="flex flex-col gap-[3px]">
                      <div className="relative h-4 leading-4">
                        {week.monthLabel && (
                          <span
                            className="absolute top-0 whitespace-nowrap -translate-x-1/2"
                            style={{ left: (week.monthSpan * 14 - 3) / 2 }}
                          >
                            {week.monthLabel}
                          </span>
                        )}
                      </div>
                      {week.days.map((day, di) =>
                        day ? (
                          <div
                            key={day.date}
                            className="relative group"
                            aria-label={tooltipText(day)}
                          >
                            <div
                              className={`${CELL} ${LEVEL_COLORS[day.level]} group-hover:ring-1 group-hover:ring-white/70`}
                            />
                            <div
                              role="tooltip"
                              className={`pointer-events-none absolute bottom-full mb-2 hidden group-hover:block z-10 whitespace-nowrap rounded-md border border-white/20 bg-black px-3 py-1.5 text-xs text-white shadow-lg ${tooltipAlign}`}
                            >
                              <span className="font-semibold">
                                {day.count === 0
                                  ? "No contributions"
                                  : `${day.count} contribution${day.count === 1 ? "" : "s"}`}
                              </span>
                              <span className="text-gray-400">
                                {" "}
                                on {formatLong(day.date)}
                              </span>
                            </div>
                          </div>
                        ) : (
                          <div
                            key={`empty-${wi}-${di}`}
                            className={CELL}
                            aria-hidden
                          />
                        ),
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center justify-end gap-1 pt-3 text-xs text-gray-400">
              Less
              {LEVEL_COLORS.map((color) => (
                <span key={color} className={`${CELL} ${color}`} />
              ))}
              More
            </div>
          </>
        ) : (
          <p className="text-gray-300 text-center">
            Contribution data is unavailable right now.
          </p>
        )}
        <div className="flex justify-center pt-5 pb-10">
          <Link
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-3xl text-white font-semibold hover:bg-white hover:text-black py-3 px-10 border-[0.1px] border-white hover:border-transparent"
          >
            View GitHub profile
          </Link>
        </div>
      </div>
    </section>
  );
};

export default GithubContributions;
