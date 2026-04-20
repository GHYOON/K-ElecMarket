"use client";

import { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/routing";
import { routing } from "@/i18n/routing";

const navItems = [
  { href: "/", key: "home" as const },
  { href: "/market", key: "market" as const },
  { href: "/real-time", key: "realTime" as const },
  { href: "/vpp", key: "vpp" as const },
  { href: "/revenue", key: "revenue" as const },
  { href: "/glossary", key: "glossary" as const },
];

export function Header() {
  const t = useTranslations("nav");
  const tc = useTranslations("common");
  const pathname = usePathname();
  const currentLocale = useLocale();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-navy-950/80 backdrop-blur">
      <div className="container flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2">
          <span
            aria-hidden
            className="inline-block h-7 w-7 rounded-md bg-gradient-to-br from-power-cyan to-power-blue shadow-[0_0_20px_rgba(59,130,246,0.5)]"
          />
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-bold tracking-wide text-white">
              {tc("siteName")}
            </span>
            <span className="hidden text-[11px] text-slate-400 sm:inline">
              {tc("tagline")}
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-full px-3 py-1.5 text-sm transition ${
                isActive(item.href)
                  ? "bg-white/10 text-white"
                  : "text-slate-300 hover:bg-white/5 hover:text-white"
              }`}
            >
              {t(item.key)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1 text-xs">
          {routing.locales.map((loc) => (
            <Link
              key={loc}
              href={pathname}
              locale={loc}
              className={`rounded-full px-2.5 py-1 font-semibold uppercase tracking-wider transition ${
                loc === currentLocale
                  ? "bg-power-cyan/15 text-power-cyan"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {loc}
            </Link>
          ))}

          <button
            type="button"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="ml-1 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-slate-200 hover:bg-white/5 md:hidden"
          >
            <span aria-hidden className="relative block h-4 w-5">
              <span
                className={`absolute left-0 h-0.5 w-full rounded bg-current transition ${
                  open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 top-1/2 h-0.5 w-full -translate-y-1/2 rounded bg-current transition ${
                  open ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 h-0.5 w-full rounded bg-current transition ${
                  open ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-0"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {open ? (
        <nav
          className="border-t border-white/10 bg-navy-950/95 backdrop-blur md:hidden"
          aria-label="Mobile"
        >
          <ul className="container flex flex-col py-2">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`block rounded-lg px-3 py-3 text-sm transition ${
                    isActive(item.href)
                      ? "bg-white/10 text-white"
                      : "text-slate-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {t(item.key)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
