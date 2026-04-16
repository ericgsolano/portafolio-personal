"use client";

import { useEffect, useRef } from "react";
import { PROJECTS } from "@/lib/data";
import { TRANSLATIONS } from "@/lib/translations";
import { useLanguage } from "@/components/LanguageProvider";

export default function Portfolio() {
  const ref = useRef<HTMLDivElement>(null);
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang].portfolio;
  const projects = TRANSLATIONS[lang].projects;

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
      { threshold: 0.05 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} id="portfolio" className="py-32 bg-slate-50 dark:bg-slate-800/50">
      <div className="max-w-screen-2xl mx-auto px-6 md:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-4">
          <div className="space-y-2">
            <span className="animate-on-scroll font-mono text-slate-400 uppercase tracking-[0.3em] text-xs block">
              {t.sectionLabel}
            </span>
            <h2 className="animate-on-scroll font-headline text-3xl md:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              {t.heading}
            </h2>
          </div>
          <div className="animate-on-scroll hidden md:flex items-center gap-2 text-slate-400 font-mono text-xs uppercase tracking-widest">
            <span className="w-1 h-1 rounded-full bg-blue-400/50 inline-block" />
            {t.scrollLabel} 01 — 0{PROJECTS.length}
          </div>
        </div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projects.map((project, i) => (
            <div
              key={project.title}
              className="animate-on-scroll group relative overflow-hidden bg-white dark:bg-slate-800 p-8 flex flex-col justify-between min-h-[420px] border border-slate-200 dark:border-slate-700 hover:border-blue-400 hover:shadow-md transition-all duration-500 cursor-pointer"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/[0.03] via-transparent to-blue-400/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="absolute top-6 right-6 font-mono text-[10px] text-slate-300 tracking-widest">
                {String(i + 1).padStart(2, "0")}
              </div>

              <div className="space-y-5 relative z-10">
                <span className="font-mono text-[10px] text-blue-500 uppercase tracking-widest block">
                  {project.tag}
                </span>
                <h3 className="font-headline text-xl md:text-2xl font-bold leading-tight text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors duration-300">
                  {project.title}
                </h3>

                <div className="space-y-4">
                  <div>
                    <span className="text-[10px] font-mono uppercase text-slate-400 block mb-1">
                      Problem
                    </span>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{project.problem}</p>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase text-slate-400 block mb-1">
                      Solution
                    </span>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{project.solution}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  {PROJECTS[i].stack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-slate-200 dark:border-slate-600 text-slate-400 dark:text-slate-500 font-mono text-[9px] uppercase tracking-widest px-2 py-1 rounded-sm group-hover:border-blue-300 group-hover:text-slate-600 transition-all"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Impact footer */}
              <div className="relative z-10 pt-6 mt-auto flex items-end justify-between border-t border-slate-100 dark:border-slate-700">
                <div>
                  <div className="text-blue-600 font-headline font-bold text-xl">
                    {project.impact}
                  </div>
                  <div className="text-[10px] font-mono text-slate-400 uppercase tracking-widest mt-0.5">
                    {project.impactSub}
                  </div>
                </div>
                <span className="material-symbols-outlined text-slate-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all duration-300">
                  arrow_forward
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
