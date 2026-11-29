import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { Plus } from "lucide-react";
import AddTransactionForm from "@/components/AddTransactionform";

export default async function AddTransactionPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user) redirect("/login");

  return (
    <main className="min-h-screen bg-neutral-50 text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100 md:ml-64">
      <div className="mx-auto max-w-5xl px-4 pb-10 pt-20 sm:px-6 md:pt-8 lg:px-8">
        <header className="mb-7">
          <div className="mb-3 flex size-11 items-center justify-center rounded-xl bg-red-50 text-red-600 dark:bg-red-950/40 dark:text-red-400">
            <Plus size={22} aria-hidden="true" />
          </div>
          <h1 className="font-roboto text-2xl font-semibold tracking-tight sm:text-3xl">
            Add a transaction
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-neutral-500 dark:text-neutral-400">
            Record income or expenses to keep your finances up to date.
          </p>
        </header>

        <AddTransactionForm />
      </div>
    </main>
  );
}
