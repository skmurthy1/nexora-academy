"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

type Item = { href: string; label: string };

export function MobileNav({ items, loginHref, applyHref, loginLabel, applyLabel }: {
  items: Item[];
  loginHref: string;
  applyHref: string;
  loginLabel: string;
  applyLabel: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label="Menu"
        className="grid size-10 place-items-center rounded-xl border border-line text-ink"
      >
        {open ? <X className="size-5" /> : <Menu className="size-5" />}
      </button>
      {open && (
        <div className="absolute inset-x-0 top-full border-b border-line bg-white p-5 shadow-lg">
          <nav className="flex flex-col gap-1">
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-ink hover:bg-paper"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <Link
              href={loginHref}
              onClick={() => setOpen(false)}
              className="rounded-xl border border-line px-4 py-2.5 text-center text-sm font-semibold text-ink"
            >
              {loginLabel}
            </Link>
            <Link
              href={applyHref}
              onClick={() => setOpen(false)}
              className="rounded-xl bg-brand-600 px-4 py-2.5 text-center text-sm font-semibold text-[#fff]"
            >
              {applyLabel}
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
