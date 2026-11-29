import {
  BadgeCheck,
  Lightbulb,
  Sparkles,
  TriangleAlert,
  type LucideIcon,
} from "lucide-react";
import type { DashboardInsight } from "@/lib/dashboard-insights";

const insightStyles: Record<
  DashboardInsight["tone"],
  { icon: LucideIcon; card: string; iconStyle: string }
> = {
  neutral: {
    icon: Lightbulb,
    card: "border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900",
    iconStyle:
      "bg-neutral-100 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300",
  },
  positive: {
    icon: BadgeCheck,
    card: "border-emerald-200 bg-emerald-50/60 dark:border-emerald-900/60 dark:bg-emerald-950/20",
    iconStyle: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-300",
  },
  caution: {
    icon: TriangleAlert,
    card: "border-amber-200 bg-amber-50/70 dark:border-amber-900/60 dark:bg-amber-950/20",
    iconStyle: "bg-amber-100 text-amber-700 dark:bg-amber-900/60 dark:text-amber-300",
  },
};

export default function DashboardInsights({
  insights,
}: {
  insights: DashboardInsight[];
}) {
  return (
    <section aria-labelledby="insights-heading" className="mt-7">
      <div className="mb-4 flex items-start gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-700 dark:bg-violet-950/40 dark:text-violet-300">
          <Sparkles size={19} aria-hidden="true" />
        </span>
        <div>
          <h2
            id="insights-heading"
            className="font-roboto text-base font-semibold"
          >
            Your private insights
          </h2>
          <p className="mt-1 text-sm leading-5 text-neutral-500 dark:text-neutral-400">
            Patterns from your transactions, calculated privately in Fintracker.
          </p>
        </div>
      </div>

      <div className="grid gap-3 lg:grid-cols-3">
        {insights.map((insight) => {
          const { icon: Icon, card, iconStyle } = insightStyles[insight.tone];

          return (
            <article
              key={insight.id}
              className={`flex gap-3 rounded-xl border p-4 ${card}`}
            >
              <span
                className={`flex size-9 shrink-0 items-center justify-center rounded-lg ${iconStyle}`}
              >
                <Icon size={18} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                  {insight.title}
                </h3>
                <p className="mt-1 text-sm leading-5 text-neutral-600 dark:text-neutral-400">
                  {insight.description}
                </p>
              </div>
            </article>
          );
        })}
      </div>

      <p className="mt-3 text-xs text-neutral-500 dark:text-neutral-500">
        For guidance only, based on transactions you’ve recorded. No third-party
        AI service receives your financial data.
      </p>
    </section>
  );
}
