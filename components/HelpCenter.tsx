"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  CircleHelp,
  LayoutDashboard,
  Mail,
  PlusCircle,
  Search,
  ShieldCheck,
  WalletCards,
  type LucideIcon,
} from "lucide-react";

type Category = "Getting started" | "Transactions" | "Dashboard" | "Account";

type Faq = {
  category: Category;
  question: string;
  answer: string;
};

const categories: {
  name: Category;
  description: string;
  icon: LucideIcon;
}[] = [
  {
    name: "Getting started",
    description: "Set up and understand Fintracker",
    icon: WalletCards,
  },
  {
    name: "Transactions",
    description: "Add, review, and manage activity",
    icon: PlusCircle,
  },
  {
    name: "Dashboard",
    description: "Understand your financial insights",
    icon: LayoutDashboard,
  },
  {
    name: "Account",
    description: "Profile and sign-in help",
    icon: ShieldCheck,
  },
];

const faqs: Faq[] = [
  {
    category: "Getting started",
    question: "What is Fintracker?",
    answer:
      "Fintracker is a personal finance dashboard that helps you record income and expenses, review spending patterns, and understand your overall balance.",
  },
  {
    category: "Getting started",
    question: "How do I add my first transaction?",
    answer:
      "Open Add Transaction from the sidebar, choose income or expense, enter the amount and category, then save the transaction.",
  },
  {
    category: "Transactions",
    question: "How do I record an expense?",
    answer:
      "Choose Expense on the Add Transaction page, enter the amount, select a category, and add an optional description. Your dashboard will update after the transaction is saved.",
  },
  {
    category: "Transactions",
    question: "Can I edit or delete a transaction?",
    answer:
      "Transaction editing and deletion are not available in the current version. If you entered incorrect details, contact support or add a correction as a new transaction.",
  },
  {
    category: "Transactions",
    question: "Why isn't a new transaction visible?",
    answer:
      "Return to the Dashboard and refresh the page after saving. Transactions appear in totals and reports once they have been added to your account.",
  },
  {
    category: "Dashboard",
    question: "How is my net balance calculated?",
    answer:
      "Your net balance is calculated as all recorded income minus all recorded expenses.",
  },
  {
    category: "Dashboard",
    question: "What do the dashboard charts show?",
    answer:
      "The category chart summarizes expenses by category, while the trend chart compares daily income and expenses over the last 14 days.",
  },
  {
    category: "Account",
    question: "How do I update my profile details?",
    answer:
      "Your profile currently uses the name, email, and photo from your connected sign-in account. To change these details, update them in the provider you used to sign in.",
  },
  {
    category: "Account",
    question: "How do I sign out?",
    answer:
      "Select Logout at the bottom of the sidebar. You will be returned to the sign-in page.",
  },
];

export default function HelpCenter() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<Category | "All">("All");

  const normalizedQuery = query.trim().toLowerCase();
  const filteredFaqs = faqs.filter((faq) => {
    const matchesCategory =
      activeCategory === "All" || faq.category === activeCategory;
    const matchesQuery =
      !normalizedQuery ||
      faq.question.toLowerCase().includes(normalizedQuery) ||
      faq.answer.toLowerCase().includes(normalizedQuery);

    return matchesCategory && matchesQuery;
  });

  return (
    <main className="min-h-screen bg-neutral-50 text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100 md:ml-64">
      <div className="mx-auto max-w-5xl px-4 pb-10 pt-20 sm:px-6 md:pt-8 lg:px-8">
        <header className="mb-7">
          <div className="mb-3 flex size-11 items-center justify-center rounded-xl bg-red-50 text-red-600 dark:bg-red-950/40 dark:text-red-400">
            <CircleHelp size={22} aria-hidden="true" />
          </div>
          <h1 className="font-roboto text-2xl font-semibold tracking-tight sm:text-3xl">
            Help center
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-neutral-500 dark:text-neutral-400">
            Find quick answers and learn how to get the most from Fintracker.
          </p>

          <label className="relative mt-6 block max-w-2xl">
            <span className="sr-only">Search help articles</span>
            <Search
              size={18}
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search for help..."
              className="min-h-12 w-full rounded-xl border border-neutral-200 bg-white pr-4 pl-11 text-sm text-neutral-900 outline-none transition focus:border-neutral-400 focus:ring-3 focus:ring-neutral-200 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-100 dark:focus:border-neutral-600 dark:focus:ring-neutral-800"
            />
          </label>
        </header>

        <section aria-label="Help categories">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map(({ name, description, icon: Icon }) => (
              <button
                key={name}
                type="button"
                onClick={() =>
                  setActiveCategory((current) => (current === name ? "All" : name))
                }
                aria-pressed={activeCategory === name}
                className={`rounded-xl border p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-500 ${
                  activeCategory === name
                    ? "border-neutral-400 bg-neutral-100 dark:border-neutral-600 dark:bg-neutral-800"
                    : "border-neutral-200 bg-white hover:border-neutral-300 hover:bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-neutral-700 dark:hover:bg-neutral-900"
                }`}
              >
                <span className="flex size-9 items-center justify-center rounded-lg bg-neutral-100 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <h2 className="mt-3 font-roboto text-sm font-semibold">{name}</h2>
                <p className="mt-1 text-xs leading-5 text-neutral-500 dark:text-neutral-400">
                  {description}
                </p>
              </button>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="faq-heading"
          className="mt-8 overflow-hidden rounded-2xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900"
        >
          <div className="flex items-center justify-between gap-4 border-b border-neutral-200 px-5 py-4 dark:border-neutral-800 sm:px-6">
            <h2 id="faq-heading" className="font-roboto text-base font-semibold">
              Frequently asked questions
            </h2>
            {activeCategory !== "All" && (
              <button
                type="button"
                onClick={() => setActiveCategory("All")}
                className="text-xs font-medium text-neutral-500 underline-offset-4 hover:text-neutral-900 hover:underline dark:text-neutral-400 dark:hover:text-neutral-100"
              >
                Clear filter
              </button>
            )}
          </div>

          {filteredFaqs.length > 0 ? (
            <div className="divide-y divide-neutral-200 dark:divide-neutral-800">
              {filteredFaqs.map((faq) => (
                <details key={faq.question} className="group px-5 sm:px-6">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-sm font-medium [&::-webkit-details-marker]:hidden">
                    <span>{faq.question}</span>
                    <ChevronDown
                      size={18}
                      aria-hidden="true"
                      className="shrink-0 text-neutral-400 transition-transform group-open:rotate-180"
                    />
                  </summary>
                  <p className="max-w-3xl pb-5 pr-8 text-sm leading-6 text-neutral-500 dark:text-neutral-400">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          ) : (
            <div className="px-6 py-10 text-center">
              <p className="text-sm font-medium">No answers found</p>
              <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
                Try a different search or clear the category filter.
              </p>
            </div>
          )}
        </section>

        <section className="mt-6 rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-900 sm:flex sm:items-center sm:justify-between sm:p-6">
          <div>
            <h2 className="font-roboto text-base font-semibold">
              Still need help?
            </h2>
            <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
              Send us a message and our support team will get back to you.
            </p>
          </div>
          <a
            href="mailto:support@fintracker.app"
            className="mt-4 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-neutral-900 px-4 text-sm font-medium text-white transition-colors hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-500 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-300 sm:mt-0"
          >
            <Mail size={17} aria-hidden="true" />
            Contact support
          </a>
        </section>

        <Link
          href="/dashboard"
          className="mt-6 inline-flex text-sm font-medium text-neutral-600 underline-offset-4 hover:text-neutral-900 hover:underline dark:text-neutral-400 dark:hover:text-neutral-100"
        >
          Back to dashboard
        </Link>
      </div>
    </main>
  );
}
