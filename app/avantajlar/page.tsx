import Image from "next/image";
import type { Metadata } from "next";
import {
  ArrowRight,
  BadgeCheck,
  CalendarCheck,
  CheckCircle2,
  Images,
  KeyRound,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  TrendingUp
} from "lucide-react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { ButtonLink } from "@/components/Button";

export const metadata: Metadata = {
  title: "Avantajlar | Rezervia",
  description:
    "Ev sahipleri için premium portföy sunumu, hızlı rezervasyon akışı ve modern kiralık ev deneyimi."
};

const advantages = [
  {
    icon: Images,
    title: "Premium Portföy Sunumu",
    text: "Yüksek kaliteli görseller, net bilgiler ve seçkin tasarım diliyle evleriniz daha güvenilir görünür."
  },
  {
    icon: CalendarCheck,
    title: "Hızlı Rezervasyon Akışı",
    text: "Misafirler tarih, konum ve kişi sayısına göre kolayca uygun evi bulabilir."
  },
  {
    icon: ShieldCheck,
    title: "Güven Veren Tasarım",
    text: "Modern arayüz, sade yapı ve profesyonel görünüm ile marka algınızı güçlendirir."
  },
  {
    icon: SlidersHorizontal,
    title: "Kolay Yönetim",
    text: "Ev bilgileri, fiyatlar, müsaitlik ve rezervasyon süreci daha düzenli yönetilebilir."
  },
  {
    icon: Smartphone,
    title: "Mobil Uyumlu Deneyim",
    text: "Telefon, tablet ve bilgisayarda kusursuz ve hızlı kullanım sağlar."
  },
  {
    icon: TrendingUp,
    title: "Satış Odaklı Yapı",
    text: "Ziyaretçiyi doğrudan müsait ev bulmaya ve rezervasyon talebine yönlendirir."
  }
];

const calendarDays = [
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "10",
  "11",
  "12"
];

export default function AdvantagesPage() {
  return (
    <>
      <Navbar />
      <main className="overflow-hidden bg-pearl">
        <section className="relative isolate min-h-[88svh] overflow-hidden bg-[radial-gradient(circle_at_76%_38%,rgba(199,205,216,0.28),transparent_28rem),radial-gradient(circle_at_95%_14%,rgba(199,205,216,0.2),transparent_24rem),linear-gradient(135deg,#111827_0%,#0b1f3a_48%,#102544_100%)] px-4 pb-16 pt-32 sm:px-6 sm:pb-20 sm:pt-36 lg:px-8">
          <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(5,9,20,0.94)_0%,rgba(11,31,58,0.78)_48%,rgba(16,37,68,0.4)_100%)]" />
          <div className="absolute left-[-8rem] top-24 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
          <div className="hero-glow absolute right-8 top-36 h-[28rem] w-[28rem] rounded-full bg-linen/24 blur-3xl" />
          <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-pearl to-transparent" />

          <div className="relative mx-auto flex min-h-[calc(88svh-12rem)] max-w-7xl items-end">
            <div className="grid w-full gap-12 lg:grid-cols-[minmax(0,0.98fr)_minmax(25rem,0.72fr)] lg:items-end">
              <div className="max-w-5xl animate-rise pb-2 text-white lg:pb-10">
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/12 px-4 py-2 text-sm font-bold shadow-sm backdrop-blur">
                  <BadgeCheck className="h-4 w-4 text-linen" />
                  Ev sahipleri için seçkin altyapı
                </div>
                <h1 className="text-balance text-4xl font-black leading-[0.96] tracking-tight sm:text-6xl lg:text-7xl">
                  Ev sahipleri için daha profesyonel rezervasyon deneyimi
                </h1>
                <p className="mt-7 max-w-3xl text-base font-medium leading-8 text-white/82 sm:text-xl sm:leading-9">
                  Portföyünüzü daha güvenilir, düzenli ve seçkin bir şekilde sunmanız
                  için tasarlanmış modern kiralık ev sistemi.
                </p>
              </div>

              <div className="relative mx-auto w-full max-w-[28rem] pb-4 sm:max-w-[32rem] lg:mx-0 lg:pb-10">
                <div className="hero-float-slow absolute -right-3 top-8 z-20 hidden rounded-[1.35rem] border border-white/24 bg-white/18 p-4 text-white shadow-[0_28px_80px_rgba(0,0,0,0.22)] backdrop-blur-2xl sm:block">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-ink shadow-sm">
                      <CheckCircle2 className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-black">Rezervasyon onaylandı</p>
                      <p className="text-xs font-semibold text-white/60">Çakışma kontrol edildi</p>
                    </div>
                  </div>
                </div>

                <div className="hero-float relative overflow-hidden rounded-[2.25rem] border border-white/20 bg-white/10 p-4 text-white shadow-[0_38px_120px_rgba(0,0,0,0.34)] backdrop-blur-2xl sm:p-5">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/16 via-white/6 to-transparent" />
                  <div className="absolute -right-20 -top-20 h-48 w-48 rounded-full bg-white/18 blur-3xl" />

                  <div className="relative rounded-[1.75rem] border border-white/10 bg-ink/50 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                    <div className="mb-5 flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs font-black uppercase tracking-[0.28em] text-white/50">
                          Canlı yönetim
                        </p>
                        <h2 className="mt-2 text-2xl font-black tracking-tight">
                          Portföy paneli
                        </h2>
                      </div>
                      <span className="rounded-full bg-linen/20 px-3 py-1.5 text-xs font-black text-linen ring-1 ring-linen/20">
                        Müsait
                      </span>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-[0.95fr_1.05fr]">
                      <div className="rounded-[1.35rem] border border-white/12 bg-white/10 p-4">
                        <div className="mb-4 flex items-center justify-between">
                          <p className="text-sm font-black">Haziran</p>
                          <CalendarCheck className="h-4 w-4 text-linen" />
                        </div>
                        <div className="grid grid-cols-4 gap-1.5 text-center text-[0.68rem] font-black">
                          {calendarDays.map((day, index) => (
                            <span
                              key={day}
                              className={`rounded-xl px-2 py-2 ${
                                [4, 5, 6].includes(index)
                                  ? "bg-linen text-white"
                                  : [9, 10].includes(index)
                                    ? "bg-white/22 text-white"
                                    : "bg-white/10 text-white/60"
                              }`}
                            >
                              {day}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="grid gap-3">
                        <div className="rounded-[1.35rem] border border-white/10 bg-white/90 p-4 text-ink shadow-soft">
                          <div className="mb-3 flex items-center justify-between">
                            <p className="text-xs font-black uppercase tracking-[0.2em] text-sage">
                              Yeni talep
                            </p>
                            <KeyRound className="h-4 w-4 text-clay" />
                          </div>
                          <h3 className="text-lg font-black leading-tight">
                            Deniz Villası
                          </h3>
                          <p className="mt-1 text-xs font-bold text-slate-500">
                            12-16 Haziran · 6 misafir
                          </p>
                          <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-200">
                            <div className="hero-progress h-full rounded-full bg-linen" />
                          </div>
                        </div>

                        <div className="rounded-[1.35rem] border border-white/12 bg-white/10 p-4">
                          <div className="flex items-center justify-between gap-3">
                            <div>
                              <p className="text-xs font-bold text-white/50">
                                Aylık gelir
                              </p>
                              <p className="mt-1 text-2xl font-black">₺248.000</p>
                            </div>
                            <TrendingUp className="h-5 w-5 text-linen" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="hero-float-slow absolute -bottom-2 left-3 z-20 rounded-[1.35rem] border border-white/18 bg-white/16 p-4 text-white shadow-[0_24px_70px_rgba(0,0,0,0.2)] backdrop-blur-2xl sm:left-8">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink">
                      <ShieldCheck className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-black">Çakışma yok</p>
                      <p className="text-xs font-semibold text-white/60">3 kanal senkronize</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-14 max-w-4xl">
              <p className="mb-5 text-[0.72rem] font-black uppercase tracking-[0.34em] text-linen">
                Avantajlar
              </p>
              <h2 className="text-balance text-4xl font-black leading-[0.98] tracking-tight text-ink sm:text-6xl">
                Portföyünüzün değerini ilk ekrandan hissettiren sistem
              </h2>
            </div>

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {advantages.map((item, index) => {
                const Icon = item.icon;
                return (
                  <article
                    key={item.title}
                    className="group relative min-h-[20rem] overflow-hidden rounded-[2rem] border border-linen/70 bg-white p-7 shadow-[0_24px_80px_rgba(11,31,58,0.11)] transition duration-500 hover:-translate-y-1.5 hover:border-linen/60 hover:shadow-[0_38px_110px_rgba(11,31,58,0.22)]"
                  >
                    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-linen to-transparent" />
                    <div className="flex items-start justify-between gap-6">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-ink text-white shadow-soft transition duration-500 group-hover:scale-105 group-hover:bg-clay">
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="text-sm font-black text-slate-300">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <div className="mt-16">
                      <h3 className="text-balance text-2xl font-black leading-tight tracking-tight text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-5 text-[0.95rem] font-medium leading-8 text-slate-600">
                        {item.text}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="px-4 pb-24 sm:px-6 lg:px-8">
          <div className="mx-auto overflow-hidden rounded-[2.25rem] bg-[radial-gradient(circle_at_88%_18%,rgba(199,205,216,0.22),transparent_26rem),linear-gradient(135deg,#111827,#0b1f3a_58%,#102544)] text-white shadow-premium">
            <div className="relative grid min-h-[26rem] items-end lg:grid-cols-[1fr_0.72fr]">
              <div className="relative z-10 p-8 sm:p-12 lg:p-16">
                <p className="mb-4 text-xs font-black uppercase tracking-[0.3em] text-linen">
                  Bir sonraki adım
                </p>
                <h2 className="max-w-3xl text-balance text-4xl font-black leading-[1.02] tracking-tight sm:text-6xl">
                  Portföyünüzü daha seçkin sunmaya başlayın
                </h2>
                <div className="mt-9">
                  <ButtonLink
                    href="/kiralik-evler"
                    variant="light"
                    className="px-7 py-4 text-base shadow-[0_22px_60px_rgba(0,0,0,0.18)]"
                  >
                    Müsait Ev Bul <ArrowRight className="h-5 w-5" />
                  </ButtonLink>
                </div>
              </div>
              <div className="relative min-h-80 overflow-hidden lg:min-h-full">
                <Image
                  src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=88"
                  alt="Seçkin kiralık ev iç mekanı"
                  fill
                  sizes="(min-width: 1024px) 38vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/28 to-transparent lg:bg-gradient-to-r" />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
