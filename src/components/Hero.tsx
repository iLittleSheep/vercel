"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { flagship } from "@/lib/products";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  return (
    <section className="relative overflow-hidden px-4 pb-24 pt-40 md:pt-48">
      <div className="mx-auto max-w-5xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="font-mono text-xs uppercase tracking-[0.22em] text-moss"
        >
          Software by 一只肥羊
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08, ease }}
          className="font-display mx-auto mt-6 max-w-4xl text-[clamp(44px,7vw,104px)] leading-[0.98] tracking-[-0.02em] text-inkdark"
        >
          Write in a calm, focused space.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.16, ease }}
          className="mx-auto mt-7 max-w-xl text-lg text-inksoft"
        >
          {flagship.description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.24, ease }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <Link
            href={flagship.ctaHref}
            className="inline-flex items-center rounded-full bg-inkdark px-6 py-3 text-sm font-medium text-paper transition-opacity hover:opacity-90"
          >
            {flagship.cta}
          </Link>
          <Link
            href="/articles"
            className="inline-flex items-center rounded-full border border-line bg-card px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-inksoft"
          >
            Read articles
          </Link>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 48 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.32, ease }}
        className="relative mx-auto mt-16 max-w-4xl"
      >
        <div className="overflow-hidden rounded-2xl border border-line shadow-float">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/screenshots/paper.svg"
            alt="Paper writing app screenshot"
            width={1200}
            height={800}
            className="block h-auto w-full"
          />
        </div>
        <p className="font-mono mt-4 text-center text-[11px] uppercase tracking-[0.18em] text-inksoft">
          Fig. 01 — {flagship.figure}
        </p>
      </motion.div>
    </section>
  );
}
