"use client";

import { useMemo, useState } from "react";
import { CalendarCheck, MessageCircle, ShieldCheck, Users } from "lucide-react";
import { Button } from "@/components/Button";
import { Toast, type ToastState } from "@/components/Toast";
import type { Property, Reservation } from "@/lib/types";
import {
  formatCurrency,
  hasReservationConflict,
  nightsBetween
} from "@/lib/reservations";

export function ReservationWidget({
  property,
  initialReservations
}: {
  property: Property;
  initialReservations: Reservation[];
}) {
  const [reservations, setReservations] = useState(initialReservations);
  const [startDate, setStartDate] = useState("2026-06-01");
  const [endDate, setEndDate] = useState("2026-06-05");
  const [guestCount, setGuestCount] = useState(2);
  const [name, setName] = useState("");
  const [toast, setToast] = useState<ToastState>(null);

  const nights = nightsBetween(startDate, endDate);
  const total = nights * property.price;

  const conflict = useMemo(
    () =>
      startDate && endDate
        ? hasReservationConflict(reservations, property.id, startDate, endDate)
        : false,
    [endDate, property.id, reservations, startDate]
  );

  function showToast(nextToast: ToastState) {
    setToast(nextToast);
    window.setTimeout(() => setToast(null), 3200);
  }

  function submitReservation() {
    if (!name.trim()) {
      showToast({ type: "error", message: "Lütfen ad soyad bilgisini girin." });
      return;
    }
    if (nights <= 0) {
      showToast({ type: "error", message: "Çıkış tarihi giriş tarihinden sonra olmalıdır." });
      return;
    }
    if (guestCount > property.guests) {
      showToast({ type: "error", message: "Misafir sayısı ev kapasitesini aşıyor." });
      return;
    }
    if (conflict) {
      showToast({
        type: "error",
        message: "Bu tarih aralığı dolu. Sistem çakışan rezervasyonu engelledi."
      });
      return;
    }

    setReservations((current) => [
      ...current,
      {
        id: `web-${Date.now()}`,
        propertyId: property.id,
        guestName: name,
        channel: "Web",
        startDate,
        endDate,
        guestCount,
        status: "Beklemede",
        amount: total
      }
    ]);
    showToast({ type: "success", message: "Talebiniz alındı. Yönetici onayı bekleniyor." });
  }

  return (
    <>
      <div className="sticky top-28 rounded-[1.75rem] border border-linen/80 bg-white p-5 shadow-[0_28px_90px_rgba(11,31,58,0.13)] sm:p-6">
        <div className="mb-6 flex items-end justify-between gap-4">
          <p>
            <span className="block text-3xl font-black leading-none tracking-tight text-ink">
              {formatCurrency(property.price)}
            </span>
            <span className="text-sm font-semibold text-slate-500">gece başı</span>
          </p>
          <span className="rounded-full border border-sage/25 bg-sage/10 px-3 py-1.5 text-xs font-black text-clay">
            Müsaitlik kontrolü
          </span>
        </div>

        <div className="grid gap-3">
          <label className="grid gap-1">
            <span className="text-xs font-black uppercase tracking-[0.16em] text-slate-500">Ad Soyad</span>
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Misafir adı"
              className="min-h-12 rounded-2xl border border-linen/80 bg-pearl px-4 py-3 text-sm font-bold text-ink outline-none transition duration-300 hover:border-linen/35 hover:bg-white focus:border-linen focus:bg-white"
            />
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className="grid gap-1">
              <span className="text-xs font-black uppercase tracking-[0.16em] text-slate-500">Giriş</span>
              <input
                type="date"
                value={startDate}
                onChange={(event) => setStartDate(event.target.value)}
                className="min-h-12 rounded-2xl border border-linen/80 bg-pearl px-3 py-3 text-sm font-bold text-ink outline-none transition duration-300 hover:border-linen/35 hover:bg-white focus:border-linen focus:bg-white"
              />
            </label>
            <label className="grid gap-1">
              <span className="text-xs font-black uppercase tracking-[0.16em] text-slate-500">Çıkış</span>
              <input
                type="date"
                value={endDate}
                onChange={(event) => setEndDate(event.target.value)}
                className="min-h-12 rounded-2xl border border-linen/80 bg-pearl px-3 py-3 text-sm font-bold text-ink outline-none transition duration-300 hover:border-linen/35 hover:bg-white focus:border-linen focus:bg-white"
              />
            </label>
          </div>
          <label className="grid gap-1">
            <span className="text-xs font-black uppercase tracking-[0.16em] text-slate-500">Misafir Sayısı</span>
            <div className="flex min-h-12 items-center gap-3 rounded-2xl border border-linen/80 bg-pearl px-4 py-3 transition duration-300 hover:border-linen/35 hover:bg-white focus-within:border-linen focus-within:bg-white">
              <Users className="h-4 w-4 text-linen" />
              <input
                type="number"
                min="1"
                max={property.guests}
                value={guestCount}
                onChange={(event) => setGuestCount(Number(event.target.value))}
                className="w-full bg-transparent text-sm font-bold text-ink outline-none"
              />
            </div>
          </label>
        </div>

        <div className="my-5 rounded-2xl border border-linen/80 bg-pearl p-4 text-sm">
          <div className="flex justify-between font-bold text-slate-600">
            <span>{nights} gece</span>
            <span>{formatCurrency(total)}</span>
          </div>
          <div className="mt-3 flex items-center gap-2 border-t border-slate-200 pt-3 text-xs font-semibold">
            <ShieldCheck className={`h-4 w-4 ${conflict ? "text-linen" : "text-sage"}`} />
            <span className={conflict ? "text-sage" : "text-clay"}>
              {conflict ? "Bu tarihlerde çakışma var" : "Bu tarihlerde çakışma yok"}
            </span>
          </div>
        </div>

        <Button onClick={submitReservation} variant="accent" className="w-full">
          <CalendarCheck className="h-4 w-4" />
          Rezervasyon Talebi Gönder
        </Button>
        <a
          href={`https://wa.me/905551234567?text=${encodeURIComponent(
            `${property.title} için bilgi almak istiyorum.`
          )}`}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border border-sage/25 bg-sage/10 px-5 py-3 text-sm font-bold text-clay transition duration-300 hover:-translate-y-0.5 hover:border-sage/40 hover:bg-white hover:shadow-soft"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp ile İletişim
        </a>
      </div>
      <Toast toast={toast} />
    </>
  );
}
