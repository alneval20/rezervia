import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-sm font-bold text-ink">
              R
            </span>
            <div>
              <p className="font-bold">Rezervia</p>
              <p className="text-sm text-white/60">Premium rezervasyon altyapısı</p>
            </div>
          </div>
          <p className="max-w-md text-sm leading-6 text-white/70">
            Kiralık ev portföyünüzü, talep yönetimini ve takvim uygunluğunu tek panelde
            birleştiren modern yönetim platformu.
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.22em] text-linen">
            Sayfalar
          </h3>
          <div className="grid gap-3 text-sm text-white/70">
            <Link href="/">Ana Sayfa</Link>
            <Link href="/kiralik-evler">Kiralık Evler</Link>
            <Link href="/avantajlar">Avantajlar</Link>
            <Link href="/#yorumlar">Yorumlar</Link>
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.22em] text-linen">
            İletişim
          </h3>
          <div className="grid gap-3 text-sm text-white/70">
            <span className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-linen" /> +90 555 123 45 67
            </span>
            <span className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-linen" /> merhaba@rezervia.com
            </span>
            <span className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-linen" /> İstanbul, Türkiye
            </span>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-white/50">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-3 sm:flex-row sm:justify-between">
          <p>© 2026 Rezervia. Tüm hakları saklıdır.</p>
          <a
            href="https://revoltfix.com"
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 text-white/55 transition duration-300 hover:text-white"
          >
            <span className="relative h-4 w-6 overflow-hidden">
              <Image
                src="/revoltfix-logo-transparent.png"
                alt="Revoltfix"
                fill
                sizes="24px"
                className="h-full w-full object-contain object-center"
              />
            </span>
            <span>Revoltfix tarafından geliştirildi</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
