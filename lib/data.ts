import type { Property, Reservation } from "@/lib/types";

export const properties: Property[] = [
  {
    id: "p1",
    slug: "bodrum-deniz-manzarali-villa",
    title: "Bodrum Deniz Manzaralı Villa",
    location: "Yalıkavak, Bodrum",
    region: "Bodrum",
    price: 9400,
    rating: 4.96,
    guests: 8,
    rooms: 4,
    baths: 3,
    area: 240,
    featured: true,
    images: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85"
    ],
    amenities: ["Özel havuz", "Deniz manzarası", "Jakuzi", "Akıllı kilit", "Otopark"],
    description:
      "Yalıkavak koylarına bakan geniş teraslı, özel havuzlu ve sakin konumlu premium villa."
  },
  {
    id: "p2",
    slug: "kas-tas-villa",
    title: "Kaş Taş Villa",
    location: "Çukurbağ, Kaş",
    region: "Kaş",
    price: 7200,
    rating: 4.92,
    guests: 6,
    rooms: 3,
    baths: 2,
    area: 180,
    featured: true,
    images: [
      "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85"
    ],
    amenities: ["Sonsuzluk havuzu", "Barbekü", "Sessiz bahçe", "Fiber internet", "Klima"],
    description:
      "Doğal taş mimarisi, gün batımı terası ve korunaklı havuz alanıyla Kaş tatilleri için seçkin bir ev."
  },
  {
    id: "p3",
    slug: "alacati-bahceli-konak",
    title: "Alaçatı Bahçeli Konak",
    location: "Hacımemiş, Alaçatı",
    region: "Alaçatı",
    price: 5600,
    rating: 4.88,
    guests: 5,
    rooms: 2,
    baths: 2,
    area: 135,
    featured: true,
    images: [
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1600607687644-c7171b42498b?auto=format&fit=crop&w=1200&q=85"
    ],
    amenities: ["Taş avlu", "Şömine", "Tam donanımlı mutfak", "Çamaşır odası", "Bebek yatağı"],
    description:
      "Alaçatı sokaklarına birkaç dakika yürüme mesafesinde, avlulu ve ferah yaşam alanlarına sahip konak."
  },
  {
    id: "p4",
    slug: "sapanca-gol-evi",
    title: "Sapanca Göl Evi",
    location: "Kırkpınar, Sapanca",
    region: "Sapanca",
    price: 4800,
    rating: 4.84,
    guests: 4,
    rooms: 2,
    baths: 1,
    area: 110,
    featured: false,
    images: [
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85"
    ],
    amenities: ["Göl manzarası", "Isıtmalı havuz", "Sauna", "Bahçe ateşi", "Evcil dostu"],
    description:
      "Hafta sonu kaçamakları için göle yakın, sıcak dokulu ve dört mevsim konfor sağlayan müstakil ev."
  },
  {
    id: "p5",
    slug: "fethiye-modern-villa",
    title: "Fethiye Modern Villa",
    location: "Kayaköy, Fethiye",
    region: "Fethiye",
    price: 6300,
    rating: 4.9,
    guests: 7,
    rooms: 3,
    baths: 3,
    area: 205,
    featured: false,
    images: [
      "https://images.unsplash.com/photo-1600566753151-384129cf4e3e?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1600566752734-2a0a1fb23a55?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1600607688066-890987f18a86?auto=format&fit=crop&w=1200&q=85"
    ],
    amenities: ["Korunaklı havuz", "Sinema alanı", "Çocuk havuzu", "Panoramik teras", "Otopark"],
    description:
      "Kayaköy doğasında mahremiyet, modern çizgiler ve ailelere uygun geniş açık alanlar sunan villa."
  },
  {
    id: "p6",
    slug: "antalya-sahil-dairesi",
    title: "Antalya Sahil Dairesi",
    location: "Konyaaltı, Antalya",
    region: "Antalya",
    price: 3900,
    rating: 4.79,
    guests: 4,
    rooms: 2,
    baths: 1,
    area: 92,
    featured: false,
    images: [
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1600607687710-040d5f995851?auto=format&fit=crop&w=1200&q=85"
    ],
    amenities: ["Plaja yakın", "Asansör", "Balkon", "Hızlı internet", "Site güvenliği"],
    description:
      "Konyaaltı sahiline yakın, şehir konforu ile tatil ritmini bir araya getiren şık daire."
  }
];

export const reservations: Reservation[] = [
  {
    id: "r1",
    propertyId: "p1",
    guestName: "Ece Yılmaz",
    channel: "Airbnb",
    startDate: "2026-06-03",
    endDate: "2026-06-08",
    guestCount: 6,
    status: "Onaylandı",
    amount: 47000
  },
  {
    id: "r2",
    propertyId: "p2",
    guestName: "Mert Kaya",
    channel: "Booking",
    startDate: "2026-06-12",
    endDate: "2026-06-16",
    guestCount: 4,
    status: "Beklemede",
    amount: 28800
  },
  {
    id: "r3",
    propertyId: "p3",
    guestName: "Selin Aras",
    channel: "Web",
    startDate: "2026-06-18",
    endDate: "2026-06-22",
    guestCount: 5,
    status: "Onaylandı",
    amount: 22400
  },
  {
    id: "r4",
    propertyId: "p4",
    guestName: "Kerem Aksoy",
    channel: "Airbnb",
    startDate: "2026-05-24",
    endDate: "2026-05-28",
    guestCount: 3,
    status: "Tamamlandı",
    amount: 19200
  },
  {
    id: "r5",
    propertyId: "p5",
    guestName: "Deniz Şahin",
    channel: "Booking",
    startDate: "2026-06-06",
    endDate: "2026-06-10",
    guestCount: 7,
    status: "Beklemede",
    amount: 25200
  }
];

export const reviews = [
  {
    name: "Ayşe Demir",
    text: "Rezervasyonlar tek ekranda birleşince sezon planlaması çok daha sakin ilerledi.",
    role: "Villa işletmecisi"
  },
  {
    name: "Burak Eren",
    text: "Takvim çakışmalarını daha talep gelmeden görmek gelir kaybını ciddi azalttı.",
    role: "Portföy yöneticisi"
  },
  {
    name: "Zeynep Koral",
    text: "Web sitesi, misafire güven veren premium bir ilk izlenim oluşturuyor.",
    role: "Kiralık ev sahibi"
  }
];
