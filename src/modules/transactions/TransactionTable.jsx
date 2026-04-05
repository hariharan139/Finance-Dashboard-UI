import { useAnalytics } from "../../context/AnalyticsContext";
import { useTransactions } from "../../context/TransactionContext";
import { useUI } from "../../context/UIContext";
import { formatCurrency, formatDate } from "../../utils/formatters";

const TransactionTable = ({ onEdit }) => {
  const { options, deleteTransaction } = useTransactions();
  const { filters, updateFilters, resetFilters, setPage, role, notify } = useUI();
  const { paginatedTransactions, filteredCount } = useAnalytics();

  const rows = paginatedTransactions.items;
  const safePage = paginatedTransactions.page;

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Transactions</h3>
        <p className="text-sm text-slate-500 dark:text-slate-400">{filteredCount} results</p>
      </div>

      <div className="mb-4 grid gap-2 md:grid-cols-3 lg:grid-cols-6">
        <input
          value={filters.search}
          onChange={(e) => updateFilters({ search: e.target.value })}
          className="rounded-lg border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          placeholder="Search category"
        />
        <select value={filters.type} onChange={(e) => updateFilters({ type: e.target.value })} className="rounded-lg border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
          <option value="all">All types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <select value={filters.category} onChange={(e) => updateFilters({ category: e.target.value })} className="rounded-lg border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
          <option value="all">All categories</option>
          {options.categories.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
        <select value={filters.account} onChange={(e) => updateFilters({ account: e.target.value })} className="rounded-lg border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
          <option value="all">All accounts</option>
          {options.accounts.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
        <input type="date" value={filters.fromDate} onChange={(e) => updateFilters({ fromDate: e.target.value })} className="rounded-lg border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100" />
        <input type="date" value={filters.toDate} onChange={(e) => updateFilters({ toDate: e.target.value })} className="rounded-lg border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100" />
      </div>

      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <select value={filters.sortBy} onChange={(e) => updateFilters({ sortBy: e.target.value })} className="rounded-lg border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
          <option value="date-desc">Newest first</option>
          <option value="date-asc">Oldest first</option>
          <option value="amount-desc">Amount high to low</option>
          <option value="amount-asc">Amount low to high</option>
        </select>
        <button onClick={resetFilters} className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-700">
          Reset Filters
        </button>
      </div>

      {rows.length === 0 ? (
        <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-sm text-slate-500 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-400">
          No transactions match your selected filters.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 dark:border-slate-700 dark:text-slate-400">
                <th className="pb-3">Date</th>
                <th className="pb-3">Category</th>
                <th className="pb-3">Type</th>
                <th className="pb-3">Account</th>
                <th className="pb-3">Tags</th>
                <th className="pb-3 text-right">Amount</th>
                {role === "admin" ? <th className="pb-3 text-right">Actions</th> : null}
              </tr>
            </thead>
            <tbody>
              {rows.map((tx) => (
                <tr key={tx.id} className="border-b border-slate-100 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-700/40">
                  <td className="py-3 text-slate-700 dark:text-slate-300">{formatDate(tx.date)}</td>
                  <td className="py-3 text-slate-900 dark:text-slate-100">{tx.category}</td>
                  <td className="py-3">
                    <span className={`rounded-full px-2 py-1 text-xs ${tx.type === "income" ? "bg-emerald-100 text-green-700 dark:bg-green-900/40 dark:text-green-300" : "bg-rose-100 text-red-700 dark:bg-red-900/40 dark:text-red-300"}`}>
                      {tx.type}
                    </span>
                  </td>
                  <td className="py-3 capitalize text-slate-700 dark:text-slate-300">{tx.account}</td>
                  <td className="py-3 text-slate-600 dark:text-slate-400">{tx.tags?.join(", ") || "-"}</td>
                  <td className="py-3 text-right font-medium text-slate-900 dark:text-slate-100">{formatCurrency(tx.amount)}</td>
                  {role === "admin" ? (
                    <td className="py-3 text-right">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => onEdit(tx)}
                          className="rounded-md border border-slate-200 px-2 py-1 text-xs text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-700"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => {
                            deleteTransaction(tx.id);
                            notify("Transaction deleted");
                          }}
                          className="rounded-md border border-red-200 px-2 py-1 text-xs text-red-700 hover:bg-red-50"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  ) : null}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="mt-4 flex items-center justify-between">
        <p className="text-sm text-slate-500">
          Page {safePage} of {paginatedTransactions.totalPages}
        </p>
        <div className="flex gap-2">
          <button
            onClick={() => setPage(Math.max(1, safePage - 1))}
            disabled={safePage === 1}
          className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:text-slate-200"
          >
            Previous
          </button>
          <button
            onClick={() => setPage(Math.min(paginatedTransactions.totalPages, safePage + 1))}
            disabled={safePage >= paginatedTransactions.totalPages}
          className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:text-slate-200"
          >
            Next
          </button>
        </div>
      </div>
    </section>
  );
};

export default TransactionTable;
