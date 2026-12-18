"use client";

import { useState, useMemo, useRef } from "react";
import { CATEGORIES, CATEGORY_COLORS, ZONES_DATA } from "@/data/ncmpData";
import { ZONE_IMAGES } from "@/data/ncmpMedia";
import WordReveal from "./WordReveal";

function ZoneCard({ zone }) {
  return (
    <article className="flex w-[300px] shrink-0 flex-col overflow-hidden rounded-[26px] border border-slate-200 bg-white shadow-sm sm:w-[340px]">
      <div className="relative h-48 w-full overflow-hidden bg-slate-100">
        <img
          src={ZONE_IMAGES[zone.id]}
          alt={`${zone.name} — ${zone.category} zone at Novas Valley, New Chandigarh`}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>

      <div className="p-5">
        <h3 className="text-lg font-black text-[#0F172A]">{zone.name}</h3>
        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
          {zone.shortDesc}
        </p>
      </div>
    </article>
  );
}

export default function NcmpZonesGrid({ onExpressInterest }) {
  const [selectedCat, setSelectedCat] = useState("All");
  const [query, setQuery] = useState("");
  const rowOneRef = useRef(null);
  const rowTwoRef = useRef(null);

  const handleCarouselStep = (dir) => {
    const delta = dir * 360;
    rowOneRef.current?.scrollBy({ left: delta, behavior: "smooth" });
    rowTwoRef.current?.scrollBy({ left: -delta, behavior: "smooth" });
  };

  const filteredZones = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ZONES_DATA.filter((z) => {
      const catMatch = selectedCat === "All" || z.category === selectedCat;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        z.name.toLowerCase().includes(q) ||
        z.shortDesc.toLowerCase().includes(q) ||
        z.idealPartner.toLowerCase().includes(q) ||
        z.category.toLowerCase().includes(q)
      );
    });
  }, [selectedCat, query]);

  const useCarousels = filteredZones.length >= 5;
  const mid = Math.ceil(filteredZones.length / 2);
  const rowOne = filteredZones.slice(0, mid);
  const rowTwo = filteredZones.slice(mid);

  return (
    <section id="zones" className="overflow-hidden bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl" data-aos="fade-up">
            <span className="inline-block rounded-full bg-[#FAF0D4] px-3.5 py-1 text-xs font-extrabold tracking-widest text-[#231705] uppercase">
              The 21 Zones
            </span>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-[#0F172A] sm:text-5xl">
              <WordReveal
                text="Explore every partner-ready attraction"
                staggerMs={60}
              />
            </h2>
            <p className="mt-2 text-xs font-medium text-slate-500">
              Images are indicative. Hover any carousel row to pause and inspect
              or filter by category below.
            </p>
          </div>

          <div className="w-full md:w-72">
            <div className="mb-1.5 flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>Filter &amp; Search</span>
              <span className="font-bold text-[#0F172A]">
                Showing {filteredZones.length} of {ZONES_DATA.length} zones
              </span>
            </div>
            <label htmlFor="zone-search" className="sr-only">
              Search zones
            </label>
            <input
              id="zone-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search zones, e.g. karting, glamping..."
              className="w-full rounded-full border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#B88428] focus:outline-none focus:ring-2 focus:ring-[#D4A24C]/50"
            />
          </div>
        </div>

        {/* Filter Chips */}
        <div
          className="mt-6 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter zones by category"
        >
          {CATEGORIES.map((cat) => {
            const isActive = selectedCat === cat;
            const color = CATEGORY_COLORS[cat];
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCat(cat)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition cursor-pointer ${
                  isActive
                    ? "bg-[#D4A24C] text-[#231705] shadow-sm"
                    : "border border-slate-200 bg-white text-[#0F172A] hover:border-[#B88428]"
                }`}
              >
                {color && (
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: color }}
                  />
                )}
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Dual Opposite-Direction Carousels (or Clean Grid when <= 4 results) */}
      {filteredZones.length === 0 ? (
        <div className="mx-auto mt-10 max-w-2xl px-4">
          <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center">
            <p className="text-base font-bold text-[#0F172A]">
              No zones match &ldquo;{query}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCat("All");
                setQuery("");
              }}
              className="mt-3 rounded-full bg-[#D4A24C] px-5 py-2 text-xs font-bold text-[#231705] cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        </div>
      ) : useCarousels ? (
        <div className="relative mt-10 space-y-6">
          {/* Previous / Next Carousel Controls */}
          <button
            type="button"
            onClick={() => handleCarouselStep(-1)}
            aria-label="Previous zones"
            className="absolute top-1/2 left-3 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-xl font-bold text-[#0F172A] shadow-lg backdrop-blur transition hover:scale-105 hover:bg-[#D4A24C] hover:text-[#231705] cursor-pointer sm:left-6"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={() => handleCarouselStep(1)}
            aria-label="Next zones"
            className="absolute top-1/2 right-3 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-xl font-bold text-[#0F172A] shadow-lg backdrop-blur transition hover:scale-105 hover:bg-[#D4A24C] hover:text-[#231705] cursor-pointer sm:right-6"
          >
            ›
          </button>

          {/* Soft Frosted White Edge Fades */}
          <div
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-slate-50 to-transparent sm:w-24"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-slate-50 to-transparent sm:w-24"
            aria-hidden="true"
          />

          {/* Row 1: Glides Left */}
          <div
            ref={rowOneRef}
            className="marquee-wrapper overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden py-1"
          >
            <div className="animate-marquee-left gap-5 pr-5">
              {[...rowOne, ...rowOne].map((zone, i) => (
                <ZoneCard
                  key={`r1-${zone.id}-${i}`}
                  zone={zone}
                  onExpressInterest={onExpressInterest}
                />
              ))}
            </div>
          </div>

          {/* Row 2: Glides Right (Opposite Direction) */}
          <div
            ref={rowTwoRef}
            className="marquee-wrapper overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden py-1"
          >
            <div className="animate-marquee-right gap-5 pr-5">
              {[...rowTwo, ...rowTwo].map((zone, i) => (
                <ZoneCard
                  key={`r2-${zone.id}-${i}`}
                  zone={zone}
                  onExpressInterest={onExpressInterest}
                />
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="mx-auto mt-10 flex max-w-7xl flex-wrap justify-center gap-6 px-4 sm:px-6 lg:px-8">
          {filteredZones.map((zone) => (
            <ZoneCard
              key={zone.id}
              zone={zone}
              onExpressInterest={onExpressInterest}
            />
          ))}
        </div>
      )}
    </section>
  );
}
