import Link from "next/link";
import Reveal from "./Reveal";

export default function DarkCta() {
  return (
    <section id="get-paper" className="px-4 py-24">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-2xl bg-inkdark px-6 py-20 text-center md:py-28">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-moss">
            Start writing
          </p>
          <h2 className="font-display mx-auto mt-5 max-w-3xl text-[clamp(36px,5.4vw,76px)] leading-[1.02] tracking-[-0.02em] text-paper">
            Your best work deserves a quieter page.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-paper/60">
            Join the private beta. No credit card, no noise — just a calmer
            place to write.
          </p>
          <div className="mt-10">
            <Link
              href="#"
              className="inline-flex items-center rounded-full bg-paper px-7 py-3.5 text-sm font-semibold text-inkdark transition-transform hover:-translate-y-0.5"
            >
              Get early access
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
