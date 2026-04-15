import { CheckCircle, XCircle, Lightbulb, Sparkles } from 'lucide-react';

/**
 * AISummary - Displays AI-generated product summary with pros, cons, and verdict
 */
export default function AISummary({ data }) {
  if (!data) return null;
  const { pros, cons, verdict, combinedRating } = data;

  return (
    <div className="glass-card p-6"
      style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.08) 0%, rgba(14,165,233,0.05) 100%)' }}>

      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-indigo-500/20 flex items-center justify-center">
          <Sparkles size={20} className="text-indigo-400" />
        </div>
        <div>
          <h2 className="section-title mb-0">AI Product Summary</h2>
          <p className="text-slate-400 text-xs">Generated from {(data.totalReviews / 1000).toFixed(1)}k+ reviews</p>
        </div>
      </div>

      {/* Pros & Cons grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        {/* Pros */}
        <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-3">
            <CheckCircle size={16} className="text-emerald-400" />
            <h3 className="text-emerald-400 font-bold text-sm">Pros</h3>
          </div>
          <ul className="space-y-2">
            {pros?.map((pro, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                <span className="text-emerald-500 mt-0.5 flex-shrink-0">✓</span>
                {pro}
              </li>
            ))}
          </ul>
        </div>

        {/* Cons */}
        <div className="bg-red-500/5 border border-red-500/20 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-3">
            <XCircle size={16} className="text-red-400" />
            <h3 className="text-red-400 font-bold text-sm">Cons</h3>
          </div>
          <ul className="space-y-2">
            {cons?.map((con, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                <span className="text-red-500 mt-0.5 flex-shrink-0">✗</span>
                {con}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Final Verdict */}
      <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-xl p-4">
        <div className="flex items-center gap-2 mb-2">
          <Lightbulb size={16} className="text-indigo-400" />
          <h3 className="text-indigo-400 font-bold text-sm">Final Verdict</h3>
        </div>
        <p className="text-slate-300 text-sm leading-relaxed">{verdict}</p>

        {/* Score */}
        <div className="mt-3 flex items-center gap-3">
          <div className="text-white font-black text-2xl">{combinedRating}<span className="text-slate-500 text-base font-normal">/5</span></div>
          <div className="flex-1 h-2.5 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full"
              style={{
                width: `${(combinedRating / 5) * 100}%`,
                background: 'linear-gradient(90deg, #818cf8, #38bdf8)',
              }}
            ></div>
          </div>
          <span className="text-xs text-slate-400 font-medium">
            {combinedRating >= 4.5 ? '🏆 Excellent' : combinedRating >= 4 ? '👍 Very Good' : combinedRating >= 3.5 ? '👌 Good' : '⚠️ Average'}
          </span>
        </div>
      </div>
    </div>
  );
}
