import { useState } from 'react';
import { X, Bell, TrendingDown } from 'lucide-react';

const fmt = (n) => n ? `₹${Number(n).toLocaleString('en-IN')}` : 'N/A';

/**
 * SetAlertModal - Dialog to set a target price alert for a product
 */
export default function SetAlertModal({ product, currentPrice, onClose, onConfirm }) {
  // Default target: 10% below current price
  const [targetPrice, setTargetPrice] = useState(
    currentPrice ? Math.round(currentPrice * 0.9) : ''
  );
  const [error, setError] = useState('');

  const saving = currentPrice - targetPrice;
  const savingPct = currentPrice ? ((saving / currentPrice) * 100).toFixed(0) : 0;

  const handleConfirm = () => {
    const parsed = Number(targetPrice);
    if (!parsed || parsed <= 0) {
      setError('Please enter a valid price.');
      return;
    }
    if (parsed >= currentPrice) {
      setError('Target price must be lower than the current price.');
      return;
    }
    onConfirm(parsed);
  };

  return (
    /* Overlay */
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(2,6,23,0.85)', backdropFilter: 'blur(8px)' }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      {/* Modal Card */}
      <div className="glass-card w-full max-w-md p-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-start justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-500/20 rounded-xl flex items-center justify-center">
              <Bell size={18} className="text-indigo-400" />
            </div>
            <div>
              <h2 className="text-white font-bold text-lg">Set Price Alert</h2>
              <p className="text-slate-400 text-xs">Get notified when price drops</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-500 hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Product name */}
        <p className="text-slate-300 text-sm font-medium mb-5 bg-slate-800/50 rounded-xl px-4 py-3 truncate border border-white/5">
          {product?.name}
        </p>

        {/* Current price */}
        <div className="flex justify-between mb-4">
          <span className="stat-label self-center">Current Lowest Price</span>
          <span className="text-emerald-400 font-black text-2xl">{fmt(currentPrice)}</span>
        </div>

        {/* Target price input */}
        <label className="block mb-1 stat-label">Alert me when price drops to</label>
        <div className="relative mb-1">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-lg">₹</span>
          <input
            type="number"
            value={targetPrice}
            onChange={(e) => { setTargetPrice(e.target.value); setError(''); }}
            className="w-full bg-slate-800/60 border border-slate-700 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30 rounded-xl pl-8 pr-4 py-3 text-white font-bold text-lg focus:outline-none transition-all"
            placeholder="Enter target price"
          />
        </div>
        {error && <p className="text-red-400 text-xs mb-3">{error}</p>}

        {/* Savings preview */}
        {saving > 0 && (
          <div className="flex items-center gap-2 mt-3 mb-5 p-3 border border-emerald-500/20 rounded-xl" style={{ background: 'rgba(16,185,129,0.08)' }}>
            <TrendingDown size={16} className="text-emerald-400 flex-shrink-0" />
            <p className="text-emerald-300 text-sm">
              You'll save <strong>{fmt(saving)}</strong> ({savingPct}%) compared to current price
            </p>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-3 mt-5">
          <button onClick={onClose} className="flex-1 btn-secondary text-center">
            Cancel
          </button>
          <button onClick={handleConfirm} className="flex-1 btn-primary flex items-center justify-center gap-2">
            <Bell size={15} /> Set Alert
          </button>
        </div>
      </div>
    </div>
  );
}
