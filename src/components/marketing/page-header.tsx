export function PageHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <section className="border-b border-line bg-paper">
      <div className="container-x py-12 sm:py-16">
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h1 className="h1 mt-3 max-w-3xl">{title}</h1>
        {subtitle ? <p className="mt-4 max-w-2xl text-sm leading-7 text-ink-soft sm:text-base">{subtitle}</p> : null}
      </div>
    </section>
  );
}
