"use client";

import { useEffect, useRef } from "react";
import { HERO } from "@/lib/data";
import { TRANSLATIONS } from "@/lib/translations";
import { useLanguage } from "@/components/LanguageProvider";

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang].contact;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".animate-on-scroll").forEach((el, i) => {
              setTimeout(() => {
                (el as HTMLElement).classList.add("is-visible");
              }, i * 100);
            });
          }
        });
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id="contact"
      className="py-32 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-700 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/[0.02] to-transparent pointer-events-none" />

      <div className="max-w-screen-2xl mx-auto px-6 md:px-8 text-center space-y-12 relative z-10">
        <div className="space-y-4">
          <span className="animate-on-scroll font-mono text-slate-400 uppercase tracking-[0.3em] text-xs block">
            {t.sectionLabel}
          </span>
          <h2 className="animate-on-scroll font-headline text-4xl md:text-6xl font-bold tracking-tighter leading-tight text-slate-900 dark:text-white">
            {t.heading}
            <br />
            <span className="text-blue-600">{t.headingAccent}</span>
          </h2>
          <p className="animate-on-scroll max-w-lg mx-auto text-slate-600 dark:text-slate-300 font-light text-lg leading-relaxed">
            {t.body}
          </p>
        </div>

        {/* Email CTA */}
        <div className="animate-on-scroll flex flex-col md:flex-row justify-center items-center gap-8">
          <a
            href={`mailto:${HERO.email}`}
            className="group flex items-center gap-4 text-xl md:text-2xl font-headline font-bold text-blue-600 hover:opacity-80 transition-opacity"
          >
            {HERO.email}
            <span className="material-symbols-outlined text-3xl group-hover:rotate-12 transition-transform">
              alternate_email
            </span>
          </a>

          <div className="hidden md:block w-px h-12 bg-slate-300 dark:bg-slate-600" />

          {/* Social links */}
          <div className="flex gap-4">
            <a
              href={HERO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 border border-slate-300 dark:border-slate-600 rounded-sm hover:bg-blue-600 hover:border-blue-600 transition-all group"
              aria-label="GitHub"
            >
              <span className="material-symbols-outlined text-slate-500 dark:text-slate-400 group-hover:text-white transition-colors">
                code
              </span>
            </a>
            <a
              href={HERO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 border border-slate-300 dark:border-slate-600 rounded-sm hover:bg-blue-600 hover:border-blue-600 transition-all group"
              aria-label="LinkedIn"
            >
              <span className="material-symbols-outlined text-slate-500 dark:text-slate-400 group-hover:text-white transition-colors">
                share
              </span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
