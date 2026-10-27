/**
 * All café content lives here so it can be updated without touching layout code.
 * Items marked TODO(owner) must be confirmed by the café before publishing.
 */
import hero from "@/assets/hero.jpg";
import cappuccino from "@/assets/cappuccino.jpg";
import juice from "@/assets/juice.jpg";
import friends from "@/assets/friends.jpg";

export const business = {
  name: "No i Co",
  street: "Kamionkowska 19/U2",
  postal: "03-805",
  city: "Warszawa",
  country: "Polska",
  district: "Praga",
  phoneDisplay: "+48 22 110 05 83",
  phoneHref: "tel:+48221100583",
  priceRange: "20–40 zł",
  mapsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=" +
    encodeURIComponent("No i Co, Kamionkowska 19/U2, 03-805 Warszawa"),
  mapsSearchUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("No i Co Kamionkowska 19 Warszawa"),
  mapEmbedUrl:
    "https://www.google.com/maps?q=" +
    encodeURIComponent("Kamionkowska 19, 03-805 Warszawa") +
    "&z=16&output=embed",
};

/**
 * TODO(owner): Google rating — verify before publishing.
 * Set `rating` to null to hide the whole rating component.
 */
export const rating: { score: string; count: number } | null = {
  score: "4,8",
  count: 714,
};

/** PROVISIONAL MENU — categories only. Replace with the real menu when provided. */
export const menuCategories = [
  { name: "Kawa", note: "Klasyka na każdą porę dnia — od espresso po spokojną czarną." },
  { name: "Cappuccino", note: "Aksamitna pianka i kawa, za którą wracają nasi goście." },
  { name: "Soki owocowe", note: "Coś orzeźwiającego, gdy masz ochotę na odmianę." },
  { name: "Słodkie przekąski", note: "Drobna słodycz do kawy. Zapytaj, co dziś mamy." },
];

/**
 * TODO(owner): TEMPORARY IMAGES — AI-generated illustrations, NOT photos of No i Co.
 * Replace with approved photos of the real café before publication.
 */
export const images = {
  hero: { src: hero, alt: "Przytulne wnętrze kawiarni z drewnianą ladą (zdjęcie poglądowe)", w: 1600, h: 1008 },
  gallery: [
    { src: cappuccino, alt: "Cappuccino z latte art na drewnianym stole (zdjęcie poglądowe)", w: 912, h: 1104 },
    { src: friends, alt: "Dwie osoby przy kawie wieczorem (zdjęcie poglądowe)", w: 1104, h: 800 },
    { src: juice, alt: "Sok pomarańczowy i słodka bułeczka (zdjęcie poglądowe)", w: 912, h: 912 },
    { src: hero, alt: "Wnętrze kawiarni w ciepłym świetle (zdjęcie poglądowe)", w: 1600, h: 1008 },
  ],
};

export const nav = [
  { id: "o-nas", label: "O nas" },
  { id: "menu", label: "Menu" },
  { id: "galeria", label: "Galeria" },
  { id: "kontakt", label: "Kontakt" },
];
