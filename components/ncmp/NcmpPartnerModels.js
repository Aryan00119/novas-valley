"use client";

import { PARTNER_MODELS, PROVIDED_TO_PARTNERS } from "@/data/ncmpData";
import WordReveal from "./WordReveal";

export default function NcmpPartnerModels({ onSelectPartnerType }) {
  return (
    <section id="partner-models" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl" data-aos="fade-up">
          <span className="inline-block rounded-full bg-[#FAF0D4] px-3.5 py-1 text-xs font-extrabold tracking-widest text-[#231705] uppercase">
            Partner Models
          </span>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-[#0F172A] sm:text-5xl">
            <WordReveal text="Three ways to partner" staggerMs={65} />
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Flexible structures designed for attraction operators, co-investors
            and consumer brands.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {PARTNER_MODELS.map((model, idx) => (
            <article
              key={model.id}
              data-aos="fade-up"
              data-aos-delay={idx * 90}
              className="flex flex-col justify-between rounded-[30px] border border-slate-200 bg-slate-50/70 p-7 text-[#0F172A] shadow-xs"
            >
              <div>
                <span className="inline-block rounded-full bg-[#FAF0D4] px-3.5 py-1 text-xs font-extrabold text-[#231705]">
                  {model.badge}
                </span>
                <h3 className="mt-4 text-2xl font-black text-[#0F172A]">
                  {model.title}
                </h3>
                <p className="mt-1.5 text-sm font-bold text-[#9E6E1A]">
                  {model.tagline}
                </p>

                <ul className="mt-5 space-y-3 text-sm leading-relaxed text-slate-700">
                  {model.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#B88428]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-3.5 text-xs text-slate-700">
                  <strong className="font-extrabold text-[#0F172A]">
                    Best for:
                  </strong>{" "}
                  {model.bestFor}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSelectPartnerType(model.id)}
                className="mt-6 w-full rounded-full bg-[#D4A24C] py-3 text-sm font-extrabold text-[#231705] transition hover:bg-[#B88428] cursor-pointer"
              >
                {model.cta}
              </button>
            </article>
          ))}
        </div>

        {/* Shared Core Banner */}
        <div
          className="mt-10 rounded-[32px] bg-[#FAF0D4] p-7 text-[#231705] sm:p-9"
          data-aos="fade-up"
        >
          <h3 className="text-xl font-black sm:text-2xl">
            What we provide to every partner
          </h3>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {PROVIDED_TO_PARTNERS.map((item) => (
              <div
                key={item}
                className="flex items-start gap-2.5 rounded-2xl bg-white/85 px-4 py-3 text-sm font-bold text-[#0F172A]"
              >
                <span className="font-black text-[#B88428]">✓</span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
