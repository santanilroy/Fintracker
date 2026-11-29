"use client";

import { motion } from "motion/react";

const Hero = () => {
  return (
    <>
      <section
        id="hero"
        className="min-h-screen overflow-hidden px-5 pb-20 pt-32 bg-linear-to-tr from-black to-gray-900 sm:px-10 sm:pt-36 lg:px-20"
      >
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="text-neutral-400 text-xs sm:text-[18px] tracking-[0.18em] uppercase"
        >
          [ 001 ] — Private Wealth Intelligence
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mt-10 max-w-76 text-5xl leading-[0.95] tracking-tight text-red-400 font-medium sm:mt-16 sm:max-w-3xl sm:text-7xl md:text-8xl lg:max-w-5xl lg:text-9xl"
        >
          Wealth, redefined for the modern eye.
        </motion.h1>

        <div className="mt-10 flex flex-col items-stretch gap-7 sm:mt-16 sm:max-w-xl sm:flex-row sm:items-end sm:justify-between sm:gap-10 lg:max-w-5xl">
          <motion.p
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="max-w-md text-base leading-7 text-neutral-400 sm:text-lg"
          >
            Fintracker is the finance dashboard for people who take clarity
            seriously. Every asset, position and signal — composed into a
            single, uncompromising view.
          </motion.p>

          <motion.button
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            whileHover={{
              rotateX: 25,
              rotateY: 10,
              y: -10,
            }}
            whileTap={{ scale: 0.89 }}
            className="z-20 h-14 w-full rounded-full bg-neutral-100 text-xs font-medium tracking-[0.16em] text-black cursor-pointer sm:h-12 sm:w-56 sm:shrink-0 lg:w-60"
            style={{
              perspective: 1000,
            }}
          >
            REQUEST ACCESS
          </motion.button>
        </div>

        <div className="mt-16 grid grid-cols-2 border-t border-neutral-800 text-neutral-100 sm:mt-24 sm:grid-cols-4">
          {stats.map((num, idx) => (
            <motion.div
              initial={{ opacity: 0, x: 80 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              key={idx}
              className="flex min-h-28 flex-col justify-center gap-2 border-b border-neutral-800 px-3 py-6 sm:min-h-36 sm:border-b-0 sm:border-r sm:px-8 sm:last:border-r-0"
            >
              <p className="font-roboto text-2xl font-medium sm:text-3xl">
                {num.numbers}
              </p>
              <p className="font-roboto text-[9px] uppercase tracking-widest text-neutral-500 sm:text-[10px]">
                {num.title}
              </p>
            </motion.div>
          ))}
        </div>

        <div id="how-it-works" className="mt-16 sm:mt-24">
          <motion.p
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="mb-8 text-center text-xs uppercase tracking-[0.18em] text-neutral-400 sm:mb-12 sm:text-[18px]"
          >
            [ 002 ] — How it Works
          </motion.p>

          {howItWorks.map((howitworks, idx) => (
            <div
              key={idx}
              className="grid grid-cols-[3.5rem_1fr] gap-4 border-t border-neutral-800 py-10 sm:grid-cols-[8rem_1fr] sm:gap-8 sm:py-16 lg:px-10"
            >
              <motion.p
                initial={{ opacity: 0, y: -100 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.2 }}
                viewport={{ once: true }}
                className="font-roboto text-4xl font-medium tracking-wider text-neutral-600 sm:text-7xl lg:text-8xl"
              >
                {howitworks.count}
              </motion.p>
              <div className="flex min-w-0 flex-col gap-3 sm:gap-5">
                <motion.h3
                  initial={{ opacity: 0, y: -100 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.5 }}
                  viewport={{ once: true }}
                  className="font-roboto text-3xl leading-tight font-medium text-neutral-100 sm:text-5xl lg:text-6xl"
                >
                  {howitworks.steps}
                </motion.h3>
                <motion.p
                  initial={{ opacity: 0, y: -80 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.5 }}
                  viewport={{ once: true }}
                  className="max-w-2xl leading-7 text-neutral-400"
                >
                  {howitworks.content}
                </motion.p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default Hero;

type stats = {
  numbers: string;
  title: string;
};

const stats: stats[] = [
  {
    numbers: "$4.2B",
    title: "Assets Tracked",
  },
  {
    numbers: "99.98%",
    title: "Uptime sla",
  },
  {
    numbers: "0.4ms",
    title: "Data latency",
  },
  {
    numbers: "12K+",
    title: "Private members",
  },
];

const howItWorks = [
  {
    count: "01",
    steps: "Create your account",
    content:
      "Sign in with Google — no form to fill, no password to remember. Your personal dashboard is ready instantly.",
  },
  {
    count: "02",
    steps: "Log your transactions",
    content:
      "Add income and expenses with a title, amount, category, and date. Takes under 10 seconds per entry.",
  },
  {
    count: "03",
    steps: "Read your insights",
    content:
      "Your dashboard updates in real time. Check the AI insight card for personalised tips based on your actual spending data.",
  },
];
