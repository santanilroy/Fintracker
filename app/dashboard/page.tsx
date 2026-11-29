import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import {
  ArrowDownRight,
  ArrowUpRight,
  Plus,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { CategoryBreakdown, SpendingTrend } from "@/components/DashboardChart";
import DashboardInsights from "@/components/DashboardInsights";
import { createDashboardInsights } from "@/lib/dashboard-insights";
import Image from "next/image";
import Link from "next/link";
import LightDark from "@/components/ui/LightDark";

type SummaryCard = {
  label: string;
  amount: number;
  description: string;
  icon: LucideIcon;
  iconClassName: string;
};

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/api/auth/signin");

  type SessionUser = {
    id?: string;
    name?: string | null;
    email?: string | null;
    image?: string | null;
  };

  const userId = (session.user as SessionUser | undefined)?.id;
  if (!userId) redirect("/api/auth/signin");

  const transactions = await prisma.transaction.findMany({
    where: { userId },
    orderBy: { date: "desc" },
  });

  const totalIncome = transactions
    .filter((transaction) => transaction.type === "income")
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  const totalExpense = transactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  const categoryMap = new Map<string, number>();
  transactions
    .filter((transaction) => transaction.type === "expense")
    .forEach((transaction) => {
      categoryMap.set(
        transaction.category,
        (categoryMap.get(transaction.category) || 0) + transaction.amount,
      );
    });
  const categoryData = Array.from(categoryMap, ([name, value]) => ({
    name,
    value,
  }));

  const dayMap = new Map<string, { income: number; expense: number }>();
  const today = new Date();
  for (let i = 13; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const key = date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
    });
    dayMap.set(key, { income: 0, expense: 0 });
  }

  transactions.forEach((transaction) => {
    const key = new Date(transaction.date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
    });
    const entry = dayMap.get(key);
    if (!entry) return;

    if (transaction.type === "income") entry.income += transaction.amount;
    else entry.expense += transaction.amount;
  });

  const trendData = Array.from(dayMap, ([date, values]) => ({
    date,
    ...values,
  }));
  const insights = createDashboardInsights(transactions);

  const summaryCards: SummaryCard[] = [
    {
      label: "Total income",
      amount: totalIncome,
      description: "All recorded income",
      icon: ArrowUpRight,
      iconClassName:
        "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400",
    },
    {
      label: "Total expenses",
      amount: totalExpense,
      description: "All recorded expenses",
      icon: ArrowDownRight,
      iconClassName:
        "bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-400",
    },
    {
      label: "Net balance",
      amount: totalIncome - totalExpense,
      description: "Income minus expenses",
      icon: Wallet,
      iconClassName:
        "bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-400",
    },
  ];

  const firstName = session.user?.name?.trim().split(/\s+/)[0] || "there";

  return (
    <main className="min-h-screen bg-neutral-50 text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100 md:ml-64">
      <div className="mx-auto max-w-7xl px-4 pb-8 pt-20 sm:px-6 md:pt-8 lg:px-8">
        <header className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              {new Date().toLocaleDateString("en-IN", {
                weekday: "long",
                day: "numeric",
                month: "long",
              })}
            </p>
            <h1 className="mt-1 font-roboto text-2xl font-semibold tracking-tight sm:text-3xl">
              Good day, {firstName}
            </h1>
            <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
              Here’s a clear view of your finances.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/dashboard/add-transaction"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-neutral-900 px-4 text-sm font-medium text-white transition-colors hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-500 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-300"
            >
              <Plus size={18} aria-hidden="true" />
              Add transaction
            </Link>
            <LightDark />
            <div className="size-10 shrink-0 overflow-hidden rounded-full border border-neutral-200 bg-white dark:border-neutral-700 dark:bg-neutral-900">
              <Image
                src={session.user?.image || "/default-avatar.png"}
                alt={session.user?.name || "Profile"}
                width={40}
                height={40}
                className="size-full object-cover"
              />
            </div>
          </div>
        </header>

        <section
          aria-label="Financial summary"
          className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
        >
          {summaryCards.map(
            ({ label, amount, description, icon: Icon, iconClassName }) => (
              <article
                key={label}
                className="rounded-xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-900 sm:p-6"
              >
                <div className="flex items-center justify-between gap-4">
                  <h2 className="text-sm font-medium text-neutral-600 dark:text-neutral-400">
                    {label}
                  </h2>
                  <span
                    className={`flex size-10 items-center justify-center rounded-lg ${iconClassName}`}
                  >
                    <Icon size={20} aria-hidden="true" />
                  </span>
                </div>
                <p className="mt-5 wrap-break font-roboto text-2xl font-semibold tracking-tight sm:text-3xl">
                  {formatCurrency(amount)}
                </p>
                <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-500">
                  {description}
                </p>
              </article>
            ),
          )}
        </section>

        <DashboardInsights insights={insights} />

        <section
          aria-label="Spending charts"
          className="mt-6 grid grid-cols-1 gap-4 xl:grid-cols-2"
        >
          <article className="min-w-0 rounded-xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900 sm:p-6">
            <div>
              <h2 className="font-roboto text-base font-semibold">
                Spending by category
              </h2>
              <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
                See how your expenses are distributed.
              </p>
            </div>
            <CategoryBreakdown data={categoryData} />
          </article>

          <article className="min-w-0 rounded-xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900 sm:p-6">
            <div>
              <h2 className="font-roboto text-base font-semibold">
                Income and expenses
              </h2>
              <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
                Daily activity over the last 14 days · INR
              </p>
            </div>
            <SpendingTrend data={trendData} />
          </article>
        </section>
      </div>
    </main>
  );
}
