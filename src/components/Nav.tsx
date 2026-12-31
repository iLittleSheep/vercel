"use client";

import Link from "next/link";
import { useState } from "react";
import { site } from "@/lib/site";

const links = [
  { label: "GlyphVoice", href: "/#glyphvoice" },
  { label: "Products", href: "/#paper" },
  { label: "Author", href: "/about" },
  { label: "Articles", href: "/articles" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <nav className="mx-auto flex max-w-3xl items-center justify-between rounded-full border border-line bg-paper/75 py-2 pl-5 pr-2 shadow-soft backdrop-blur-xl">
        <Link
          href="/"
          lang="zh-CN"
          className="font-display text-[22px] leading-none text-inkdark"
          onClick={() => setOpen(false)}
        >
          {site.name}
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm text-inksoft transition-colors hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden md:block">
          <Link
            href="/#glyphvoice-demo"
            className="inline-flex items-center rounded-full bg-inkdark px-4 py-2 text-sm font-medium text-paper transition-opacity hover:opacity-90"
          >
            Watch the demo
          </Link>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-card text-ink md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="text-sm leading-none">{open ? "✕" : "☰"}</span>
        </button>
      </nav>

      {open ? (
        <div className="mx-auto mt-2 flex max-w-3xl flex-col gap-1 rounded-2xl border border-line bg-paper/95 p-3 shadow-soft backdrop-blur-xl md:hidden">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-xl px-3 py-2 text-sm text-inksoft hover:bg-card hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/#glyphvoice-demo"
            onClick={() => setOpen(false)}
            className="mt-1 rounded-xl bg-inkdark px-3 py-2.5 text-center text-sm font-medium text-paper"
          >
            Watch the demo
          </Link>
        </div>
      ) : null}
    </header>
  );
}
