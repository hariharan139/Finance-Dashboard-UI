import { createContext, useContext, useEffect, useState } from "react";

const UIContext = createContext(null);
const UI_STORAGE_KEY = "finance-dashboard-ui";

const defaultFilters = {
  search: "",
  type: "all",
  category: "all",
  account: "all",
  fromDate: "",
  toDate: "",
  sortBy: "date-desc",
};

export const UIProvider = ({ children }) => {
  const persistedUI = (() => {
    try {
      return JSON.parse(localStorage.getItem(UI_STORAGE_KEY) || "{}");
    } catch {
      return {};
    }
  })();
  const [filters, setFilters] = useState(defaultFilters);
  const [page, setPage] = useState(1);
  const [theme, setTheme] = useState(persistedUI.theme || "light");
  const [role, setRole] = useState(persistedUI.role || "admin");
  const [toast, setToast] = useState("");

  const setThemeMode = (value) => setTheme(value);
  const setUserRole = (value) => setRole(value);

  const updateFilters = (partial) => {
    setFilters((prev) => ({ ...prev, ...partial }));
    setPage(1);
  };

  const resetFilters = () => {
    setFilters(defaultFilters);
    setPage(1);
  };

  const notify = (message) => {
    setToast(message);
    setTimeout(() => setToast(""), 2200);
  };

  useEffect(() => {
    localStorage.setItem(UI_STORAGE_KEY, JSON.stringify({ theme, role }));
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [role, theme]);

  return (
    <UIContext.Provider
      value={{
        filters,
        updateFilters,
        resetFilters,
        page,
        setPage,
        theme,
        setThemeMode,
        role,
        setUserRole,
        toast,
        notify,
      }}
    >
      {children}
    </UIContext.Provider>
  );
};

export const useUI = () => useContext(UIContext);
