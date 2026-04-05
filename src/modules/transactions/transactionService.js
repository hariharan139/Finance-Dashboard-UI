export const getTransactionOptions = (transactions) => {
  const categories = [...new Set(transactions.map((tx) => tx.category))].sort();
  const accounts = [...new Set(transactions.map((tx) => tx.account))].sort();
  return { categories, accounts };
};

export const applyTransactionFilters = (transactions, filters) => {
  const { search, type, category, account, fromDate, toDate } = filters;
  return transactions
    .filter((tx) => tx.category.toLowerCase().includes(search.toLowerCase()))
    .filter((tx) => (type === "all" ? true : tx.type === type))
    .filter((tx) => (category === "all" ? true : tx.category === category))
    .filter((tx) => (account === "all" ? true : tx.account === account))
    .filter((tx) => (fromDate ? tx.date >= fromDate : true))
    .filter((tx) => (toDate ? tx.date <= toDate : true));
};

export const sortTransactions = (transactions, sortBy) => {
  const sorted = [...transactions];
  sorted.sort((a, b) => {
    if (sortBy === "amount-asc") return a.amount - b.amount;
    if (sortBy === "amount-desc") return b.amount - a.amount;
    if (sortBy === "date-asc") return new Date(a.date) - new Date(b.date);
    return new Date(b.date) - new Date(a.date);
  });
  return sorted;
};

export const paginateTransactions = (transactions, page, perPage = 10) => {
  const total = transactions.length;
  const totalPages = Math.max(1, Math.ceil(total / perPage));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * perPage;
  return {
    page: safePage,
    perPage,
    total,
    totalPages,
    items: transactions.slice(start, start + perPage),
  };
};
