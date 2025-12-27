import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";
import {
  ArrowUpRight,
  Grid,
  PlusCircle,
  MoreHorizontal,
  Download,
  TrendingUp,
  TrendingDown,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

const monthlyData = [
  { name: "Jan", value: 2000 },
  { name: "Feb", value: 4800 },
  { name: "Mar", value: 3200 },
  { name: "Apr", value: 5000 },
  { name: "May", value: 3000 },
  { name: "Jun", value: 4500 },
  { name: "Jul", value: 2800 },
  { name: "Aug", value: 4200 },
  { name: "Sep", value: 3000 },
  { name: "Oct", value: 4500 },
  { name: "Nov", value: 3100 },
  { name: "Dec", value: 3200 },
];

const dailyData = [
  { name: "Mo", value: 2000 },
  { name: "Tu", value: 3500 },
  { name: "We", value: 2800 },
  { name: "Th", value: 4000 },
  { name: "Fr", value: 3000 },
  { name: "Sa", value: 4500 },
  { name: "Su", value: 3800 },
];

const performanceData = [
  { name: "1", value: 20 },
  { name: "2", value: 35 },
  { name: "3", value: 25 },
  { name: "4", value: 40 },
  { name: "5", value: 30 },
  { name: "6", value: 45 },
  { name: "7", value: 38 },
  { name: "8", value: 50 },
  { name: "9", value: 42 },
  { name: "10", value: 55 },
  { name: "11", value: 48 },
  { name: "12", value: 60 },
  { name: "13", value: 52 },
  { name: "14", value: 65 },
  { name: "15", value: 58 },
].map((item, index, array) => ({
  ...item,
  value: item.value || 5,
}));

const recentSales = [
  {
    id: 1,
    name: "Indra Maulana",
    email: "indramaulana@gmail.com",
    amount: 1500,
    date: "2023-12-15",
  },
  {
    id: 2,
    name: "Sarah Johnson",
    email: "sarahj@example.com",
    amount: 2300,
    date: "2023-12-14",
  },
  {
    id: 3,
    name: "Michael Chen",
    email: "michaelc@example.com",
    amount: 1850,
    date: "2023-12-14",
  },
  {
    id: 4,
    name: "Emma Wilson",
    email: "emmaw@example.com",
    amount: 3200,
    date: "2023-12-13",
  },
  {
    id: 5,
    name: "David Kim",
    email: "davidk@example.com",
    amount: 1750,
    date: "2023-12-12",
  },
];

const topProducts = [
  { id: 1, name: "Premium Plan", price: "$49.99", date: "2023-12-15" },
  { id: 2, name: "Pro Plan", price: "$99.99", date: "2023-12-14" },
  { id: 3, name: "Basic Plan", price: "$29.99", date: "2023-12-14" },
  { id: 4, name: "Enterprise Plan", price: "$199.99", date: "2023-12-13" },
  { id: 5, name: "Starter Pack", price: "$19.99", date: "2023-12-12" },
];

const StatCard = ({ title, value, trend, icon: Icon, trendType = "up" }) => (
  <div className="bg-card p-4 md:p-6 rounded-2xl border border-border">
    <div className="flex justify-between items-start mb-4">
      <span className="text-muted-foreground text-sm font-medium">{title}</span>
      <div className="p-2 bg-muted rounded-lg">
        {Icon ? (
          <Icon className="w-4 h-4 text-foreground" />
        ) : (
          <Grid className="w-4 h-4 text-muted-foreground" />
        )}
      </div>
    </div>
    <div className="flex flex-col gap-1">
      <span className="text-2xl font-bold text-foreground">{value}</span>
      <div
        className={`flex items-center gap-1 text-${
          trendType === "up" ? "green" : "red"
        }-500 text-xs font-semibold`}
      >
        {trendType === "up" ? (
          <ArrowUpRight className="w-3 h-3" />
        ) : (
          <TrendingDown className="w-3 h-3" />
        )}
        <span>{trend}</span>
      </div>
    </div>
  </div>
);

const MiniChart = ({ data, color }) => {
  const { theme } = useTheme();
  const defaultColor = theme === "dark" ? "#60a5fa" : "#3b82f6";
  const chartColor = color || defaultColor;

  return (
    <div className="h-10 w-20">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <Line
            type="monotone"
            dataKey="value"
            stroke={chartColor}
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

const Dashboard = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const chartColors = {
    primary: isDark ? "#f59e0b" : "#f59e0b",
    secondary: isDark ? "#f59e0b" : "#f59e0b",
    success: isDark ? "#34d399" : "#10b981",
    warning: isDark ? "#fbbf24" : "#f59e0b",
    grid: isDark ? "#374151" : "#e5e7eb",
    text: isDark ? "#e5e7eb" : "#1f2937",
    background: isDark ? "#1f2937" : "#ffffff",
    tooltipBg: isDark ? "#1f2937" : "#ffffff",
    tooltipBorder: isDark ? "#374151" : "#e5e7eb",
  };
  const navigate = useNavigate();

  return (
    <div className="p-4 md:p-6 space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <h1 className="text-2xl md:text-3xl font-bold text-foreground">
          Dashboard
        </h1>
        <div className="flex flex-wrap gap-3 w-full md:w-auto">
          <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors border border-border rounded-lg">
            <Download className="w-4 h-4" />
            Download
          </button>
          <button
            onClick={() => navigate("/add-product")}
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2 rounded-lg font-medium flex items-center gap-2 transition-colors text-sm"
          >
            <PlusCircle className="w-4 h-4" />
            Add New Product
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Earning"
          value="$ 112,893.00"
          trend="+ 12.5%"
          icon={TrendingUp}
        />
        <StatCard
          title="Views"
          value="+ 12,893"
          trend="+ 8.2%"
          icon={TrendingUp}
        />
        <StatCard
          title="Total Sales"
          value="+ 1,293"
          trend="+ 5.7%"
          icon={TrendingUp}
        />
        <StatCard
          title="Subscriptions"
          value="+ 293"
          trend="+ 2.1%"
          icon={TrendingUp}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-card p-4 md:p-6 rounded-2xl border border-border">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-xl font-bold text-foreground">Overview</h2>
            <div className="flex items-center gap-2">
              <select className="bg-muted text-foreground text-sm rounded-lg px-3 py-1.5 border border-border focus:ring-2 focus:ring-primary/50 focus:outline-none">
                <option>This Year</option>
                <option>This Month</option>
                <option>This Week</option>
              </select>
              <button className="p-2 text-muted-foreground hover:text-foreground">
                <MoreHorizontal className="w-5 h-5" />
              </button>
            </div>
          </div>
          <div className="h-62.5 w-full">
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={dailyData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke={chartColors.grid}
                />
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: chartColors.text }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: chartColors.text }}
                  width={40}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: chartColors.tooltipBg,
                    border: `1px solid ${chartColors.tooltipBorder}`,
                    borderRadius: "0.5rem",
                    color: chartColors.text,
                    boxShadow:
                      "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
                  }}
                  labelStyle={{ color: chartColors.text }}
                />
                <Bar
                  dataKey="value"
                  fill={chartColors.secondary}
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <h3 className="text-sm font-medium text-muted-foreground">
                  Total Earning
                </h3>
                <span className="text-xs bg-green-500/10 text-green-500 px-2 py-1 rounded-full">
                  +12.5%
                </span>
              </div>
              <div className="h-16">
                <ResponsiveContainer width="100%" height={150}>
                  <AreaChart data={monthlyData}>
                    <defs>
                      <linearGradient
                        id="colorValue"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="5%"
                          stopColor={chartColors.primary}
                          stopOpacity={0.2}
                        />
                        <stop
                          offset="95%"
                          stopColor={chartColors.primary}
                          stopOpacity={0}
                        />
                      </linearGradient>
                    </defs>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                      stroke={chartColors.grid}
                    />
                    <XAxis
                      dataKey="name"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: chartColors.text }}
                    />
                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: chartColors.text }}
                      width={40}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: chartColors.tooltipBg,
                        border: `1px solid ${chartColors.tooltipBorder}`,
                        borderRadius: "0.5rem",
                        color: chartColors.text,
                        boxShadow:
                          "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
                      }}
                      labelStyle={{ color: chartColors.text }}
                    />
                    <Area
                      type="monotone"
                      dataKey="value"
                      stroke="#f59e0b"
                      fillOpacity={0.2}
                      fill="url(#colorValue)"
                      strokeWidth={2}
                      activeDot={{ r: 4 }}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <h3 className="text-sm font-medium text-muted-foreground">
                  Total Sales
                </h3>
                <span className="text-xs bg-green-500/10 text-green-500 px-2 py-1 rounded-full">
                  +5.7%
                </span>
              </div>
              <div className="h-16">
                <ResponsiveContainer width="100%" height={150}>
                  <BarChart data={dailyData}>
                    <Bar
                      dataKey="value"
                      fill={chartColors.secondary}
                      radius={[2, 2, 0, 0]}
                      barSize={6}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <h3 className="text-sm font-medium text-muted-foreground">
                  Subscriptions
                </h3>
                <span className="text-xs bg-green-500/10 text-green-500 px-2 py-1 rounded-full">
                  +2.1%
                </span>
              </div>
              <div className="h-20">
                <ResponsiveContainer width="100%" height={150}>
                  <LineChart
                    data={performanceData}
                    margin={{ top: 5, right: 5, left: 0, bottom: 0 }}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                      stroke={chartColors.grid}
                    />
                    <XAxis
                      dataKey="name"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: chartColors.text, fontSize: 10 }}
                      interval={2}
                      tickMargin={5}
                    />
                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: chartColors.text, fontSize: 10 }}
                      width={25}
                      tickMargin={5}
                      domain={[0, "dataMax + 20"]}
                    />
                    <Line
                      type="monotone"
                      dataKey="value"
                      stroke="#f59e0b"
                      strokeWidth={2}
                      dot={false}
                      activeDot={{ r: 4, fill: "#f59e0b" }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-card p-4 md:p-6 rounded-2xl border border-border">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-xl font-bold text-foreground">
                  Recent Sales
                </h2>
                <p className="text-muted-foreground text-sm">
                  You made 350 sales this month
                </p>
              </div>
              <button className="text-sm text-primary hover:underline">
                View All
              </button>
            </div>

            <div className="space-y-4">
              {recentSales.map((sale) => (
                <div
                  key={sale.id}
                  className="flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center overflow-hidden">
                      <img
                        src={`https://ui-avatars.com/api/?name=${encodeURIComponent(
                          sale.name
                        )}&background=random`}
                        className="w-full h-full object-cover"
                        alt={sale.name}
                      />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {sale.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {sale.date}
                      </p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-foreground">
                    +${sale.amount.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-card p-4 md:p-6 rounded-2xl border border-border">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-xl font-bold text-foreground">
                  Subscriptions Performers
                </h2>
                <p className="text-muted-foreground text-sm">
                  +500 followers this year
                </p>
              </div>
              <button className="text-sm text-primary hover:underline">
                View All
              </button>
            </div>

            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={performanceData}
                  margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke={chartColors.grid}
                  />
                  <XAxis
                    dataKey="name"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: chartColors.text, fontSize: 12 }}
                    tickMargin={10}
                    interval={2}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: chartColors.text, fontSize: 12 }}
                    width={30}
                    tickMargin={10}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: chartColors.tooltipBg,
                      border: `1px solid ${chartColors.tooltipBorder}`,
                      borderRadius: "0.5rem",
                      color: chartColors.text,
                      boxShadow:
                        "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
                    }}
                    labelStyle={{ color: chartColors.text }}
                  />
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#f59e0b"
                    strokeWidth={2}
                    dot={false}
                    activeDot={{ r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-card p-4 md:p-6 rounded-2xl border border-border">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-foreground">
              Top Sales Product
            </h2>
            <button className="text-sm text-primary hover:underline">
              View All
            </button>
          </div>

          <div className="space-y-4">
            {topProducts.map((product, index) => (
              <div
                key={product.id}
                className="flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                    <span className="text-muted-foreground text-sm font-medium">
                      #{index + 1}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {product.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {product.date}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-foreground">
                    {product.price}
                  </p>
                  <p className="text-xs text-muted-foreground">1.2k sales</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card p-4 md:p-6 rounded-2xl border border-border">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-foreground">
              Payment History
            </h2>
            <button className="text-sm text-primary hover:underline">
              View All
            </button>
          </div>

          <div className="space-y-4">
            {recentSales.map((sale) => (
              <div key={sale.id} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                    <span className="text-muted-foreground text-sm font-medium">
                      {sale.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {sale.email}
                    </p>
                    <p className="text-xs text-muted-foreground">{sale.date}</p>
                  </div>
                </div>
                <span className="text-sm font-semibold text-foreground">
                  +${sale.amount.toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
