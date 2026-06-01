import Image from "next/image";
import { notFound } from "next/navigation";
import { Bath, BedDouble, Home, MapPin, Ruler, Star, Users } from "lucide-react";
import { AvailabilityCalendar } from "@/components/AvailabilityCalendar";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { PropertyCard } from "@/components/PropertyCard";
import { ReservationWidget } from "@/components/ReservationWidget";
import { SectionHeading } from "@/components/SectionHeading";
import { properties, reservations } from "@/lib/data";

export function generateStaticParams() {
  return properties.map((property) => ({ slug: property.slug }));
}

export default async function PropertyDetailPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const property = properties.find((item) => item.slug === slug);
  if (!property) notFound();

  const similar = properties
    .filter((item) => item.id !== property.id && item.region !== property.region)
    .slice(0, 3);

  return (
    <>
      <Navbar />
      <main className="bg-pearl pt-24">
        <section className="px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
              <div>
                <p className="mb-3 flex items-center gap-2 text-sm font-black text-linen">
                  <MapPin className="h-4 w-4" />
                  {property.location}
                </p>
                <h1 className="text-balance text-4xl font-black leading-tight tracking-tight text-ink sm:text-6xl">
                  {property.title}
                </h1>
              </div>
              <div className="flex w-fit items-center gap-2 rounded-full border border-linen/80 bg-white px-4 py-2.5 shadow-sm">
                <Star className="h-5 w-5 fill-linen text-linen" />
                <span className="font-black text-ink">{property.rating}</span>
                <span className="text-sm font-semibold text-slate-500">misafir puanı</span>
              </div>
            </div>

            <div className="grid gap-3 lg:grid-cols-[1.25fr_0.75fr]">
              <div className="relative min-h-[360px] overflow-hidden rounded-[2rem] bg-slate-100 shadow-premium lg:min-h-[560px]">
                <Image
                  src={property.images[0]}
                  alt={`${property.title} ana görsel`}
                  fill
                  priority
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {property.images.slice(1).map((image, index) => (
                  <div key={image} className="relative min-h-60 overflow-hidden rounded-[2rem] bg-slate-100 shadow-soft transition duration-500 hover:-translate-y-1 hover:shadow-premium">
                    <Image
                      src={image}
                      alt={`${property.title} galeri görseli ${index + 1}`}
                      fill
                      sizes="(min-width: 1024px) 35vw, 50vw"
                      className="object-cover transition duration-700 hover:scale-105"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="px-4 pb-24 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[minmax(0,1fr)_410px]">
            <div className="grid gap-8">
              <div className="premium-card rounded-[1.75rem] p-6 sm:p-7">
                <div className="grid gap-4 sm:grid-cols-4">
                  {[
                    [Users, `${property.guests} misafir`],
                    [BedDouble, `${property.rooms} oda`],
                    [Bath, `${property.baths} banyo`],
                    [Ruler, `${property.area} m²`]
                  ].map(([Icon, label]) => {
                    const DetailIcon = Icon as typeof Users;
                    return (
                      <div key={label as string} className="flex items-center gap-3 rounded-2xl border border-linen/80 bg-pearl p-4 transition duration-300 hover:border-linen/35 hover:bg-white">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-linen shadow-sm">
                          <DetailIcon className="h-5 w-5" />
                        </span>
                        <span className="text-sm font-black text-slate-700">{label as string}</span>
                      </div>
                    );
                  })}
                </div>
                <p className="mt-7 text-lg leading-9 text-slate-600">{property.description}</p>
              </div>

              <div className="premium-card rounded-[1.75rem] p-6 sm:p-7">
                <h2 className="mb-5 flex items-center gap-2 text-2xl font-black text-ink">
                  <Home className="h-6 w-6 text-linen" />
                  Olanaklar
                </h2>
                <div className="grid gap-3 sm:grid-cols-2">
                  {property.amenities.map((amenity) => (
                    <div
                      key={amenity}
                      className="rounded-2xl border border-linen/80 bg-pearl px-4 py-3 text-sm font-black text-clay shadow-sm transition duration-300 hover:border-linen/35 hover:bg-white"
                    >
                      {amenity}
                    </div>
                  ))}
                </div>
              </div>

              <AvailabilityCalendar propertyId={property.id} reservations={reservations} />
            </div>

            <ReservationWidget property={property} initialReservations={reservations} />
          </div>
        </section>

        <section className="luxury-section bg-white px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading eyebrow="Benzer evler" title="Misafirinizin sevebileceği diğer seçenekler" />
            <div className="mt-12 grid items-stretch gap-7 md:grid-cols-3">
              {similar.map((item) => (
                <PropertyCard key={item.id} property={item} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
