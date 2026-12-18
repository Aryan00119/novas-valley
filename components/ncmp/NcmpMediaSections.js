"use client";

import { SECTION_IMAGES } from "@/data/ncmpMedia";
import WordReveal from "./WordReveal";

export default function NcmpMediaSections() {
  return (
    <section className="relative overflow-hidden bg-[#000000] py-20 text-white sm:py-28">
      <div className="absolute inset-0">
        <img
          src={SECTION_IMAGES.afterDark}
          alt="Evening concert and floodlit event atmosphere at Novas Valley, New Chandigarh"
          loading="lazy"
          className="h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#000000] via-[#050507]/85 to-[#050507]/55" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl" data-aos="fade-up">
          <span className="inline-block rounded-full bg-[#F28C28]/20 px-4 py-1 text-xs font-extrabold tracking-widest text-[#F28C28] uppercase ring-1 ring-[#F28C28]/40">
            After Dark · Night Economy
          </span>
          <h2 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-5xl">
            <WordReveal text="After dark, the site keeps earning." staggerMs={60} />
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-200 sm:text-lg">
            Floodlit race nights, drive-in movies, concerts on the event lawn
            and the food park turn the destination into an evening outing,
            beating the summer heat and doubling the hours each zone can sell.
          </p>
        </div>
      </div>
    </section>
  );
}
