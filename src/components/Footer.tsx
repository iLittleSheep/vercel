import Link from "next/link";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-line px-4 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-inksoft sm:flex-row">
        <p>
          © {new Date().getFullYear()} {site.author}. Built with patience.
        </p>
        <div className="flex items-center gap-5">
          <Link href="/about" className="hover:text-ink">
            About
          </Link>
          <Link href="/articles" className="hover:text-ink">
            Articles
          </Link>
          <a
            href={site.github}
            target="_blank"
            rel="noreferrer"
            className="hover:text-ink"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
