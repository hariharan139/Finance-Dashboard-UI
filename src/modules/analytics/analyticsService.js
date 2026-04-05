import { getCategoryBreakdown, getInsights, getMonthlyTrend, getTotals } from "../../utils/analytics";

export const buildAnalytics = (transactions) => ({
  totals: getTotals(transactions),
  categoryBreakdown: getCategoryBreakdown(transactions),
  monthlyTrend: getMonthlyTrend(transactions),
  insights: getInsights(transactions),
});
