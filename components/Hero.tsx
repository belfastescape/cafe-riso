import Image from "next/image";
import { brand, marqueeWords } from "@/data/content";

export default function Hero() {
  const marquee = [...marqueeWords, ...marqueeWords, ...marqueeWords];
  return (
    <section id="home" className="relative pt-[68px] bg-[#2b40e0] overflow-hidden">
      <div className="grain absolute inset-0 opacity-[0.14] pointer-events-none" />
      <div className="relative grid grid-cols-1 md:grid-cols-[1.1fr_0.9fr] min-h-[calc(100vh-68px)]">
        <div className="flex flex-col justify-center px-4 sm:px-8 lg:px-[60px] py-10 sm:py-16 lg:py-[88px] text-[#f4eedd]">
          <div className="animate-rise [animation-delay:.1s] inline-block self-start font-bold text-xs tracking-[0.1em] uppercase bg-[#ff4438] text-white px-3.5 py-1.5 border-2 border-[#141414] mb-6">
            {brand.eyebrow}
          </div>
          <h1 className="animate-rise [animation-delay:.2s] font-[family-name:var(--font-anton)] uppercase leading-[0.82] tracking-[0.01em] text-[clamp(52px,10vw,150px)]">
            Loud
            <br />
            <span className="text-[#ffd400]">coffee,</span>
            <br />
            flat white,
            <br />
            <span className="text-[#ff4438]">no chill.</span>
          </h1>
          <p className="animate-rise [animation-delay:.35s] mt-6 max-w-[420px] text-[clamp(15px,1.4vw,18px)] leading-relaxed text-[#f4eedd]/90">
            {brand.heroSub}
          </p>
          <div className="animate-rise [animation-delay:.5s] mt-8 flex flex-wrap">
            <a
              href="#menu"
              className="font-bold px-7 py-[15px] bg-[#ffd400] text-[#141414] border-2 border-[#141414] text-xs tracking-[0.06em] uppercase transition-transform duration-200 hover:-translate-x-px hover:-translate-y-0.5"
            >
              See the menu
            </a>
            <a
              href="#contact"
              className="font-bold px-7 py-[15px] bg-[#f4eedd] text-[#141414] border-2 border-l-0 border-[#141414] text-xs tracking-[0.06em] uppercase transition-transform duration-200 hover:-translate-x-px hover:-translate-y-0.5"
            >
              Find us
            </a>
          </div>
        </div>
        <div className="relative border-t-[3px] md:border-t-0 md:border-l-[3px] border-[#141414] min-h-[340px] overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="/images/pressandbean-hero.jpg"
              alt="Press & Bean coffee bar"
              fill
              priority
              className="object-cover [mix-blend-mode:luminosity] contrast-[1.15] animate-kb"
            />
          </div>
          <div className="absolute inset-0 bg-[#ff4438] [mix-blend-mode:multiply] opacity-55" />
          <div className="grain absolute inset-0 opacity-20" />
        </div>
      </div>
      <div className="overflow-hidden whitespace-nowrap bg-[#ff4438] text-white border-t-[3px] border-b-[3px] border-[#141414] py-2.5">
        <div className="inline-block animate-mar font-[family-name:var(--font-anton)] text-lg tracking-[0.04em] uppercase">
          {marquee.map((w, i) => (
            <span key={i} className="px-4.5">
              {w}
              <span className="pl-4.5">◆</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
