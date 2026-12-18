"use client";

import { useEffect, useRef, useState } from "react";
import { buildWhatsappUrl, STATS_STRIP } from "@/data/ncmpData";
import { SECTION_IMAGES, ZONE_IMAGES } from "@/data/ncmpMedia";
import WordReveal from "./WordReveal";

function CountUpNumber({ target }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setVal(target);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started.current) {
          started.current = true;
          const duration = 1100;
          const start = performance.now();
          const tick = (now) => {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setVal(Math.round(eased * target));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{val}</span>;
}

export default function NcmpHero() {
  const [quickModel, setQuickModel] = useState("Operator");

  return (
    <div id="top" className="bg-white p-4 sm:p-6">
      {/* Full-Width Rounded Black Hero Container on White Canvas */}
      <section className="w-full">
        <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#000000] via-[#0E0E14] to-[#14141C] p-6 text-white shadow-2xl shadow-slate-900/15 sm:p-10 lg:px-16 lg:py-12">
          {/* Subtle Ambient Warm Gold & Sky Glow */}
          <div
            className="pointer-events-none absolute -top-28 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-[#F28C28]/18 blur-3xl"
            aria-hidden="true"
          />

          {/* Centered Brand Logo at Top */}
          <div
            className="relative z-10 flex justify-center -mt-4 -mb-2"
            data-aos="fade-up"
          >
            <img
              src="/images/novas-logo.png"
              alt="Novas Valley Logo"
              className="h-36 w-auto object-contain sm:h-44 md:h-48 -my-6"
            />
          </div>

          {/* Giant Editorial Display Headline + Tilted Overlapping Photo Cards */}
          <div className="relative z-10 mt-4 mb-10 flex flex-col items-center text-center sm:mt-5 sm:mb-12">
            <h1 className="text-4xl font-black tracking-tight text-white uppercase leading-[0.94] sm:text-6xl lg:text-[74px]">
              <span className="block text-[#FDBA74]">
                <WordReveal text="NOVAS VALLEY" staggerMs={85} />
              </span>
              <span className="mt-1 block text-white">
                <WordReveal text="NEW CHANDIGARH" baseDelayMs={200} staggerMs={90} />
              </span>
            </h1>

            {/* Floating Tilted Showcase Cards */}
            <div
              className="relative mt-6 flex items-center justify-center sm:mt-7"
              data-aos="fade-up"
              data-aos-delay="120"
            >
              <div className="hidden sm:block h-36 w-52 -rotate-6 overflow-hidden rounded-3xl border-4 border-white/85 bg-white/10 shadow-xl -mr-8">
                <img
                  src="/images/hero-cottage.jpg"
                  alt="Luxury resort cottage at Novas Valley, New Chandigarh"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="z-10 h-44 w-64 rotate-1 overflow-hidden rounded-3xl border-4 border-[#F28C28] bg-white/10 shadow-2xl sm:h-48 sm:w-72">
                <img
                  src="/images/hero-motocross.jpg"
                  alt="Motocross rider on dirt track at Novas Valley, New Chandigarh"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="hidden sm:block h-36 w-52 rotate-6 overflow-hidden rounded-3xl border-4 border-white/85 bg-white/10 shadow-xl -ml-8">
                <img
                  src="/images/hero-cricket.jpg"
                  alt="Floodlit cricket stadium at Novas Valley, New Chandigarh"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
              <WordReveal
                text="A 50-acre adventure, sports and leisure destination with 21 partner-ready zones, from motocross and go-karting to glamping, events and a working farm."
                baseDelayMs={260}
                staggerMs={28}
              />
            </p>
          </div>

          {/* Bottom 2-Card Bento Row Inside Hero (Dark Obsidian + Warm Gold-Amber) */}
          <div className="relative z-10 grid gap-4 lg:grid-cols-12">
            {/* Left Dark Obsidian Card: Key Metrics + Flagship Preview */}
            <div
              className="flex flex-col justify-between gap-4 rounded-[26px] border border-white/10 bg-[#16161D] p-5 text-white sm:flex-row sm:items-center lg:col-span-5"
              data-aos="fade-up"
              data-aos-delay="180"
            >
              <div className="h-28 w-full shrink-0 overflow-hidden rounded-2xl sm:h-32 sm:w-36">
                <img
                  src={SECTION_IMAGES.flagship}
                  alt="Dirt bike flagship track preview"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 items-center justify-between gap-3">
                <div className="space-y-2">
                  <div>
                    <p className="text-2xl font-black tracking-tight text-white">
                      50 Acres
                    </p>
                    <p className="text-xs font-semibold text-zinc-400">
                      Master-Planned
                    </p>
                  </div>
                  <div>
                    <p className="text-2xl font-black tracking-tight text-[#FDBA74]">
                      21 Zones
                    </p>
                    <p className="text-xs font-semibold text-zinc-400">
                      Partner-Ready
                    </p>
                  </div>
                </div>
                <a
                  href="#zones"
                  aria-label="Explore the 21 Zones"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#D4A24C] text-lg font-bold text-[#231705] transition hover:bg-[#B88428]"
                >
                  →
                </a>
              </div>
            </div>

            {/* Right Light-Green Card: Become a Partner + Quick Explorer */}
            <div
              className="flex flex-col justify-between rounded-[26px] bg-gradient-to-br from-[#F1D58A] to-[#D4A24C] p-5 text-[#231705] sm:p-6 lg:col-span-7"
              data-aos="fade-up"
              data-aos-delay="260"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-xl font-extrabold tracking-tight sm:text-2xl">
                    Find Your Partnership Zone
                  </h2>
                  <p className="mt-1 max-w-lg text-xs font-medium text-[#231705]/85 sm:text-sm">
                    Operate a zone, co-invest in the destination, or sponsor an
                    arena. Images are indicative.
                  </p>
                </div>
                <a
                  href="#master-plan"
                  aria-label="Open Master Plan"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-black text-white transition hover:bg-white hover:text-black"
                >
                  ↗
                </a>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2.5 rounded-2xl bg-black/10 p-2.5 backdrop-blur-sm">
                <select
                  aria-label="Select partnership role"
                  value={quickModel}
                  onChange={(e) => setQuickModel(e.target.value)}
                  className="flex-1 rounded-xl bg-white px-3.5 py-2 text-xs font-bold text-black focus:outline-none sm:text-sm"
                >
                  <option value="Operator">I am an Operator Partner</option>
                  <option value="Co-investor">I am a Co-Investor</option>
                  <option value="Brand/Sponsor">I am a Brand / Sponsor</option>
                </select>
                <a
                  href={buildWhatsappUrl(
                    `Hi Raghav, I'm interested in becoming a ${quickModel} partner at Novas Valley, New Chandigarh.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl bg-white px-5 py-2 text-xs font-extrabold text-black shadow-sm transition hover:bg-black hover:text-white sm:text-sm"
                >
                  Become a Partner
                </a>
                <a
                  href="#zones"
                  className="rounded-xl bg-black px-4 py-2 text-xs font-extrabold text-white transition hover:bg-zinc-800 sm:text-sm"
                >
                  Explore 21 Zones
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* White Stats Strip */}
      <section
        aria-label="Key destination statistics"
        className="mt-4 w-full sm:mt-6"
      >
        <div
          className="grid grid-cols-2 gap-4 rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm lg:grid-cols-4 sm:p-6"
          data-aos="fade-up"
        >
          {STATS_STRIP.map((stat, idx) => {
            const icons = ["🏞️", "🎡", "🤝", "🚀"];
            return (
              <div
                key={stat.label}
                className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-slate-50 p-4"
              >
                <span className="text-2xl" aria-hidden="true">
                  {icons[idx % icons.length]}
                </span>
                <div>
                  <div className="text-2xl font-black tracking-tight text-[#0F172A] sm:text-3xl">
                    <CountUpNumber target={stat.value} />
                    {stat.suffix}
                  </div>
                  <p className="mt-1 text-xs font-medium leading-snug text-slate-600">
                    {stat.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
