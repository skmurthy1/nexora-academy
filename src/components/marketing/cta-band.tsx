import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";

export function CtaBand({
  title,
  body,
  cta,
  href,
  secondary,
  secondaryHref,
}: {
  title: string;
  body: string;
  cta: string;
  href: string;
  secondary?: string;
  secondaryHref?: string;
}) {
  return (
    <section className="border-t border-line bg-brand-950 py-14 text-[#fff] sm:py-18">
      <div className="container-x flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2>
          <p className="mt-2 text-sm leading-7 text-white/60">{body}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href={href} variant="accent" size="lg">
            {cta}
            <ArrowRight className="size-4" />
          </ButtonLink>
          {secondary && secondaryHref ? (
            <ButtonLink href={secondaryHref} variant="outline" size="lg" className="border-white/20 bg-transparent text-[#fff] hover:bg-white/10">
              {secondary}
            </ButtonLink>
          ) : null}
        </div>
      </div>
    </section>
  );
}
