export const getTotals = (transactions) => {
  const income = transactions.filter((tx) => tx.type === "income").reduce((sum, tx) => sum + tx.amount, 0);
  const expenses = transactions.filter((tx) => tx.type === "expense").reduce((sum, tx) => sum + tx.amount, 0);
  return { income, expenses, balance: income - expenses };
};

export const getCategoryBreakdown = (transactions) => {
  const expenses = transactions.filter((tx) => tx.type === "expense");
  const total = expenses.reduce((sum, tx) => sum + tx.amount, 0);
  const byCategory = expenses.reduce((acc, tx) => {
    acc[tx.category] = (acc[tx.category] || 0) + tx.amount;
    return acc;
  }, {});

  return Object.entries(byCategory)
    .map(([name, value]) => ({
      name,
      value,
      percentage: total ? Number(((value / total) * 100).toFixed(1)) : 0,
    }))
    .sort((a, b) => b.value - a.value);
};

export const getMonthlyTrend = (transactions) => {
  const grouped = transactions.reduce((acc, tx) => {
    const key = tx.date.slice(0, 7);
    if (!acc[key]) acc[key] = { month: key, income: 0, expense: 0 };
    if (tx.type === "income") acc[key].income += tx.amount;
    if (tx.type === "expense") acc[key].expense += tx.amount;
    return acc;
  }, {});

  return Object.values(grouped)
    .sort((a, b) => a.month.localeCompare(b.month))
    .map((item) => ({ ...item, net: item.income - item.expense }));
};

export const getInsights = (transactions) => {
  const categoryBreakdown = getCategoryBreakdown(transactions);
  const monthlyTrend = getMonthlyTrend(transactions);
  const totals = getTotals(transactions);
  const highest = categoryBreakdown[0];
  const last = monthlyTrend[monthlyTrend.length - 1];
  const prev = monthlyTrend[monthlyTrend.length - 2];
  const changePct =
    prev && prev.expense > 0 ? Number((((last.expense - prev.expense) / prev.expense) * 100).toFixed(1)) : 0;
  const direction = changePct >= 0 ? "increased" : "decreased";

  return {
    highestSpendingCategory: highest
      ? `Your highest spending is ${highest.name} at ${highest.percentage}% of all expenses.`
      : "No expense transactions available yet.",
    monthlyComparison: prev
      ? `Expenses ${direction} by ${Math.abs(changePct)}% compared to the previous month.`
      : "Not enough monthly history for comparison.",
    totalExpenses: `Total expenses recorded are ${totals.expenses.toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    })}.`,
  };
};
