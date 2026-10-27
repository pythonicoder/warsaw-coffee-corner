import { useState } from "react";
import { Clock, MapPin, Phone, Star, X, Coffee, Music, Users } from "lucide-react";
import { business, images, menuCategories, nav, rating } from "@/content/site";

const btnPrimary =
  "inline-flex items-center justify-center rounded-full bg-primary px-5 py-3.5 font-medium text-primary-foreground sm:px-7 transition hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const btnGhost =
  "inline-flex items-center justify-center rounded-full border border-foreground/25 px-5 py-3.5 font-medium text-foreground transition sm:px-7 hover:bg-foreground/5";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-accent-foreground">{children}</p>;
}

export function Hero() {
  return (
    <section id="top" className="relative pt-20 md:pt-32">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 pb-14 md:grid-cols-12 md:pb-24">
        <div className="md:col-span-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <Eyebrow>Kawiarnia · Warszawa, Praga</Eyebrow>
          <h1 className="font-display text-[2.6rem] leading-[1.05] text-foreground sm:text-5xl md:text-7xl">
            Mała chwila. Dobra kawa. <em className="text-primary">No i co?</em>
          </h1>
          <p className="mt-6 max-w-md text-lg text-muted-foreground">
            Przyjdź na ulubioną kawę, coś słodkiego i chwilę odpoczynku w sercu warszawskiej Pragi.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
            <a href="#kontakt" className={btnPrimary}>Znajdź nas</a>
            <a href="#menu" className={btnGhost}>Poznaj menu</a>
          </div>
        </div>
        <div className="md:col-span-6">
          <div className="relative">
            <img
              src={images.hero.src}
              alt={images.hero.alt}
              width={images.hero.w}
              height={images.hero.h}
              fetchPriority="high"
              className="aspect-[4/3] w-full rounded-[1.5rem] object-cover sm:aspect-[4/5] md:aspect-[5/6] md:rounded-[2rem]"
            />
            <div className="absolute -bottom-5 left-5 rounded-2xl bg-card px-5 py-4 shadow-lg">
              <p className="text-xs uppercase tracking-widest text-muted-foreground">Znajdziesz nas</p>
              <p className="font-display text-lg text-foreground">{business.street}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function About() {
  const points = [
    { icon: Users, t: "Miła obsługa", d: "Uśmiech przy ladzie i barista, który pamięta, jaką kawę lubisz." },
    { icon: Coffee, t: "Dobra kawa", d: "Starannie przygotowana — szczególnie cappuccino, o którym mówią goście." },
    { icon: Music, t: "Spokojny klimat", d: "Przyjemna muzyka, ciepłe światło i miejsce, by po prostu posiedzieć." },
  ];
  return (
    <section id="o-nas" className="scroll-mt-16 md:scroll-mt-20 bg-secondary py-16 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-12">
        <div className="md:col-span-5">
          <Eyebrow>O nas</Eyebrow>
          <h2 className="font-display text-4xl leading-tight text-foreground md:text-5xl">Twoje miejsce na dobrą kawę</h2>
        </div>
        <div className="md:col-span-7">
          <p className="text-lg leading-relaxed text-foreground/85">
            No i Co to mała, sąsiedzka kawiarnia przy Kamionkowskiej. Wpadasz na szybkie cappuccino w drodze,
            umawiasz się z przyjaciółmi albo zostajesz na dłużej z książką czy laptopem — każdy powód jest dobry.
            Bez rezerwacji i bez pośpiechu.
          </p>
          <ul className="mt-8 grid gap-6 sm:grid-cols-3 sm:gap-8">
            {points.map(({ icon: Icon, t, d }) => (
              <li key={t} className="flex gap-4 sm:block">
                <Icon className="mt-1 h-6 w-6 shrink-0 text-primary sm:mt-0" aria-hidden />
                <div>
                <h3 className="sm:mt-3 font-display text-xl text-foreground">{t}</h3>
                <p className="mt-1 text-sm text-muted-foreground sm:mt-2">{d}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}


export function MenuSection() {
  return (
    <section
      id="menu"
      className="scroll-mt-16 py-16 md:scroll-mt-20 md:py-28"
    >
      <div className="mx-auto max-w-4xl px-5">
        <div className="text-center">
          <Eyebrow>Menu</Eyebrow>
          <h2 className="font-display text-4xl text-foreground md:text-5xl">
            Coś dobrego na dziś
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Kawa, coś pysznego i chwila dla siebie.
          </p>
        </div>

        <div className="mt-10 space-y-10 md:mt-14 md:space-y-14">
          {menuCategories.map((category, index) => (
            <section key={category.name} className="scroll-mt-24">
              <div className="mb-5 flex items-baseline gap-4 border-b border-border pb-3">
                <span className="font-display text-sm italic text-accent-foreground">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-2xl text-foreground md:text-3xl">
                  {category.name}
                </h3>
              </div>

              <div className="divide-y divide-border/70">
                {category.items.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-start justify-between gap-4 py-3.5"
                  >
                    <div className="min-w-0">
                      <h4 className="text-base font-medium text-foreground">
                        {item.name}
                      </h4>
                      {item.description && (
                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                          {item.description}
                        </p>
                      )}
                    </div>

                    {item.price && (
                      <span className="shrink-0 whitespace-nowrap text-right text-sm font-medium tabular-nums text-foreground">
                        {item.price}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>

        <p className="mt-10 text-center text-sm italic text-muted-foreground">
          Dostępność produktów może się zmieniać. Aktualne menu i ceny warto
          potwierdzić bezpośrednio w kawiarni.
        </p>
      </div>
    </section>
  );
}


export function Gallery() {
  const [active, setActive] = useState<number | null>(null);
  const g = images.gallery;
  const layout = ["md:row-span-2", "md:col-span-2", "", "md:col-span-2"];
  return (
    <section id="galeria" className="scroll-mt-16 md:scroll-mt-20 bg-secondary py-16 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <Eyebrow>Galeria</Eyebrow>
        <h2 className="font-display text-4xl text-foreground md:text-5xl">Zatrzymaj się na chwilę</h2>
        <div className="-mx-5 mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:mx-0 md:mt-12 md:grid md:auto-rows-[260px] md:grid-cols-3 md:gap-4 md:overflow-visible md:px-0">
          {g.map((img, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Powiększ: ${img.alt}`}
              className={`group h-[60vh] max-h-[460px] w-[80%] shrink-0 snap-center overflow-hidden rounded-2xl md:h-auto md:max-h-none md:w-auto ${layout[i]}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                width={img.w}
                height={img.h}
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
              />
            </button>
          ))}
        </div>
        <p className="mt-4 text-xs text-muted-foreground"><span className="md:hidden">Przesuń, aby zobaczyć więcej · </span>Zdjęcia poglądowe — wkrótce prawdziwe kadry z No i Co.</p>
      </div>
      {active !== null && g[active] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={g[active]!.alt}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-foreground/90 p-4"
          onClick={() => setActive(null)}
          onKeyDown={(e) => e.key === "Escape" && setActive(null)}
        >
          <button
            autoFocus
            type="button"
            aria-label="Zamknij"
            className="absolute right-4 top-4 rounded-full bg-background p-2 text-foreground"
            onClick={() => setActive(null)}
          >
            <X className="h-5 w-5" />
          </button>
          <img src={g[active]!.src} alt={g[active]!.alt} className="max-h-[85vh] max-w-full rounded-xl object-contain" />
        </div>
      )}
    </section>
  );
}

export function Impressions() {
  const themes = ["Miła obsługa", "Pyszna kawa", "Przytulna atmosfera"];
  return (
    <section className="py-16 md:py-28">
      <div className="mx-auto max-w-4xl px-5 text-center">
        <h2 className="font-display text-4xl text-foreground md:text-5xl">Dlaczego chce się tu wracać?</h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          Goście w recenzjach najczęściej wspominają trzy rzeczy:
        </p>
        <ul className="mt-8 flex flex-wrap justify-center gap-2 sm:gap-3">
          {themes.map((t) => (
            <li key={t} className="rounded-full border border-border bg-card px-5 py-2.5 font-display text-lg italic sm:px-6 sm:py-3 sm:text-xl text-foreground">
              {t}
            </li>
          ))}
        </ul>
        {/* Rating component — set `rating` to null in src/content/site.ts to remove */}
        {rating && (
          <a
            href={business.mapsSearchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-12 inline-flex items-center gap-4 rounded-2xl bg-secondary px-6 py-4 hover:bg-secondary/70"
          >
            <span className="font-display text-4xl text-foreground">{rating.score}</span>
            <span className="text-left">
              <span className="flex text-primary" aria-hidden>
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
              </span>
              <span className="text-sm text-muted-foreground">{rating.count} opinii w Mapach Google</span>
            </span>
          </a>
        )}
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="kontakt" className="scroll-mt-16 md:scroll-mt-20 bg-primary py-20 text-primary-foreground md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-2">
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] opacity-80">Kontakt</p>
          <h2 className="font-display text-4xl md:text-6xl">Wpadnij do nas</h2>
          <dl className="mt-10 space-y-7">
            <div className="flex gap-4">
              <MapPin className="mt-1 h-5 w-5 shrink-0" aria-hidden />
              <div>
                <dt className="sr-only">Adres</dt>
                <dd>
                  <address className="not-italic leading-relaxed">
                    {business.name}<br />{business.street}<br />{business.postal} {business.city}, {business.country}
                  </address>
                </dd>
              </div>
            </div>
            <div className="flex gap-4">
              <Phone className="mt-1 h-5 w-5 shrink-0" aria-hidden />
              <div>
                <dt className="sr-only">Telefon</dt>
                <dd><a href={business.phoneHref} className="underline-offset-4 hover:underline">{business.phoneDisplay}</a></dd>
              </div>
            </div>
            <div className="flex gap-4">
              <Clock className="mt-1 h-5 w-5 shrink-0" aria-hidden />
              <div>
                <dt className="sr-only">Godziny otwarcia</dt>
                {/* TODO(owner): add confirmed opening hours */}
                <dd>
                  Godziny otwarcia — sprawdź aktualne informacje w{" "}
                  <a href={business.mapsSearchUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                    naszym profilu Google
                  </a>.
                </dd>
              </div>
            </div>
          </dl>
          <div className="mt-10 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
            <a href={business.mapsUrl} target="_blank" rel="noopener noreferrer"
              className="rounded-full bg-background px-5 py-3.5 text-center sm:px-7 font-medium text-foreground hover:bg-background/90">
              Wyznacz trasę
            </a>
            <a href={business.phoneHref}
              className="rounded-full border border-primary-foreground/40 px-5 py-3.5 text-center sm:px-7 font-medium hover:bg-primary-foreground/10">
              Zadzwoń
            </a>
          </div>
        </div>
        <div className="overflow-hidden rounded-[2rem] bg-background">
          <iframe
            title="Mapa dojazdu do No i Co, Kamionkowska 19"
            src={business.mapEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[300px] w-full border-0 sm:h-[380px] md:h-full md:min-h-[460px]"
          />
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="pb-28 pt-14 md:pb-14">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 md:flex-row md:justify-between">
        <div>
          <p className="font-display text-3xl italic text-foreground">No i Co</p>
          <p className="mt-3 max-w-xs text-muted-foreground">Do zobaczenia przy kawie — zawsze jest dobry moment, żeby wpaść.</p>
        </div>
        <div className="text-sm text-muted-foreground">
          <p>{business.street}, {business.postal} {business.city}</p>
          <a href={business.phoneHref} className="mt-1 block hover:text-foreground">{business.phoneDisplay}</a>
        </div>
        <nav aria-label="Stopka">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm sm:flex">
            {nav.map((n) => (
              <li key={n.id}><a href={`#${n.id}`} className="text-foreground/80 hover:text-primary">{n.label}</a></li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="mx-auto mt-10 max-w-6xl px-5 text-xs text-muted-foreground">© {new Date().getFullYear()} No i Co · Kawiarnia na warszawskiej Pradze</p>
    </footer>
  );
}
