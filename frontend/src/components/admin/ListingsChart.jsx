import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const ListingsChart = ({ data }) => {
  if (!data || data.length === 0) {
    return (
      <div className="glass-card p-8 h-72 flex items-center justify-center text-plum-dark/50 text-sm">
        Not enough data yet — add more properties to see the trend.
      </div>
    );
  }

  return (
    <div className="glass-card p-6">
      <h3 className="font-semibold text-plum-dark mb-4">New listings (last 6 months)</h3>
      <ResponsiveContainer width="100%" height={260}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="listingsGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#6B4C93" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#6B4C93" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#6B4C9320" />
          <XAxis dataKey="month" stroke="#6B4C9380" fontSize={12} />
          <YAxis allowDecimals={false} stroke="#6B4C9380" fontSize={12} />
          <Tooltip
            contentStyle={{
              background: "rgba(255,255,255,0.9)",
              border: "1px solid #6B4C9320",
              borderRadius: "1rem",
            }}
          />
          <Area type="monotone" dataKey="count" stroke="#6B4C93" fill="url(#listingsGradient)" strokeWidth={2} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ListingsChart;
