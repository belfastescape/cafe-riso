"use client";

import { useState, FormEvent } from "react";
import { hours, location, contact } from "@/data/content";

export default function HoursContact() {
  const [sent, setSent] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="hours-contact" className="relative bg-[#f4eedd]">
      <div className="grain absolute inset-0 opacity-[0.07] pointer-events-none" />
      <div className="relative max-w-[1180px] mx-auto grid grid-cols-1 md:grid-cols-[0.8fr_1.2fr]">
        <div
          id="hours"
          className="px-5.5 sm:px-8 lg:px-13 py-12 sm:py-16 lg:py-[100px] border-b-[3px] md:border-b-0 md:border-r-[3px] border-[#141414]"
        >
          <div className="font-bold text-xs tracking-[0.1em] uppercase text-[#ff4438] mb-6">
            Opening hours
          </div>
          <div className="flex flex-col">
            {hours.map((row) => (
              <div
                key={row.day}
                className="flex justify-between gap-4 py-[15px] border-b-2 border-[#141414]/[0.18] text-base"
              >
                <span className="font-bold uppercase tracking-[0.02em]">{row.day}</span>
                <span className="text-[#5a5a5a]">{row.time}</span>
              </div>
            ))}
          </div>
          <div className="mt-8 text-[15px] leading-[1.7] text-[#3a3a3a]">
            <div className="font-[family-name:var(--font-anton)] text-xl uppercase text-[#141414]">
              {location.heading}
            </div>
            <div className="mt-2">
              {location.lines.map((l, i) => (
                <span key={i}>
                  {l}
                  {i < location.lines.length - 1 && <br />}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div id="contact" className="px-5.5 sm:px-8 lg:px-16 py-12 sm:py-16 lg:py-[100px]">
          <div className="font-bold text-xs tracking-[0.1em] uppercase text-[#ff4438] mb-[18px]">
            {contact.eyebrow}
          </div>
          <h2 className="font-[family-name:var(--font-anton)] uppercase leading-[0.88] text-[clamp(32px,4.4vw,60px)] mb-2">
            {contact.heading}
          </h2>
          {sent ? (
            <div className="mt-6.5 p-6.5 bg-[#2b40e0] text-white font-[family-name:var(--font-anton)] text-[22px] uppercase border-[3px] border-[#141414]">
              {contact.thanks}
            </div>
          ) : (
            <form onSubmit={submit} className="mt-6.5 flex flex-col max-w-[540px] border-[3px] border-[#141414]">
              <div className="grid grid-cols-2">
                <input
                  required
                  placeholder="NAME"
                  className="px-4 py-4 bg-white border-0 border-r-[3px] border-b-[3px] border-[#141414] font-medium text-sm uppercase tracking-[0.04em] text-[#141414] outline-none"
                />
                <input
                  required
                  type="email"
                  placeholder="EMAIL"
                  className="px-4 py-4 bg-white border-0 border-b-[3px] border-[#141414] font-medium text-sm uppercase tracking-[0.04em] text-[#141414] outline-none"
                />
              </div>
              <textarea
                rows={4}
                placeholder="MESSAGE"
                className="px-4 py-4 bg-white border-0 border-b-[3px] border-[#141414] font-medium text-sm uppercase tracking-[0.04em] text-[#141414] outline-none resize-y"
              />
              <button
                type="submit"
                className="px-4 py-4 bg-[#ff4438] text-white font-[family-name:var(--font-anton)] text-base tracking-[0.04em] uppercase cursor-pointer transition-colors hover:bg-[#2b40e0]"
              >
                Send message
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
