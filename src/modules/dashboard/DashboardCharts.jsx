import { Cell, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useAnalytics } from "../../context/AnalyticsContext";
import { toPieChartData, toTrendChartData } from "../analytics/chartsHelper";
import { formatCurrency } from "../../utils/formatters";

const COLORS = ["#4f46e5", "#6366f1", "#818cf8", "#a5b4fc", "#c7d2fe", "#312e81"];

const DashboardCharts = () => {
  const { monthlyTrend, categoryBreakdown } = useAnalytics();
  const trendData = toTrendChartData(monthlyTrend);
  const pieData = toPieChartData(categoryBreakdown);

  return (
    <section className="grid gap-4 lg:grid-cols-3">
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-2 dark:border-slate-700 dark:bg-slate-800">
        <h3 className="mb-4 text-base font-semibold text-slate-900 dark:text-slate-100">Monthly Trend</h3>
        <div className="h-80">
          <ResponsiveContainer>
            <LineChart data={trendData}>
              <XAxis dataKey="label" />
              <YAxis />
              <Tooltip formatter={(value) => formatCurrency(value)} />
              <Line type="monotone" dataKey="income" stroke="#16a34a" strokeWidth={2.5} />
              <Line type="monotone" dataKey="expense" stroke="#dc2626" strokeWidth={2.5} />
              <Line type="monotone" dataKey="net" stroke="#4f46e5" strokeWidth={2.5} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800">
        <h3 className="mb-4 text-base font-semibold text-slate-900 dark:text-slate-100">Category Breakdown</h3>
        <div className="h-80">
          <ResponsiveContainer>
            <PieChart>
              <Pie data={pieData} dataKey="value" nameKey="name" outerRadius={105} label>
                {pieData.map((_, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => formatCurrency(value)} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
};

export default DashboardCharts;
