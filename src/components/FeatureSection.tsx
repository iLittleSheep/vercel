"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

export type Feature = {
  id: string;
  index: string;
  kicker: string;
  title: string;
  body: string;
  points: string[];
  image: string;
  imageAlt: string;
  figure: string;
  align: "left" | "right";
};

export default function FeatureSection({ feature }: { feature: Feature }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const textOpacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);
  const textY = useTransform(scrollYProgress, [0, 0.35], [40, 0]);
  const figOpacity = useTransform(scrollYProgress, [0.12, 0.42], [0, 1]);
  const figY = useTransform(scrollYProgress, [0.12, 0.42], [56, 0]);
  const railScaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const textColumn = (
    <motion.div
      style={{ opacity: textOpacity, y: textY }}
      className="relative z-10"
    >
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-moss">
        {feature.kicker}
      </p>
      <h2 className="font-display mt-4 text-[clamp(28px,3.4vw,48px)] leading-[1.06] tracking-[-0.015em] text-inkdark">
        {feature.title}
      </h2>
      <p className="mt-5 max-w-[52ch] text-[17px] leading-[1.7] text-inksoft">
        {feature.body}
      </p>
      <ul className="mt-7 grid max-w-md gap-3 sm:grid-cols-2">
        {feature.points.map((point) => (
          <li
            key={point}
            className="flex items-start gap-2.5 rounded-xl border border-line bg-card px-3.5 py-3 text-sm text-ink"
          >
            <span className="mt-0.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-moss" />
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );

  const figureColumn = (
    <motion.figure
      style={{ opacity: figOpacity, y: figY }}
      className="relative"
    >
      <div className="figure-card overflow-hidden shadow-float">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={feature.image}
          alt={feature.imageAlt}
          width={1200}
          height={800}
          className="block h-auto w-full"
        />
      </div>
      <figcaption className="font-mono mt-4 flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-inksoft">
        <span>{feature.index}</span>
        <span>{feature.figure}</span>
      </figcaption>
    </motion.figure>
  );

  return (
    <section ref={ref} id={feature.id} className="relative h-[170vh]">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden px-4">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-10 md:grid-cols-2 md:gap-14">
          {feature.align === "left" ? (
            <>
              {textColumn}
              {figureColumn}
            </>
          ) : (
            <>
              <div className="hidden md:block">{figureColumn}</div>
              {textColumn}
              <div className="md:hidden">{figureColumn}</div>
            </>
          )}
        </div>

        <div className="absolute right-6 top-1/2 hidden h-40 w-px -translate-y-1/2 bg-line lg:block">
          <motion.div
            className="w-px origin-top bg-moss"
            style={{ height: "100%", scaleY: railScaleY }}
          />
        </div>
      </div>
    </section>
  );
}
