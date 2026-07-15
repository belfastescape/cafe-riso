import { welcome } from "@/data/content";

export default function Welcome() {
  return (
    <section id="welcome" className="relative px-4 sm:px-8 lg:px-16 py-16 sm:py-24 lg:py-[150px]">
      <div className="grain absolute inset-0 opacity-[0.08] pointer-events-none" />
      <div className="relative max-w-[1180px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-9 sm:gap-14 lg:gap-[90px] items-center">
        <div className="relative">
          <div
            className="aspect-[4/5] bg-center bg-cover border-[3px] border-[#141414] contrast-[1.1] saturate-[1.15]"
            style={{ backgroundImage: `url('${welcome.image}')` }}
          />
          <div className="absolute -inset-[3px] bg-[#2b40e0] [mix-blend-mode:screen] opacity-[0.28] border-[3px] border-[#141414] pointer-events-none" />
          <div className="absolute -bottom-4 -left-4 bg-[#ffd400] text-[#141414] font-[family-name:var(--font-anton)] text-base tracking-[0.02em] uppercase px-4 py-2.5 border-2 border-[#141414] -rotate-[4deg]">
            {welcome.badge}
          </div>
        </div>
        <div>
          <div className="font-bold text-xs tracking-[0.1em] uppercase text-[#ff4438] mb-[18px]">
            {welcome.eyebrow}
          </div>
          <h2 className="font-[family-name:var(--font-anton)] uppercase leading-[0.92] text-[clamp(34px,4.6vw,64px)]">
            {welcome.heading}
          </h2>
          {welcome.paragraphs.map((p, i) => (
            <p key={i} className="mt-5.5 text-[17px] leading-[1.7] text-[#3a3a3a] max-w-[500px]">
              {p}
            </p>
          ))}
          <div className="mt-6.5 font-[family-name:var(--font-anton)] text-[22px] tracking-[0.02em] uppercase text-[#2b40e0]">
            {welcome.signature}
          </div>
        </div>
      </div>
    </section>
  );
}
