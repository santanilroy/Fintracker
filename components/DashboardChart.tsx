"use client";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

const COLORS = [
  "#dc2626",
  "#f97316",
  "#eab308",
  "#22c55e",
  "#3b82f6",
  "#a855f7",
  "#ec4899",
];

const formatCurrency = (
  value: number | string | ReadonlyArray<number | string> | undefined,
) => {
  const amount = Array.isArray(value)
    ? value.reduce((sum, item) => sum + Number(item), 0)
    : Number(value ?? 0);

  return `₹${amount.toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;
};

export function CategoryBreakdown({
  data,
}: {
  data: { name: string; value: number }[];
}) {
  if (data.length === 0) {
    return (
      <p className="text-neutral-500 font-roboto text-sm py-12 text-center">
        No expenses yet — add a transaction to see your breakdown.
      </p>
    );
  }

  return (
    <div className="mt-3">
      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            innerRadius={58}
            outerRadius={88}
            paddingAngle={2}
            isAnimationActive={false}
          >
            {data.map((entry, idx) => (
              <Cell
                key={entry.name}
                fill={COLORS[idx % COLORS.length]}
                stroke="none"
              />
            ))}
          </Pie>
          <Tooltip
            formatter={(value) => [formatCurrency(value), "Spent"]}
            contentStyle={{
              backgroundColor: "var(--card)",
              border: "1px solid var(--border)",
              borderRadius: 10,
              color: "var(--card-foreground)",
              fontFamily: "Roboto",
              fontSize: 13,
            }}
            itemStyle={{ color: "var(--card-foreground)" }}
          />
        </PieChart>
      </ResponsiveContainer>
      <ul className="grid grid-cols-1 gap-2 border-t border-neutral-100 pt-4 dark:border-neutral-800 sm:grid-cols-2">
        {data.map((entry, idx) => (
          <li
            key={entry.name}
            className="flex min-w-0 items-center gap-2 text-sm"
          >
            <span
              aria-hidden="true"
              className="size-2 shrink-0 rounded-full"
              style={{ backgroundColor: COLORS[idx % COLORS.length] }}
            />
            <span className="min-w-0 flex-1 truncate text-neutral-600 dark:text-neutral-400">
              {entry.name}
            </span>
            <span className="shrink-0 font-medium text-neutral-800 dark:text-neutral-200">
              {formatCurrency(entry.value)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SpendingTrend({
  data,
}: {
  data: { date: string; income: number; expense: number }[];
}) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart
        data={data}
        margin={{ top: 20, right: 8, left: 0, bottom: 5 }}
      >
        <CartesianGrid
          strokeDasharray="3 3"
          stroke="var(--border)"
          vertical={false}
          strokeOpacity={0.5}
        />
        <XAxis
          dataKey="date"
          stroke="var(--muted-foreground)"
          fontSize={10}
          fontFamily="Roboto"
          tickLine={false}
          axisLine={false}
          interval={1}
        />
        <YAxis
          stroke="var(--muted-foreground)"
          fontSize={10}
          fontFamily="Roboto"
          tickLine={false}
          axisLine={false}
          width={42}
          tickFormatter={(value: number) =>
            new Intl.NumberFormat("en-IN", {
              notation: "compact",
              maximumFractionDigits: 1,
            }).format(value)
          }
        />
        <Tooltip
          formatter={(value) => formatCurrency(value)}
          contentStyle={{
            backgroundColor: "var(--card)",
            border: "1px solid var(--border)",
            borderRadius: 10,
            color: "var(--card-foreground)",
            fontFamily: "Roboto",
            fontSize: 13,
          }}
          labelStyle={{ color: "var(--muted-foreground)" }}
          itemStyle={{ color: "var(--card-foreground)" }}
        />
        <Legend
          verticalAlign="bottom"
          height={28}
          iconType="circle"
          wrapperStyle={{
            color: "var(--muted-foreground)",
            fontSize: 12,
            paddingTop: 8,
          }}
        />
        <Bar
          dataKey="income"
          name="Income"
          fill="#16a34a"
          radius={[4, 4, 0, 0]}
          isAnimationActive={false}
        />
        <Bar
          dataKey="expense"
          name="Expenses"
          fill="#dc2626"
          radius={[4, 4, 0, 0]}
          isAnimationActive={false}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}
