"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { WalletCards } from "lucide-react";
import LoginBtn from "@/components/ui/LoginBtn";
import GoogleBtn from "@/components/ui/GoogleBtn";

const LoginPage = () => {
  const { status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "authenticated") {
      router.replace("/dashboard");
    }
  }, [status, router]);

  if (status === "loading" || status === "authenticated") {
    return (
      <main className="flex min-h-screen items-center justify-center bg-neutral-50 px-4 dark:bg-neutral-950">
        <p
          role="status"
          className="text-sm text-neutral-500 dark:text-neutral-400"
        >
          {status === "authenticated"
            ? "Opening your dashboard..."
            : "Checking your session..."}
        </p>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-neutral-50 px-4 py-10 dark:bg-neutral-950">
      <div className="w-full max-w-md">
        <Link
          href="/"
          className="mx-auto mb-8 flex w-fit items-center gap-1 font-roboto text-xl font-semibold tracking-tight text-neutral-900 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-500 dark:text-neutral-100"
        >
          Fintracker<span className="text-red-500">.</span>
        </Link>

        <section className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900 sm:p-9">
          <div className="mx-auto flex size-12 items-center justify-center rounded-xl bg-red-50 text-red-600 dark:bg-red-950/40 dark:text-red-400">
            <WalletCards size={23} aria-hidden="true" />
          </div>

          <h1 className="mt-6 text-center font-roboto text-2xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
            Welcome to Fintracker
          </h1>
          <p className="mx-auto mt-2 max-w-xs text-center text-sm leading-6 text-neutral-500 dark:text-neutral-400">
            Sign in to see your finances clearly and pick up where you left off.
          </p>

          <div className="mt-8 space-y-3">
            <GoogleBtn />
            <LoginBtn />
          </div>

          <p className="mt-6 border-t border-neutral-100 pt-5 text-center text-xs leading-5 text-neutral-500 dark:border-neutral-800 dark:text-neutral-400">
            Secure sign-in with your Google or GitHub account.
          </p>
        </section>

        <Link
          href="/"
          className="mx-auto mt-6 flex w-fit min-h-11 items-center rounded-md px-3 text-sm text-neutral-500 transition-colors hover:text-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500 dark:text-neutral-400 dark:hover:text-neutral-100"
        >
          Back to home
        </Link>
      </div>
    </main>
  );
};

export default LoginPage;
