import { useState, useEffect } from 'react';
import { Bell, Trash2, TrendingDown, ShoppingCart, Plus, BellOff } from 'lucide-react';
import { useAlerts } from '../context/AlertsContext';
import { Link } from 'react-router-dom';

const fmt = (n) => n ? `₹${Number(n).toLocaleString('en-IN')}` : 'N/A';

/**
 * PriceAlertsPage - shows all user-set price alerts (stored in localStorage)
 */
export default function PriceAlertsPage() {
  const { alerts, removeAlert, clearAll } = useAlerts();

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-black text-white mb-1 flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-500/20 rounded-xl flex items-center justify-center">
              <Bell size={20} className="text-indigo-400" />
            </div>
            Price Alerts
          </h1>
          <p className="text-slate-400 text-sm ml-13">
            {alerts.length} active alert{alerts.length !== 1 ? 's' : ''} — we'll notify you when prices drop
          </p>
        </div>
        {alerts.length > 0 && (
          <button
            onClick={clearAll}
            className="flex items-center gap-2 text-sm text-red-400 hover:text-red-300 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 hover:border-red-500/40 px-4 py-2 rounded-xl transition-all"
          >
            <Trash2 size={14} /> Clear All
          </button>
        )}
      </div>

      {/* Empty state */}
      {alerts.length === 0 && (
        <div className="glass-card p-16 text-center">
          <BellOff size={48} className="text-slate-600 mx-auto mb-4" />
          <h3 className="text-white font-bold text-xl mb-2">No active alerts</h3>
          <p className="text-slate-400 text-sm mb-6">
            Go to a product dashboard and click "Set Price Alert" to get notified of price drops.
          </p>
          <Link to="/products" className="btn-primary inline-flex items-center gap-2">
            <ShoppingCart size={16} /> Browse Products
          </Link>
        </div>
      )}

      {/* Alert cards */}
      {alerts.length > 0 && (
        <div className="space-y-4">
          {alerts.map((alert) => {
            const savings = alert.currentPrice - alert.targetPrice;
            const savingsPct = ((savings / alert.currentPrice) * 100).toFixed(0);
            return (
              <div key={alert.id} className="glass-card p-5 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                {/* Icon */}
                <div className="w-12 h-12 rounded-2xl bg-indigo-500/15 flex items-center justify-center flex-shrink-0">
                  <TrendingDown size={22} className="text-indigo-400" />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-white font-bold text-sm mb-1 truncate">{alert.productName}</h3>
                  <div className="flex flex-wrap gap-x-5 gap-y-1 text-xs">
                    <span className="text-slate-400">
                      Current: <span className="text-white font-semibold">{fmt(alert.currentPrice)}</span>
                    </span>
                    <span className="text-slate-400">
                      Alert at: <span className="text-emerald-400 font-semibold">{fmt(alert.targetPrice)}</span>
                    </span>
                    {savings > 0 && (
                      <span className="text-amber-400 font-semibold">
                        Save ~{fmt(savings)} ({savingsPct}%)
                      </span>
                    )}
                  </div>
                  <p className="text-slate-600 text-xs mt-1">
                    Set on {new Date(alert.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </p>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 flex-shrink-0">
                  <Link
                    to={`/product/${alert.productId}`}
                    className="text-xs btn-secondary px-3 py-2"
                  >
                    View Product
                  </Link>
                  <button
                    onClick={() => removeAlert(alert.id)}
                    className="w-8 h-8 flex items-center justify-center rounded-xl text-slate-500 hover:text-red-400 hover:bg-red-500/10 transition-all"
                    title="Remove alert"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Info card */}
      {alerts.length > 0 && (
        <div className="mt-8 p-4 rounded-2xl bg-indigo-500/5 border border-indigo-500/15 flex items-start gap-3">
          <Bell size={16} className="text-indigo-400 mt-0.5 flex-shrink-0" />
          <p className="text-slate-400 text-xs leading-relaxed">
            Alerts are stored in your browser. Price drop notifications will be shown when you visit
            MarketHub and the current price matches your target price.
          </p>
        </div>
      )}
    </div>
  );
}
