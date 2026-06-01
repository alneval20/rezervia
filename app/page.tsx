import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Bath,
  BedDouble,
  CalendarCheck,
  ChartNoAxesCombined,
  CheckCircle2,
  Clock,
  MapPin,
  Radar,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
  Users
} from "lucide-react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { SearchBar } from "@/components/SearchBar";
import { SectionHeading } from "@/components/SectionHeading";
import { ButtonLink } from "@/components/Button";
import { properties, reviews } from "@/lib/data";
import { formatCurrency } from "@/lib/reservations";
import type { Property } from "@/lib/types";

const featured = properties.filter((property) => property.featured);

const whyItems = [
  {
    icon: CalendarCheck,
    title: "Tek Takvim",
    text: "Airbnb, Booking ve web talepleri aynı uygunluk ekranında birleşir."
  },
  {
    icon: ShieldCheck,
    title: "Çakışma Kontrolü",
    text: "Aynı eve denk gelen tarih aralıkları otomatik olarak engellenir."
  },
  {
    icon: BadgeCheck,
    title: "Premium Sunum",
    text: "Misafirlerin güven duyacağı hızlı, sade ve şık kiralama deneyimi."
  }
];

const heroCalendarDays = [
  "01",
  "02",
  "03",
  "04",
  "05",
  "06",
  "07",
  "08",
  "09",
  "10",
  "11",
  "12"
];

function HeroOperationsVisual() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute right-4 top-24 z-10 hidden h-[33rem] w-[34rem] text-white xl:block 2xl:right-[max(2rem,calc((100vw-80rem)/2))]"
    >
      <div className="hero-glow absolute -right-10 top-4 h-72 w-72 rounded-full bg-linen/24 blur-3xl" />
      <div className="hero-glow absolute right-20 top-28 h-80 w-80 rounded-full bg-sage/36 blur-3xl [animation-delay:1.5s]" />

      <div className="hero-depth relative h-full">
        <div className="hero-float absolute right-4 top-10 z-30 w-[22rem] overflow-hidden rounded-[2rem] border border-white/20 bg-white/13 p-5 shadow-[0_38px_110px_rgba(0,0,0,0.36)] backdrop-blur-2xl">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-linen/80 to-transparent" />
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-[0.65rem] font-black uppercase tracking-[0.26em] text-linen">
                Canlı operasyon
              </p>
              <p className="mt-2 text-xl font-black tracking-tight">Villa portföyü</p>
            </div>
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-linen/32 bg-linen/16 text-linen shadow-[0_14px_38px_rgba(199,205,216,0.2)]">
              <ChartNoAxesCombined className="h-5 w-5" />
            </span>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-white/12 bg-black/18 p-4">
              <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-white/58">
                Doluluk
              </p>
              <p className="mt-2 text-3xl font-black leading-none">87%</p>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/12">
                <div className="hero-progress h-full rounded-full bg-linen" />
              </div>
            </div>
            <div className="rounded-2xl border border-white/12 bg-black/18 p-4">
              <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-white/58">
                Gelir
              </p>
              <p className="mt-2 text-3xl font-black leading-none">₺482K</p>
              <p className="mt-3 flex items-center gap-1.5 text-xs font-black text-linen">
                <TrendingUp className="h-3.5 w-3.5" />
                %18 artış
              </p>
            </div>
          </div>

          <div className="mt-4 rounded-2xl border border-linen/24 bg-linen/12 p-3">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-sm font-black">
                <CheckCircle2 className="h-4 w-4 text-linen" />
                Çakışma yok
              </span>
              <span className="rounded-full bg-white/14 px-3 py-1 text-[0.65rem] font-black uppercase tracking-[0.16em] text-linen">
                Otomatik
              </span>
            </div>
          </div>
        </div>

        <div className="hero-float-slow absolute left-2 top-2 z-20 w-48 scale-[0.96] rounded-[1.5rem] border border-white/14 bg-white/10 p-4 opacity-90 shadow-[0_18px_54px_rgba(0,0,0,0.2)] backdrop-blur-xl [animation-delay:0.8s]">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-xs font-black text-white/86">Müsaitlik</p>
            <span className="h-2.5 w-2.5 rounded-full bg-linen shadow-[0_0_18px_rgba(199,205,216,0.9)]" />
          </div>
          <div className="grid grid-cols-4 gap-1.5">
            {heroCalendarDays.map((day, index) => (
              <span
                key={day}
                className={`flex h-9 items-center justify-center rounded-xl text-xs font-black ${
                  index === 3 || index === 4 || index === 5
                    ? "bg-linen text-ink"
                    : index === 9
                      ? "bg-white/22 text-white"
                      : "border border-white/10 bg-white/9 text-white/68"
                }`}
              >
                {day}
              </span>
            ))}
          </div>
        </div>

        <div className="hero-float-slow absolute bottom-24 left-16 z-10 w-56 scale-[0.94] rounded-[1.5rem] border border-white/14 bg-white/10 p-4 opacity-[0.88] shadow-[0_18px_56px_rgba(0,0,0,0.2)] backdrop-blur-xl [animation-delay:1.9s]">
          <div className="flex items-start gap-3">
            <span className="relative mt-1 flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-linen opacity-60" />
              <span className="relative inline-flex h-3 w-3 rounded-full bg-linen" />
            </span>
            <div>
              <p className="text-sm font-black">Yeni rezervasyon talebi</p>
              <p className="mt-1 text-xs font-semibold leading-5 text-white/66">
                Bodrum Villa Nova · 4 gece
              </p>
            </div>
          </div>
        </div>

        <div className="hero-float absolute bottom-4 right-2 z-20 w-52 scale-[0.96] rounded-[1.5rem] border border-linen/22 bg-black/18 p-4 opacity-[0.92] shadow-[0_18px_58px_rgba(0,0,0,0.24)] backdrop-blur-xl [animation-delay:1.1s]">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/12 text-linen ring-1 ring-white/14">
              <Radar className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-black">Durum izleniyor</p>
              <p className="mt-1 text-xs font-semibold text-white/62">15 ev senkronize</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FeaturedHomeCard({
  property,
  editorial = false
}: {
  property: Property;
  editorial?: boolean;
}) {
  if (editorial) {
    return (
      <article className="group relative min-h-[620px] overflow-hidden rounded-[2.25rem] bg-ink shadow-[0_42px_120px_rgba(11,31,58,0.22)] lg:col-span-7 lg:row-span-2">
        <Image
          src={property.images[0]}
          alt={`${property.title} görseli`}
          fill
          sizes="(min-width: 1024px) 58vw, 100vw"
          className="object-cover transition duration-[1200ms] group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-ink/80" />
        <div className="absolute inset-0 ring-1 ring-inset ring-white/12" />

        <div className="absolute left-5 right-5 top-5 flex items-center justify-between gap-3 sm:left-7 sm:right-7 sm:top-7">
          <span className="rounded-full bg-white/90 px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-ink shadow-sm backdrop-blur">
            {property.region}
          </span>
          <span className="flex items-center gap-1.5 rounded-full bg-black/45 px-4 py-2 text-sm font-black text-white shadow-sm backdrop-blur">
            <Star className="h-4 w-4 fill-linen text-linen" />
            {property.rating}
          </span>
        </div>

        <div className="absolute inset-x-5 bottom-5 sm:inset-x-7 sm:bottom-7">
          <div className="max-w-2xl">
            <p className="mb-3 flex items-center gap-2 text-sm font-bold text-white/80">
              <MapPin className="h-4 w-4 text-linen" />
              {property.location}
            </p>
            <h3 className="text-balance text-4xl font-black leading-none tracking-tight text-white sm:text-5xl">
              {property.title}
            </h3>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {property.amenities.slice(0, 3).map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/18 bg-white/12 px-3 py-1.5 text-xs font-bold text-white/90 backdrop-blur"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="mt-7 grid gap-4 border-t border-white/18 pt-6 sm:grid-cols-[1fr_auto] sm:items-end">
            <div className="grid grid-cols-3 gap-2 text-xs font-bold text-white/82 sm:max-w-md">
              <span className="flex items-center justify-center gap-1.5 rounded-2xl bg-white/12 px-3 py-2 backdrop-blur">
                <Users className="h-3.5 w-3.5" /> {property.guests} misafir
              </span>
              <span className="flex items-center justify-center gap-1.5 rounded-2xl bg-white/12 px-3 py-2 backdrop-blur">
                <BedDouble className="h-3.5 w-3.5" /> {property.rooms} oda
              </span>
              <span className="flex items-center justify-center gap-1.5 rounded-2xl bg-white/12 px-3 py-2 backdrop-blur">
                <Bath className="h-3.5 w-3.5" /> {property.baths} banyo
              </span>
            </div>

            <div className="flex items-end justify-between gap-5 sm:justify-end">
              <p className="text-white">
                <span className="block text-3xl font-black leading-none">
                  {formatCurrency(property.price)}
                </span>
                <span className="text-xs font-semibold text-white/60">gece başı</span>
              </p>
              <Link
                href={`/kiralik-evler/${property.slug}`}
                className="group/link inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-black text-ink shadow-[0_20px_45px_rgba(0,0,0,0.2)] transition duration-300 hover:-translate-y-0.5 hover:bg-pearl"
              >
                Detayları Gör
                <ArrowRight className="h-4 w-4 transition group-hover/link:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group overflow-hidden rounded-[2rem] border border-linen/70 bg-white shadow-[0_28px_90px_rgba(11,31,58,0.12)] transition duration-500 hover:-translate-y-1.5 hover:border-linen/60 hover:shadow-[0_42px_120px_rgba(11,31,58,0.24)] lg:col-span-5">
      <div className="grid h-full sm:grid-cols-[0.95fr_1.05fr] lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative min-h-72 overflow-hidden bg-slate-100">
          <Image
            src={property.images[0]}
            alt={`${property.title} görseli`}
            fill
            sizes="(min-width: 1024px) 30vw, 100vw"
            className="object-cover transition duration-[1000ms] group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-black text-ink shadow-sm backdrop-blur">
            {property.region}
          </span>
        </div>

        <div className="flex min-h-full flex-col p-6">
          <div className="flex items-start justify-between gap-4">
            <p className="flex items-center gap-1.5 text-sm font-bold text-slate-500">
              <MapPin className="h-4 w-4 text-linen" />
              {property.location}
            </p>
            <span className="flex items-center gap-1 rounded-full bg-ink px-3 py-1.5 text-xs font-black text-white">
              <Star className="h-3.5 w-3.5 fill-linen text-linen" />
              {property.rating}
            </span>
          </div>

          <h3 className="mt-4 text-balance text-2xl font-black leading-tight tracking-tight text-ink">
            {property.title}
          </h3>

          <div className="mt-5 grid grid-cols-3 gap-2 text-[0.72rem] font-bold text-slate-600">
            <span className="flex items-center justify-center gap-1 rounded-2xl bg-pearl px-2 py-2 ring-1 ring-linen/50">
              <Users className="h-3.5 w-3.5" /> {property.guests} misafir
            </span>
            <span className="flex items-center justify-center gap-1 rounded-2xl bg-pearl px-2 py-2 ring-1 ring-linen/50">
              <BedDouble className="h-3.5 w-3.5" /> {property.rooms} oda
            </span>
            <span className="flex items-center justify-center gap-1 rounded-2xl bg-pearl px-2 py-2 ring-1 ring-linen/50">
              <Bath className="h-3.5 w-3.5" /> {property.baths} banyo
            </span>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {property.amenities.slice(0, 3).map((item) => (
              <span
                key={item}
                className="rounded-full border border-linen/80 bg-white px-3 py-1 text-xs font-bold text-slate-600"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="mt-auto flex items-end justify-between gap-4 border-t border-slate-100 pt-5">
            <p>
              <span className="block text-2xl font-black leading-none text-ink">
                {formatCurrency(property.price)}
              </span>
              <span className="text-xs font-semibold text-slate-500">gece başı</span>
            </p>
            <Link
              href={`/kiralik-evler/${property.slug}`}
              className="group/link inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-black text-white transition duration-300 hover:-translate-y-0.5 hover:bg-black"
            >
              Detayları Gör
              <ArrowRight className="h-4 w-4 transition group-hover/link:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="overflow-hidden bg-pearl">
        <section className="relative isolate flex min-h-[100svh] items-end overflow-hidden px-4 pb-10 pt-28 sm:px-6 sm:pb-14 lg:px-8">
          <Image
            src="https://images.unsplash.com/photo-1600047509782-20d39509f26d?auto=format&fit=crop&w=2200&q=88"
            alt="Lüks kiralık villa havuzu"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,9,20,0.76)_0%,rgba(11,31,58,0.52)_42%,rgba(5,9,20,0.94)_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_24%_26%,rgba(199,205,216,0.22),transparent_30rem),radial-gradient(circle_at_82%_62%,rgba(16,37,68,0.34),transparent_32rem)]" />
          <div className="absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-pearl via-pearl/70 to-transparent" />
          <HeroOperationsVisual />
          <div className="relative z-20 mx-auto flex w-full max-w-7xl flex-col justify-end">
            <div className="max-w-5xl animate-rise pb-8 text-white sm:pb-10">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/12 px-4 py-2 text-sm font-bold shadow-sm backdrop-blur">
                <Sparkles className="h-4 w-4 text-linen" />
                Kiralık ev portföyleri için merkezi yönetim
              </div>
              <h1 className="max-w-4xl text-balance text-4xl font-black leading-[0.98] tracking-tight sm:text-6xl lg:text-7xl">
                Tüm Rezervasyonlarınızı Tek Panelden Yönetin
              </h1>
              <p className="mt-6 max-w-2xl text-base font-medium leading-8 text-white/82 sm:text-lg">
                Airbnb, Booking ve web sitesi rezervasyonlarını tek sistemde yönetin ve
                çakışmaları önleyin.
              </p>
            </div>
            <SearchBar />
          </div>
        </section>

        <section id="evler" className="relative overflow-hidden bg-white px-4 py-24 sm:px-6 sm:py-28 lg:px-8">
          <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-pearl to-white" />
          <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-linen to-transparent" />
          <div className="mx-auto max-w-7xl">
            <div className="mb-16 grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_auto] lg:items-end">
              <div className="max-w-4xl">
                <p className="mb-5 text-[0.72rem] font-black uppercase tracking-[0.34em] text-linen">
                  Seçili evler
                </p>
                <h2 className="text-balance text-4xl font-black leading-[0.98] tracking-tight text-ink sm:text-6xl lg:text-7xl">
                  Misafirin ilk bakışta güveneceği premium portföy
                </h2>
                <p className="mt-7 max-w-2xl text-lg font-medium leading-9 text-slate-600">
                  Yüksek kaliteli görseller, net fiyatlama ve hızlı rezervasyon akışı ile
                  doğrudan web sitesi taleplerini artırın.
                </p>
              </div>
              <Link
                href="/kiralik-evler"
                className="group inline-flex w-fit items-center gap-3 rounded-full border border-clay bg-clay px-6 py-4 text-sm font-black text-white shadow-[0_22px_60px_rgba(11,31,58,0.3)] transition duration-300 hover:-translate-y-0.5 hover:border-linen/60 hover:bg-sage hover:shadow-[0_32px_80px_rgba(11,31,58,0.38)]"
              >
                Tüm Evleri Gör
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-ink transition group-hover:translate-x-0.5">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            </div>
            <div className="grid items-stretch gap-6 lg:grid-cols-12">
              {featured.map((property, index) => (
                <FeaturedHomeCard
                  key={property.id}
                  property={property}
                  editorial={index === 0}
                />
              ))}
            </div>
          </div>
        </section>

        <section id="neden" className="luxury-section bg-white px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Neden biz"
              title="Hem satış sitesi hem operasyon paneli"
              centered
            >
              10-15 evlik portföylerde ekiplerin ihtiyaç duyduğu görünürlük, kontrol ve
              hız tek ürün deneyiminde toplanır.
            </SectionHeading>
            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {whyItems.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="premium-card group rounded-[1.75rem] p-7 transition duration-500 hover:-translate-y-1.5 hover:shadow-premium"
                  >
                    <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-ink text-white shadow-soft transition duration-500 group-hover:-translate-y-1 group-hover:scale-105 group-hover:bg-linen">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-black text-ink">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-600">{item.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="relative isolate overflow-hidden bg-[radial-gradient(circle_at_18%_18%,rgba(199,205,216,0.16),transparent_28rem),radial-gradient(circle_at_86%_26%,rgba(199,205,216,0.12),transparent_24rem),linear-gradient(135deg,#111827_0%,#0B1F3A_52%,#102544_100%)] px-4 py-24 sm:px-6 sm:py-28 lg:px-8">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(199,205,216,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(199,205,216,0.05)_1px,transparent_1px)] bg-[size:44px_44px] opacity-30" />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-linen/50 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-linen/40 to-transparent" />
          <div className="relative mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.86fr_1.14fr] lg:items-center">
            <div>
              <div className="max-w-3xl">
                <p className="mb-5 text-[0.72rem] font-black uppercase tracking-[0.32em] text-linen">
                  Çakışma önleme
                </p>
                <h2 className="text-balance text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                  Aynı tarihe iki rezervasyon düşmesini sistem durdurur
                </h2>
                <p className="mt-6 max-w-2xl text-base leading-8 text-white/70 sm:text-lg">
                  Talep geldiğinde sistem ev, giriş ve çıkış tarihlerini mevcut takvimle
                  karşılaştırır. Uygun olmayan aralıklar yöneticiye anında gösterilir.
                </p>
              </div>
              <div className="mt-10 grid gap-4">
                {[
                  "Platform bazlı rezervasyonları tek akışta izleme",
                  "Onaylı ve bekleyen talepleri aynı takvimde görme",
                  "Müsait olmayan günleri manuel olarak kapatma"
                ].map((text) => (
                  <div
                    key={text}
                    className="group flex items-center gap-4 rounded-[1.35rem] border border-white/12 bg-white/[0.075] p-4 text-sm font-bold text-white/75 shadow-[0_18px_60px_rgba(0,0,0,0.14)] backdrop-blur-xl transition duration-300 hover:-translate-y-0.5 hover:border-linen/35 hover:bg-white/[0.105] hover:text-white hover:shadow-[0_26px_80px_rgba(0,0,0,0.22)]"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-linen/20 bg-white/10 text-linen shadow-sm transition duration-300 group-hover:border-linen/40 group-hover:bg-white/15 group-hover:text-white">
                      <ShieldCheck className="h-4 w-4" />
                    </span>
                    {text}
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-[2.2rem] border border-linen/45 bg-[#FAFBFD]/95 p-4 shadow-[0_42px_120px_rgba(0,0,0,0.32)] backdrop-blur-xl sm:p-6">
              <div className="mb-6 flex items-center justify-between gap-4 rounded-[1.55rem] border border-linen/55 bg-white px-5 py-4 shadow-[0_16px_45px_rgba(11,31,58,0.08)]">
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.22em] text-sage/60">
                    Haziran 2026
                  </p>
                  <h3 className="mt-1 text-2xl font-black text-ink">Canlı uygunluk takvimi</h3>
                </div>
                <span className="rounded-full border border-clay/12 bg-clay/[0.06] px-3 py-1.5 text-xs font-black text-clay shadow-sm">
                  Çakışma yok
                </span>
              </div>
              <div className="grid grid-cols-7 gap-2 px-1 text-center text-[0.68rem] font-black uppercase tracking-[0.12em] text-sage/45">
                {["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"].map((day) => (
                  <span key={day}>{day}</span>
                ))}
              </div>
              <div className="mt-4 grid grid-cols-7 gap-2 sm:gap-2.5">
                {Array.from({ length: 35 }, (_, index) => {
                  const active = [5, 6, 7, 14, 15, 16, 24, 25].includes(index);
                  const pending = [20, 21].includes(index);
                  return (
                    <div
                      key={index}
                      className={`min-h-12 rounded-xl border p-2 text-left text-xs font-black shadow-sm transition duration-300 sm:min-h-16 sm:rounded-2xl ${
                        active
                          ? "border-clay/15 bg-clay/[0.045] text-clay hover:-translate-y-0.5 hover:border-clay/30 hover:bg-clay/[0.07] hover:shadow-[0_14px_32px_rgba(11,31,58,0.13)]"
                          : pending
                            ? "border-[#C7CDD8]/35 bg-[#C7CDD8]/[0.08] text-[#102544] hover:-translate-y-0.5 hover:border-[#C7CDD8]/55 hover:bg-[#C7CDD8]/[0.12] hover:shadow-[0_14px_32px_rgba(199,205,216,0.16)]"
                            : "border-linen/55 bg-white text-sage/40 hover:-translate-y-0.5 hover:border-linen hover:bg-pearl hover:text-sage/60 hover:shadow-[0_12px_28px_rgba(11,31,58,0.08)]"
                      }`}
                    >
                      {index + 1}
                      {active ? <div className="mt-3 h-2 rounded-full bg-gradient-to-r from-clay to-sage" /> : null}
                      {pending ? <div className="mt-3 h-2 rounded-full bg-[#C7CDD8]" /> : null}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["15", "Yönetilebilir ev kapasitesi"],
              ["0", "Hedeflenen takvim çakışması"],
              ["24/7", "Online talep toplama"],
              ["4.9", "Ortalama misafir puanı"]
            ].map(([value, label]) => (
              <div key={label} className="rounded-[1.75rem] border border-linen/70 bg-pearl p-7 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:border-linen/35 hover:bg-white hover:shadow-soft">
                <p className="text-4xl font-black tracking-tight text-ink">{value}</p>
                <p className="mt-2 text-sm font-bold text-slate-500">{label}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="yorumlar" className="luxury-section bg-pearl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading eyebrow="Yorumlar" title="Ev sahiplerinden güven veren geri bildirimler" />
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {reviews.map((review) => (
                <div key={review.name} className="premium-card rounded-[1.75rem] p-7 transition duration-500 hover:-translate-y-1 hover:shadow-premium">
                  <div className="mb-4 flex gap-1 text-linen">
                    {Array.from({ length: 5 }, (_, index) => (
                      <Star key={index} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-base font-medium leading-8 text-slate-700">“{review.text}”</p>
                  <div className="mt-6 border-t border-slate-100 pt-4">
                    <p className="font-black text-ink">{review.name}</p>
                    <p className="text-sm font-semibold text-slate-500">{review.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 pb-20 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-8 overflow-hidden rounded-[2rem] bg-[radial-gradient(circle_at_88%_18%,rgba(199,205,216,0.22),transparent_26rem),linear-gradient(135deg,#111827,#0b1f3a_58%,#102544)] px-6 py-12 text-white shadow-premium sm:px-10 sm:py-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <p className="mb-3 text-xs font-black uppercase tracking-[0.28em] text-linen">
                Başlamaya hazır
              </p>
              <h2 className="text-balance text-3xl font-black leading-tight tracking-tight sm:text-5xl">
                Portföyünüzü daha düzenli, daha güvenilir ve daha kârlı yönetin.
              </h2>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
              <ButtonLink href="/kiralik-evler" variant="light">
                Müsait Evleri Gör <ArrowRight className="h-4 w-4" />
              </ButtonLink>
              <Link
                href="/kiralik-evler"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Evleri Keşfet <Clock className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
