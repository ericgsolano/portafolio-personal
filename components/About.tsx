"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { TRANSLATIONS } from "@/lib/translations";
import { useLanguage } from "@/components/LanguageProvider";

function ProfilePhoto() {
  return (
    <div className="relative w-full aspect-[5/7] max-w-[280px] mx-auto lg:mx-0">
      <div className="absolute -inset-[1px] bg-gradient-to-b from-blue-500/30 via-blue-200/10 to-transparent rounded-sm" />
      <div className="absolute top-3 left-3 right-[-3px] bottom-[-3px] border border-slate-200 dark:border-slate-700 rounded-sm" />
      <div className="relative w-full h-full rounded-sm overflow-hidden">
        <Image
          src="/foto.png"
          alt="Eric Solano"
          fill
          className="object-cover object-top"
          priority
        />
      </div>
    </div>
  );
}

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang].about;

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
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} id="about" className="py-32 bg-white dark:bg-slate-900">
      <div className="max-w-screen-2xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr_1fr] gap-12 lg:gap-16 items-start">

          {/* Col 1: Photo */}
          <div className="animate-on-scroll">
            <ProfilePhoto />
          </div>

          {/* Col 2: Headline + focus area badges */}
          <div className="space-y-6">
            <span className="animate-on-scroll font-mono text-slate-400 uppercase tracking-[0.3em] text-xs block">
              {t.sectionLabel}
            </span>
            <h2 className="animate-on-scroll font-headline text-3xl md:text-4xl font-bold tracking-tight leading-tight text-slate-900 dark:text-white">
              {t.headline}
            </h2>
            <div className="animate-on-scroll h-0.5 w-20 bg-blue-600" />
            <div className="animate-on-scroll space-y-3 pt-2">
              <div className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">
                {t.focusLabel}
              </div>
              <div className="flex flex-wrap gap-2">
                {t.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 font-mono text-[10px] uppercase tracking-widest px-3 py-1.5 rounded-sm hover:border-blue-400 hover:text-blue-600 transition-all cursor-default"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Col 3: Bio */}
          <div className="space-y-6">
            {t.paragraphs.map((p, i) => (
              <p
                key={i}
                className="animate-on-scroll text-slate-600 dark:text-slate-300 leading-relaxed text-lg font-light"
              >
                {p}
              </p>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
