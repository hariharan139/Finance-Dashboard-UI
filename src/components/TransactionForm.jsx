import { useEffect, useMemo, useState } from "react";

const emptyForm = {
  date: "",
  amount: "",
  category: "",
  type: "expense",
  account: "bank",
  tags: "",
};

const TransactionForm = ({ open, onClose, onSubmit, initialData, categories }) => {
  const [form, setForm] = useState(
    initialData
      ? { ...initialData, tags: initialData.tags?.join(", ") || "" }
      : { ...emptyForm, date: new Date().toISOString().slice(0, 10) }
  );

  useEffect(() => {
    setForm(
      initialData
        ? { ...initialData, tags: initialData.tags?.join(", ") || "" }
        : { ...emptyForm, date: new Date().toISOString().slice(0, 10) }
    );
  }, [initialData, open]);

  const valid = useMemo(
    () => form.date && Number(form.amount) > 0 && form.category.trim() && form.account && form.type,
    [form]
  );

  if (!open) return null;

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!valid) return;
    onSubmit({
      ...form,
      amount: Number(form.amount),
      tags: form.tags
        ? form.tags
            .split(",")
            .map((tag) => tag.trim())
            .filter(Boolean)
        : [],
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl transition-all dark:border-slate-700 dark:bg-slate-800"
      >
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            {initialData ? "Edit Transaction" : "Add Transaction"}
          </h3>
          <button type="button" onClick={onClose} className="text-sm text-slate-500 hover:text-slate-700">
            Close
          </button>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          <label className="text-sm text-slate-600 dark:text-slate-300">
            Date
            <input
              type="date"
              value={form.date}
              onChange={(e) => setForm((prev) => ({ ...prev, date: e.target.value }))}
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              required
            />
          </label>
          <label className="text-sm text-slate-600 dark:text-slate-300">
            Amount
            <input
              type="number"
              min="1"
              value={form.amount}
              onChange={(e) => setForm((prev) => ({ ...prev, amount: e.target.value }))}
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              required
            />
          </label>
          <label className="text-sm text-slate-600 dark:text-slate-300">
            Category
            <select
              value={form.category}
              onChange={(e) => setForm((prev) => ({ ...prev, category: e.target.value }))}
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              required
            >
              <option value="">Select category</option>
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
          <label className="text-sm text-slate-600 dark:text-slate-300">
            Type
            <select
              value={form.type}
              onChange={(e) => setForm((prev) => ({ ...prev, type: e.target.value }))}
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              required
            >
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </label>
          <label className="text-sm text-slate-600 dark:text-slate-300">
            Account
            <select
              value={form.account}
              onChange={(e) => setForm((prev) => ({ ...prev, account: e.target.value }))}
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              required
            >
              <option value="bank">Bank</option>
              <option value="cash">Cash</option>
              <option value="wallet">Wallet</option>
            </select>
          </label>
          <label className="text-sm text-slate-600 dark:text-slate-300">
            Tags (optional)
            <input
              value={form.tags}
              onChange={(e) => setForm((prev) => ({ ...prev, tags: e.target.value }))}
              placeholder="groceries, essentials"
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
          </label>
        </div>

        <button
          type="submit"
          disabled={!valid}
          className="mt-5 w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition hover:scale-[1.01] hover:shadow-lg disabled:cursor-not-allowed disabled:bg-indigo-300"
        >
          {initialData ? "Save Changes" : "Add Transaction"}
        </button>
      </form>
    </div>
  );
};

export default TransactionForm;
