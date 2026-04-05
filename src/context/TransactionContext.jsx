import { createContext, useContext, useEffect, useMemo, useReducer } from "react";
import { initialTransactions } from "../data/transactions";
import { getTransactionOptions } from "../modules/transactions/transactionService";

const TransactionContext = createContext(null);
const TX_STORAGE_KEY = "finance-dashboard-transactions";

const transactionReducer = (state, action) => {
  if (action.type === "ADD_TRANSACTION") {
    return [{ id: crypto.randomUUID(), ...action.payload, amount: Number(action.payload.amount) }, ...state];
  }
  if (action.type === "UPDATE_TRANSACTION") {
    return state.map((tx) =>
      tx.id === action.payload.id ? { ...tx, ...action.payload, amount: Number(action.payload.amount) } : tx
    );
  }
  if (action.type === "DELETE_TRANSACTION") {
    return state.filter((tx) => tx.id !== action.payload.id);
  }
  return state;
};

export const TransactionProvider = ({ children }) => {
  const initialState = (() => {
    try {
      const saved = JSON.parse(localStorage.getItem(TX_STORAGE_KEY) || "[]");
      return Array.isArray(saved) && saved.length ? saved : initialTransactions;
    } catch {
      return initialTransactions;
    }
  })();
  const [transactions, dispatch] = useReducer(transactionReducer, initialState);
  const options = useMemo(() => getTransactionOptions(transactions), [transactions]);

  useEffect(() => {
    localStorage.setItem(TX_STORAGE_KEY, JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (payload) => dispatch({ type: "ADD_TRANSACTION", payload });
  const updateTransaction = (payload) => dispatch({ type: "UPDATE_TRANSACTION", payload });
  const deleteTransaction = (id) => dispatch({ type: "DELETE_TRANSACTION", payload: { id } });

  return (
    <TransactionContext.Provider value={{ transactions, addTransaction, updateTransaction, deleteTransaction, options }}>
      {children}
    </TransactionContext.Provider>
  );
};

export const useTransactions = () => useContext(TransactionContext);
