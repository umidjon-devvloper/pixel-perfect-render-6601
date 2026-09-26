/**
 * Central configuration for Fayzli Guesthouse.
 *
 * Every value below is placeholder/demo content unless marked otherwise.
 * Replace with real business data before going live.
 */

import heroImage from "@/assets/hero.jpg";
import introImage from "@/assets/intro.jpg";
import roomStandard from "@/assets/room-standard.jpg";
import roomDeluxe from "@/assets/room-deluxe.jpg";
import roomFamily from "@/assets/room-family.jpg";
import roomSuite from "@/assets/room-suite.jpg";
import galleryPool from "@/assets/gallery-pool.jpg";
import galleryDining from "@/assets/gallery-dining.jpg";
import galleryBath from "@/assets/gallery-bath.jpg";
import galleryLounge from "@/assets/gallery-lounge.jpg";
import galleryCity from "@/assets/gallery-city.jpg";

export const images = {
  hero: heroImage,
  intro: introImage,
};

/** PLACEHOLDER contact details — replace with real values. */
export const site = {
  name: "Fayzli Guesthouse",
  shortName: "Fayzli",
  city: "Tashkent",
  country: "Uzbekistan",
  phone: "+998 00 000 00 00",
  email: "hello@example.com",
  addressLine: "Address line — Tashkent, Uzbekistan",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Tashkent+Uzbekistan",
  instagram: "https://instagram.com/",
  telegram: "https://t.me/",
  rating: "4.6",
  ratingSource: "Google Rating",
} as const;

export const navLinks = [
  { label: "Rooms", href: "#rooms" },
  { label: "Gallery", href: "#gallery" },
  { label: "Location", href: "#location" },
  { label: "Amenities", href: "#amenities" },
  { label: "Reviews", href: "#reviews" },
] as const;

export type Room = {
  id: string;
  name: string;
  description: string;
  guests: string;
  bed: string;
  amenities: string[];
  price: string;
  image: string;
};

/** PLACEHOLDER room inventory and pricing. */
export const rooms: Room[] = [
  {
    id: "standard",
    name: "Standard Room",
    description: "A calm, uncluttered room with everything needed for a short, restful stay.",
    guests: "2 guests",
    bed: "1 queen bed",
    amenities: ["Air conditioning", "Free Wi-Fi", "Private bathroom"],
    price: "From —",
    image: roomStandard,
  },
  {
    id: "deluxe",
    name: "Deluxe Room",
    description: "More space, softer light and a quiet corner to sit before an early flight.",
    guests: "2 guests",
    bed: "1 king bed",
    amenities: ["Air conditioning", "Free Wi-Fi", "Work desk", "Seating area"],
    price: "From —",
    image: roomDeluxe,
  },
  {
    id: "family",
    name: "Family Room",
    description: "Two beds and generous floor space for families travelling together.",
    guests: "4 guests",
    bed: "2 queen beds",
    amenities: ["Air conditioning", "Free Wi-Fi", "Extra bedding", "Private bathroom"],
    price: "From —",
    image: roomFamily,
  },
  {
    id: "suite",
    name: "Suite",
    description: "A separate living area and bedroom for longer stays and slower mornings.",
    guests: "3 guests",
    bed: "1 king bed + sofa",
    amenities: ["Living area", "Air conditioning", "Free Wi-Fi", "Rain shower"],
    price: "From —",
    image: roomSuite,
  },
];

export const amenities = [
  { icon: "wifi", label: "Free Wi-Fi" },
  { icon: "parking", label: "Free Parking" },
  { icon: "ac", label: "Air Conditioning" },
  { icon: "pool", label: "Swimming Pool" },
  { icon: "breakfast", label: "Breakfast Available" },
  { icon: "accessible", label: "Accessible Facilities" },
  { icon: "reception", label: "24/7 Reception" },
  { icon: "airport", label: "Airport Proximity" },
] as const;

export type GalleryItem = { src: string; alt: string; span: "tall" | "wide" | "square" };

export const gallery: GalleryItem[] = [
  { src: galleryLounge, alt: "Guesthouse lounge and reception area", span: "wide" },
  { src: galleryBath, alt: "Modern bathroom with walk-in shower", span: "tall" },
  { src: galleryPool, alt: "Outdoor swimming pool in the garden courtyard", span: "square" },
  { src: galleryDining, alt: "Breakfast served in the dining area", span: "square" },
  { src: roomDeluxe, alt: "Deluxe room with king bed", span: "square" },
  { src: galleryCity, alt: "Tashkent city view at golden hour", span: "wide" },
];

/** PLACEHOLDER reviews — demo content, not real guest reviews. */
export const reviews = [
  {
    quote:
      "Quiet, spotless and very close to the airport. Exactly what we needed after a late arrival.",
    name: "Guest name",
    type: "Business trip",
  },
  {
    quote: "Simple and comfortable. The staff arranged a taxi for our early morning flight.",
    name: "Guest name",
    type: "Couple",
  },
  {
    quote: "Spacious family room and a calm garden. Breakfast was fresh and unhurried.",
    name: "Guest name",
    type: "Family",
  },
  {
    quote: "Good value, easy check-in and a genuinely restful night before a long journey.",
    name: "Guest name",
    type: "Solo traveller",
  },
];

/** PLACEHOLDER travel times — verify before publishing. */
export const distances = [
  { place: "Tashkent International Airport", time: "~10 min" },
  { place: "Tashkent city center", time: "~20 min" },
  { place: "Tashkent Railway Station", time: "~15 min" },
];

export const whyFayzli = [
  {
    title: "Close to the airport",
    body: "Convenient for arrivals, departures and short stays.",
  },
  {
    title: "Comfort without complexity",
    body: "Everything you need for a comfortable stay, nothing you don't.",
  },
  {
    title: "A calm place in Tashkent",
    body: "Designed for rest after a long journey.",
  },
  {
    title: "Made for modern travelers",
    body: "Fast, simple and comfortable hospitality.",
  },
];
