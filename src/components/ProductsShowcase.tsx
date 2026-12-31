import Link from "next/link";
import { products } from "@/lib/products";
import Reveal from "./Reveal";

export default function ProductsShowcase() {
  // GlyphVoice and Paper have their own sections higher up the page.
  const featured = ["glyphvoice", "paper"];
  const rest = products.filter((p) => !featured.includes(p.slug));

  return (
    <section id="products" className="px-4 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-moss">
            More from the workshop
          </p>
          <h2 className="font-display mt-4 text-[clamp(28px,3.4vw,48px)] leading-[1.06] tracking-[-0.015em] text-inkdark">
            Small tools, built with the same patience.
          </h2>
        </Reveal>

        <div className="mt-16 flex flex-col gap-24 md:gap-32">
          {rest.map((product, index) => (
            <div
              key={product.slug}
              id={product.slug}
              className="grid min-h-[80vh] items-center gap-10 md:grid-cols-2 md:gap-14"
            >
              <Reveal
                className={index % 2 === 1 ? "md:order-2" : ""}
                delay={0.05}
              >
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-inksoft">
                  {String(index + featured.length + 1).padStart(2, "0")}
                </p>
                <h3 className="font-display mt-4 text-[clamp(28px,3.4vw,48px)] leading-[1.05] tracking-[-0.015em] text-inkdark">
                  {product.name}
                </h3>
                <p className="mt-3 text-lg text-inksoft">{product.tagline}</p>
                <p className="mt-5 max-w-[52ch] text-[17px] leading-[1.7] text-ink">
                  {product.description}
                </p>
                <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  {product.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2.5 text-sm text-ink"
                    >
                      <span className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-moss" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={product.href}
                  className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-moss hover:underline"
                >
                  Explore {product.name}
                  <span aria-hidden>→</span>
                </Link>
              </Reveal>

              <Reveal
                className={index % 2 === 1 ? "md:order-1" : ""}
                delay={0.15}
              >
                <div
                  className="figure-card overflow-hidden shadow-float"
                  style={{ backgroundColor: product.accentSoft }}
                >
                  {product.screenshot ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={product.screenshot}
                      alt={`${product.name} screenshot`}
                      width={1200}
                      height={800}
                      className="block h-auto w-full"
                    />
                  ) : null}
                </div>
                <p className="font-mono mt-4 text-[11px] uppercase tracking-[0.18em] text-inksoft">
                  {product.figure}
                </p>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
