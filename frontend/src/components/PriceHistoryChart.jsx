import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  Legend, ResponsiveContainer
} from 'recharts';

/** Format price tooltip */
const fmt = (v) => `₹${Number(v).toLocaleString('en-IN')}`;

/** Custom Tooltip */
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900 border border-slate-700 rounded-xl p-3 shadow-2xl">
        <p className="text-slate-400 text-xs mb-2">{label}</p>
        {payload.map((p) => (
          <div key={p.dataKey} className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full" style={{ background: p.color }}></div>
            <span className="text-xs text-slate-300">{p.name}:</span>
            <span className="text-xs font-bold text-white">{fmt(p.value)}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

const COLORS = { Amazon: '#f59e0b', Flipkart: '#60a5fa', Combined: '#818cf8' };

/**
 * PriceHistoryChart - Line chart of price over time
 */
export default function PriceHistoryChart({ chartData, platformChartData, platforms }) {
  if (!chartData?.length) return null;

  // Merge platform data into unified chart entries
  let mergedData = chartData;
  if (platformChartData && platforms?.length > 1) {
    const allDates = [...new Set(
      Object.values(platformChartData).flatMap((arr) => arr.map((d) => d.date))
    )].sort();

    mergedData = allDates.map((date) => {
      const entry = { date };
      platforms.forEach((pf) => {
        const found = platformChartData[pf]?.find((d) => d.date === date);
        if (found) entry[pf] = found.price;
      });
      return entry;
    }).slice(-26); // last 26 weeks
  } else {
    mergedData = chartData.slice(-26).map((d) => ({
      date: d.date,
      Combined: d.price,
    }));
  }

  const showPlatforms = platforms?.length > 1 ? platforms : ['Combined'];

  return (
    <div className="glass-card p-6">
      <div className="mb-6">
        <h2 className="section-title">📈 Price History</h2>
        <p className="text-slate-400 text-sm">6-month price trend across platforms</p>
      </div>

      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={mergedData} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
          <XAxis dataKey="date"
            tick={{ fill: '#64748b', fontSize: 11 }}
            tickFormatter={(d) => {
              const dt = new Date(d);
              return `${dt.toLocaleString('default', { month: 'short' })} ${dt.getDate()}`;
            }}
            interval={Math.floor(mergedData.length / 5)}
            axisLine={{ stroke: 'rgba(255,255,255,0.05)' }}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: '#64748b', fontSize: 11 }}
            tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
            axisLine={{ stroke: 'rgba(255,255,255,0.05)' }}
            tickLine={false}
            width={55}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend wrapperStyle={{ color: '#94a3b8', fontSize: '12px', paddingTop: '12px' }} />
          {showPlatforms.map((pf) => (
            <Line
              key={pf}
              type="monotone"
              dataKey={pf}
              stroke={COLORS[pf] || '#818cf8'}
              strokeWidth={2.5}
              dot={false}
              activeDot={{ r: 5, strokeWidth: 2 }}
              connectNulls
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
