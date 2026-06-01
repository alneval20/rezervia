"use client";

import { useMemo, useState } from "react";
import { CalendarDays, Filter, X } from "lucide-react";
import { AdminSidebar } from "@/components/AdminSidebar";
import { Navbar } from "@/components/Navbar";
import { properties, reservations } from "@/lib/data";
import {
  calendarStatusStyles,
  formatCurrency,
  formatDate,
  getReservationsForDay,
  statusStyles
} from "@/lib/reservations";
import type { Reservation } from "@/lib/types";

const days = ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"];
const monthNames = [
  "Ocak",
  "Şubat",
  "Mart",
  "Nisan",
  "Mayıs",
  "Haziran",
  "Temmuz",
  "Ağustos",
  "Eylül",
  "Ekim",
  "Kasım",
  "Aralık"
];

function toDateKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export default function AdminCalendarPage() {
  const [selectedPropertyId, setSelectedPropertyId] = useState(properties[0].id);
  const [selectedReservation, setSelectedReservation] = useState<Reservation | null>(null);
  const month = 5;
  const year = 2026;

  const selectedProperty = properties.find((property) => property.id === selectedPropertyId) ?? properties[0];

  const calendarDays = useMemo(() => {
    const first = new Date(year, month, 1);
    const firstWeekday = (first.getDay() + 6) % 7;
    const totalDays = new Date(year, month + 1, 0).getDate();
    return [
      ...Array.from({ length: firstWeekday }, () => null),
      ...Array.from({ length: totalDays }, (_, index) => new Date(year, month, index + 1))
    ];
  }, []);

  return (
    <div className="min-h-screen bg-pearl lg:flex">
      <AdminSidebar />
      <div className="flex-1">
        <div className="lg:hidden">
          <Navbar />
        </div>
        <main className="px-4 py-8 pt-24 sm:px-6 lg:px-8 lg:pt-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-8 flex flex-col justify-between gap-4 rounded-[2rem] bg-white/72 p-5 shadow-sm ring-1 ring-slate-200/70 backdrop-blur md:flex-row md:items-end sm:p-7">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.28em] text-linen">
                  Takvim Sistemi
                </p>
                <h1 className="mt-2 text-balance text-3xl font-black leading-tight tracking-tight text-ink sm:text-5xl">
                  Aylık rezervasyon takvimi
                </h1>
                <p className="mt-3 text-sm text-slate-500">
                  Durum renkleri, ev bazlı filtreleme ve tıklanabilir rezervasyon detayları.
                </p>
              </div>
              <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm transition focus-within:border-linen">
                <Filter className="h-5 w-5 text-linen" />
                <select
                  value={selectedPropertyId}
                  onChange={(event) => setSelectedPropertyId(event.target.value)}
                  className="bg-transparent text-sm font-bold text-ink outline-none"
                >
                  {properties.map((property) => (
                    <option key={property.id} value={property.id}>
                      {property.title}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <section className="rounded-[2rem] border border-slate-200/80 bg-white p-4 shadow-[0_24px_80px_rgba(11,31,58,0.11)] sm:p-6">
              <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <h2 className="flex items-center gap-2 text-2xl font-black text-ink">
                    <CalendarDays className="h-6 w-6 text-linen" />
                    {monthNames[month]} {year}
                  </h2>
                  <p className="mt-1 text-sm font-semibold text-slate-500">
                    {selectedProperty.title}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 text-xs font-bold">
                  {(["Beklemede", "Onaylandı", "İptal Edildi", "Tamamlandı"] as const).map(
                    (status) => (
                      <span key={status} className={`rounded-full border px-3 py-1 ${statusStyles[status]}`}>
                        {status}
                      </span>
                    )
                  )}
                </div>
              </div>

              <div className="grid grid-cols-7 gap-2 text-center text-xs font-black text-slate-400">
                {days.map((day) => (
                  <span key={day}>{day}</span>
                ))}
              </div>
              <div className="mt-2 grid grid-cols-7 gap-1.5 sm:gap-2">
                {calendarDays.map((date, index) => {
                  if (!date) {
                    return <div key={`blank-${index}`} className="min-h-20 rounded-2xl bg-slate-50/40 sm:min-h-28" />;
                  }
                  const key = toDateKey(date);
                  const dailyReservations = getReservationsForDay(reservations, selectedPropertyId, key);
                  return (
                    <div
                      key={key}
                      className="min-h-20 rounded-2xl border border-slate-100 bg-pearl p-2 transition hover:-translate-y-0.5 hover:border-linen hover:bg-white hover:shadow-sm sm:min-h-28"
                    >
                      <div className="mb-2 text-sm font-black text-slate-500">{date.getDate()}</div>
                      <div className="grid gap-1">
                        {dailyReservations.slice(0, 2).map((reservation) => (
                          <button
                            key={reservation.id}
                            onClick={() => setSelectedReservation(reservation)}
                            className="truncate rounded-full bg-white px-2 py-1 text-left text-[11px] font-bold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:text-ink"
                          >
                            <span
                              className={`mr-1 inline-block h-2 w-2 rounded-full ${calendarStatusStyles[reservation.status]}`}
                            />
                            {reservation.guestName}
                          </button>
                        ))}
                        {dailyReservations.length > 2 ? (
                          <span className="rounded-full bg-slate-200 px-2 py-1 text-[11px] font-bold text-slate-600">
                            +{dailyReservations.length - 2} kayıt
                          </span>
                        ) : null}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        </main>
      </div>

      {selectedReservation ? (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/55 px-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-[1.75rem] bg-white p-6 shadow-premium ring-1 ring-white/60">
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.22em] text-linen">
                  Rezervasyon Detayı
                </p>
                <h3 className="mt-2 text-2xl font-black text-ink">
                  {selectedReservation.guestName}
                </h3>
              </div>
              <button
                onClick={() => setSelectedReservation(null)}
                className="rounded-full bg-slate-100 p-2 text-slate-500 transition hover:text-ink"
                aria-label="Kapat"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="grid gap-3 text-sm">
              <div className="flex justify-between rounded-2xl bg-pearl p-3">
                <span className="font-bold text-slate-500">Kanal</span>
                <span className="font-black text-ink">{selectedReservation.channel}</span>
              </div>
              <div className="flex justify-between rounded-2xl bg-pearl p-3">
                <span className="font-bold text-slate-500">Durum</span>
                <span
                  className={`rounded-full border px-2.5 py-1 text-xs font-bold ${statusStyles[selectedReservation.status]}`}
                >
                  {selectedReservation.status}
                </span>
              </div>
              <div className="rounded-2xl bg-pearl p-3">
                <span className="font-bold text-slate-500">Tarih</span>
                <p className="mt-1 font-black text-ink">
                  {formatDate(selectedReservation.startDate)} - {formatDate(selectedReservation.endDate)}
                </p>
              </div>
              <div className="flex justify-between rounded-2xl bg-pearl p-3">
                <span className="font-bold text-slate-500">Tutar</span>
                <span className="font-black text-ink">{formatCurrency(selectedReservation.amount)}</span>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
