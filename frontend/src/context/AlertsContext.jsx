import { createContext, useContext, useState, useCallback, useEffect } from 'react';

/** Price Alerts context — persisted to localStorage */
const AlertsContext = createContext(null);

const STORAGE_KEY = 'markethub_alerts';

export function AlertsProvider({ children }) {
  const [alerts, setAlerts] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  });

  // Persist to localStorage whenever alerts change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(alerts));
  }, [alerts]);

  /**
   * Add a price alert for a product
   * @param {object} alert - { productId, productName, targetPrice, currentPrice }
   */
  const addAlert = useCallback((alert) => {
    const newAlert = {
      ...alert,
      id: Date.now(),
      createdAt: new Date().toISOString(),
      triggered: false,
    };
    setAlerts((prev) => {
      // Avoid duplicate alerts for same product
      const exists = prev.find((a) => a.productId === alert.productId);
      if (exists) {
        return prev.map((a) => (a.productId === alert.productId ? { ...a, ...newAlert } : a));
      }
      return [...prev, newAlert];
    });
    return true;
  }, []);

  /** Remove an alert by id */
  const removeAlert = useCallback((id) => {
    setAlerts((prev) => prev.filter((a) => a.id !== id));
  }, []);

  /** Check if a product already has an alert */
  const hasAlert = useCallback((productId) => {
    return alerts.some((a) => a.productId === productId);
  }, [alerts]);

  const clearAll = useCallback(() => setAlerts([]), []);

  return (
    <AlertsContext.Provider value={{ alerts, addAlert, removeAlert, hasAlert, clearAll }}>
      {children}
    </AlertsContext.Provider>
  );
}

export function useAlerts() {
  const ctx = useContext(AlertsContext);
  if (!ctx) throw new Error('useAlerts must be inside AlertsProvider');
  return ctx;
}
