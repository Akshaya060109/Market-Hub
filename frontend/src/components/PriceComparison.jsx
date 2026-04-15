import { ExternalLink, CheckCircle, XCircle, Truck, Star } from 'lucide-react';

/** Format price in INR */
const fmt = (n) => `₹${Number(n).toLocaleString('en-IN')}`;

/** Platform brand colors */
const PLATFORM_COLORS = {
  Amazon: { bg: 'from-amber-500/20 to-amber-600/10', border: 'border-amber-500/30', badge: 'bg-amber-500/20 text-amber-300', text: 'text-amber-400' },
  Flipkart: { bg: 'from-blue-500/20 to-blue-600/10', border: 'border-blue-500/30', badge: 'bg-blue-500/20 text-blue-300', text: 'text-blue-400' },
  Croma: { bg: 'from-emerald-500/20 to-emerald-600/10', border: 'border-emerald-500/30', badge: 'bg-emerald-500/20 text-emerald-300', text: 'text-emerald-400' },
  'Reliance Digital': { bg: 'from-red-500/20 to-red-600/10', border: 'border-red-500/30', badge: 'bg-red-500/20 text-red-300', text: 'text-red-400' },
  'Vijay Sales': { bg: 'from-purple-500/20 to-purple-600/10', border: 'border-purple-500/30', badge: 'bg-purple-500/20 text-purple-300', text: 'text-purple-400' },
  'Apple Store': { bg: 'from-slate-500/20 to-slate-600/10', border: 'border-slate-500/30', badge: 'bg-slate-500/20 text-slate-300', text: 'text-slate-400' },
  'Samsung Store': { bg: 'from-cyan-500/20 to-cyan-600/10', border: 'border-cyan-500/30', badge: 'bg-cyan-500/20 text-cyan-300', text: 'text-cyan-400' },
  'Dell Store': { bg: 'from-sky-500/20 to-sky-600/10', border: 'border-sky-500/30', badge: 'bg-sky-500/20 text-sky-300', text: 'text-sky-400' },
};

const getColors = (platform) => PLATFORM_COLORS[platform] || {
  bg: 'from-indigo-500/20 to-indigo-600/10', border: 'border-indigo-500/30',
  badge: 'bg-indigo-500/20 text-indigo-300', text: 'text-indigo-400'
};

/**
 * PriceComparison - Shows prices from all platforms
 */
export default function PriceComparison({ data, stats }) {
  if (!data?.length) return null;

  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="section-title">💰 Price Comparison</h2>
          <p className="text-slate-400 text-sm">{data.length} platforms compared</p>
        </div>
        {stats && (
          <div className="hidden sm:flex gap-4 text-right">
            <div>
              <p className="stat-label">Lowest</p>
              <p className="text-emerald-400 font-bold text-lg">{fmt(stats.lowest)}</p>
            </div>
            <div>
              <p className="stat-label">Highest</p>
              <p className="text-red-400 font-bold text-lg">{fmt(stats.highest)}</p>
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {data.map((item) => {
          const colors = getColors(item.platform);
          return (
            <div key={item._id}
              className={`relative p-4 rounded-xl bg-gradient-to-br ${colors.bg} border ${colors.border} transition-all duration-200 hover:scale-[1.01]`}>

              {/* Lowest badge */}
              {item.isLowest && (
                <div className="absolute -top-2.5 left-4">
                  <span className="badge-green text-xs px-3 py-0.5 font-bold shadow">🏆 Best Price</span>
                </div>
              )}

              <div className="flex items-start justify-between mb-3 mt-1">
                <div>
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-md ${colors.badge}`}>{item.platform}</span>
                  <div className="flex items-center gap-1.5 mt-2">
                    <p className="text-white text-2xl font-black">{fmt(item.price)}</p>
                    {item.discount > 0 && (
                      <span className="badge-red text-xs">-{item.discount}%</span>
                    )}
                  </div>
                  {item.originalPrice && item.originalPrice !== item.price && (
                    <p className="text-slate-500 text-xs line-through">{fmt(item.originalPrice)}</p>
                  )}
                </div>
                <a href={item.url} target="_blank" rel="noopener noreferrer"
                  className={`${colors.text} hover:scale-110 transition-transform mt-1`}>
                  <ExternalLink size={16} />
                </a>
              </div>

              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  {/* In stock */}
                  <span className={`flex items-center gap-1 ${item.inStock ? 'text-emerald-400' : 'text-red-400'}`}>
                    {item.inStock ? <CheckCircle size={12} /> : <XCircle size={12} />}
                    {item.inStock ? 'In Stock' : 'Out of Stock'}
                  </span>
                  {/* Delivery */}
                  <span className="text-slate-400 flex items-center gap-1">
                    <Truck size={12} /> {item.deliveryDays}d delivery
                  </span>
                </div>
                {/* Rating */}
                {item.rating > 0 && (
                  <span className="flex items-center gap-1 text-amber-400 font-semibold">
                    <Star size={11} fill="currentColor" /> {item.rating}
                    <span className="text-slate-500 font-normal">({(item.reviewCount/1000).toFixed(1)}k)</span>
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
