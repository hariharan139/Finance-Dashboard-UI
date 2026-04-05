import { useState } from "react";
import TransactionForm from "./components/TransactionForm";
import { useTransactions } from "./context/TransactionContext";
import { useUI } from "./context/UIContext";
import DashboardCards from "./modules/dashboard/DashboardCards";
import DashboardCharts from "./modules/dashboard/DashboardCharts";
import TransactionTable from "./modules/transactions/TransactionTable";
import { useAnalytics } from "./context/AnalyticsContext";

const App = () => {
  const { insights } = useAnalytics();
  const { options, addTransaction, updateTransaction } = useTransactions();
  const { theme, setThemeMode, role, setUserRole, toast, notify } = useUI();
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const openCreate = () => {
    setEditing(null);
    setFormOpen(true);
  };

  const openEdit = (tx) => {
    setEditing(tx);
    setFormOpen(true);
  };

  const closeForm = () => {
    setFormOpen(false);
    setEditing(null);
  };

  const handleSubmit = (payload) => {
    if (editing) {
      updateTransaction({ ...payload, id: editing.id });
      notify("Transaction updated");
    } else {
      addTransaction(payload);
      notify("Transaction added");
    }
    closeForm();
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 text-slate-900 transition-colors duration-300 dark:bg-slate-900 dark:text-slate-100 md:px-8">
      <div className="mx-auto max-w-7xl space-y-5">
        <header className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-6 py-4 shadow-sm dark:border-slate-700 dark:bg-slate-800">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Finance Dashboard</h1>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Data-driven overview for transactions, trends, and spending behavior.</p>
          </div>
          <div className="flex items-center gap-2">
            <select
              value={role}
              onChange={(e) => setUserRole(e.target.value)}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
              aria-label="User role"
            >
              <option value="admin">Admin</option>
              <option value="viewer">Viewer</option>
            </select>
            <button
              onClick={() => setThemeMode(theme === "light" ? "dark" : "light")}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-700"
            >
              {theme === "light" ? "Dark" : "Light"} mode
            </button>
            {role === "admin" ? (
              <button
                onClick={openCreate}
                className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:scale-[1.01] hover:shadow-md"
              >
                + Add Transaction
              </button>
            ) : null}
          </div>
        </header>

        <DashboardCards />
        <DashboardCharts />

        <section className="grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800"><p className="text-sm text-slate-600 dark:text-slate-300">{insights.highestSpendingCategory}</p></div>
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800"><p className="text-sm text-slate-600 dark:text-slate-300">{insights.monthlyComparison}</p></div>
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800"><p className="text-sm text-slate-600 dark:text-slate-300">{insights.totalExpenses}</p></div>
        </section>

        <div>
          <TransactionTable onEdit={openEdit} />
        </div>
      </div>

      <TransactionForm
        open={formOpen}
        onClose={closeForm}
        onSubmit={handleSubmit}
        initialData={editing}
        categories={options.categories}
      />

      {toast ? (
        <div className="fixed bottom-6 right-6 rounded-lg bg-emerald-600 px-4 py-2 text-sm text-white shadow-lg">
          {toast}
        </div>
      ) : null}
    </div>
  );
};

export default App;
