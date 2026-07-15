import Image from "next/image";
import { menu } from "@/data/content";

export default function Menu() {
  return (
    <section id="menu" className="relative px-4 sm:px-8 lg:px-16 py-16 sm:py-24 lg:py-[150px] bg-[#ff4438] text-[#f4eedd]">
      <div className="grain absolute inset-0 opacity-[0.12] pointer-events-none" />
      <div className="relative max-w-[1140px] mx-auto">
        <div className="text-center mb-11 sm:mb-16 lg:mb-[72px]">
          <div className="font-bold text-xs tracking-[0.1em] uppercase text-[#ffd400] mb-3.5">
            A taste of what&apos;s on · updated seasonally
          </div>
          <h2 className="font-[family-name:var(--font-anton)] uppercase leading-[0.82] text-[clamp(48px,8vw,116px)]">
            Sample Menu
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {menu.map((item) => (
            <div key={item.no} className="flex flex-col bg-[#f4eedd] text-[#141414] border-[3px] border-[#141414]">
              <div className="relative aspect-square border-b-[3px] border-[#141414] bg-[#e5ddc8]">
                <Image src={item.img} alt={item.name} fill className="object-cover" />
              </div>
              <div className="px-4 py-3.5">
                <div className="flex justify-between items-baseline gap-2.5">
                  <div className="font-[family-name:var(--font-anton)] text-xl text-[#ff4438]">
                    {item.no}
                  </div>
                  <div className="font-[family-name:var(--font-anton)] text-xl text-[#2b40e0] whitespace-nowrap">
                    {item.price}
                  </div>
                </div>
                <div className="font-[family-name:var(--font-anton)] text-lg tracking-[0.01em] uppercase mt-1.5 leading-[1.05]">
                  {item.name}
                </div>
                <div className="mt-1.5 text-[13px] leading-[1.45] text-[#5a5a5a]">
                  {item.desc}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
