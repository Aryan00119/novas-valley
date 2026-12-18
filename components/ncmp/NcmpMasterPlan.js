"use client";

import { useEffect, useState } from "react";
import { CATEGORY_COLORS, ZONES_DATA } from "@/data/ncmpData";
import { getZoneGallery } from "@/data/ncmpMedia";
import WordReveal from "./WordReveal";

/**
 * Exact 520m x 390m (viewBox 0 0 1040 780) layout coordinates for zones 1–19.
 */
const MAP_SHAPES = [
  // Left column: 1 (top), 3 (middle), 5 (bottom)
  { id: 1, x: 24, y: 24, w: 185, h: 175, short: "Dirt Bike Track" },
  { id: 3, x: 24, y: 213, w: 185, h: 175, short: "E-Go-Karting" },
  { id: 5, x: 24, y: 402, w: 185, h: 156, short: "Paintball & Laser" },

  // Centre-left: 2 (top), 4 (middle), 6+7+8 (bottom)
  { id: 2, x: 223, y: 24, w: 235, h: 175, short: "ATV / Quad Trail" },
  { id: 4, x: 223, y: 213, w: 235, h: 175, short: "4x4 Off-Road" },
  { id: 6, x: 223, y: 402, w: 86, h: 156, short: "Sports Turfs" },
  { id: 7, x: 317, y: 402, w: 62, h: 156, short: "Archery" },
  { id: 8, x: 387, y: 402, w: 71, h: 156, short: "Kids' Play" },

  // Vertical internal road at x = 468..494

  // Right side: 9 (top-left), 10 (top-right), 11, 12, 13 (narrow strip), 14, 15
  { id: 9, x: 504, y: 24, w: 256, h: 165, short: "Farm & Flowers" },
  { id: 10, x: 774, y: 24, w: 242, h: 165, short: "Camping & Glamping" },
  { id: 11, x: 504, y: 203, w: 170, h: 165, short: "Boating Pond" },
  { id: 12, x: 688, y: 203, w: 246, h: 165, short: "Horse Riding" },
  { id: 13, x: 946, y: 203, w: 70, h: 355, short: "Petting Zoo" },
  { id: 14, x: 504, y: 382, w: 210, h: 176, short: "Ropes & Zipline" },
  { id: 15, x: 728, y: 382, w: 206, h: 176, short: "Pump Track" },

  // Horizontal internal road at y = 568..594

  // Bottom row: 19 Parking/flea market, 16 Event lawn, 17 Food park, 18 Drive-in
  { id: 19, x: 24, y: 604, w: 240, h: 132, short: "Parking & Flea Market" },
  { id: 16, x: 278, y: 604, w: 280, h: 132, short: "Event & Wedding Lawn" },
  { id: 17, x: 572, y: 604, w: 210, h: 132, short: "Food Truck Park" },
  { id: 18, x: 796, y: 604, w: 220, h: 132, short: "Drive-In Cinema" },
];

export default function NcmpMasterPlan({ onExpressInterest }) {
  const [selectedZoneId, setSelectedZoneId] = useState(null);
  const [hoveredZoneId, setHoveredZoneId] = useState(null);
  const [mobileListMode, setMobileListMode] = useState(false);
  const [showAllGallery, setShowAllGallery] = useState(false);
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);

  const selectedZone =
    ZONES_DATA.find((z) => z.id === selectedZoneId) || null;
  const hoveredZone = ZONES_DATA.find((z) => z.id === hoveredZoneId) || null;
  const galleryImages = selectedZone
    ? getZoneGallery(selectedZone.id, selectedZone.category)
    : [];

  useEffect(() => {
    setShowAllGallery(false);
    setActivePhotoIdx(0);
    if (!selectedZoneId) return;
    const onKey = (e) => {
      if (e.key === "Escape") setSelectedZoneId(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedZoneId]);

  return (
    <section id="master-plan" className="bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl" data-aos="fade-up">
            <span className="inline-block rounded-full bg-[#FAF0D4] px-3.5 py-1 text-xs font-extrabold tracking-widest text-[#231705] uppercase">
              Interactive Master Plan
            </span>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-[#0F172A] sm:text-5xl">
              <WordReveal text="50-acre site layout (approx. 520 m × 390 m)" staggerMs={50} />
            </h2>
            <p className="mt-3 text-sm text-slate-600 sm:text-base">
              Hover or click any zone to inspect acreage, investment range, and
              revenue streams.
            </p>
          </div>

          <div className="flex items-center gap-2" data-aos="fade-up" data-aos-delay="100">
            <button
              type="button"
              onClick={() =>
                setSelectedZoneId((prev) =>
                  prev ? (prev % ZONES_DATA.length) + 1 : 1
                )
              }
              className="rounded-full bg-[#D4A24C] px-4 py-2 text-xs font-extrabold text-[#231705] shadow-sm transition hover:bg-[#B88428] cursor-pointer"
            >
              Tour Zones →
            </button>
            <button
              type="button"
              onClick={() => setMobileListMode((prev) => !prev)}
              className="rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-[#0F172A] md:hidden"
            >
              {mobileListMode ? "Show SVG Map" : "Show Zone List Fallback"}
            </button>
          </div>
        </div>

        {/* Colour Legend + Programmes Badges (Zones 20 & 21) */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4">
          <div className="flex flex-wrap items-center gap-3">
            {Object.entries(CATEGORY_COLORS).map(([cat, color]) => (
              <span
                key={cat}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F172A]"
              >
                <span
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: color }}
                />
                {cat}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {[20, 21].map((id) => {
              const z = ZONES_DATA.find((item) => item.id === id);
              if (!z) return null;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setSelectedZoneId(id)}
                  className={`rounded-full px-3 py-1 text-xs font-bold text-white transition cursor-pointer ${
                    selectedZoneId === id
                      ? "ring-2 ring-[#F28C28] ring-offset-1"
                      : "opacity-90 hover:opacity-100"
                  }`}
                  style={{ backgroundColor: CATEGORY_COLORS.Programmes }}
                >
                  #{z.id} {z.name} (All zones)
                </button>
              );
            })}
          </div>
        </div>

        {/* Full-Width Interactive Map (Zero Horizontal Scroll) */}
        <div className="mt-6">
          {mobileListMode ? (
            <div className="grid gap-2 sm:grid-cols-2 md:hidden">
              {ZONES_DATA.map((z) => (
                <button
                  key={z.id}
                  type="button"
                  onClick={() => setSelectedZoneId(z.id)}
                  className={`flex items-center justify-between rounded-2xl border p-3 text-left text-xs font-semibold ${
                    selectedZoneId === z.id
                      ? "border-[#0F172A] bg-[#FAF0D4] text-[#0F172A]"
                      : "border-slate-200 bg-white text-slate-700"
                  }`}
                >
                  <span>
                    #{z.id} {z.name}
                  </span>
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: CATEGORY_COLORS[z.category] }}
                  />
                </button>
              ))}
            </div>
          ) : (
            <div
              className="relative rounded-[32px] border border-slate-200 bg-white p-3 shadow-sm sm:p-5"
              data-aos="fade-up"
            >
              {/* Hover Tooltip */}
              {hoveredZone && (
                <div className="pointer-events-none absolute top-6 left-6 z-20 hidden rounded-2xl bg-black px-4 py-2 text-xs text-white shadow-lg sm:block">
                  <span className="font-bold text-[#D4A24C]">
                    #{hoveredZone.id} {hoveredZone.name}
                  </span>{" "}
                  · {hoveredZone.land} · {hoveredZone.investment} ·{" "}
                  <span className="underline">Click for details</span>
                </div>
              )}

              <svg
                viewBox="0 0 1040 780"
                className="w-full h-auto select-none"
                role="img"
                aria-label="Interactive 21-zone master plan map of Novas Valley, New Chandigarh"
              >
                {/* Site Background */}
                <rect
                  x="0"
                  y="0"
                  width="1040"
                  height="780"
                  rx="24"
                  fill="#F1F5F9"
                />

                {/* Internal Roads */}
                <rect x="468" y="20" width="26" height="548" fill="#CBD5E1" rx="6" />
                <rect x="20" y="568" width="996" height="26" fill="#CBD5E1" rx="6" />
                <text
                  x="481"
                  y="300"
                  textAnchor="middle"
                  fill="#475569"
                  fontSize="11"
                  fontWeight="700"
                  transform="rotate(-90 481 300)"
                >
                  INTERNAL SPINE ROAD
                </text>
                <text
                  x="518"
                  y="585"
                  textAnchor="middle"
                  fill="#475569"
                  fontSize="11"
                  fontWeight="700"
                >
                  EAST–WEST PROMENADE ROAD
                </text>

                {/* Main Road & Gate at Bottom */}
                <rect x="0" y="746" width="1040" height="34" fill="#0F172A" />
                <text
                  x="620"
                  y="767"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="12"
                  fontWeight="700"
                >
                  MAIN ACCESS ROAD · NEW CHANDIGARH
                </text>
                <rect
                  x="86"
                  y="732"
                  width="138"
                  height="28"
                  rx="8"
                  fill="#D4A24C"
                />
                <text
                  x="155"
                  y="750"
                  textAnchor="middle"
                  fill="#231705"
                  fontSize="11"
                  fontWeight="800"
                >
                  MAIN GATE &amp; TICKETING
                </text>

                {/* 19 Map Zones */}
                {MAP_SHAPES.map((shape) => {
                  const zone = ZONES_DATA.find((z) => z.id === shape.id);
                  if (!zone) return null;
                  const color = CATEGORY_COLORS[zone.category] || "#3B4A66";
                  const isSelected = selectedZoneId === shape.id;
                  const isHovered = hoveredZoneId === shape.id;

                  return (
                    <g
                      key={shape.id}
                      tabIndex={0}
                      role="button"
                      aria-label={`Zone ${zone.id}: ${zone.name}`}
                      onClick={() => setSelectedZoneId(shape.id)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSelectedZoneId(shape.id);
                        }
                      }}
                      onMouseEnter={() => setHoveredZoneId(shape.id)}
                      onMouseLeave={() => setHoveredZoneId(null)}
                      className="cursor-pointer focus:outline-none"
                    >
                      <rect
                        x={shape.x}
                        y={shape.y}
                        width={shape.w}
                        height={shape.h}
                        rx="14"
                        fill={color}
                        fillOpacity={isSelected ? 0.96 : isHovered ? 0.92 : 0.8}
                        stroke={isSelected ? "#0F172A" : "#FFFFFF"}
                        strokeWidth={isSelected ? 4 : 2}
                      />
                      <circle
                        cx={shape.x + 20}
                        cy={shape.y + 22}
                        r="13"
                        fill="#FFFFFF"
                      />
                      <text
                        x={shape.x + 20}
                        y={shape.y + 26}
                        textAnchor="middle"
                        fill="#0F172A"
                        fontSize="12"
                        fontWeight="800"
                      >
                        {zone.id}
                      </text>
                      <text
                        x={shape.x + shape.w / 2}
                        y={shape.y + shape.h / 2 + 8}
                        textAnchor="middle"
                        fill="#FFFFFF"
                        fontSize={shape.w < 90 ? "10" : "14"}
                        fontWeight="700"
                      >
                        {shape.short}
                      </text>
                      <text
                        x={shape.x + shape.w / 2}
                        y={shape.y + shape.h / 2 + 26}
                        textAnchor="middle"
                        fill="#FFFFFF"
                        fillOpacity="0.88"
                        fontSize="10"
                        fontWeight="600"
                      >
                        {zone.land}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          )}

          <p className="mt-3 text-xs font-medium text-slate-600">
            Shared core run by the promoter: main gate and ticketing, parking,
            roads, power, water, security, central food court and marketing.
          </p>
        </div>
      </div>

      {/* Pop-Up Modal on Zone Click (4-Image Bento Grid + View All Images + Details) */}
      {selectedZone && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm"
          onClick={() => setSelectedZoneId(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Zone ${selectedZone.id}: ${selectedZone.name}`}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[32px] border border-white bg-white text-[#0F172A] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar inside Modal */}
            <div className="flex items-center justify-between px-6 pt-5 pb-3">
              <div className="flex items-center gap-2.5">
                <span
                  className="rounded-full px-3.5 py-1 text-xs font-extrabold text-white shadow-xs"
                  style={{
                    backgroundColor: CATEGORY_COLORS[selectedZone.category],
                  }}
                >
                  Zone #{selectedZone.id} · {selectedZone.category}
                </span>
                {showAllGallery && (
                  <button
                    type="button"
                    onClick={() => setShowAllGallery(false)}
                    className="rounded-full bg-[#FAF0D4] px-3 py-1 text-xs font-bold text-[#231705] hover:bg-[#D4A24C] cursor-pointer"
                  >
                    ← Back to Details
                  </button>
                )}
              </div>
              <button
                type="button"
                onClick={() => setSelectedZoneId(null)}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-sm font-bold text-[#0F172A] transition hover:bg-slate-200 cursor-pointer"
                aria-label="Close popup"
              >
                ✕
              </button>
            </div>

            {showAllGallery ? (
              /* Expanded Full Photo Gallery View */
              <div className="px-6 pb-6">
                <div className="overflow-hidden rounded-2xl bg-slate-100">
                  <img
                    src={galleryImages[activePhotoIdx] || galleryImages[0]}
                    alt={`${selectedZone.name} gallery view ${activePhotoIdx + 1}`}
                    className="h-64 w-full object-cover sm:h-80"
                  />
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2.5 sm:grid-cols-6">
                  {galleryImages.map((imgUrl, idx) => (
                    <button
                      key={imgUrl}
                      type="button"
                      onClick={() => setActivePhotoIdx(idx)}
                      className={`overflow-hidden rounded-xl border-2 transition cursor-pointer ${
                        activePhotoIdx === idx
                          ? "border-[#F28C28] ring-2 ring-[#F28C28]/40"
                          : "border-transparent opacity-80 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={imgUrl}
                        alt={`${selectedZone.name} thumbnail ${idx + 1}`}
                        className="h-16 w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <>
                {/* 4-Image Bento Grid (4th Image has "View all images" Overlay Button) */}
                <div className="grid grid-cols-4 grid-rows-2 gap-2 px-6">
                  {/* Image 1 (Large Left Feature) */}
                  <button
                    type="button"
                    onClick={() => {
                      setActivePhotoIdx(0);
                      setShowAllGallery(true);
                    }}
                    className="col-span-2 row-span-2 overflow-hidden rounded-2xl bg-slate-100 cursor-pointer"
                  >
                    <img
                      src={galleryImages[0]}
                      alt={`${selectedZone.name} primary view`}
                      className="h-52 w-full object-cover sm:h-60"
                    />
                  </button>

                  {/* Image 2 (Top Right) */}
                  <button
                    type="button"
                    onClick={() => {
                      setActivePhotoIdx(1);
                      setShowAllGallery(true);
                    }}
                    className="col-span-2 row-span-1 overflow-hidden rounded-2xl bg-slate-100 cursor-pointer"
                  >
                    <img
                      src={galleryImages[1]}
                      alt={`${selectedZone.name} view 2`}
                      className="h-25 w-full object-cover sm:h-29"
                    />
                  </button>

                  {/* Image 3 (Bottom Middle) */}
                  <button
                    type="button"
                    onClick={() => {
                      setActivePhotoIdx(2);
                      setShowAllGallery(true);
                    }}
                    className="col-span-1 row-span-1 overflow-hidden rounded-2xl bg-slate-100 cursor-pointer"
                  >
                    <img
                      src={galleryImages[2]}
                      alt={`${selectedZone.name} view 3`}
                      className="h-25 w-full object-cover sm:h-29"
                    />
                  </button>

                  {/* Image 4 (Bottom Right with "View all images" Button) */}
                  <button
                    type="button"
                    onClick={() => {
                      setActivePhotoIdx(0);
                      setShowAllGallery(true);
                    }}
                    className="relative col-span-1 row-span-1 overflow-hidden rounded-2xl bg-slate-900 cursor-pointer group"
                  >
                    <img
                      src={galleryImages[3]}
                      alt={`${selectedZone.name} view 4`}
                      className="h-25 w-full object-cover opacity-80 sm:h-29"
                    />
                    <span className="absolute inset-0 flex flex-col items-center justify-center bg-[#0F172A]/55 p-1 text-center text-white backdrop-blur-[1px] transition group-hover:bg-[#0F172A]/70">
                      <span className="rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-extrabold text-[#0F172A] shadow-sm">
                        View all images
                      </span>
                      <span className="mt-1 text-[10px] font-bold text-white/90">
                        +{galleryImages.length} photos
                      </span>
                    </span>
                  </button>
                </div>

                {/* Zone Details Below Grid */}
                <div className="p-6 pt-5">
                  <h3 className="text-2xl font-black text-[#0F172A]">
                    {selectedZone.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {selectedZone.shortDesc}
                  </p>

                  <dl className="mt-4 grid grid-cols-2 gap-3 rounded-2xl bg-slate-50 p-4 text-xs">
                    <div>
                      <dt className="font-semibold text-slate-500">Land</dt>
                      <dd className="mt-0.5 font-extrabold text-[#0F172A]">
                        {selectedZone.land}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-slate-500">
                        Partner investment
                      </dt>
                      <dd className="mt-0.5 font-extrabold text-[#9E6E1A]">
                        {selectedZone.investment}
                      </dd>
                    </div>
                    <div className="col-span-2">
                      <dt className="font-semibold text-slate-500">
                        Ideal partner
                      </dt>
                      <dd className="mt-0.5 font-semibold text-slate-800">
                        {selectedZone.idealPartner}
                      </dd>
                    </div>
                    <div className="col-span-2">
                      <dt className="font-semibold text-slate-500">
                        Earns from
                      </dt>
                      <dd className="mt-0.5 font-medium text-slate-700">
                        {selectedZone.earnsFrom}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-5 flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        const id = selectedZone.id;
                        setSelectedZoneId(null);
                        onExpressInterest(id);
                      }}
                      className="flex-1 rounded-full bg-[#D4A24C] py-3 text-sm font-extrabold text-[#231705] shadow-md transition hover:bg-[#B88428] cursor-pointer"
                    >
                      Express Interest in Zone #{selectedZone.id}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedZoneId(
                          (prev) => (prev % ZONES_DATA.length) + 1
                        )
                      }
                      className="rounded-full border border-slate-200 bg-slate-100 px-4 py-3 text-xs font-extrabold text-[#0F172A] transition hover:bg-[#FAF0D4] cursor-pointer"
                    >
                      Next →
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
