import { HERO } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0e0e0e] w-full py-12 px-6 md:px-8">
      <div className="max-w-screen-2xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 border-t border-white/5 pt-12">
          <div className="flex flex-col md:flex-row items-center gap-4">
            <span className="font-headline text-sm font-bold text-primary tracking-tight">
              {HERO.brand}
            </span>
            <span className="hidden md:block text-[#424754]">//</span>
            <span className="font-mono text-xs tracking-widest uppercase text-[#424754]">
              © {year} Eric Solano — All rights reserved
            </span>
          </div>

          <div className="flex gap-8">
            <a
              href={HERO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs tracking-widest uppercase text-[#8c909f] hover:text-white transition-all duration-200"
            >
              GitHub
            </a>
            <a
              href={HERO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs tracking-widest uppercase text-[#8c909f] hover:text-white transition-all duration-200"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${HERO.email}`}
              className="font-mono text-xs tracking-widest text-[#8c909f] hover:text-white transition-all duration-200"
            >
              {HERO.email}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
