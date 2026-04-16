"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { HERO } from "@/lib/data";
import { TRANSLATIONS } from "@/lib/translations";
import { useLanguage } from "@/components/LanguageProvider";

export default function Navbar() {
  const [isPastHero, setIsPastHero] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();
  const { lang, toggleLang } = useLanguage();
  const t = TRANSLATIONS[lang].nav;

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setIsPastHero(window.scrollY > window.innerHeight * 0.85);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    setMenuOpen(false);
    if (href.startsWith("#")) {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    } else {
      window.open(href, "_blank");
    }
  };

  const isDark = theme === "dark";

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isPastHero
          ? "bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800 shadow-sm"
          : "bg-[#0f172a]/80 backdrop-blur-xl border-b border-white/5"
      }`}
    >
      <div className="flex justify-between items-center px-6 md:px-8 py-4 max-w-screen-2xl mx-auto">
        {/* Brand */}
        <a
          href="#"
          onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
          className={`text-base font-bold tracking-tighter font-headline hover:opacity-80 transition-all duration-300 ${
            isPastHero ? "text-blue-600 dark:text-blue-400" : "text-primary"
          }`}
        >
          {HERO.brand}
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex gap-8 items-center">
          {t.links.map((link) => (
            <button
              key={link.label}
              onClick={() => scrollToSection(link.href)}
              className={`font-headline tracking-tight text-xs uppercase transition-colors duration-200 ${
                isPastHero
                  ? "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                  : "text-[#8c909f] hover:text-primary"
              }`}
            >
              {link.label}
            </button>
          ))}

          {/* Language toggle */}
          {mounted && (
            <button
              onClick={toggleLang}
              aria-label="Toggle language"
              className={`font-mono text-[10px] uppercase tracking-widest px-2 py-1 rounded-sm border transition-all duration-200 ${
                isPastHero
                  ? "border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:border-blue-400 hover:text-blue-600"
                  : "border-white/10 text-[#8c909f] hover:border-white/30 hover:text-primary"
              }`}
            >
              {lang === "es" ? "EN" : "ES"}
            </button>
          )}

          {/* Theme toggle */}
          {mounted && (
            <button
              onClick={() => setTheme(isDark ? "light" : "dark")}
              aria-label="Toggle theme"
              className={`p-1.5 rounded-sm transition-all duration-200 ${
                isPastHero
                  ? "text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
                  : "text-[#8c909f] hover:text-primary"
              }`}
            >
              <span className="material-symbols-outlined text-base">
                {isDark ? "light_mode" : "dark_mode"}
              </span>
            </button>
          )}

          <button
            onClick={() => scrollToSection("#contact")}
            className={`px-5 py-2 font-headline text-xs font-bold uppercase rounded-sm transition-all duration-300 ${
              isPastHero
                ? "bg-blue-600 text-white hover:bg-blue-700"
                : "bg-primary text-on-primary hover:opacity-90"
            }`}
          >
            {t.cta}
          </button>
        </div>

        {/* Mobile right side */}
        <div className="flex items-center gap-2 md:hidden">
          {mounted && (
            <button
              onClick={toggleLang}
              aria-label="Toggle language"
              className={`font-mono text-[9px] uppercase tracking-widest px-1.5 py-1 rounded-sm border transition-colors duration-300 ${
                isPastHero
                  ? "border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400"
                  : "border-white/10 text-[#8c909f]"
              }`}
            >
              {lang === "es" ? "EN" : "ES"}
            </button>
          )}
          {mounted && (
            <button
              onClick={() => setTheme(isDark ? "light" : "dark")}
              aria-label="Toggle theme"
              className={`p-1 transition-colors duration-300 ${
                isPastHero ? "text-slate-500 dark:text-slate-400" : "text-[#8c909f]"
              }`}
            >
              <span className="material-symbols-outlined text-base">
                {isDark ? "light_mode" : "dark_mode"}
              </span>
            </button>
          )}
          <button
            className={`transition-colors duration-300 ${
              isPastHero ? "text-slate-700 dark:text-slate-300" : "text-primary"
            }`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span className="material-symbols-outlined">
              {menuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className={`md:hidden backdrop-blur-xl px-6 py-6 flex flex-col gap-4 border-t transition-all duration-300 ${
          isPastHero
            ? "bg-white/98 dark:bg-slate-900/98 border-slate-200 dark:border-slate-800"
            : "bg-[#0f172a]/98 border-white/5"
        }`}>
          {t.links.map((link) => (
            <button
              key={link.label}
              onClick={() => scrollToSection(link.href)}
              className={`text-left font-headline tracking-widest text-xs uppercase transition-colors ${
                isPastHero
                  ? "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                  : "text-[#8c909f] hover:text-primary"
              }`}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => scrollToSection("#contact")}
            className={`mt-2 px-5 py-3 font-headline text-xs font-bold uppercase rounded-sm text-left transition-all duration-300 ${
              isPastHero
                ? "bg-blue-600 text-white"
                : "bg-primary text-on-primary"
            }`}
          >
            {t.cta}
          </button>
        </div>
      )}
    </nav>
  );
}
