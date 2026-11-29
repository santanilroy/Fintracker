"use client";
import React, { useEffect, useState } from "react";
import { signOut } from "next-auth/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  LayoutDashboardIcon,
  UserCircle,
  PlusCircle,
  Info,
  LogOut,
  Menu,
  X,
} from "lucide-react";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboardIcon },
  { href: "/dashboard/profile", label: "Profile", icon: UserCircle },
  {
    href: "/dashboard/add-transaction",
    label: "Add Transaction",
    icon: PlusCircle,
  },
  { href: "/dashboard/help", label: "Help center", icon: Info },
];

const Sidebar = () => {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  const linkClasses = (href: string) =>
    `flex min-h-12 items-center gap-4 rounded-xl px-4 py-3 transition-colors duration-150 ease-out ${
      pathname === href
        ? "bg-neutral-300 text-neutral-800 dark:bg-neutral-800 dark:text-white"
        : "text-neutral-700 hover:bg-neutral-300 hover:text-neutral-900 dark:text-neutral-100 dark:hover:bg-neutral-800"
    }`;

  const SidebarContent = (
    <div className="flex min-h-full flex-col">
      <div className="flex items-center justify-between">
        <div className="ml-1 flex w-28 items-center justify-center rounded-md bg-neutral-950 py-2 font-roboto text-[15px] tracking-normal text-neutral-50 dark:bg-neutral-500/30">
          Fintracker
          <span className="text-red-600 text-sm font-bold">.</span>
        </div>
        <button
          onClick={() => setOpen(false)}
          className="flex size-11 items-center justify-center rounded-lg text-neutral-600 transition-colors hover:bg-neutral-200 dark:text-neutral-300 dark:hover:bg-neutral-800 md:hidden"
          aria-label="Close menu"
        >
          <X size={20} />
        </button>
      </div>

      <nav aria-label="Dashboard navigation" className="mt-8">
        <ul className="space-y-2 font-roboto tracking-wide">
          {navItems.map(({ href, label, icon: Icon }) => (
            <li key={href}>
              <Link
                href={href}
                onClick={() => setOpen(false)}
                aria-current={pathname === href ? "page" : undefined}
                className={linkClasses(href)}
              >
                <Icon size={20} className="shrink-0" />
                <span className="text-base">{label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-auto pt-8">
        <button
          onClick={() => signOut({ callbackUrl: "/login" })}
          className="flex min-h-12 w-full items-center gap-4 rounded-xl px-4 py-3 text-left font-roboto tracking-wide text-neutral-700 transition-colors duration-150 ease-out hover:bg-red-100 hover:text-red-700 dark:text-neutral-100 dark:hover:bg-red-950/40 dark:hover:text-red-300"
        >
          <LogOut size={20} className="shrink-0" />
          <span className="text-base">Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-40 flex h-15 items-center justify-between border-b border-neutral-300 bg-gray-100 px-4 dark:border-neutral-800 dark:bg-neutral-950 md:hidden">
        <div className="flex w-28 items-center justify-center rounded-md bg-neutral-950 py-2 font-roboto text-[15px] tracking-normal text-neutral-50 dark:bg-neutral-500/30">
          Fintracker
          <span className="text-red-600 text-sm font-bold">.</span>
        </div>
        <button
          onClick={() => setOpen(true)}
          className="flex size-11 items-center justify-center rounded-lg text-neutral-700 transition-colors hover:bg-neutral-200 dark:text-neutral-200 dark:hover:bg-neutral-800"
          aria-label="Open menu"
          aria-expanded={open}
          aria-controls="mobile-dashboard-menu"
        >
          <Menu size={22} />
        </button>
      </div>

      <div className="fixed hidden h-screen w-64 overflow-y-auto border-r border-neutral-300 bg-gray-100 p-4 text-neutral-800 dark:border-neutral-700 dark:bg-neutral-900 md:block">
        {SidebarContent}
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.button
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              transition={{ duration: 0.16, ease: "easeOut" }}
              aria-label="Close menu"
              className="fixed inset-0 z-40 cursor-pointer bg-black/50 md:hidden"
            />
            <motion.div
              id="mobile-dashboard-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Dashboard menu"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-y-0 left-0 z-50 w-72 max-w-[85vw] overflow-y-auto border-r border-neutral-300 bg-gray-100 p-4 text-neutral-800 shadow-2xl dark:border-neutral-700 dark:bg-neutral-950 md:hidden"
            >
              {SidebarContent}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Sidebar;
