"use client";

import { useMemo, useState } from "react";
import { Filter, SlidersHorizontal } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { PropertyCard } from "@/components/PropertyCard";
import { SearchBar } from "@/components/SearchBar";
import { properties } from "@/lib/data";
import { formatCurrency } from "@/lib/reservations";

const locations = ["Tümü", ...Array.from(new Set(properties.map((property) => property.region)))];

export default function ListingsPage() {
  const [location, setLocation] = useState("Tümü");
  const [guests, setGuests] = useState(1);
  const [maxPrice, setMaxPrice] = useState(10000);
  const [date, setDate] = useState("");

  const filtered = useMemo(() => {
    return properties.filter((property) => {
      const matchesLocation = location === "Tümü" || property.region === location;
      const matchesGuests = property.guests >= guests;
      const matchesPrice = property.price <= maxPrice;
      return matchesLocation && matchesGuests && matchesPrice;
    });
  }, [location, guests, maxPrice]);

  return (
    <>
      <Navbar />
      <main className="bg-pearl pt-24">
        <section className="px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="relative isolate overflow-hidden rounded-[2rem] bg-[radial-gradient(circle_at_86%_8%,rgba(199,205,216,0.26),transparent_22rem),radial-gradient(circle_at_12%_94%,rgba(199,205,216,0.14),transparent_24rem),linear-gradient(135deg,#111827,#0b1f3a_58%,#102544)] p-6 text-white shadow-premium sm:rounded-[2.5rem] sm:p-10 lg:p-12">
              <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-linen/20 blur-3xl" />
              <div className="absolute -bottom-28 left-10 h-72 w-72 rounded-full bg-linen/20 blur-3xl" />
              <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
              <div className="relative max-w-3xl">
                <p className="mb-4 text-[0.72rem] font-black uppercase tracking-[0.3em] text-linen">
                  Kiralık evler
                </p>
                <h1 className="text-balance text-3xl font-black leading-tight tracking-tight sm:text-5xl">
                  Portföyünüz kadar seçkin bir konaklama deneyimi
                </h1>
                <p className="mt-5 max-w-2xl text-base font-medium leading-8 text-white/70 sm:text-lg">
                  Konum, tarih, misafir sayısı ve fiyat aralığına göre premium evleri
                  keşfedin.
                </p>
              </div>
              <div className="mt-8">
                <SearchBar compact />
              </div>
            </div>
          </div>
        </section>

        <section className="px-4 pb-24 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[330px_1fr]">
            <aside className="h-fit rounded-[1.75rem] border border-linen/80 bg-white p-5 shadow-[0_18px_54px_rgba(11,31,58,0.07)] lg:sticky lg:top-28">
              <div className="mb-6 flex items-center justify-between">
                <h2 className="flex items-center gap-2 text-lg font-black text-ink">
                  <SlidersHorizontal className="h-5 w-5 text-linen" />
                  Filtreler
                </h2>
                <Filter className="h-5 w-5 text-slate-400" />
              </div>

              <div className="grid gap-5">
                <label className="grid gap-2">
                  <span className="text-xs font-black uppercase tracking-[0.18em] text-slate-500">Konum</span>
                  <select
                    value={location}
                    onChange={(event) => setLocation(event.target.value)}
                    className="min-h-12 rounded-2xl border border-linen/80 bg-pearl px-4 py-3 text-sm font-bold text-ink outline-none transition duration-300 hover:border-linen/35 hover:bg-white focus:border-linen focus:bg-white focus:shadow-sm"
                  >
                    {locations.map((item) => (
                      <option key={item}>{item}</option>
                    ))}
                  </select>
                </label>

                <label className="grid gap-2">
                  <span className="text-xs font-black uppercase tracking-[0.18em] text-slate-500">Misafir Sayısı</span>
                  <input
                    type="number"
                    min="1"
                    max="12"
                    value={guests}
                    onChange={(event) => setGuests(Number(event.target.value))}
                    className="min-h-12 rounded-2xl border border-linen/80 bg-pearl px-4 py-3 text-sm font-bold text-ink outline-none transition duration-300 hover:border-linen/35 hover:bg-white focus:border-linen focus:bg-white focus:shadow-sm"
                  />
                </label>

                <label className="grid gap-2">
                  <span className="text-xs font-black uppercase tracking-[0.18em] text-slate-500">
                    Fiyat: {formatCurrency(maxPrice)}
                  </span>
                  <input
                    type="range"
                    min="3000"
                    max="10000"
                    step="250"
                    value={maxPrice}
                    onChange={(event) => setMaxPrice(Number(event.target.value))}
                    className="accent-linen"
                  />
                </label>

                <label className="grid gap-2">
                  <span className="text-xs font-black uppercase tracking-[0.18em] text-slate-500">Tarih</span>
                  <input
                    type="date"
                    value={date}
                    onChange={(event) => setDate(event.target.value)}
                    className="min-h-12 rounded-2xl border border-linen/80 bg-pearl px-4 py-3 text-sm font-bold text-ink outline-none transition duration-300 hover:border-linen/35 hover:bg-white focus:border-linen focus:bg-white focus:shadow-sm"
                  />
                </label>
              </div>
            </aside>

            <div>
              <div className="mb-6 flex flex-col justify-between gap-3 rounded-[1.5rem] border border-linen/80 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:p-5">
                <div>
                  <p className="text-base font-black text-ink">{filtered.length} ev bulundu</p>
                  <p className="mt-1 text-sm font-medium text-slate-500">
                    {date ? "Seçilen tarihe göre sonuçlar listeleniyor." : "Tüm uygun evler listeleniyor."}
                  </p>
                </div>
                <select className="min-h-12 rounded-2xl border border-linen/80 bg-pearl px-4 py-3 text-sm font-bold text-ink outline-none transition duration-300 hover:border-linen/35 hover:bg-white focus:border-linen focus:bg-white">
                  <option>Önerilen sıralama</option>
                  <option>En yüksek puan</option>
                  <option>En düşük fiyat</option>
                </select>
              </div>

              {filtered.length ? (
                <div className="grid items-stretch gap-7 md:grid-cols-2 xl:grid-cols-3">
                  {filtered.map((property) => (
                    <PropertyCard key={property.id} property={property} />
                  ))}
                </div>
              ) : (
                <div className="rounded-[1.75rem] border border-dashed border-linen bg-white p-10 text-center shadow-soft">
                  <h3 className="text-xl font-black text-ink">Uygun ev bulunamadı</h3>
                  <p className="mt-2 text-sm text-slate-500">
                    Filtreleri yumuşatarak daha fazla seçeneği görüntüleyebilirsiniz.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
