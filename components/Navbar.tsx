"use client";
import React from "react";
import Link from "next/link";
import { motion } from "motion/react";

const Navbar = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed z-50 flex h-20 w-full items-center justify-between px-5 py-3 text-neutral-50 sm:h-24 sm:px-10 lg:px-20 bg-black/50 backdrop-blur-3xl"
    >
      <div className="text-xl sm:text-3xl font-roboto tracking-normal">
        Fintracker
        <span className="text-red-600 text-2xl sm:text-3xl font-bold">.</span>
      </div>
      <div className="md:flex space-x-22 font-roboto tracking-tight hidden">
        <Link
          className="hover:text-neutral-200 duration-200 text-neutral-300 tracking-widest  text-[14px]"
          href="#features"
        >
          Features
        </Link>
        <Link
          className="hover:text-neutral-200 duration-200 text-neutral-300 tracking-widest  text-[14px]"
          href="#how-it-works"
        >
          How it works
        </Link>
        <Link
          className="hover:text-neutral-200 duration-200 text-neutral-300 tracking-widest  text-[14px]"
          href="#ai-insights"
        >
          AI insights
        </Link>
      </div>
      <motion.button
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="group relative min-h-11 overflow-hidden border border-neutral-700 px-3 py-2 font-roboto text-neutral-200 hover:text-neutral-900 cursor-pointer sm:px-5"
      >
        <span className="bg-red-400 h-full w-full absolute top-80 left-0 group-hover:top-0 duration-300"></span>
        <span className="relative z-10 text-[10px] tracking-[0.12em] sm:text-[14px] sm:tracking-widest">
          <Link href={"/login"}>GET STARTED FREE</Link>
        </span>
      </motion.button>
    </motion.div>
  );
};

export default Navbar;
