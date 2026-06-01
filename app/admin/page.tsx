"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import {
  CalendarX2,
  CheckCircle2,
  CircleDollarSign,
  Clock3,
  Home,
  Pencil,
  Plus,
  Save,
  Trash2,
  Upload
} from "lucide-react";
import { AdminSidebar } from "@/components/AdminSidebar";
import { Button } from "@/components/Button";
import { Navbar } from "@/components/Navbar";
import { Toast, type ToastState } from "@/components/Toast";
import { properties as demoProperties, reservations as demoReservations } from "@/lib/data";
import { firebaseDemoMode } from "@/lib/firebase";
import {
  formatCurrency,
  formatDate,
  hasReservationConflict,
  statusStyles
} from "@/lib/reservations";
import type { Property, Reservation, ReservationStatus } from "@/lib/types";

const statuses: ReservationStatus[] = ["Beklemede", "Onaylandı", "İptal Edildi", "Tamamlandı"];

export default function AdminPage() {
  const [properties, setProperties] = useState<Property[]>(demoProperties);
  const [reservations, setReservations] = useState<Reservation[]>(demoReservations);
  const [selectedPropertyId, setSelectedPropertyId] = useState(demoProperties[0]?.id ?? "");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastState>(null);
  const [propertyForm, setPropertyForm] = useState({
    title: "",
    region: "",
    location: "",
    price: 4500,
    guests: 4,
    imageName: ""
  });
  const [blockForm, setBlockForm] = useState({
    startDate: "2026-06-24",
    endDate: "2026-06-27"
  });

  const activeReservations = reservations.filter((reservation) => reservation.status === "Onaylandı");
  const pendingReservations = reservations.filter((reservation) => reservation.status === "Beklemede");
  const monthlyIncome = reservations
    .filter((reservation) => reservation.status === "Onaylandı" || reservation.status === "Tamamlandı")
    .reduce((sum, reservation) => sum + reservation.amount, 0);

  const selectedProperty = useMemo(
    () => properties.find((property) => property.id === selectedPropertyId),
    [properties, selectedPropertyId]
  );

  function showToast(nextToast: ToastState) {
    setToast(nextToast);
    window.setTimeout(() => setToast(null), 3200);
  }

  function resetForm() {
    setEditingId(null);
    setPropertyForm({
      title: "",
      region: "",
      location: "",
      price: 4500,
      guests: 4,
      imageName: ""
    });
  }

  function saveProperty() {
    if (!propertyForm.title.trim() || !propertyForm.location.trim()) {
      showToast({ type: "error", message: "Ev adı ve konum alanları zorunludur." });
      return;
    }

    if (editingId) {
      setProperties((current) =>
        current.map((property) =>
          property.id === editingId
            ? {
                ...property,
                title: propertyForm.title,
                region: propertyForm.region || property.region,
                location: propertyForm.location,
                price: propertyForm.price,
                guests: propertyForm.guests
              }
            : property
        )
      );
      showToast({ type: "success", message: "Ev bilgileri güncellendi." });
      resetForm();
      return;
    }

    const nextProperty: Property = {
      id: `p-${Date.now()}`,
      slug: propertyForm.title.toLowerCase().replaceAll(" ", "-"),
      title: propertyForm.title,
      region: propertyForm.region || "Yeni Konum",
      location: propertyForm.location,
      price: propertyForm.price,
      rating: 4.8,
      guests: propertyForm.guests,
      rooms: 2,
      baths: 2,
      area: 140,
      featured: false,
      images: [
        "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=85"
      ],
      amenities: ["Özel giriş", "Hızlı internet", "Otopark"],
      description: "Demo veriyle oluşturulan yeni kiralık ev kaydı."
    };
    setProperties((current) => [nextProperty, ...current]);
    setSelectedPropertyId(nextProperty.id);
    showToast({ type: "success", message: "Yeni ev demo listeye eklendi." });
    resetForm();
  }

  function editProperty(property: Property) {
    setEditingId(property.id);
    setPropertyForm({
      title: property.title,
      region: property.region,
      location: property.location,
      price: property.price,
      guests: property.guests,
      imageName: ""
    });
  }

  function deleteProperty(propertyId: string) {
    setProperties((current) => current.filter((property) => property.id !== propertyId));
    setReservations((current) => current.filter((reservation) => reservation.propertyId !== propertyId));
    showToast({ type: "success", message: "Ev kaydı ve ilgili demo rezervasyonlar kaldırıldı." });
  }

  function updateReservationStatus(reservationId: string, status: ReservationStatus) {
    setReservations((current) =>
      current.map((reservation) => {
        if (reservation.id !== reservationId) return reservation;
        if (
          status !== "İptal Edildi" &&
          hasReservationConflict(
            current,
            reservation.propertyId,
            reservation.startDate,
            reservation.endDate,
            reservation.id
          )
        ) {
          showToast({
            type: "error",
            message: "Bu işlem çakışma oluşturacağı için durum güncellenmedi."
          });
          return reservation;
        }
        return { ...reservation, status };
      })
    );
    showToast({ type: "success", message: "Rezervasyon durumu güncellendi." });
  }

  function blockDates() {
    if (!selectedProperty || blockForm.startDate >= blockForm.endDate) {
      showToast({ type: "error", message: "Geçerli bir tarih aralığı seçin." });
      return;
    }
    if (hasReservationConflict(reservations, selectedProperty.id, blockForm.startDate, blockForm.endDate)) {
      showToast({ type: "error", message: "Seçilen tarih aralığında mevcut rezervasyon var." });
      return;
    }
    setReservations((current) => [
      ...current,
      {
        id: `block-${Date.now()}`,
        propertyId: selectedProperty.id,
        guestName: "Müsaitlik blokajı",
        channel: "Web",
        startDate: blockForm.startDate,
        endDate: blockForm.endDate,
        guestCount: 0,
        status: "Onaylandı",
        amount: 0
      }
    ]);
    showToast({ type: "success", message: "Seçilen tarihler kapatıldı." });
  }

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
                  Yönetim Paneli
                </p>
                <h1 className="mt-2 text-balance text-3xl font-black leading-tight tracking-tight text-ink sm:text-5xl">
                  Rezervasyon operasyon merkezi
                </h1>
                <p className="mt-3 text-sm text-slate-500">
                  {firebaseDemoMode
                    ? "Demo veri modu aktif. Firebase yapılandırması eklendiğinde canlı veriye bağlanır."
                    : "Firebase bağlantısı aktif."}
                </p>
              </div>
              <Button variant="accent">
                <Plus className="h-4 w-4" />
                Yeni Talep
              </Button>
            </div>

            <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {[
                [Home, "Toplam Ev", properties.length.toString()],
                [CheckCircle2, "Aktif Rezervasyon", activeReservations.length.toString()],
                [Clock3, "Bekleyen Talep", pendingReservations.length.toString()],
                [CircleDollarSign, "Aylık Gelir", formatCurrency(monthlyIncome)]
              ].map(([Icon, label, value]) => {
                const StatIcon = Icon as typeof Home;
                return (
                  <div key={label as string} className="rounded-[1.5rem] border border-slate-200/80 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-soft">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-ink text-white shadow-sm">
                      <StatIcon className="h-5 w-5" />
                    </div>
                    <p className="text-sm font-bold text-slate-500">{label as string}</p>
                    <p className="mt-1 text-2xl font-black text-ink">{value as string}</p>
                  </div>
                );
              })}
            </section>

            <section className="mt-8 grid gap-8 xl:grid-cols-[1fr_420px]">
              <div className="grid gap-8">
                <div id="talepler" className="rounded-[1.75rem] border border-slate-200/80 bg-white p-5 shadow-[0_18px_50px_rgba(11,31,58,0.07)] sm:p-6">
                  <div className="mb-5 flex items-center justify-between">
                    <h2 className="text-xl font-black text-ink">Son Rezervasyonlar</h2>
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-500">
                      {reservations.length} kayıt
                    </span>
                  </div>

                  {reservations.length ? (
                    <div className="grid gap-3">
                      {reservations.slice(0, 6).map((reservation) => {
                        const property = properties.find((item) => item.id === reservation.propertyId);
                        return (
                          <div
                            key={reservation.id}
                            className="grid gap-3 rounded-2xl border border-slate-100 bg-pearl p-4 transition hover:border-linen hover:bg-white md:grid-cols-[1fr_auto] md:items-center"
                          >
                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <h3 className="font-black text-ink">{reservation.guestName}</h3>
                                <span className="rounded-full bg-white px-2.5 py-1 text-xs font-bold text-slate-500">
                                  {reservation.channel}
                                </span>
                                <span
                                  className={`rounded-full border px-2.5 py-1 text-xs font-bold ${statusStyles[reservation.status]}`}
                                >
                                  {reservation.status}
                                </span>
                              </div>
                              <p className="mt-2 text-sm text-slate-500">
                                {property?.title ?? "Silinen ev"} · {formatDate(reservation.startDate)} -{" "}
                                {formatDate(reservation.endDate)}
                              </p>
                            </div>
                            <select
                              value={reservation.status}
                              onChange={(event) =>
                                updateReservationStatus(
                                  reservation.id,
                                  event.target.value as ReservationStatus
                                )
                              }
                              className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold outline-none focus:border-linen"
                            >
                              {statuses.map((status) => (
                                <option key={status}>{status}</option>
                              ))}
                            </select>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="rounded-2xl border border-dashed border-slate-300 p-10 text-center">
                      <CalendarX2 className="mx-auto h-10 w-10 text-slate-300" />
                      <h3 className="mt-3 text-lg font-black text-ink">Henüz rezervasyon yok</h3>
                      <p className="mt-2 text-sm text-slate-500">
                        Yeni talepler geldikçe burada görünecek.
                      </p>
                    </div>
                  )}
                </div>

                <div id="evler" className="rounded-[1.75rem] border border-slate-200/80 bg-white p-5 shadow-[0_18px_50px_rgba(11,31,58,0.07)] sm:p-6">
                  <div className="mb-5 flex items-center justify-between">
                    <h2 className="text-xl font-black text-ink">Ev Yönetimi</h2>
                    <span className="text-sm font-bold text-slate-500">Ekle · Düzenle · Sil</span>
                  </div>
                  <div className="grid gap-4">
                    {properties.map((property) => (
                      <div
                        key={property.id}
                        className="grid gap-4 rounded-2xl border border-slate-100 bg-pearl p-4 transition hover:border-linen hover:bg-white sm:grid-cols-[96px_1fr_auto] sm:items-center"
                      >
                        <div className="relative h-24 overflow-hidden rounded-2xl">
                          <Image src={property.images[0]} alt={`${property.title} küçük görsel`} fill className="object-cover" />
                        </div>
                        <div>
                          <h3 className="font-black text-ink">{property.title}</h3>
                          <p className="mt-1 text-sm text-slate-500">
                            {property.location} · {property.guests} misafir · {formatCurrency(property.price)}
                          </p>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => editProperty(property)}
                            className="rounded-full bg-white p-3 text-slate-600 shadow-sm transition hover:text-linen"
                            aria-label="Düzenle"
                          >
                            <Pencil className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => deleteProperty(property.id)}
                            className="rounded-full bg-white p-3 text-slate-600 shadow-sm transition hover:text-sage"
                            aria-label="Sil"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid h-fit gap-8 xl:sticky xl:top-8">
                <div className="rounded-[1.75rem] border border-slate-200/80 bg-white p-5 shadow-[0_18px_50px_rgba(11,31,58,0.07)] sm:p-6">
                  <h2 className="mb-5 text-xl font-black text-ink">
                    {editingId ? "Evi Düzenle" : "Yeni Ev Ekle"}
                  </h2>
                  <div className="grid gap-3">
                    <input
                      value={propertyForm.title}
                      onChange={(event) =>
                        setPropertyForm((current) => ({ ...current, title: event.target.value }))
                      }
                      placeholder="Ev adı"
                      className="rounded-2xl border border-slate-200 bg-pearl px-4 py-3 text-sm font-semibold outline-none focus:border-linen"
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        value={propertyForm.region}
                        onChange={(event) =>
                          setPropertyForm((current) => ({ ...current, region: event.target.value }))
                        }
                        placeholder="Konum"
                        className="rounded-2xl border border-slate-200 bg-pearl px-4 py-3 text-sm font-semibold outline-none focus:border-linen"
                      />
                      <input
                        value={propertyForm.location}
                        onChange={(event) =>
                          setPropertyForm((current) => ({ ...current, location: event.target.value }))
                        }
                        placeholder="Adres bölgesi"
                        className="rounded-2xl border border-slate-200 bg-pearl px-4 py-3 text-sm font-semibold outline-none focus:border-linen"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="number"
                        value={propertyForm.price}
                        onChange={(event) =>
                          setPropertyForm((current) => ({ ...current, price: Number(event.target.value) }))
                        }
                        className="rounded-2xl border border-slate-200 bg-pearl px-4 py-3 text-sm font-semibold outline-none focus:border-linen"
                      />
                      <input
                        type="number"
                        value={propertyForm.guests}
                        onChange={(event) =>
                          setPropertyForm((current) => ({ ...current, guests: Number(event.target.value) }))
                        }
                        className="rounded-2xl border border-slate-200 bg-pearl px-4 py-3 text-sm font-semibold outline-none focus:border-linen"
                      />
                    </div>
                    <label className="flex cursor-pointer items-center justify-center gap-2 rounded-2xl border border-dashed border-slate-300 bg-pearl px-4 py-5 text-sm font-bold text-slate-500 transition hover:border-linen hover:text-linen">
                      <Upload className="h-4 w-4" />
                      {propertyForm.imageName || "Görsel yükle"}
                      <input
                        type="file"
                        className="hidden"
                        accept="image/*"
                        onChange={(event) =>
                          setPropertyForm((current) => ({
                            ...current,
                            imageName: event.target.files?.[0]?.name ?? ""
                          }))
                        }
                      />
                    </label>
                    <div className="flex gap-3">
                      <Button onClick={saveProperty} variant="accent" className="flex-1">
                        <Save className="h-4 w-4" />
                        Kaydet
                      </Button>
                      {editingId ? (
                        <Button onClick={resetForm} variant="ghost">
                          Vazgeç
                        </Button>
                      ) : null}
                    </div>
                  </div>
                </div>

                <div id="blokaj" className="rounded-[1.75rem] border border-slate-200/80 bg-white p-5 shadow-[0_18px_50px_rgba(11,31,58,0.07)] sm:p-6">
                  <h2 className="mb-5 text-xl font-black text-ink">Müsaitlik Blokajı</h2>
                  <div className="grid gap-3">
                    <select
                      value={selectedPropertyId}
                      onChange={(event) => setSelectedPropertyId(event.target.value)}
                      className="rounded-2xl border border-slate-200 bg-pearl px-4 py-3 text-sm font-bold outline-none focus:border-linen"
                    >
                      {properties.map((property) => (
                        <option key={property.id} value={property.id}>
                          {property.title}
                        </option>
                      ))}
                    </select>
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="date"
                        value={blockForm.startDate}
                        onChange={(event) =>
                          setBlockForm((current) => ({ ...current, startDate: event.target.value }))
                        }
                        className="rounded-2xl border border-slate-200 bg-pearl px-3 py-3 text-sm font-semibold outline-none focus:border-linen"
                      />
                      <input
                        type="date"
                        value={blockForm.endDate}
                        onChange={(event) =>
                          setBlockForm((current) => ({ ...current, endDate: event.target.value }))
                        }
                        className="rounded-2xl border border-slate-200 bg-pearl px-3 py-3 text-sm font-semibold outline-none focus:border-linen"
                      />
                    </div>
                    <Button onClick={blockDates} variant="dark">
                      <CalendarX2 className="h-4 w-4" />
                      Tarihleri Kapat
                    </Button>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </main>
      </div>
      <Toast toast={toast} />
    </div>
  );
}
