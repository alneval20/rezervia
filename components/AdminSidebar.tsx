"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CalendarDays,
  ClipboardList,
  Home,
  LayoutDashboard,
  LogOut,
  PlusCircle
} from "lucide-react";
import { clsx } from "clsx";

const adminLinks = [
  { href: "/admin", label: "Kontrol Paneli", icon: LayoutDashboard },
  { href: "/admin#evler", label: "Ev Yönetimi", icon: Home },
  { href: "/admin#talepler", label: "Rezervasyon Talepleri", icon: ClipboardList },
  { href: "/admin#blokaj", label: "Müsaitlik Blokajı", icon: PlusCircle },
  { href: "/admin/takvim", label: "Takvim", icon: CalendarDays }
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden min-h-screen w-72 shrink-0 border-r border-slate-200/80 bg-white/92 p-5 shadow-[10px_0_40px_rgba(11,31,58,0.04)] backdrop-blur-xl lg:block">
      <Link href="/" className="mb-8 flex items-center gap-3 rounded-2xl p-2 transition hover:bg-pearl">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-sm font-black text-white shadow-soft">
          R
        </span>
        <span>
          <span className="block font-black text-ink">Rezervia</span>
          <span className="block text-xs font-semibold text-slate-500">Yönetim merkezi</span>
        </span>
      </Link>

      <nav className="grid gap-2">
        {adminLinks.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-black transition duration-300",
                active ? "bg-ink text-white shadow-soft" : "text-slate-600 hover:-translate-y-0.5 hover:bg-pearl hover:text-ink"
              )}
            >
              <Icon className="h-5 w-5" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-8 rounded-[1.5rem] border border-linen bg-pearl p-4 shadow-sm">
        <p className="text-sm font-black text-ink">Çakışma koruması aktif</p>
        <p className="mt-2 text-xs leading-5 text-slate-500">
          Onaylı ve bekleyen rezervasyonlar yeni taleplerle otomatik karşılaştırılır.
        </p>
      </div>

      <button className="mt-6 flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-sm font-black text-slate-500 transition hover:bg-slate-100 hover:text-ink">
        <LogOut className="h-5 w-5" />
        Oturumu Kapat
      </button>
    </aside>
  );
}
