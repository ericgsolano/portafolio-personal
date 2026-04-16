"use client";

import { useEffect, useRef } from "react";
import { EXPERIENCE } from "@/lib/data";
import { TRANSLATIONS } from "@/lib/translations";
import { useLanguage } from "@/components/LanguageProvider";

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang].experience;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".animate-on-scroll").forEach((el, i) => {
              setTimeout(() => {
                (el as HTMLElement).classList.add("is-visible");
              }, i * 120);
            });
          }
        });
      },
      { threshold: 0.05 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} id="experience" className="py-32 bg-slate-50 dark:bg-slate-800/50">
      <div className="max-w-screen-2xl mx-auto px-6 md:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-4">
          <div>
            <span className="animate-on-scroll font-mono text-slate-400 uppercase tracking-[0.3em] text-xs block mb-3">
              {t.sectionLabel}
            </span>
            <h2 className="animate-on-scroll font-headline text-3xl md:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              {t.heading}
            </h2>
          </div>
          <p className="animate-on-scroll text-slate-400 font-mono text-xs uppercase tracking-widest hidden md:block">
            {EXPERIENCE.length} {t.positions} · {new Date().getFullYear() - 2018}+ {t.years}
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-0 md:left-[200px] lg:left-[240px] top-0 bottom-0 w-px bg-slate-200 dark:bg-slate-700 hidden md:block" />

          <div className="space-y-0">
            {EXPERIENCE.map((job, i) => (
              <div
                key={job.company}
                className="animate-on-scroll relative grid grid-cols-1 md:grid-cols-[200px_1fr] lg:grid-cols-[240px_1fr] gap-0 group"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                {/* Left: dates + company */}
                <div className="md:pr-10 pt-8 pb-4 md:py-10 md:text-right">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-slate-400 mb-1">
                    {job.period}
                  </div>
                  <div className="font-headline font-semibold text-sm text-slate-700 dark:text-slate-200 group-hover:text-blue-600 transition-colors">
                    {job.company}
                  </div>
                  <div className="font-mono text-[10px] text-slate-400 uppercase tracking-wider mt-1">
                    {job.location}
                  </div>
                </div>

                {/* Timeline dot */}
                <div className="hidden md:flex absolute left-[200px] lg:left-[240px] top-10 -translate-x-1/2 items-center justify-center z-10">
                  {job.current ? (
                    <span className="w-3 h-3 rounded-full bg-blue-600 ring-4 ring-slate-50 dark:ring-slate-800 animate-pulse" />
                  ) : (
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-300 ring-4 ring-slate-50 dark:ring-slate-800 group-hover:bg-blue-400 transition-colors" />
                  )}
                </div>

                {/* Right: content */}
                <div className="md:pl-10 py-8 md:py-10 border-b border-slate-100 dark:border-slate-700 last:border-b-0">
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <h3 className="font-headline font-bold text-xl text-slate-900 dark:text-white">
                      {job.role}
                    </h3>
                    {job.current && (
                      <span className="inline-flex items-center gap-1.5 bg-blue-50 border border-blue-200 text-blue-600 font-mono text-[9px] uppercase tracking-widest px-2.5 py-1 rounded-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                        Current
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-slate-500 dark:text-slate-400 font-light mb-5 max-w-2xl">
                    {t.jobs[i].description}
                  </p>

                  {/* Achievements */}
                  <ul className="space-y-3 mb-6">
                    {t.jobs[i].achievements.map((achievement, j) => (
                      <li key={j} className="flex items-start gap-3">
                        <span className="w-px h-full min-h-[16px] mt-1.5 bg-blue-400/40 shrink-0" />
                        <span className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          {achievement}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* Stack */}
                  <div className="flex flex-wrap gap-2">
                    {job.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 font-mono text-[9px] uppercase tracking-widest px-2 py-1 rounded-sm group-hover:border-blue-300 group-hover:text-slate-700 transition-all"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
