import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import Image from "next/image";

export default async function ProfilePage() {
  const session = await getServerSession(authOptions);
  if (!session?.user) redirect("/login");

  type SessionUser = {
    id?: string;
    name?: string | null;
    email?: string | null;
    image?: string | null;
  };
  const user = session.user as SessionUser;
  const initials = user.name?.trim().charAt(0).toUpperCase() || "U";

  return (
    <main className="min-h-screen bg-neutral-50 text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100 md:ml-64">
      <div className="mx-auto max-w-5xl px-4 pb-10 pt-20 sm:px-6 md:pt-8 lg:px-8">
        <header className="mb-7">
          <h1 className="font-roboto text-2xl font-semibold tracking-tight sm:text-3xl">
            Your profile
          </h1>
          <p className="mt-2 text-sm leading-6 text-neutral-500 dark:text-neutral-400">
            View the account details connected to your sign-in.
          </p>
        </header>

        <section
          aria-label="Profile details"
          className="max-w-2xl overflow-hidden rounded-2xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900"
        >
          <div className="flex flex-col items-center gap-4 p-6 text-center sm:flex-row sm:items-center sm:p-8 sm:text-left">
            <div className="flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-full bg-red-50 font-roboto text-2xl font-semibold text-red-600 dark:bg-red-950/40 dark:text-red-400">
              {user.image ? (
                <Image
                  src={user.image}
                  alt={user.name || "Profile photo"}
                  width={80}
                  height={80}
                  className="size-full object-cover"
                />
              ) : (
                initials
              )}
            </div>
            <div className="min-w-0">
              <h2 className="wrap-break font-roboto text-xl font-semibold text-neutral-900 dark:text-neutral-100">
                {user.name || "Fintracker user"}
              </h2>
              <p className="mt-1 break-all text-sm text-neutral-500 dark:text-neutral-400">
                {user.email || "No email address available"}
              </p>
            </div>
          </div>

          <dl className="border-t border-neutral-200 dark:border-neutral-800">
            <div className="grid gap-1 px-6 py-4 sm:grid-cols-[10rem_1fr] sm:items-center sm:px-8">
              <dt className="text-sm font-medium text-neutral-500 dark:text-neutral-400">
                Account ID
              </dt>
              <dd className="break-all font-mono text-xs leading-5 text-neutral-700 dark:text-neutral-300">
                {user.id || "Not available"}
              </dd>
            </div>
          </dl>
        </section>
      </div>
    </main>
  );
}
