import { createFileRoute } from "@tanstack/react-router";
import { Header, MobileActionBar } from "@/components/site/Header";
import { About, Contact, Footer, Gallery, Hero, Impressions, MenuSection } from "@/components/site/Sections";
import { business } from "@/content/site";

const title = "No i Co — Kawiarnia na warszawskiej Pradze";
const description =
  "Odwiedź No i Co przy ul. Kamionkowskiej 19 w Warszawie. Wpadnij na kawę, cappuccino i chwilę odpoczynku w przyjaznej atmosferze.";

// Verified facts only.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  name: business.name,
  telephone: "+48221100583",
  priceRange: business.priceRange,
  address: {
    "@type": "PostalAddress",
    streetAddress: business.street,
    postalCode: business.postal,
    addressLocality: business.city,
    addressCountry: "PL",
  },
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pl_PL" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(jsonLd) }],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded focus:bg-background focus:px-4 focus:py-2">
        Przejdź do treści
      </a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <MenuSection />
        <Gallery />
        <Impressions />
        <Contact />
      </main>
      <Footer />
      <MobileActionBar />
    </>
  );
}
