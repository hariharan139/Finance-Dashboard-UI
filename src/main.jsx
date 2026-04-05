import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { TransactionProvider } from "./context/TransactionContext";
import { UIProvider } from "./context/UIContext";
import { AnalyticsProvider } from "./context/AnalyticsContext";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <TransactionProvider>
      <UIProvider>
        <AnalyticsProvider>
          <App />
        </AnalyticsProvider>
      </UIProvider>
    </TransactionProvider>
  </StrictMode>
);
