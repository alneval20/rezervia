"use client";

import { Calendar, MapPin, Search, Users } from "lucide-react";
import { Button } from "@/components/Button";

export function SearchBar({ compact = false }: { compact?: boolean }) {
  return (
    <form
      className={`glass-panel mx-auto grid w-full gap-3 rounded-[1.75rem] p-2.5 shadow-[0_30px_90px_rgba(11,31,58,0.16)] sm:rounded-[2rem] sm:p-3 ${
        compact ? "lg:grid-cols-[1fr_1fr_1fr_auto]" : "lg:grid-cols-[1.35fr_1fr_1fr_auto]"
      }`}
    >
      <label className="group flex min-h-16 items-center gap-3 rounded-[1.35rem] border border-transparent bg-white px-4 py-3 shadow-sm transition duration-300 focus-within:border-linen/50 focus-within:bg-white hover:-translate-y-0.5 hover:border-linen hover:shadow-soft sm:rounded-[1.6rem]">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-pearl text-linen ring-1 ring-linen/70 transition duration-300 group-hover:bg-linen group-hover:text-white group-hover:ring-linen">
          <MapPin className="h-5 w-5" />
        </span>
        <span className="grid flex-1">
          <span className="text-xs font-black uppercase tracking-[0.18em] text-slate-400">Konum</span>
          <input
            className="mt-0.5 bg-transparent text-sm font-bold text-ink outline-none placeholder:text-slate-400"
            placeholder="Bodrum, Kaş, Alaçatı"
          />
        </span>
      </label>
      <label className="group flex min-h-16 items-center gap-3 rounded-[1.35rem] border border-transparent bg-white px-4 py-3 shadow-sm transition duration-300 focus-within:border-linen/50 focus-within:bg-white hover:-translate-y-0.5 hover:border-linen hover:shadow-soft sm:rounded-[1.6rem]">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-pearl text-linen ring-1 ring-linen/70 transition duration-300 group-hover:bg-linen group-hover:text-white group-hover:ring-linen">
          <Calendar className="h-5 w-5" />
        </span>
        <span className="grid flex-1">
          <span className="text-xs font-black uppercase tracking-[0.18em] text-slate-400">Tarih</span>
          <input className="mt-0.5 bg-transparent text-sm font-bold text-ink outline-none" type="date" />
        </span>
      </label>
      <label className="group flex min-h-16 items-center gap-3 rounded-[1.35rem] border border-transparent bg-white px-4 py-3 shadow-sm transition duration-300 focus-within:border-linen/50 focus-within:bg-white hover:-translate-y-0.5 hover:border-linen hover:shadow-soft sm:rounded-[1.6rem]">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-pearl text-linen ring-1 ring-linen/70 transition duration-300 group-hover:bg-linen group-hover:text-white group-hover:ring-linen">
          <Users className="h-5 w-5" />
        </span>
        <span className="grid flex-1">
          <span className="text-xs font-black uppercase tracking-[0.18em] text-slate-400">Misafir</span>
          <input
            className="mt-0.5 w-full bg-transparent text-sm font-bold text-ink outline-none"
            type="number"
            min="1"
            placeholder="2 kişi"
          />
        </span>
      </label>
      <Button variant="accent" className="h-full min-h-16 rounded-[1.35rem] px-7 sm:rounded-[1.6rem]">
        <Search className="h-5 w-5" />
        Ara
      </Button>
    </form>
  );
}
