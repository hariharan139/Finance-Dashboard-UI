export const toTrendChartData = (monthlyTrend) =>
  monthlyTrend.map((item) => ({
    ...item,
    label: new Date(`${item.month}-01`).toLocaleDateString("en-US", { month: "short", year: "2-digit" }),
  }));

export const toPieChartData = (categoryBreakdown) =>
  categoryBreakdown.map((item) => ({ name: item.name, value: item.value }));
