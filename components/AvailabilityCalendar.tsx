"use client";

import { useMemo } from "react";
import type { Reservation } from "@/lib/types";
import { getReservationsForDay } from "@/lib/reservations";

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

export function AvailabilityCalendar({
  propertyId,
  reservations,
  month = 5,
  year = 2026
}: {
  propertyId: string;
  reservations: Reservation[];
  month?: number;
  year?: number;
}) {
  const calendarDays = useMemo(() => {
    const first = new Date(year, month, 1);
    const firstWeekday = (first.getDay() + 6) % 7;
    const totalDays = new Date(year, month + 1, 0).getDate();
    const blanks = Array.from({ length: firstWeekday }, () => null);
    const dates = Array.from({ length: totalDays }, (_, index) => new Date(year, month, index + 1));
    return [...blanks, ...dates];
  }, [month, year]);

  return (
    <div className="premium-card rounded-[1.75rem] p-4 sm:p-6">
      <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <h3 className="text-2xl font-black text-ink">
          {monthNames[month]} {year}
        </h3>
        <div className="flex items-center gap-3 text-xs font-black text-slate-500">
          <span className="flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded-full bg-sage" />
            Dolu
          </span>
          <span className="flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
            Müsait
          </span>
        </div>
      </div>
      <div className="grid grid-cols-7 gap-1.5 text-center text-xs font-black text-slate-400">
        {days.map((day) => (
          <span key={day}>{day}</span>
        ))}
      </div>
      <div className="mt-3 grid grid-cols-7 gap-1.5 sm:gap-2">
        {calendarDays.map((date, index) => {
          if (!date) return <div key={`blank-${index}`} className="aspect-square" />;
          const key = toDateKey(date);
          const booked = getReservationsForDay(reservations, propertyId, key).length > 0;
          return (
            <div
              key={key}
              className={`flex aspect-square items-center justify-center rounded-xl border text-sm font-black transition ${
                booked
                  ? "border-sage/25 bg-sage/10 text-clay"
                  : "border-linen/70 bg-white text-slate-500 hover:border-linen/40 hover:bg-pearl"
              }`}
            >
              {date.getDate()}
            </div>
          );
        })}
      </div>
    </div>
  );
}
