import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/lib/i18n";

export default function Navbar() {
  const { locale, setLocale, t } = useLanguage();
  const [location] = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { label: t.nav.gallery, href: "/gallery" },
    { label: t.nav.about, href: "/about" },
    { label: t.nav.services, href: "/#services" },
    { label: t.nav.contact, href: "/contact" },
  ];

  const isActive = (href: string) => location === href;

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 bg-background/85 backdrop-blur-md border-b border-border/40"
      data-testid="navbar"
    >
      <div className="px-6 md:px-12 py-4 flex justify-between items-center max-w-7xl mx-auto">
        {/* Logo */}
        <Link href="/" className="font-serif text-2xl tracking-tight text-foreground hover:text-primary transition-colors">
          Wellness Shop
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-7">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm uppercase tracking-widest transition-colors ${
                isActive(link.href)
                  ? "text-primary font-medium"
                  : "text-foreground/70 hover:text-foreground"
              }`}
            >
              {link.label}
            </Link>
          ))}

          <Link
            href="/book"
            data-testid="link-book-now"
            className="ml-2 px-5 py-2 rounded-full bg-primary text-primary-foreground text-sm uppercase tracking-widest hover:bg-primary/90 hover:scale-105 transition-all duration-200 font-medium shadow-sm"
          >
            {t.nav.book}
          </Link>

          {/* Language toggle */}
          <div className="flex items-center rounded-full border border-border overflow-hidden text-xs uppercase tracking-widest">
            <button
              onClick={() => setLocale("en")}
              data-testid="button-lang-en"
              className={`px-3 py-1.5 transition-colors duration-200 ${
                locale === "en" ? "bg-primary text-primary-foreground" : "text-foreground/60 hover:text-foreground"
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLocale("fr")}
              data-testid="button-lang-fr"
              className={`px-3 py-1.5 transition-colors duration-200 ${
                locale === "fr" ? "bg-primary text-primary-foreground" : "text-foreground/60 hover:text-foreground"
              }`}
            >
              FR
            </button>
          </div>
        </div>

        {/* Mobile right side */}
        <div className="flex md:hidden items-center gap-3">
          <div className="flex items-center rounded-full border border-border overflow-hidden text-xs uppercase tracking-widest">
            <button
              onClick={() => setLocale("en")}
              className={`px-2.5 py-1 transition-colors ${locale === "en" ? "bg-primary text-primary-foreground" : "text-foreground/60"}`}
            >
              EN
            </button>
            <button
              onClick={() => setLocale("fr")}
              className={`px-2.5 py-1 transition-colors ${locale === "fr" ? "bg-primary text-primary-foreground" : "text-foreground/60"}`}
            >
              FR
            </button>
          </div>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            data-testid="button-mobile-menu"
            className="p-2 text-foreground/70 hover:text-foreground transition-colors"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-border/40 bg-background/95 backdrop-blur-md px-6 py-6 flex flex-col gap-5">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`text-sm uppercase tracking-widest transition-colors ${
                isActive(link.href) ? "text-primary font-medium" : "text-foreground/70"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/book"
            onClick={() => setMenuOpen(false)}
            className="self-start px-5 py-2 rounded-full bg-primary text-primary-foreground text-sm uppercase tracking-widest font-medium"
          >
            {t.nav.book}
          </Link>
        </div>
      )}
    </nav>
  );
}
