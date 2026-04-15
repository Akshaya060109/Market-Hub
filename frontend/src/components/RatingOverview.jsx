import { Star, MessageSquare } from 'lucide-react';

/**
 * RatingOverview - Combined rating from all platforms with breakdown
 */
export default function RatingOverview({ data }) {
  if (!data) return null;

  const { combinedRating, totalReviews, platforms } = data;

  const stars = [5, 4, 3, 2, 1];

  // Simulated distribution for visual appeal
  const getRatingWidth = (star) => {
    const dist = { 5: 45, 4: 30, 3: 15, 2: 6, 1: 4 };
    if (combinedRating >= 4.5) return { 5: 55, 4: 28, 3: 10, 2: 5, 1: 2 }[star];
    if (combinedRating >= 4.0) return { 5: 40, 4: 35, 3: 15, 2: 7, 1: 3 }[star];
    return dist[star];
  };

  const getStarColor = (rating) => {
    if (rating >= 4.5) return 'text-emerald-400';
    if (rating >= 4) return 'text-amber-400';
    if (rating >= 3) return 'text-orange-400';
    return 'text-red-400';
  };

  return (
    <div className="glass-card p-6">
      <h2 className="section-title mb-5">⭐ Combined Rating</h2>

      <div className="flex flex-col sm:flex-row gap-6">
        {/* Overall score */}
        <div className="flex flex-col items-center justify-center min-w-[130px] p-4 rounded-2xl bg-slate-800/50">
          <span className={`text-6xl font-black ${getStarColor(combinedRating)}`}>
            {combinedRating}
          </span>
          <div className="flex gap-0.5 my-2">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} size={14}
                className={s <= Math.round(combinedRating) ? 'text-amber-400' : 'text-slate-600'}
                fill={s <= Math.round(combinedRating) ? 'currentColor' : 'none'} />
            ))}
          </div>
          <p className="text-slate-400 text-xs text-center">
            {(totalReviews / 1000).toFixed(1)}k reviews
          </p>
        </div>

        {/* Star breakdown bars */}
        <div className="flex-1 space-y-2">
          {stars.map((star) => {
            const width = getRatingWidth(star);
            return (
              <div key={star} className="flex items-center gap-3">
                <span className="text-xs text-slate-400 w-3 text-right">{star}</span>
                <Star size={11} className="text-amber-400 flex-shrink-0" fill="currentColor" />
                <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{
                      width: `${width}%`,
                      background: star >= 4
                        ? 'linear-gradient(90deg, #f59e0b, #fbbf24)'
                        : star === 3
                        ? 'linear-gradient(90deg, #f97316, #fb923c)'
                        : 'linear-gradient(90deg, #ef4444, #f87171)',
                    }}
                  ></div>
                </div>
                <span className="text-xs text-slate-500 w-8 text-right">{width}%</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Per-platform breakdown */}
      <div className="mt-5 pt-5 border-t border-white/5">
        <p className="stat-label mb-3">Platform Ratings</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {platforms?.map((p) => (
            <div key={p.platform} className="flex items-center justify-between bg-slate-800/50 rounded-xl px-3 py-2">
              <span className="text-xs text-slate-300 font-medium truncate">{p.platform}</span>
              <div className="flex items-center gap-1 ml-2 flex-shrink-0">
                <Star size={11} className="text-amber-400" fill="currentColor" />
                <span className="text-xs font-bold text-white">{p.rating}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
