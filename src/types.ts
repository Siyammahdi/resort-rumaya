export interface Suite {
  id: string;
  name: string;
  tagline: string;
  description: string;
  longDescription: string;
  size: string; // e.g. "75 m²"
  capacity: string; // e.g. "2 Guests"
  view: string; // e.g. "Ocean View"
  bed: string; // e.g. "King Size"
  pricePerNight: number;
  imageUrl: string;
  features: string[];
}

export interface DiningVenue {
  id: string;
  name: string;
  tagline: string;
  description: string;
  hours: string;
  menuHighlights: string[];
  imageUrl: string;
}

export interface WellnessSpace {
  id: string;
  name: string;
  tagline: string;
  description: string;
  treatments: string[];
  hours: string;
  imageUrl: string;
}

export interface CuratedExperience {
  id: string;
  name: string;
  tagline: string;
  description: string;
  duration: string;
  price?: string;
  imageUrl: string;
}

export interface GatheringVenue {
  id: string;
  name: string;
  tagline: string;
  description: string;
  capacity: string;
  features: string[];
  imageUrl: string;
}

export interface JournalArticle {
  id: string;
  title: string;
  slug: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  content: string;
  imageUrl: string;
}

export interface Booking {
  id: string;
  suiteId: string;
  suiteName: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  customerName: string;
  customerEmail: string;
  totalPrice: number;
  createdDate: string;
  status: 'confirmed' | 'pending';
}
