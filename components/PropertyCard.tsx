import Image from "next/image";
import { Bath, BedDouble, MapPin, Star, Users } from "lucide-react";
import type { Property } from "@/lib/types";
import { ButtonLink } from "@/components/Button";
import { formatCurrency } from "@/lib/reservations";

export function PropertyCard({ property }: { property: Property }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[1.65rem] border border-linen/70 bg-white shadow-[0_18px_56px_rgba(11,31,58,0.11)] transition duration-500 hover:-translate-y-1.5 hover:border-linen/60 hover:shadow-[0_34px_100px_rgba(11,31,58,0.22)]">
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        <Image
          src={property.images[0]}
          alt={`${property.title} görseli`}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/28 via-black/0 to-black/24 opacity-90 transition duration-700 group-hover:opacity-75" />
        <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-3">
          <span className="rounded-full bg-white/90 px-3 py-1.5 text-xs font-black text-ink shadow-sm backdrop-blur">
            {property.region}
          </span>
          <span className="flex items-center gap-1 rounded-full bg-ink/80 px-3 py-1.5 text-xs font-black text-white shadow-sm backdrop-blur">
            <Star className="h-3.5 w-3.5 fill-linen text-linen" />
            {property.rating}
          </span>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-4">
          <h3 className="line-clamp-2 text-xl font-black leading-snug tracking-tight text-ink">
            {property.title}
          </h3>
          <p className="mt-2 flex items-center gap-1.5 text-sm font-semibold text-slate-500">
            <MapPin className="h-4 w-4 shrink-0 text-linen" />
            {property.location}
          </p>
        </div>

        <div className="mb-4 grid grid-cols-3 gap-2 text-xs font-bold text-slate-600">
          <span className="flex min-w-0 items-center justify-center gap-1 rounded-2xl bg-pearl px-2.5 py-2 ring-1 ring-linen/50">
            <Users className="h-3.5 w-3.5" /> {property.guests} misafir
          </span>
          <span className="flex min-w-0 items-center justify-center gap-1 rounded-2xl bg-pearl px-2.5 py-2 ring-1 ring-linen/50">
            <BedDouble className="h-3.5 w-3.5" /> {property.rooms} oda
          </span>
          <span className="flex min-w-0 items-center justify-center gap-1 rounded-2xl bg-pearl px-2.5 py-2 ring-1 ring-linen/50">
            <Bath className="h-3.5 w-3.5" /> {property.baths} banyo
          </span>
        </div>

        <div className="mb-5 flex flex-wrap gap-2">
          {property.amenities.slice(0, 3).map((item) => (
            <span
              key={item}
              className="rounded-full border border-linen/80 bg-pearl px-3 py-1 text-xs font-bold text-clay"
            >
              {item}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-center justify-between gap-4 border-t border-slate-100 pt-5">
          <p>
            <span className="block text-xl font-black leading-none text-ink">
              {formatCurrency(property.price)}
            </span>
            <span className="text-xs font-semibold text-slate-500">gece başı</span>
          </p>
          <ButtonLink href={`/kiralik-evler/${property.slug}`} variant="dark" className="px-4 py-2.5">
            Detayları Gör
          </ButtonLink>
        </div>
      </div>
    </article>
  );
}
