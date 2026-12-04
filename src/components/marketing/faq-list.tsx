export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
      {items.map((item) => (
        <details key={item.q} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left text-[15px] font-medium text-ink marker:hidden hover:bg-paper">
            {item.q}
            <span className="grid size-6 shrink-0 place-items-center rounded-full border border-line text-ink-soft transition group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="px-5 pb-5 text-sm leading-6 text-ink-soft">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
