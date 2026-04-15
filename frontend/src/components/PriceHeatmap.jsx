/**
 * PriceHeatmap - Shows color-coded price grid by month and week
 * Green = low price, Yellow = medium, Red = high
 */

const fmt = (n) => `₹${Number(n).toLocaleString('en-IN')}`;

// Interpolate color: green (low) → yellow (mid) → red (high)
const getHeatColor = (value, min, max) => {
  if (max === min) return 'hsl(120, 60%, 35%)';
  const ratio = (value - min) / (max - min);
  if (ratio < 0.5) {
    const h = 120 - ratio * 2 * 60; // 120 (green) → 60 (yellow)
    return `hsl(${h}, 70%, 35%)`;
  } else {
    const h = 60 - (ratio - 0.5) * 2 * 60; // 60 (yellow) → 0 (red)
    return `hsl(${Math.max(0, h)}, 70%, 35%)`;
  }
};

const getTextColor = (value, min, max) => {
  const ratio = (value - min) / (max - min);
  if (ratio < 0.35) return '#6ee7b7'; // emerald
  if (ratio < 0.65) return '#fcd34d'; // amber
  return '#fca5a5'; // red
};

export default function PriceHeatmap({ heatmapData }) {
  if (!heatmapData?.length) return null;

  const prices = heatmapData.map((d) => d.avgPrice);
  const min = Math.min(...prices);
  const max = Math.max(...prices);

  // Group by month
  const months = [...new Set(heatmapData.map((d) => d.month))];
  const weeks = ['W1', 'W2', 'W3', 'W4', 'W5'];

  return (
    <div className="glass-card p-6">
      <div className="mb-6">
        <h2 className="section-title">🌡️ Price Heatmap</h2>
        <p className="text-slate-400 text-sm">Monthly price trends — hover to view exact price</p>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-3 mb-5">
        <span className="stat-label">Low</span>
        <div className="flex-1 h-3 rounded-full max-w-[180px]"
          style={{ background: 'linear-gradient(to right, hsl(120,70%,35%), hsl(60,70%,35%), hsl(0,70%,35%))' }}>
        </div>
        <span className="stat-label">High</span>
        <span className="ml-4 text-emerald-400 text-xs font-semibold">{fmt(min)}</span>
        <span className="text-slate-500 text-xs">↔</span>
        <span className="text-red-400 text-xs font-semibold">{fmt(max)}</span>
      </div>

      {/* Heatmap grid */}
      <div className="overflow-x-auto">
        <table className="w-full border-separate" style={{ borderSpacing: '4px' }}>
          <thead>
            <tr>
              <th className="text-slate-500 text-xs font-medium text-left pb-2 w-12">Month</th>
              {weeks.map((w) => (
                <th key={w} className="text-slate-500 text-xs font-medium text-center pb-2">{w}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {months.map((month) => (
              <tr key={month}>
                <td className="text-slate-400 text-xs font-semibold pr-3">{month}</td>
                {weeks.map((week) => {
                  const cell = heatmapData.find((d) => d.month === month && d.week === week);
                  return (
                    <td key={week} className="text-center">
                      {cell ? (
                        <div
                          className="group relative w-full h-10 rounded-lg flex items-center justify-center cursor-default transition-all duration-200 hover:scale-110 hover:z-10"
                          style={{ backgroundColor: getHeatColor(cell.avgPrice, min, max) }}
                          title={`${month} ${week}: ${fmt(cell.avgPrice)}`}>
                          <span className="text-xs font-bold" style={{ color: getTextColor(cell.avgPrice, min, max) }}>
                            {(cell.avgPrice / 1000).toFixed(0)}k
                          </span>
                          {/* Tooltip */}
                          <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-xs text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20 shadow-xl">
                            {fmt(cell.avgPrice)}
                          </div>
                        </div>
                      ) : (
                        <div className="w-full h-10 rounded-lg bg-slate-800/30"></div>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
