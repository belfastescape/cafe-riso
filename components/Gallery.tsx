import Image from "next/image";
import { gallery } from "@/data/content";

export default function Gallery() {
  return (
    <section id="gallery" className="relative px-4 sm:px-8 lg:px-16 py-16 sm:py-24 lg:py-[150px] bg-[#2b40e0] text-[#f4eedd]">
      <div className="grain absolute inset-0 opacity-[0.12] pointer-events-none" />
      <div className="relative max-w-[1180px] mx-auto">
        <div className="flex justify-between items-end flex-wrap gap-5 mb-9 sm:mb-12 lg:mb-[60px]">
          <div>
            <div className="font-bold text-xs tracking-[0.1em] uppercase text-[#ffd400] mb-3.5">
              {gallery.eyebrow}
            </div>
            <h2 className="font-[family-name:var(--font-anton)] uppercase leading-[0.85] text-[clamp(38px,5.5vw,80px)]">
              {gallery.heading[0]}
              <br />
              {gallery.heading[1]}
            </h2>
          </div>
          <p className="max-w-[340px] text-[15px] leading-[1.7] text-[#f4eedd]/85">
            {gallery.caption}
          </p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 auto-rows-[220px] gap-4">
          {gallery.images.map((img, i) => (
            <div
              key={i}
              className={`relative contrast-[1.12] saturate-[1.15] border-[3px] border-[#141414] overflow-hidden ${img.className}`}
            >
              <Image src={img.src} alt="The neighbourhood" fill className="object-cover" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
