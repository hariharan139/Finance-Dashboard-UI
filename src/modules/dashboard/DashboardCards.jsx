import { useAnalytics } from "../../context/AnalyticsContext";
import { formatCurrency } from "../../utils/formatters";

const StatCard = ({ label, value }) => (
  <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800">
    <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
    <p className="mt-1 text-2xl font-semibold text-slate-900 dark:text-slate-100">{value}</p>
  </div>
);

const DashboardCards = () => {
  const { totals } = useAnalytics();

  return (
    <section className="grid gap-4 md:grid-cols-3">
      <StatCard label="Total Balance" value={formatCurrency(totals.balance)} />
      <StatCard label="Income" value={formatCurrency(totals.income)} />
      <StatCard label="Expenses" value={formatCurrency(totals.expenses)} />
    </section>
  );
};

export default DashboardCards;
