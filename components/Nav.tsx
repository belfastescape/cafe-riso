"use client";

import { useEffect, useState } from "react";
import { brand, navLinks } from "@/data/content";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const ids = [...navLinks.map((l) => l.id), "contact"];
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) setActive(en.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const s = document.getElementById(id);
      if (s) obs.observe(s);
    });
    return () => obs.disconnect();
  }, []);

  const linkClass = (id: string) =>
    `font-bold text-xs tracking-[0.08em] uppercase transition-opacity transition-colors duration-200 ${
      active === id ? "opacity-100 text-[#ff4438]" : "opacity-55"
    }`;

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 sm:px-11 h-[68px] bg-[#ffd400] border-b-[3px] border-[#141414]">
        <a
          href="#home"
          className="font-[family-name:var(--font-anton)] text-2xl sm:text-[26px] tracking-[0.01em] uppercase text-[#141414]"
        >
          {brand.name}
        </a>
        <div className="hidden md:flex items-center gap-3.5 lg:gap-8">
          {navLinks.map((l) => (
            <a key={l.id} href={`#${l.id}`} className={linkClass(l.id)}>
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className="font-bold text-xs tracking-[0.06em] uppercase px-4.5 py-2 bg-[#2b40e0] text-white border-2 border-[#141414] transition-transform duration-200 hover:-translate-x-px hover:-translate-y-0.5"
          >
            Visit
          </a>
          <a
            href={brand.instagram}
            target="_blank"
            rel="noopener"
            aria-label="Instagram"
            className="flex items-center text-[#141414] opacity-60 hover:opacity-100 transition-opacity"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
          </a>
        </div>
        <button
          onClick={() => setOpen((o) => !o)}
          aria-label="Menu"
          className="flex md:hidden items-center justify-center w-10 h-10 border-2 border-[#141414] text-[#141414] text-lg leading-none cursor-pointer"
        >
          {open ? "✕" : "☰"}
        </button>
      </nav>
      <div
        className={`${
          open ? "flex" : "hidden"
        } md:hidden flex-col fixed top-[68px] left-0 right-0 z-40 bg-[#ffd400] border-b-[3px] border-[#141414] px-5 pb-4.5 pt-1.5`}
      >
        {navLinks.map((l) => (
          <a
            key={l.id}
            href={`#${l.id}`}
            onClick={() => setOpen(false)}
            className="font-bold text-[#141414] py-3.5 border-b border-[#141414]/20 text-[13px] tracking-[0.08em] uppercase"
          >
            {l.label}
          </a>
        ))}
        <a
          href="#contact"
          onClick={() => setOpen(false)}
          className="font-bold mt-3.5 px-4 py-3.5 text-center bg-[#2b40e0] text-white border-2 border-[#141414] text-[13px] tracking-[0.06em] uppercase"
        >
          Visit
        </a>
      </div>
    </>
  );
}
