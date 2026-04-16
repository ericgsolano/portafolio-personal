"use client";

import { useEffect, useRef } from "react";
import { SKILLS, CERTIFICATIONS } from "@/lib/data";
import { TRANSLATIONS } from "@/lib/translations";
import { useLanguage } from "@/components/LanguageProvider";

const TICKER_ITEMS = [
  "Apache Spark", "Snowflake", "Databricks", "Apache Kafka", "dbt",
  "Airflow", "Python", "SQL", "LangChain", "OpenAI", "AWS", "GCP",
  "Azure", "Terraform", "Delta Lake", "Pinecone", "SageMaker", "Looker",
  "Power BI", "FastAPI",
];

export default function Skills() {
  const ref = useRef<HTMLDivElement>(null);
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang].skills;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".animate-on-scroll").forEach((el, i) => {
              setTimeout(() => {
                (el as HTMLElement).classList.add("is-visible");
              }, i * 80);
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
    <section ref={ref} id="specialties" className="py-32 bg-white dark:bg-slate-900">
      {/* Ticker */}
      <div className="overflow-hidden border-y border-slate-100 py-3 mb-20">
        <div className="ticker-track">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-4 mx-4 text-[10px] font-mono uppercase tracking-widest text-slate-300"
            >
              <span className="w-1 h-1 rounded-full bg-blue-400/40 inline-block" />
              {item}
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-screen-2xl mx-auto px-6 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-4">
          <div>
            <span className="animate-on-scroll font-mono text-slate-400 uppercase tracking-[0.3em] text-xs block mb-3">
              {t.sectionLabel}
            </span>
            <h2 className="animate-on-scroll font-headline text-3xl md:text-4xl font-bold uppercase tracking-tight text-slate-900 dark:text-white">
              {t.heading}
            </h2>
          </div>
          <p className="animate-on-scroll text-slate-400 font-mono text-xs uppercase tracking-widest max-w-xs text-right hidden md:block whitespace-pre-line">
            {t.tagline}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {SKILLS.map((skill, i) => (
            <div
              key={skill.title}
              className="animate-on-scroll group p-8 border border-slate-200 dark:border-slate-700 hover:border-blue-400 transition-all bg-slate-50 dark:bg-slate-800/60 relative overflow-hidden"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/[0.04] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <span className="material-symbols-outlined text-blue-600 mb-6 text-3xl block relative z-10">
                {skill.icon}
              </span>
              <h3 className="font-headline font-bold text-lg mb-5 text-slate-900 dark:text-white relative z-10">
                {skill.title}
              </h3>
              <ul className="space-y-2.5 relative z-10">
                {skill.items.map((item) => (
                  <li
                    key={item}
                    className="text-[11px] text-slate-500 dark:text-slate-400 font-mono uppercase tracking-wider flex items-center gap-2"
                  >
                    <span className="w-px h-3 bg-blue-400/30 inline-block" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className="mt-16 pt-12 border-t border-slate-200 dark:border-slate-700">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
            <div>
              <span className="animate-on-scroll font-mono text-slate-400 uppercase tracking-[0.3em] text-xs block mb-1">
                {t.credentialsLabel}
              </span>
              <h3 className="animate-on-scroll font-headline text-xl font-bold text-slate-900 dark:text-white">
                {t.credentialsHeading}
              </h3>
            </div>
            <span className="animate-on-scroll font-mono text-[10px] text-slate-300 uppercase tracking-widest hidden md:block">
              {t.credentialsTagline}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {CERTIFICATIONS.map((cert, i) => (
              <div
                key={cert.name}
                className="animate-on-scroll group flex flex-col gap-3 p-5 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-blue-300 hover:shadow-sm transition-all"
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <div className="flex items-center justify-between">
                  <span className="material-symbols-outlined text-xl" style={{ color: cert.color }}>
                    {cert.icon}
                  </span>
                  <span className="font-mono text-[9px] text-slate-400 uppercase tracking-widest">
                    {cert.year}
                  </span>
                </div>
                <div>
                  <div className="font-headline font-semibold text-sm text-slate-900 dark:text-white leading-snug mb-1">
                    {cert.name}
                  </div>
                  <div className="font-mono text-[9px] text-slate-400 uppercase tracking-wider">
                    {cert.issuer}
                  </div>
                </div>
                <div className="flex items-center gap-1.5 mt-auto">
                  <span className="material-symbols-outlined text-[10px] text-blue-500/60">verified</span>
                  <span className="font-mono text-[8px] text-slate-400 uppercase tracking-widest">Verified</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
