"use client";

import { FLAGSHIP_BUDGET } from "@/data/ncmpData";
import { SECTION_IMAGES } from "@/data/ncmpMedia";
import WordReveal from "./WordReveal";

export default function NcmpFlagship({ onDiscussFlagship }) {
  const totalBudget = 50;

  return (
    <section id="flagship" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          {/* Left Image */}
          <div className="lg:col-span-5" data-aos="fade-up">
            <div className="sticky top-24 overflow-hidden rounded-[30px] border border-slate-200 bg-white shadow-lg">
              <div className="relative h-72 sm:h-96 bg-slate-100">
                <img
                  src={SECTION_IMAGES.flagship}
                  alt="Flagship Dirt Bike Track at Novas Valley, New Chandigarh"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <span className="absolute top-4 left-4 rounded-full bg-[#D4A24C] px-4 py-1.5 text-xs font-extrabold text-[#231705] shadow">
                  Ready to Build · Zone #1
                </span>
              </div>
              <div className="bg-black p-6 text-white">
                <p className="text-xs font-extrabold tracking-wider text-[#D4A24C] uppercase">
                  Partner Opportunity
                </p>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                  Co-invest in the track, supply the bike fleet as a brand
                  partner, or take naming rights for the race-night series.
                </p>
                <button
                  type="button"
                  onClick={onDiscussFlagship}
                  className="mt-5 w-full rounded-full bg-[#D4A24C] py-3 text-sm font-extrabold text-[#231705] shadow-md transition hover:bg-[#B88428] cursor-pointer"
                >
                  Discuss the Flagship Zone
                </button>
              </div>
            </div>
          </div>

          {/* Right Metrics & Budget */}
          <div className="lg:col-span-7" data-aos="fade-up" data-aos-delay="100">
            <span className="inline-block rounded-full bg-[#FAF0D4] px-3.5 py-1 text-xs font-extrabold tracking-widest text-[#231705] uppercase">
              Flagship Zone: The Dirt Bike Track
            </span>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-[#0F172A] sm:text-5xl">
              <WordReveal text="Ready to build" staggerMs={70} />
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              The first zone is fully planned and costed, showing how every zone
              on the site can be built.
            </p>

            {/* Key Metrics */}
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                { big: "₹50 lakh", sub: "Total budget, all-in" },
                { big: "2 acres", sub: "Track, kids' loop, pits" },
                { big: "₹7.5 lakh", sub: "Monthly revenue (base case)" },
                { big: "~28 mos", sub: "Payback (base case)" },
              ].map((m) => (
                <div
                  key={m.sub}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-4 shadow-xs"
                >
                  <p className="text-2xl font-extrabold text-[#9E6E1A]">
                    {m.big}
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-600">
                    {m.sub}
                  </p>
                </div>
              ))}
            </div>

            {/* Animated Stacked Budget Bar + Breakdown Table */}
            <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-extrabold text-[#0F172A]">
                  All-in Budget Breakdown
                </h3>
                <span className="text-sm font-extrabold text-[#9E6E1A]">
                  Total ₹50 lakh
                </span>
              </div>

              <div
                className="mt-4 flex h-4 w-full overflow-hidden rounded-full bg-slate-100"
                role="img"
                aria-label="Stacked budget allocation bar totalling 50 lakh rupees"
              >
                {FLAGSHIP_BUDGET.map((item) => (
                  <div
                    key={item.label}
                    style={{
                      width: `${(item.amount / totalBudget) * 100}%`,
                      backgroundColor: item.color,
                    }}
                    title={`${item.label}: ₹${item.amount} lakh`}
                  />
                ))}
              </div>

              <div className="mt-5 divide-y divide-slate-100 text-sm">
                {FLAGSHIP_BUDGET.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between py-2.5"
                  >
                    <span className="flex items-center gap-2.5 font-medium text-slate-700">
                      <span
                        className="h-3 w-3 shrink-0 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      {item.label}
                    </span>
                    <span className="font-bold text-[#0F172A]">
                      ₹{item.amount} lakh
                    </span>
                  </div>
                ))}
                <div className="flex items-center justify-between pt-3 font-extrabold text-[#0F172A]">
                  <span>Total</span>
                  <span className="text-[#9E6E1A]">₹50 lakh</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
