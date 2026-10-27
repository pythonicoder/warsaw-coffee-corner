import { useState } from "react";
import { Clock, MapPin, Phone, Star, X, Coffee, Music, Users } from "lucide-react";
import { business, images, menuCategories, nav, rating } from "@/content/site";

const btnPrimary =
  "inline-flex items-center justify-center rounded-full bg-primary px-7 py-3.5 font-medium text-primary-foreground transition hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const btnGhost =
  "inline-flex items-center justify-center rounded-full border border-foreground/25 px-7 py-3.5 font-medium text-foreground transition hover:bg-foreground/5";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-accent-foreground">{children}</p>;
}

export function Hero() {
  return (
    <section id="top" className="relative pt-24 md:pt-32">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 md:grid-cols-12 md:pb-24">
        <div className="md:col-span-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <Eyebrow>Kawiarnia · Warszawa, Praga</Eyebrow>
          <h1 className="font-display text-5xl leading-[1.02] text-foreground md:text-7xl">
            Mała chwila. Dobra kawa. <em className="text-primary">No i co?</em>
          </h1>
          <p className="mt-6 max-w-md text-lg text-muted-foreground">
            Przyjdź na ulubioną kawę, coś słodkiego i chwilę odpoczynku w sercu warszawskiej Pragi.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#kontakt" className={btnPrimary}>Znajdź nas</a>
            <a href="#menu" className={btnGhost}>Poznaj nasze menu</a>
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
              className="aspect-[4/5] w-full rounded-[2rem] object-cover md:aspect-[5/6]"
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
    <section id="o-nas" className="scroll-mt-20 bg-secondary py-20 md:py-28">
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
          <ul className="mt-10 grid gap-8 sm:grid-cols-3">
            {points.map(({ icon: Icon, t, d }) => (
              <li key={t}>
                <Icon className="h-6 w-6 text-primary" aria-hidden />
                <h3 className="mt-3 font-display text-xl text-foreground">{t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{d}</p>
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
    <section id="menu" className="scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-5">
        <div className="text-center">
          <Eyebrow>Menu</Eyebrow>
          <h2 className="font-display text-4xl text-foreground md:text-5xl">Coś dobrego na dziś</h2>
        </div>
        {/* PROVISIONAL: categories only — edit menuCategories in src/content/site.ts */}
        <ol className="mt-14 divide-y divide-border border-y border-border">
          {menuCategories.map((c, i) => (
            <li key={c.name} className="grid gap-2 py-7 sm:grid-cols-[4rem_1fr_2fr] sm:items-baseline">
              <span className="font-display text-sm italic text-accent-foreground">0{i + 1}</span>
              <h3 className="font-display text-2xl text-foreground md:text-3xl">{c.name}</h3>
              <p className="text-muted-foreground">{c.note}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8 text-center text-sm italic text-muted-foreground">
          Pełne menu i aktualne ceny dostępne na miejscu.
        </p>
      </div>
    </section>
  );
}

export function Gallery() {
  const [active, setActive] = useState<number | null>(null);
  const g = images.gallery;
  const layout = ["md:row-span-2", "md:col-span-2", "", ""];
  return (
    <section id="galeria" className="scroll-mt-20 bg-secondary py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <Eyebrow>Galeria</Eyebrow>
        <h2 className="font-display text-4xl text-foreground md:text-5xl">Zatrzymaj się na chwilę</h2>
        <div className="mt-12 grid auto-rows-[220px] grid-cols-2 gap-3 md:auto-rows-[260px] md:grid-cols-3 md:gap-4">
          {g.map((img, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Powiększ: ${img.alt}`}
              className={`group overflow-hidden rounded-2xl ${layout[i]} ${i === 0 ? "row-span-2" : ""}`}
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
        <p className="mt-4 text-xs text-muted-foreground">Zdjęcia poglądowe — wkrótce prawdziwe kadry z No i Co.</p>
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
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-5 text-center">
        <h2 className="font-display text-4xl text-foreground md:text-5xl">Dlaczego chce się tu wracać?</h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          Goście w recenzjach najczęściej wspominają trzy rzeczy:
        </p>
        <ul className="mt-10 flex flex-wrap justify-center gap-3">
          {themes.map((t) => (
            <li key={t} className="rounded-full border border-border bg-card px-6 py-3 font-display text-xl italic text-foreground">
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
    <section id="kontakt" className="scroll-mt-20 bg-primary py-20 text-primary-foreground md:py-28">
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
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={business.mapsUrl} target="_blank" rel="noopener noreferrer"
              className="rounded-full bg-background px-7 py-3.5 font-medium text-foreground hover:bg-background/90">
              Wyznacz trasę
            </a>
            <a href={business.phoneHref}
              className="rounded-full border border-primary-foreground/40 px-7 py-3.5 font-medium hover:bg-primary-foreground/10">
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
            className="h-[380px] w-full border-0 md:h-full md:min-h-[460px]"
          />
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="py-14">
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
          <ul className="flex gap-6 text-sm">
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
