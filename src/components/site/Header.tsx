import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { business, nav } from "@/content/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? "bg-background/95 shadow-sm backdrop-blur" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:h-20">
        <a href="#top" className="font-display text-2xl italic text-foreground md:text-3xl">
          No i Co
        </a>
        <nav aria-label="Główna" className="hidden items-center gap-8 md:flex">
          {nav.map((n) => (
            <a key={n.id} href={`#${n.id}`} className="text-sm font-medium text-foreground/80 hover:text-primary">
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
          className="rounded-full p-2 text-foreground md:hidden"
          aria-label={open ? "Zamknij menu" : "Otwórz menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobilna" className="border-t border-border bg-background px-5 pb-6 md:hidden">
          <ul className="flex flex-col">
            {nav.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  onClick={() => setOpen(false)}
                  className="block border-b border-border py-4 font-display text-2xl text-foreground"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={business.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 block rounded-full bg-primary py-3 text-center font-medium text-primary-foreground"
          >
            Jak do nas trafić
          </a>
        </nav>
      )}
    </header>
  );
}
