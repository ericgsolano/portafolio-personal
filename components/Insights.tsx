"use client";

import { useEffect, useRef } from "react";
import { TRANSLATIONS } from "@/lib/translations";
import { useLanguage } from "@/components/LanguageProvider";

export default function Insights() {
  const ref = useRef<HTMLDivElement>(null);
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang].insights;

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
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} id="insights" className="py-32 bg-white dark:bg-slate-900">
      <div className="max-w-screen-2xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left column */}
          <div className="lg:col-span-4 space-y-6">
            <span className="animate-on-scroll font-mono text-slate-400 uppercase tracking-[0.3em] text-xs block">
              {t.sectionLabel}
            </span>
            <h2 className="animate-on-scroll font-headline text-3xl md:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              {t.heading}
            </h2>
            <p className="animate-on-scroll text-slate-600 dark:text-slate-300 leading-relaxed font-light">
              {t.description}
            </p>
            <a
              href="#"
              className="animate-on-scroll inline-flex items-center gap-2 text-blue-600 font-headline font-bold uppercase text-xs tracking-widest hover:gap-4 transition-all duration-300"
            >
              {t.viewAll}
              <span className="material-symbols-outlined text-sm">east</span>
            </a>
          </div>

          {/* Right: posts */}
          <div className="lg:col-span-8">
            {t.posts.map((post, i) => (
              <a
                key={post.title}
                href="#"
                className="animate-on-scroll group flex flex-col md:flex-row justify-between md:items-center py-8 border-b border-slate-100 dark:border-slate-700 hover:px-4 transition-all duration-300"
                style={{ transitionDelay: `${(i + 2) * 80}ms` }}
              >
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[9px] text-blue-500 uppercase tracking-widest border border-blue-200 px-2 py-0.5 rounded-sm">
                      {post.tag}
                    </span>
                    <span className="font-mono text-[9px] text-slate-400 uppercase tracking-widest">
                      {post.readTime} read
                    </span>
                  </div>
                  <h3 className="font-headline text-lg md:text-xl font-medium text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 font-light leading-relaxed max-w-lg hidden md:block">
                    {post.excerpt}
                  </p>
                </div>
                <div className="flex items-center gap-4 mt-4 md:mt-0 md:ml-8 shrink-0">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
                    {post.date}
                  </span>
                  <span className="material-symbols-outlined text-slate-400 group-hover:text-blue-600 transition-colors text-base">
                    open_in_new
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
