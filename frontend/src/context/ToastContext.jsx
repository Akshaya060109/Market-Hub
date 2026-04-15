import { createContext, useContext, useState, useCallback } from 'react';
import { CheckCircle, XCircle, Info, AlertTriangle, X } from 'lucide-react';

/** Toast context for global notifications */
const ToastContext = createContext(null);

let toastId = 0;

const ICONS = {
  success: <CheckCircle size={18} className="text-emerald-400 flex-shrink-0" />,
  error:   <XCircle size={18} className="text-red-400 flex-shrink-0" />,
  info:    <Info size={18} className="text-sky-400 flex-shrink-0" />,
  warning: <AlertTriangle size={18} className="text-amber-400 flex-shrink-0" />,
};

const BORDER = {
  success: 'border-emerald-500/30',
  error:   'border-red-500/30',
  info:    'border-sky-500/30',
  warning: 'border-amber-500/30',
};

/** Toast provider — wrap around App */
export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message, type = 'info', duration = 3500) => {
    const id = ++toastId;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), duration);
  }, []);

  const dismiss = (id) => setToasts((prev) => prev.filter((t) => t.id !== id));

  return (
    <ToastContext.Provider value={showToast}>
      {children}

      {/* Toast container — fixed bottom-right */}
      <div className="fixed bottom-5 right-5 z-[999] flex flex-col gap-3 max-w-sm">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`flex items-start gap-3 px-4 py-3 rounded-xl border shadow-2xl backdrop-blur-xl animate-slide-in
              bg-slate-900/90 ${BORDER[t.type]}`}
            style={{ animation: 'slideInRight 0.3s ease-out' }}
          >
            {ICONS[t.type]}
            <span className="text-slate-200 text-sm flex-1 leading-snug">{t.message}</span>
            <button onClick={() => dismiss(t.id)} className="text-slate-500 hover:text-slate-300 transition-colors mt-0.5">
              <X size={14} />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

/** useToast hook */
export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be inside ToastProvider');
  return ctx;
}
