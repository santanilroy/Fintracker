"use client";
import { useSession, signIn, signOut } from "next-auth/react";
import { SiGithub } from "@icons-pack/react-simple-icons";

export default function AuthButton() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return (
      <p role="status" className="py-3 text-center text-sm text-neutral-500">
        Checking your session...
      </p>
    );
  }

  if (session) {
    return (
      <button
        type="button"
        onClick={() => signOut()}
        className="flex min-h-12 w-full items-center justify-center gap-3 rounded-lg bg-neutral-900 px-4 font-roboto text-sm font-medium text-white transition-colors hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500 dark:bg-neutral-800 dark:hover:bg-neutral-700"
      >
        Sign out
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => signIn("github", { callbackUrl: "/dashboard" })}
      className="flex min-h-12 w-full items-center justify-center gap-3 rounded-lg bg-neutral-900 px-4 font-roboto text-sm font-medium text-white transition-colors hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500 dark:bg-neutral-800 dark:hover:bg-neutral-700"
    >
      <SiGithub size={19} aria-hidden="true" />
      Continue with GitHub
    </button>
  );
}
