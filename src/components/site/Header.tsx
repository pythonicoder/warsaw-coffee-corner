import { useEffect, useState } from "react";
import { Menu, X, Phone, MapPin } from "lucide-react";
import { business, nav } from "@/content/site";

function useActiveSection() {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const els = nav.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return active;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 768 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          scrolled || open ? "bg-background/95 shadow-sm backdrop-blur" : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:h-20">
          <a href="#top" onClick={() => setOpen(false)} className="font-display text-2xl italic text-foreground md:text-3xl">
            No i Co
          </a>
          <nav aria-label="Główna" className="hidden items-center gap-8 md:flex">
            {nav.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                aria-current={active === n.id ? "location" : undefined}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  active === n.id ? "text-primary" : "text-foreground/80"
                }`}
              >
                {n.label}
              </a>
            ))}
            <a
              href={business.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition hover:bg-primary/90"
            >
              Jak do nas trafić
            </a>
          </nav>
          <button
            type="button"
            className="-mr-2 flex h-11 w-11 items-center justify-center rounded-full text-foreground md:hidden"
            aria-label={open ? "Zamknij menu" : "Otwórz menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </header>

      {/* Full-screen mobile menu */}
      <div
        id="mobile-nav"
        aria-hidden={!open}
        inert={!open}
        className={`fixed inset-0 z-40 flex flex-col bg-background px-6 pb-8 pt-24 transition-opacity duration-300 md:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <nav aria-label="Mobilna" className="flex-1">
          <ul>
            {nav.map((n, i) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-4 border-b border-border py-5 font-display text-4xl text-foreground"
                >
                  <span className="font-sans text-xs text-accent-foreground">0{i + 1}</span>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="space-y-3">
          <p className="text-sm text-muted-foreground">
            {business.street}, {business.postal} {business.city}
          </p>
          <div className="grid grid-cols-2 gap-3">
            <a href={business.phoneHref} className="flex items-center justify-center gap-2 rounded-full border border-foreground/25 py-3.5 font-medium text-foreground">
              <Phone className="h-4 w-4" aria-hidden /> Zadzwoń
            </a>
            <a href={business.mapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-full bg-primary py-3.5 font-medium text-primary-foreground">
              <MapPin className="h-4 w-4" aria-hidden /> Trasa
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

/** Sticky quick actions on phones, hidden once the contact section is on screen. */
export function MobileActionBar() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const contact = document.getElementById("kontakt");
    let inContact = false;
    const update = () => setShow(window.scrollY > 500 && !inContact);
    const io = new IntersectionObserver(([e]) => {
      inContact = !!e?.isIntersecting;
      update();
    });
    if (contact) io.observe(contact);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, []);
  return (
    <div
      inert={!show}
      className={`fixed inset-x-3 bottom-3 z-30 grid grid-cols-2 gap-2 rounded-full bg-foreground p-1.5 shadow-xl transition-all duration-300 md:hidden ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
      style={{ marginBottom: "env(safe-area-inset-bottom)" }}
    >
      <a href={business.phoneHref} className="flex items-center justify-center gap-2 rounded-full py-3 text-sm font-medium text-background">
        <Phone className="h-4 w-4" aria-hidden /> Zadzwoń
      </a>
      <a href={business.mapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-full bg-primary py-3 text-sm font-medium text-primary-foreground">
        <MapPin className="h-4 w-4" aria-hidden /> Wyznacz trasę
      </a>
    </div>
  );
}
