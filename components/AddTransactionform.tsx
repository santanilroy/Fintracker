"use client";

import { addTransaction } from "@/app/actions/transaction";
import { useEffect, useRef, useState } from "react";
import {
  CircleAlert,
  CircleCheck,
  IndianRupee,
  TrendingUp,
  TrendingDown,
  StickyNote,
  X,
} from "lucide-react";

const QUICK_CATEGORIES = {
  expense: [
    "Food",
    "Rent",
    "Transport",
    "Shopping",
    "Utilities",
    "Entertainment",
  ],
  income: ["Salary", "Freelance", "Investment", "Gift"],
};

export default function AddTransactionForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [type, setType] = useState<"expense" | "income">("expense");
  const [category, setCategory] = useState("");
  const [notification, setNotification] = useState<{
    kind: "success" | "error";
    message: string;
  } | null>(null);

  useEffect(() => {
    if (!notification) return;

    const timeout = window.setTimeout(() => setNotification(null), 4000);
    return () => window.clearTimeout(timeout);
  }, [notification]);

  return (
    <form
      ref={formRef}
      action={async (formData) => {
        formData.set("type", type);
        formData.set("category", category);
        try {
          await addTransaction(formData);
          formRef.current?.reset();
          setCategory("");
          setNotification({
            kind: "success",
            message: `${type === "expense" ? "Expense" : "Income"} added successfully.`,
          });
        } catch {
          setNotification({
            kind: "error",
            message: "Unable to save this transaction. Please try again.",
          });
        }
      }}
      className="flex w-full max-w-xl flex-col gap-6 rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-900 sm:p-7"
    >
      {notification && (
        <div
          role={notification.kind === "error" ? "alert" : "status"}
          className={`fixed right-4 top-4 z-50 flex w-[calc(100%-2rem)] max-w-sm items-start gap-3 rounded-xl border p-4 shadow-lg ${
            notification.kind === "success"
              ? "border-emerald-200 bg-white text-emerald-800 dark:border-emerald-900 dark:bg-neutral-900 dark:text-emerald-300"
              : "border-red-200 bg-white text-red-800 dark:border-red-900 dark:bg-neutral-900 dark:text-red-300"
          }`}
        >
          {notification.kind === "success" ? (
            <CircleCheck
              size={20}
              className="mt-0.5 shrink-0"
              aria-hidden="true"
            />
          ) : (
            <CircleAlert
              size={20}
              className="mt-0.5 shrink-0"
              aria-hidden="true"
            />
          )}
          <p className="flex-1 text-sm font-medium">{notification.message}</p>
          <button
            type="button"
            aria-label="Dismiss notification"
            onClick={() => setNotification(null)}
            className="rounded p-1 transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-500 dark:hover:bg-neutral-800"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>
      )}

      <div
        role="group"
        aria-label="Transaction type"
        className="grid grid-cols-2 gap-1 rounded-xl border border-neutral-200 bg-neutral-100 p-1 dark:border-neutral-800 dark:bg-neutral-950"
      >
        <button
          type="button"
          aria-pressed={type === "expense"}
          onClick={() => {
            setType("expense");
            setCategory("");
          }}
          className={`flex min-h-11 items-center justify-center gap-2 rounded-lg px-3 text-sm font-roboto font-medium transition-colors ${
            type === "expense"
              ? "bg-white text-red-700 shadow-sm dark:bg-neutral-800 dark:text-red-300"
              : "text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
          }`}
        >
          <TrendingDown size={17} aria-hidden="true" />
          Expense
        </button>
        <button
          type="button"
          aria-pressed={type === "income"}
          onClick={() => {
            setType("income");
            setCategory("");
          }}
          className={`flex min-h-11 items-center justify-center gap-2 rounded-lg px-3 text-sm font-roboto font-medium transition-colors ${
            type === "income"
              ? "bg-white text-emerald-700 shadow-sm dark:bg-neutral-800 dark:text-emerald-300"
              : "text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
          }`}
        >
          <TrendingUp size={17} aria-hidden="true" />
          Income
        </button>
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="transaction-amount"
          className="font-roboto text-sm font-medium text-neutral-700 dark:text-neutral-300"
        >
          Amount
        </label>
        <div className="flex min-h-14 items-center gap-3 rounded-xl border border-neutral-200 bg-white px-4 transition-colors focus-within:border-neutral-400 dark:border-neutral-800 dark:bg-neutral-950 dark:focus-within:border-neutral-600">
          <IndianRupee
            size={19}
            className="shrink-0 text-neutral-500"
            aria-hidden="true"
          />
          <input
            id="transaction-amount"
            name="amount"
            type="number"
            step="0.01"
            inputMode="decimal"
            placeholder="0.00"
            required
            className="w-full min-w-0 bg-transparent font-roboto text-2xl font-semibold text-neutral-900 outline-none placeholder:text-neutral-400 dark:text-neutral-100 dark:placeholder:text-neutral-600"
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="transaction-category"
          className="font-roboto text-sm font-medium text-neutral-700 dark:text-neutral-300"
        >
          Category
        </label>
        <div className="flex flex-wrap gap-2">
          {QUICK_CATEGORIES[type].map((cat) => (
            <button
              key={cat}
              type="button"
              aria-pressed={category === cat}
              onClick={() => setCategory(cat)}
              className={`min-h-10 rounded-lg border px-3 text-sm font-roboto transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500 ${
                category === cat
                  ? "border-neutral-900 bg-neutral-900 text-white dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-900"
                  : "border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300 dark:hover:border-neutral-600"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <input
          id="transaction-category"
          type="text"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          placeholder="Or type a custom category"
          required
          className="min-h-12 w-full rounded-xl border border-neutral-200 bg-white px-4 font-roboto text-sm text-neutral-900 outline-none transition-colors placeholder:text-neutral-400 focus:border-neutral-400 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100 dark:placeholder:text-neutral-600 dark:focus:border-neutral-600"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="transaction-note"
          className="font-roboto text-sm font-medium text-neutral-700 dark:text-neutral-300"
        >
          Note <span className="font-normal text-neutral-500">(optional)</span>
        </label>
        <div className="flex min-h-12 items-center gap-3 rounded-xl border border-neutral-200 bg-white px-4 transition-colors focus-within:border-neutral-400 dark:border-neutral-800 dark:bg-neutral-950 dark:focus-within:border-neutral-600">
          <StickyNote
            size={16}
            className="shrink-0 text-neutral-500"
            aria-hidden="true"
          />
          <input
            id="transaction-note"
            name="note"
            type="text"
            placeholder="What was this for?"
            className="w-full min-w-0 bg-transparent font-roboto text-sm text-neutral-900 outline-none placeholder:text-neutral-400 dark:text-neutral-100 dark:placeholder:text-neutral-600"
          />
        </div>
      </div>

      <button
        type="submit"
        className={`min-h-12 rounded-xl px-4 font-roboto text-sm font-semibold text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-500 active:scale-95 duration-300 ${
          type === "expense"
            ? "bg-red-600 hover:bg-red-500"
            : "bg-green-600 hover:bg-green-500"
        }`}
      >
        Add {type === "expense" ? "Expense" : "Income"}
      </button>
    </form>
  );
}
