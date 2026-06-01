"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, CalendarDays, Home, Menu, Sparkles, X } from "lucide-react";
import { useEffect, useState } from "react";
import { clsx } from "clsx";

const links = [
  { href: "/", label: "Ana Sayfa", icon: Home },
  { href: "/kiralik-evler", label: "Kiralık Evler", icon: CalendarDays },
  { href: "/avantajlar", label: "Avantajlar", icon: Sparkles }
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const transparent = pathname === "/" && !scrolled && !open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={clsx(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        transparent
          ? "border-b border-white/10 bg-transparent"
          : "border-b border-linen/80 bg-white/90 shadow-[0_18px_52px_rgba(11,31,58,0.1)] backdrop-blur-2xl"
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <span
            className={clsx(
              "flex h-11 w-11 items-center justify-center rounded-full text-sm font-black shadow-sm ring-1 transition duration-300 group-hover:-translate-y-0.5 group-hover:scale-105",
              transparent
                ? "bg-white text-ink ring-white/40"
                : "bg-ink text-white ring-black/5"
            )}
          >
            R
          </span>
          <span>
            <span
              className={clsx(
                "block text-[1.05rem] font-black tracking-wide transition",
                transparent ? "text-white" : "text-ink"
              )}
            >
              Rezervia
            </span>
            <span
              className={clsx(
                "block text-xs font-semibold transition",
                transparent ? "text-white/70" : "text-slate-500"
              )}
            >
              Kiralık ev yönetimi
            </span>
          </span>
        </Link>

        <div
          className={clsx(
            "hidden items-center gap-1 rounded-full border p-1.5 shadow-sm backdrop-blur-xl transition duration-500 md:flex",
            transparent
              ? "border-white/18 bg-white/10"
              : "border-linen/80 bg-white/90 shadow-[0_12px_34px_rgba(11,31,58,0.1)]"
          )}
        >
          {links.map((item) => {
            const active =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href.replace("/#", "/"));
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={clsx(
                  "group flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold transition duration-300",
                  active
                    ? transparent
                      ? "bg-white text-ink shadow-sm"
                      : "bg-clay text-white shadow-[0_10px_26px_rgba(11,31,58,0.22)]"
                    : transparent
                      ? "text-white/80 hover:bg-white/10 hover:text-white"
                      : "text-slate-600 hover:bg-pearl hover:text-ink"
                )}
              >
                <Icon className="h-4 w-4 transition group-hover:-translate-y-0.5" />
                {item.label}
              </Link>
            );
          })}
        </div>

        <Link
          href="/kiralik-evler"
          className={clsx(
            "group hidden items-center gap-2 rounded-full px-5 py-3 text-sm font-black transition duration-300 md:inline-flex",
            transparent
              ? "bg-white text-ink shadow-[0_18px_45px_rgba(0,0,0,0.22)] hover:-translate-y-0.5 hover:bg-pearl"
              : "bg-clay text-white shadow-[0_18px_40px_rgba(11,31,58,0.28)] hover:-translate-y-0.5 hover:bg-sage hover:shadow-[0_26px_58px_rgba(11,31,58,0.36)]"
          )}
        >
          Müsait Ev Bul
          <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
        </Link>

        <button
          aria-label="Menüyü aç"
          onClick={() => setOpen((value) => !value)}
          className={clsx(
            "rounded-full border p-2.5 shadow-sm transition md:hidden",
            transparent
              ? "border-white/30 bg-white/12 text-white backdrop-blur"
              : "border-linen bg-white text-ink"
          )}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open ? (
        <div className="border-t border-linen/70 bg-white px-4 py-4 shadow-soft md:hidden">
          <div className="grid gap-2">
            {links.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold text-slate-700 transition hover:bg-pearl hover:text-ink"
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/kiralik-evler"
              onClick={() => setOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-black text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-black"
            >
              Müsait Ev Bul
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
