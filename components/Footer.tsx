"use client";
import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { SiGithub, SiDiscord, SiMailbox } from "@icons-pack/react-simple-icons";

const footerLinks = {
  Product: [
    { name: "Dashboard", href: "/dashboard" },
    { name: "Add Transaction", href: "/add-transaction" },
    { name: "Profile", href: "/profile" },
  ],
  Company: [
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ],
  Legal: [
    { name: "Privacy Policy", href: "/privacy-policy" },
    { name: "Terms of Service", href: "/terms-of-service" },
  ],
};

const socials = [
  { icon: SiGithub, href: "https://github.com", label: "GitHub" },
  { icon: SiDiscord, href: "https://discord.com", label: "Discord" },
  { icon: SiMailbox, href: "https://mail.com", label: "Mail" },
];

const Footer = () => {
  return (
    <footer className="border-t border-neutral-800 bg-neutral-950 px-5 py-14 sm:px-8 sm:py-16 lg:px-20">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 md:grid-cols-[minmax(0,1fr)_2fr] md:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="flex max-w-sm flex-col gap-4"
          >
            <div className="font-roboto text-xl tracking-tight text-neutral-50">
              Fintrack
              <span className="text-xl font-bold text-red-500">.</span>
            </div>
            <p className="max-w-xs font-roboto text-sm leading-6 tracking-wide text-neutral-400">
              Track income and expenses with clarity — built for people who want
              their money to make sense.
            </p>
            <div className="mt-1 flex gap-2.5">
              {socials.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={{ y: -2 }}
                  className="flex size-11 items-center justify-center rounded-full border border-neutral-800 bg-neutral-900 text-neutral-400 transition-colors hover:border-neutral-700 hover:text-red-400"
                >
                  <Icon size={16} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 sm:gap-8 lg:gap-14">
            {Object.entries(footerLinks).map(([heading, links], colIdx) => (
              <motion.div
                key={heading}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1 + colIdx * 0.08 }}
                className="flex flex-col items-start gap-3"
              >
                <span className="font-roboto text-xs font-semibold uppercase tracking-[0.16em] text-neutral-200">
                  {heading}
                </span>
                <div className="flex flex-col items-start">
                  {links.map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      className="flex min-h-10 items-center font-roboto text-sm tracking-wide text-neutral-400 transition-colors hover:text-white focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-400"
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="mt-12 flex flex-col items-center gap-4 border-t border-neutral-800/80 pt-6 text-center sm:flex-row sm:justify-between sm:text-left"
        >
          <p className="font-roboto text-xs leading-5 tracking-wide text-neutral-500">
            © 2026 FinTrack. Built with Next.js, TypeScript &amp; Gemini AI.
          </p>
          <div
            aria-hidden="true"
            className="size-2 rounded-full bg-red-500 shadow-[0_0_12px_rgba(239,68,68,0.65)]"
          />
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
