export interface Month { month: string; hours: number; completions: number; target_hours: number; target_completions: number; }
export interface Item { name: string; detail: string; score: number; status: string; }
export interface Result { agent: string; summary: Record<string, number>; items: Item[]; }
const r1 = (v: number): number => Math.round(v * 10) / 10;
export function analyze(months: Month[]): Result {
  if (!Array.isArray(months) || months.length === 0) throw new Error("no months");
  let hours = 0, completions = 0, th = 0, tc = 0;
  const items: Item[] = months.map((m) => {
    if (!m.month || !(m.hours >= 0) || !(m.completions >= 0) || !(m.target_hours > 0) || !(m.target_completions > 0))
      throw new Error("invalid month " + m.month);
    hours += m.hours; completions += m.completions; th += m.target_hours; tc += m.target_completions;
    const pct = m.hours / m.target_hours * 100;
    const cpct = m.completions / m.target_completions * 100;
    const status = pct >= 100 ? "ok" : pct >= 85 ? "warn" : "alert";
    return { name: m.month,
      detail: m.hours + "h / " + m.target_hours + "h goal (" + r1(pct) + "%), " + m.completions + " / " + m.target_completions + " completions (" + r1(cpct) + "%)",
      score: r1(Math.min(100, pct)), status };
  });
  const best = months.reduce((b, m) => (m.hours > b.hours ? m : b), months[0]);
  const trend = months.length > 1 ? r1((months[months.length - 1].hours / months[0].hours - 1) * 100) : 0;
  items.push({ name: "Best month: " + best.month, detail: best.hours + " training hours; trend first→last month " + (trend >= 0 ? "+" : "") + trend + "%", score: 100, status: "ok" });
  return { agent: "ara1277",
    summary: { m1: hours, m2: completions, m3: r1(hours / th * 100), m4: r1(completions / tc * 100) },
    items };
}
export const DEMO: Month[] = [
  { month: "Jan", hours: 320, completions: 145, target_hours: 400, target_completions: 180 },
  { month: "Feb", hours: 365, completions: 168, target_hours: 400, target_completions: 180 },
  { month: "Mar", hours: 410, completions: 192, target_hours: 400, target_completions: 180 },
  { month: "Apr", hours: 388, completions: 171, target_hours: 420, target_completions: 190 },
  { month: "May", hours: 455, completions: 214, target_hours: 420, target_completions: 190 },
  { month: "Jun", hours: 472, completions: 228, target_hours: 450, target_completions: 210 },
];
