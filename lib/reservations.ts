import type { Reservation, ReservationStatus } from "@/lib/types";

export const statusStyles: Record<ReservationStatus, string> = {
  Beklemede: "bg-linen/30 text-sage border-linen/70",
  Onaylandı: "bg-clay/10 text-clay border-clay/20",
  "İptal Edildi": "bg-smoke text-sage border-linen/70",
  Tamamlandı: "bg-pearl text-sage border-linen/70"
};

export const calendarStatusStyles: Record<ReservationStatus, string> = {
  Beklemede: "bg-linen",
  Onaylandı: "bg-clay",
  "İptal Edildi": "bg-platinum",
  Tamamlandı: "bg-sage"
};

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: "TRY",
    maximumFractionDigits: 0
  }).format(value);
}

export function formatDate(date: string) {
  return new Intl.DateTimeFormat("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(new Date(`${date}T12:00:00`));
}

export function nightsBetween(startDate: string, endDate: string) {
  const start = new Date(`${startDate}T12:00:00`).getTime();
  const end = new Date(`${endDate}T12:00:00`).getTime();
  return Math.max(0, Math.ceil((end - start) / 86400000));
}

export function rangesOverlap(startA: string, endA: string, startB: string, endB: string) {
  return startA < endB && startB < endA;
}

export function hasReservationConflict(
  reservations: Reservation[],
  propertyId: string,
  startDate: string,
  endDate: string,
  ignoredReservationId?: string
) {
  return reservations.some((reservation) => {
    if (reservation.id === ignoredReservationId) return false;
    if (reservation.propertyId !== propertyId) return false;
    if (reservation.status === "İptal Edildi") return false;
    return rangesOverlap(startDate, endDate, reservation.startDate, reservation.endDate);
  });
}

export function getReservationsForDay(
  reservations: Reservation[],
  propertyId: string,
  date: string
) {
  return reservations.filter(
    (reservation) =>
      reservation.propertyId === propertyId &&
      reservation.status !== "İptal Edildi" &&
      reservation.startDate <= date &&
      reservation.endDate > date
  );
}
