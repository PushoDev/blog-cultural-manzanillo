import { Link } from '@inertiajs/react';

type HeroProps = {
  title: string;
  subtitle: string;
  ctaLabel?: string;
  ctaHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
};

export function Hero({
  title,
  subtitle,
  ctaLabel,
  ctaHref,
  secondaryLabel,
  secondaryHref,
}: HeroProps) {
  return (
    <section className="bg-muted/50 py-16">
      <div className="container mx-auto px-4 text-center">
        <h1 className="mb-4 text-5xl font-bold text-foreground sm:text-6xl">
          {title}
        </h1>
        <p className="mx-auto mb-10 max-w-2xl text-lg text-muted-foreground">
          {subtitle}
        </p>
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          {ctaLabel && ctaHref && (
            <Link
              href={ctaHref}
              className="rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              {ctaLabel}
            </Link>
          )}
          {secondaryLabel && secondaryHref && (
            <Link
              href={secondaryHref}
              className="rounded-full border border-border bg-transparent px-6 py-3 text-sm font-medium text-foreground transition hover:bg-accent"
            >
              {secondaryLabel}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
