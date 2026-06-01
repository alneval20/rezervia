export type ReservationStatus =
  | "Beklemede"
  | "Onaylandı"
  | "İptal Edildi"
  | "Tamamlandı";

export type Property = {
  id: string;
  slug: string;
  title: string;
  location: string;
  region: string;
  price: number;
  rating: number;
  guests: number;
  rooms: number;
  baths: number;
  area: number;
  featured: boolean;
  images: string[];
  amenities: string[];
  description: string;
};

export type Reservation = {
  id: string;
  propertyId: string;
  guestName: string;
  channel: "Airbnb" | "Booking" | "Web";
  startDate: string;
  endDate: string;
  guestCount: number;
  status: ReservationStatus;
  amount: number;
};
