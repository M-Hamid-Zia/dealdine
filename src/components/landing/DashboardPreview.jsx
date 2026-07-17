import { useState } from "react";
import { motion } from "framer-motion";
import {
  BarChart3,
  TrendingUp,
  Users,
  DollarSign,
  ArrowUpRight,
  Eye,
  Calendar,
} from "lucide-react";
import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const metrics = [
  {
    label: "Total Revenue",
    value: "$24,580",
    change: "+18.2%",
    icon: DollarSign,
    color: "text-emerald",
  },
  {
    label: "New Customers",
    value: "1,247",
    change: "+24.5%",
    icon: Users,
    color: "text-brand",
  },
  {
    label: "Deal Views",
    value: "38,420",
    change: "+12.8%",
    icon: Eye,
    color: "text-brand",
  },
  {
    label: "Conversion Rate",
    value: "8.4%",
    change: "+3.1%",
    icon: TrendingUp,
    color: "text-amber-400",
  },
];

const chartData = [
  { month: "Jan", revenue: 14200, customers: 820 },
  { month: "Feb", revenue: 15800, customers: 910 },
  { month: "Mar", revenue: 18500, customers: 1050 },
  { month: "Apr", revenue: 16800, customers: 980 },
  { month: "May", revenue: 21300, customers: 1180 },
  { month: "Jun", revenue: 19700, customers: 1120 },
  { month: "Jul", revenue: 24800, customers: 1340 },
  { month: "Aug", revenue: 22900, customers: 1270 },
  { month: "Sep", revenue: 20500, customers: 1160 },
  { month: "Oct", revenue: 26100, customers: 1420 },
  { month: "Nov", revenue: 23400, customers: 1290 },
  { month: "Dec", revenue: 24580, customers: 1247 },
];

const periods = ["Monthly", "Quarterly", "Yearly"];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-midnight-lighter border border-neutral-700 rounded-xl p-4 shadow-2xl">
      <p className="text-xs text-neutral-400 mb-3 font-medium flex items-center gap-1.5">
        <Calendar className="w-3 h-3" />
        {label} 2025
      </p>
      {payload.map((entry) => (
        <div
          key={entry.dataKey}
          className="flex items-center gap-2.5 text-sm py-0.5"
        >
          <span
            className="w-3 h-3 rounded-md"
            style={{ background: entry.color }}
          />
          <span className="text-neutral-300 capitalize">{entry.dataKey}:</span>
          <span className="font-bold text-white">
            {entry.dataKey === "revenue"
              ? `$${entry.value.toLocaleString()}`
              : entry.value.toLocaleString()}
          </span>
        </div>
      ))}
    </div>
  );
};

export default function DashboardPreview() {
  const [activePeriod, setActivePeriod] = useState("Monthly");

  return (
    <section className="py-24 bg-midnight">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center max-w-2xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-sm font-semibold text-brand uppercase tracking-widest mb-3">
            Dashboard
          </p>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white">
            Powerful analytics at your fingertips
          </h2>
          <p className="mt-4 text-lg text-neutral-400 leading-relaxed">
            Track every metric that matters. Real-time insights to optimize your
            deals and grow revenue.
          </p>
        </motion.div>

        {/* Dashboard mockup */}
        <motion.div
          className="bg-midnight-light rounded-3xl border border-neutral-800 p-6 lg:p-8 shadow-2xl"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <h3 className="text-white font-heading font-bold text-xl">
                Restaurant Analytics
              </h3>
              <p className="text-neutral-500 text-sm mt-1">
                Performance overview — Last 12 months
              </p>
            </div>
            <div className="flex items-center gap-3">
              {/* Period selector */}
              <div className="flex items-center gap-1 bg-midnight-lighter rounded-lg p-1">
                {periods.map((p) => (
                  <button
                    key={p}
                    onClick={() => setActivePeriod(p)}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                      activePeriod === p
                        ? "bg-brand text-white"
                        : "text-neutral-400 hover:text-white"
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
              <div className="hidden sm:flex items-center gap-2 bg-midnight-lighter rounded-lg px-3 py-1.5">
                <BarChart3 className="w-4 h-4 text-neutral-400" />
                <span className="text-sm text-neutral-400">Live</span>
                <span className="w-2 h-2 rounded-full bg-emerald animate-pulse" />
              </div>
            </div>
          </div>

          {/* Metric cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {metrics.map((m, i) => (
              <motion.div
                key={m.label}
                className="bg-midnight-lighter rounded-2xl p-4 border border-neutral-800 hover:border-neutral-700 transition-colors"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + i * 0.08 }}
              >
                <div className="flex items-center justify-between mb-3">
                  <div
                    className={`w-9 h-9 rounded-xl bg-midnight flex items-center justify-center`}
                  >
                    <m.icon className={`w-4.5 h-4.5 ${m.color}`} />
                  </div>
                  <span className="flex items-center gap-0.5 text-xs font-medium text-emerald bg-emerald/10 px-2 py-0.5 rounded-full">
                    <ArrowUpRight className="w-3 h-3" />
                    {m.change}
                  </span>
                </div>
                <div className="text-2xl font-heading font-bold text-white">
                  {m.value}
                </div>
                <p className="text-xs text-neutral-500 mt-1">{m.label}</p>
              </motion.div>
            ))}
          </div>

          {/* Chart */}
          <div className="bg-midnight-lighter rounded-2xl p-4 sm:p-6 border border-neutral-800">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
              <h4 className="text-white font-heading font-semibold">
                Monthly Revenue &amp; Customers
              </h4>
              <div className="flex items-center gap-4 text-xs text-neutral-500">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-md bg-brand" />
                  Revenue
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald" />
                  Customers
                </span>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <ComposedChart
                data={chartData}
                margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
              >
                <defs>
                  <linearGradient
                    id="revenueBarGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#FF6B35" stopOpacity={1} />
                    <stop offset="100%" stopColor="#FF6B35" stopOpacity={0.5} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#2A2A2A"
                  vertical={false}
                />
                <XAxis
                  dataKey="month"
                  stroke="#525252"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  yAxisId="left"
                  stroke="#525252"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  stroke="#525252"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v) => `${(v / 1000).toFixed(1)}k`}
                />
                <Tooltip
                  content={<CustomTooltip />}
                  cursor={{ fill: "rgba(255,255,255,0.03)" }}
                />
                <Bar
                  yAxisId="left"
                  dataKey="revenue"
                  fill="url(#revenueBarGradient)"
                  radius={[6, 6, 0, 0]}
                  maxBarSize={36}
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="customers"
                  stroke="#22C55E"
                  strokeWidth={2.5}
                  dot={{
                    r: 4,
                    fill: "#22C55E",
                    stroke: "#1E1E1E",
                    strokeWidth: 2,
                  }}
                  activeDot={{
                    r: 6,
                    fill: "#22C55E",
                    stroke: "#1E1E1E",
                    strokeWidth: 2,
                  }}
                />
              </ComposedChart>
            </ResponsiveContainer>

            {/* Chart summary */}
            <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-neutral-800">
              <div>
                <p className="text-xs text-neutral-500 mb-1">Best Month</p>
                <p className="text-lg font-heading font-bold text-white">Oct</p>
                <p className="text-xs text-emerald font-medium mt-0.5">
                  $26.1k revenue
                </p>
              </div>
              <div>
                <p className="text-xs text-neutral-500 mb-1">Avg / Month</p>
                <p className="text-lg font-heading font-bold text-white">
                  $21.5k
                </p>
                <p className="text-xs text-neutral-400 mt-0.5">
                  1,158 customers
                </p>
              </div>
              <div>
                <p className="text-xs text-neutral-500 mb-1">YoY Growth</p>
                <p className="text-lg font-heading font-bold text-emerald">
                  +34%
                </p>
                <p className="text-xs text-neutral-400 mt-0.5">vs last year</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
