import { createContext, useContext, useMemo } from "react";
import { useTransactions } from "./TransactionContext";
import { useUI } from "./UIContext";
import { applyTransactionFilters, paginateTransactions, sortTransactions } from "../modules/transactions/transactionService";
import { buildAnalytics } from "../modules/analytics/analyticsService";

const AnalyticsContext = createContext(null);

export const AnalyticsProvider = ({ children }) => {
  const { transactions } = useTransactions();
  const { filters, page } = useUI();

  const value = useMemo(() => {
    const analytics = buildAnalytics(transactions);
    const filtered = applyTransactionFilters(transactions, filters);
    const sorted = sortTransactions(filtered, filters.sortBy);
    const paginated = paginateTransactions(sorted, page, 10);

    return { ...analytics, filteredCount: filtered.length, paginatedTransactions: paginated };
  }, [filters, page, transactions]);

  return <AnalyticsContext.Provider value={value}>{children}</AnalyticsContext.Provider>;
};

export const useAnalytics = () => useContext(AnalyticsContext);
