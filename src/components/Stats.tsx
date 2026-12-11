import Reveal from "./Reveal";

const stats = [
  { value: "48k", label: "Notes written each week" },
  { value: "99.9%", label: "Uptime across 12 months" },
  { value: "3.2s", label: "Median publish time" },
  { value: "0", label: "Distractions by design" },
];

export default function Stats() {
  return (
    <section className="border-y border-line bg-card/60 px-4 py-20">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-4">
        {stats.map((stat, index) => (
          <Reveal key={stat.label} delay={index * 0.08} className="text-center">
            <p className="font-display text-[clamp(44px,6vw,84px)] leading-none text-inkdark">
              {stat.value}
            </p>
            <p className="mx-auto mt-3 max-w-[24ch] text-sm text-inksoft">
              {stat.label}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
