"use client";

import { useEffect, useRef } from "react";
import { HERO } from "@/lib/data";
import { TRANSLATIONS } from "@/lib/translations";
import { useLanguage } from "@/components/LanguageProvider";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang].hero;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const items = el.querySelectorAll(".hero-item");
    items.forEach((item, i) => {
      setTimeout(() => {
        (item as HTMLElement).style.opacity = "1";
        (item as HTMLElement).style.transform = "translateY(0)";
      }, 100 + i * 120);
    });
  }, []);

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center pt-20 overflow-hidden data-grid-bg bg-[#0f172a]"
    >
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[#0f172a] via-transparent to-primary/5 pointer-events-none" />
      {/* Bottom fade → white to bridge into light sections */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-white via-white/20 to-transparent pointer-events-none" />

      <div className="max-w-screen-2xl mx-auto px-6 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 relative z-10 py-20">
        {/* Main content */}
        <div className="lg:col-span-10 space-y-8">
          {/* Status badge */}
          <div
            className="hero-item"
            style={{ opacity: 0, transform: "translateY(24px)", transition: "all 0.6s ease-out" }}
          >
            <span className="font-mono text-primary tracking-[0.2em] uppercase text-xs font-medium flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              {t.badge}
            </span>
          </div>

          {/* Title */}
          <div
            className="hero-item space-y-2"
            style={{ opacity: 0, transform: "translateY(24px)", transition: "all 0.6s ease-out" }}
          >
            <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[0.9]">
              {HERO.name}
            </h1>
            <h2 className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter leading-[0.9]">
              <span className="text-[#4d8eff]">{HERO.title[0]}</span>
              <span className="text-[#8c909f] font-light"> / </span>
              <span className="text-primary">{HERO.title[1]}</span>
            </h2>
          </div>

          {/* Tagline */}
          <div
            className="hero-item"
            style={{ opacity: 0, transform: "translateY(24px)", transition: "all 0.6s ease-out" }}
          >
            <p className="max-w-2xl text-xl md:text-2xl text-[#c2c6d6] font-light leading-relaxed">
              {t.tagline}
            </p>
            <p className="mt-2 max-w-xl text-sm text-[#8c909f] font-mono tracking-wide">
              {t.description}
            </p>
          </div>

          {/* CTAs */}
          <div
            className="hero-item flex flex-wrap gap-4 pt-4"
            style={{ opacity: 0, transform: "translateY(24px)", transition: "all 0.6s ease-out" }}
          >
            <button
              onClick={() => scrollTo("#portfolio")}
              className="bg-primary text-on-primary px-8 py-4 font-headline font-bold uppercase tracking-widest text-sm rounded-sm transition-all hover:-translate-y-1 active:translate-y-0 hover:bg-[#c5d8ff]"
            >
              {t.ctaPrimary}
            </button>
            <button
              onClick={() => scrollTo("#contact")}
              className="border border-[#424754] text-primary px-8 py-4 font-headline font-bold uppercase tracking-widest text-sm rounded-sm hover:bg-white/5 hover:border-primary/50 transition-all"
            >
              {t.ctaSecondary}
            </button>
            <a
              href={HERO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-[#424754]/50 text-[#8c909f] px-6 py-4 font-headline font-bold uppercase tracking-widest text-sm rounded-sm hover:text-white hover:border-[#8c909f] transition-all flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-base">code</span>
              GitHub
            </a>
          </div>
        </div>

      </div>

    </section>
  );
}
