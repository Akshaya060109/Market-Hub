import { TrendingDown, TrendingUp, Clock, ShoppingCart, AlertCircle } from 'lucide-react';

const fmt = (n) => `₹${Number(n).toLocaleString('en-IN')}`;

/**
 * PricePrediction - Shows price forecast and buy recommendation
 */
export default function PricePrediction({ prediction }) {
  if (!prediction) return null;

  const { predictedPrice, willDrop, daysToWait, confidence, message, recommendation } = prediction;

  return (
    <div className="space-y-4">
      {/* Prediction card */}
      <div className="glass-card p-6">
        <h2 className="section-title mb-4">🔮 Price Prediction</h2>

        <div className={`rounded-xl p-5 border ${willDrop
          ? 'bg-emerald-500/10 border-emerald-500/30'
          : 'bg-amber-500/10 border-amber-500/30'}`}>

          <div className="flex items-start gap-3 mb-4">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${willDrop ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'}`}>
              {willDrop ? <TrendingDown size={20} /> : <TrendingUp size={20} />}
            </div>
            <div>
              <p className={`font-bold text-lg ${willDrop ? 'text-emerald-400' : 'text-amber-400'}`}>
                {willDrop ? '📉 Price Expected to Drop' : '📈 Price Stable or Rising'}
              </p>
              <p className="text-slate-300 text-sm mt-0.5">{message}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-black/20 rounded-xl p-4 text-center">
              <p className="stat-label mb-1">Expected Price</p>
              <p className={`text-2xl font-black ${willDrop ? 'text-emerald-400' : 'text-amber-400'}`}>
                {fmt(predictedPrice)}
              </p>
            </div>
            <div className="bg-black/20 rounded-xl p-4 text-center">
              <p className="stat-label mb-1">AI Confidence</p>
              <p className="text-2xl font-black text-indigo-400">{confidence}%</p>
              <div className="mt-1 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                <div className="h-full bg-indigo-500 rounded-full transition-all duration-1000"
                  style={{ width: `${confidence}%` }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Best Time to Buy */}
      <div className="glass-card p-6">
        <h2 className="section-title mb-4">⏰ Best Time to Buy</h2>

        <div className={`rounded-xl p-5 border flex items-center gap-4 ${recommendation === 'buy'
          ? 'bg-emerald-500/10 border-emerald-500/30'
          : 'bg-indigo-500/10 border-indigo-500/30'}`}>

          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 text-2xl ${recommendation === 'buy' ? 'bg-emerald-500/20' : 'bg-indigo-500/20'}`}>
            {recommendation === 'buy' ? '🛒' : '⏳'}
          </div>

          <div>
            {recommendation === 'buy' ? (
              <>
                <p className="text-emerald-400 font-black text-xl">Buy Now!</p>
                <p className="text-slate-300 text-sm mt-1">
                  Current price is competitive. Waiting may result in a higher price.
                </p>
              </>
            ) : (
              <>
                <p className="text-indigo-300 font-black text-xl">Wait {daysToWait} more days</p>
                <p className="text-slate-300 text-sm mt-1">
                  Price is predicted to drop soon. Save up to {fmt(Math.abs(predictedPrice - (predictedPrice / 0.97)))}.
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
