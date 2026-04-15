import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  Legend, ResponsiveContainer, Cell
} from 'recharts';

/** Format price */
const fmt = (v) => `₹${Number(v).toLocaleString('en-IN')}`;

/** Platform brand colors for bars */
const PLATFORM_COLORS = {
  Amazon: '#f59e0b',
  Flipkart: '#60a5fa',
  Croma: '#34d399',
  'Reliance Digital': '#f87171',
  'Vijay Sales': '#a78bfa',
  'Apple Store': '#94a3b8',
  'Samsung Store': '#22d3ee',
  'Dell Store': '#38bdf8',
};

const getColor = (platform) => PLATFORM_COLORS[platform] || '#818cf8';

/** Custom bar label tooltip */
const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const d = payload[0].payload;
    return (
      <div className="bg-slate-900 border border-slate-700 rounded-xl p-3 shadow-2xl">
        <p className="text-slate-300 font-semibold text-sm mb-1">{d.platform}</p>
        <p className="text-white font-black text-base">{fmt(d.price)}</p>
        {d.discount > 0 && (
          <p className="text-emerald-400 text-xs mt-1">
            {d.discount}% off · Save {fmt(d.originalPrice - d.price)}
          </p>
        )}
        <p className={`text-xs mt-1 ${d.inStock ? 'text-emerald-400' : 'text-red-400'}`}>
          {d.inStock ? '✓ In Stock' : '✗ Out of Stock'} · {d.deliveryDays}d delivery
        </p>
      </div>
    );
  }
  return null;
};

/**
 * PlatformBarChart - Side-by-side bar chart comparing platform prices
 * Implements the "site-wise comparison graph" extra feature
 */
export default function PlatformBarChart({ data }) {
  if (!data?.length) return null;

  // Prepare chart data with color per platform
  const chartData = [...data].sort((a, b) => a.price - b.price);
  const lowestPrice = chartData[0]?.price;

  return (
    <div className="glass-card p-6">
      <div className="mb-6">
        <h2 className="section-title">📊 Platform Price Breakdown</h2>
        <p className="text-slate-400 text-sm">
          Visual comparison across all platforms — lowest price highlighted
        </p>
      </div>

      {/* Bar Chart */}
      <ResponsiveContainer width="100%" height={260}>
        <BarChart
          data={chartData}
          margin={{ top: 10, right: 10, left: 10, bottom: 5 }}
          barSize={36}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
          <XAxis
            dataKey="platform"
            tick={{ fill: '#64748b', fontSize: 11 }}
            axisLine={{ stroke: 'rgba(255,255,255,0.05)' }}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: '#64748b', fontSize: 11 }}
            tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
            axisLine={false}
            tickLine={false}
            width={52}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
          <Bar dataKey="price" radius={[6, 6, 0, 0]}>
            {chartData.map((entry) => (
              <Cell
                key={entry.platform}
                fill={entry.price === lowestPrice
                  ? '#10b981'  // highlight lowest in emerald
                  : getColor(entry.platform)
                }
                opacity={entry.inStock ? 1 : 0.5}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      {/* Platform legend pills */}
      <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-white/5">
        {chartData.map((item) => (
          <div
            key={item.platform}
            className="flex items-center gap-1.5 text-xs bg-slate-800/60 px-3 py-1.5 rounded-full border border-white/5"
          >
            <span
              className="w-2 h-2 rounded-full flex-shrink-0"
              style={{ background: item.price === lowestPrice ? '#10b981' : getColor(item.platform) }}
            />
            <span className="text-slate-300 font-medium">{item.platform}</span>
            <span className="text-slate-500">—</span>
            <span className={item.price === lowestPrice ? 'text-emerald-400 font-bold' : 'text-slate-400'}>
              {fmt(item.price)}
            </span>
            {item.price === lowestPrice && (
              <span className="text-emerald-500 font-bold">★</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
