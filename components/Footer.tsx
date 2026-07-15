import { brand } from "@/data/content";

export default function Footer() {
  return (
    <footer className="bg-[#141414] text-[#f4eedd] px-4 sm:px-8 lg:px-14 py-11 sm:py-16 lg:py-[76px]">
      <div className="max-w-[1180px] mx-auto flex justify-between items-end flex-wrap gap-6">
        <div className="font-[family-name:var(--font-anton)] uppercase leading-[0.85] text-[clamp(44px,8vw,104px)] text-[#ffd400]">
          Press
          <br />
          &amp; Bean
        </div>
        <div className="flex flex-col gap-1.5 font-medium text-[13px] uppercase tracking-[0.04em] text-[#f4eedd]/70 text-right">
          <a href={brand.instagram} target="_blank" rel="noopener" className="opacity-90">
            Instagram
          </a>
          <a href={`mailto:${brand.email}`} className="opacity-90">
            {brand.email}
          </a>
          <span className="mt-2 opacity-55">© 2026 · Coffee · Print Shop Café</span>
        </div>
      </div>
    </footer>
  );
}
