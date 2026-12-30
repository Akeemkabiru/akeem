import Link from "next/link";
import { ArrowLink } from "@/components/ui/arrow-link";
import { profile } from "@/content/profile";
import { site } from "@/content/site";
import { MeltingFieldDemo } from "@/components/simulation/melting-field-demo";

/**
 * Two statements above the field they describe: order on the software side, open
 * movement on the science side. On small screens the field melts downwards
 * instead, and sits between them. The heading is `contents` so its two halves
 * can take part in that layout and still read as one h1.
 */
export function Hero() {
  return (
    <section className="bleed-grid md:min-h-[calc(100svh-var(--spacing-header))] md:grid-rows-[auto_auto_minmax(17rem,1fr)_auto]">
      <p className="order-1 col-start-2 pt-6 text-small text-muted md:order-none md:col-end-4 md:pt-8">
        {site.identity.join(" · ")}
      </p>

      <h1 className="contents">
        <span className="rise order-2 col-start-2 pt-8 pb-6 font-sans text-display font-semibold text-balance md:order-none md:pt-10 md:pr-12 md:pb-10">
          Building software products today.
        </span>{" "}
        <span className="rise order-5 col-start-2 pt-10 font-serif text-display font-normal tracking-[-0.03em] text-balance [--delay:120ms] md:order-none md:col-start-3 md:pt-10 md:pb-10">
          Exploring computational science and molecular discovery tomorrow.
        </span>
      </h1>

      <div className="order-4 col-span-full h-[26rem] md:order-none md:h-auto">
        <MeltingFieldDemo />
      </div>

      <div className="order-3 col-start-2 pb-8 md:order-none md:py-8 md:pr-12">
        <p className="max-w-narrow text-muted">{profile.intro}</p>
        <div className="mt-3">
          <ArrowLink href="/work">Software engineering</ArrowLink>
        </div>
      </div>

      <div className="order-6 col-start-2 pt-5 md:order-none md:col-start-3 md:py-8">
        <p className="max-w-narrow text-muted">
          The field above is a small molecular dynamics simulation, running live in your browser.{" "}
          <Link href="/science#demonstrations" className="link text-ink">
            How it works
          </Link>
        </p>
        <div className="mt-3">
          <ArrowLink href="/science">Computational science</ArrowLink>
        </div>
      </div>
    </section>
  );
}
