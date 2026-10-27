
/**
 * All café content lives here so it can be updated without touching layout code.
 * Menu details were transcribed from user-provided menu photos/text.
 * Confirm all details with the café before publishing.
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

export const rating: { score: string; count: number } | null = {
  score: "4,8",
  count: 714,
};

export type MenuItem = {
  name: string;
  price?: string;
  description?: string;
};

export type MenuCategory = {
  name: string;
  items: MenuItem[];
};

export const menuCategories: MenuCategory[] = [
  {
    name: "Kawa i napoje ciepłe",
    items: [
      { name: "Espresso podstawa", price: "10 zł" },
      { name: "Espresso wybór", price: "12–17 zł" },
      { name: "Szybki przelew mały", price: "14–16 zł" },
      { name: "Szybki przelew duży", price: "16–18 zł" },
      { name: "Drip/Aeropress", price: "18–24 zł" },
      { name: "Cappuccino", price: "16 zł" },
      { name: "Flat White", price: "15 zł" },
      { name: "Latte małe", price: "16 zł" },
      { name: "Latte duże", price: "19 zł" },
      { name: "Matcha Latte", price: "18 zł" },
      { name: "Blue Matcha Latte", price: "18 zł" },
      { name: "Herbata i zioła", price: "15–16 zł" },
      { name: "Kakao", price: "16 zł" },
      { name: "Czekolada", price: "16 zł" },
    ],
  },
  {
    name: "Napoje na zimno",
    items: [
      { name: "Przelew na lodzie", price: "17 zł" },
      { name: "Tonic Espresso", price: "21 zł" },
      { name: "Orange Espresso", price: "21 zł" },
      { name: "Iced Latte", price: "20 zł" },
      { name: "Iced Latte Malinowa", price: "23 zł" },
      { name: "Iced Latte Pomarańczowo-Migdałowa", price: "23 zł" },
      { name: "Iced Latte Bananowa", price: "19 zł" },
      { name: "Iced Matcha Latte", price: "19 zł" },
      { name: "Iced Blue Matcha Latte", price: "19 zł" },
      { name: "Iced Matcha Latte Malinowa", price: "23 zł" },
      { name: "Iced Matcha Latte Mango", price: "23 zł" },
      { name: "Iced Matcha Tonic", price: "21 zł" },
    ],
  },
  {
    name: "Smoothie i lemoniady",
    items: [
      {
        name: "Smoothie mango",
        price: "20 zł",
        description: "Mango, banan, na soku lub mleku",
      },
      {
        name: "Smoothie truskawkowe",
        price: "20 zł",
        description: "Truskawka, banan, na soku lub mleku",
      },
      { name: "Lemoniada cytrynowa", price: "18 zł" },
      { name: "Lemoniada lawendowa", price: "19 zł" },
      { name: "Lemoniada rokitnikowa", price: "19 zł" },
    ],
  },
  {
    name: "Pozostałe napoje",
    items: [
      { name: "Sok wyciskany z pomarańczy", price: "22 zł" },
      { name: "Softy", price: "15 zł" },
      { name: "Tonic", price: "12 zł" },
      { name: "Woda", price: "8 zł" },
    ],
  },
  {
    name: "Coś do jedzenia",
    items: [
      { name: "Tosty klasyczne", price: "20 zł", description: "Szynka, ser" },
      {
        name: "Tosty Plus",
        price: "25 zł",
        description: "Szynka, ser, suszone pomidory, rukola",
      },
      {
        name: "Kanapki",
        price: "16 zł",
        description: "Dostępne od rana do wyczerpania",
      },
      {
        name: "Bajgle",
        price: "22–24 zł",
        description: "Dostępne od rana do wyczerpania",
      },
      { name: "Ciasto", price: "19 zł" },
    ],
  },
  {
    name: "Z alkoholem",
    items: [
      { name: "Piwo kraftowe", price: "19 zł" },
      {
        name: "Sangria na lodzie",
        price: "25 zł",
        description: "Z owocami, miętą i rozmarynem",
      },
      {
        name: "Lemoniada piwna",
        price: "23 zł",
        description:
          "Piwo z lodem, owocami, miętą oraz syropem malinowym lub imbirowym",
      },
    ],
  },
  {
    name: "Dodatki",
    items: [
      { name: "Dodatkowe espresso", price: "3 zł" },
      { name: "Napój roślinny owsiany lub grochowy", price: "2 zł" },
      { name: "Napój roślinny kokosowy", price: "3 zł" },
      { name: "Syrop lub inny dodatek", price: "2 zł" },
      { name: "Kubek na wynos", price: "1 zł" },
    ],
  },
];

export const foodNotes = [
  "Tosty podajemy z ketchupem oraz roszponką, warzywami i sosem na bazie oliwy i miodu.",
];

export const images = {
  hero: {
    src: hero,
    alt: "Przytulne wnętrze kawiarni z drewnianą ladą (zdjęcie poglądowe)",
    w: 1600,
    h: 1008,
  },
  gallery: [
    {
      src: cappuccino,
      alt: "Cappuccino z latte art na drewnianym stole (zdjęcie poglądowe)",
      w: 912,
      h: 1104,
    },
    {
      src: friends,
      alt: "Dwie osoby przy kawie wieczorem (zdjęcie poglądowe)",
      w: 1104,
      h: 800,
    },
    {
      src: juice,
      alt: "Sok pomarańczowy i słodka bułeczka (zdjęcie poglądowe)",
      w: 912,
      h: 912,
    },
    {
      src: hero,
      alt: "Wnętrze kawiarni w ciepłym świetle (zdjęcie poglądowe)",
      w: 1600,
      h: 1008,
    },
  ],
};

export const nav = [
  { id: "o-nas", label: "O nas" },
  { id: "menu", label: "Menu" },
  { id: "galeria", label: "Galeria" },
  { id: "kontakt", label: "Kontakt" },
];
