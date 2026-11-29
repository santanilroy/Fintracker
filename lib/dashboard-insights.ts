export type DashboardInsight = {
  id: string;
  title: string;
  description: string;
  tone: "neutral" | "positive" | "caution";
};

type TransactionActivity = {
  amount: number;
  type: string;
  category: string;
  date: Date;
};

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

export function createDashboardInsights(
  transactions: TransactionActivity[],
  today = new Date(),
): DashboardInsight[] {
  const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);
  const currentPeriodEnd = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate() + 1,
  );
  const previousMonthDays = new Date(
    today.getFullYear(),
    today.getMonth(),
    0,
  ).getDate();
  const previousPeriodEnd = new Date(
    today.getFullYear(),
    today.getMonth() - 1,
    Math.min(today.getDate(), previousMonthDays) + 1,
  );
  const previousMonthStart = new Date(
    today.getFullYear(),
    today.getMonth() - 1,
    1,
  );

  const currentMonthTransactions = transactions.filter(
    (transaction) =>
      transaction.date >= monthStart &&
      transaction.date < currentPeriodEnd,
  );

  if (currentMonthTransactions.length === 0) {
    return [
      {
        id: "no-activity",
        title: "No activity recorded this month",
        description:
          "Add your income and expenses to get insights based on your recent activity.",
        tone: "neutral",
      },
    ];
  }

  const sumByType = (activity: TransactionActivity[], type: string) =>
    activity
      .filter((transaction) => transaction.type === type)
      .reduce((sum, transaction) => sum + transaction.amount, 0);

  const income = sumByType(currentMonthTransactions, "income");
  const expenses = sumByType(currentMonthTransactions, "expense");
  const previousMonthExpenses = sumByType(
    transactions.filter(
      (transaction) =>
        transaction.date >= previousMonthStart &&
        transaction.date < previousPeriodEnd,
    ),
    "expense",
  );
  const insights: DashboardInsight[] = [];

  if (income > 0) {
    if (expenses > income) {
      insights.push({
        id: "spending-over-income",
        title: "Recorded expenses are above income",
        description: `This month, expenses exceed recorded income by ${formatCurrency(expenses - income)}. Review the categories below and consider adjusting optional spending where it makes sense.`,
        tone: "caution",
      });
    } else if (expenses === 0) {
      insights.push({
        id: "income-no-expenses",
        title: "No expenses recorded yet",
        description: `You've recorded ${formatCurrency(income)} in income so far this month.`,
        tone: "neutral",
      });
    } else {
      const remaining = income - expenses;
      const savingsRate = Math.round((remaining / income) * 100);
      insights.push({
        id: "income-and-expenses",
        title:
          savingsRate >= 20
            ? "More income than expenses so far"
            : "Your monthly balance so far",
        description: `${formatCurrency(remaining)} remains from recorded income after expenses (${savingsRate}% of income).`,
        tone: savingsRate >= 20 ? "positive" : "neutral",
      });
      if (savingsRate < 20) {
        insights[insights.length - 1].description +=
          " If saving is a goal, consider setting aside a manageable amount first.";
      }
    }
  }

  if (expenses > 0) {
    const categoryTotals = new Map<string, number>();
    currentMonthTransactions
      .filter((transaction) => transaction.type === "expense")
      .forEach((transaction) => {
        categoryTotals.set(
          transaction.category,
          (categoryTotals.get(transaction.category) || 0) +
            transaction.amount,
        );
      });

    const topCategory = Array.from(categoryTotals).sort(
      (left, right) => right[1] - left[1],
    )[0];

    if (topCategory) {
      const share = Math.round((topCategory[1] / expenses) * 100);
      insights.push({
        id: "top-expense-category",
        title: `${topCategory[0]} is your top expense`,
        description: `${formatCurrency(topCategory[1])} of this month's expenses are in ${topCategory[0]} (${share}% of recorded spending). ${
          share >= 50
            ? "Review recent transactions here if this is more than you expected."
            : ""
        }`,
        tone: share >= 50 ? "caution" : "neutral",
      });
    }
  }

  if (expenses > 0 && previousMonthExpenses > 0) {
    const change = Math.round(
      ((expenses - previousMonthExpenses) / previousMonthExpenses) * 100,
    );

    if (Math.abs(change) >= 10) {
      const increased = change > 0;
      insights.push({
        id: "expense-trend",
        title: increased
          ? "Expenses are higher than last month"
          : "Expenses are lower than last month",
        description: `Recorded expenses are ${Math.abs(change)}% ${increased ? "higher" : "lower"} than the same period last month. ${
          increased
            ? "Review recent transactions to understand the change."
            : "Keep the habits that are working for you."
        }`,
        tone: increased ? "caution" : "positive",
      });
    }
  }

  if (insights.length === 0) {
    return [
      {
        id: "not-enough-data",
        title: "Not enough activity to spot a pattern",
        description:
          "Keep recording income and expenses to get more useful monthly insights.",
        tone: "neutral",
      },
    ];
  }

  return insights.slice(0, 3);
}
