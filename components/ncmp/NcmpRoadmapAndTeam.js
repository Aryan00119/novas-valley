import {
  CONTACT_INFO,
  GETTING_STARTED_STEPS,
  ROADMAP_PHASES,
} from "@/data/ncmpData";
import WordReveal from "./WordReveal";

export default function NcmpRoadmapAndTeam() {
  return (
    <>
      {/* Phased Roadmap */}
      <section id="roadmap" className="bg-slate-50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl" data-aos="fade-up">
            <span className="inline-block rounded-full bg-[#FAF0D4] px-3.5 py-1 text-xs font-extrabold tracking-widest text-[#231705] uppercase">
              Phased Roll-Out
            </span>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-[#0F172A] sm:text-5xl">
              <WordReveal text="Phased roll-out: open fast, then grow" staggerMs={65} />
            </h2>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {ROADMAP_PHASES.map((p, idx) => (
              <div
                key={p.phase}
                data-aos="fade-up"
                data-aos-delay={idx * 90}
                className="relative rounded-[30px] border border-slate-200 bg-white p-7 shadow-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-[#0F172A] px-3.5 py-1 text-xs font-extrabold text-white">
                    {p.phase}
                  </span>
                  <span className="rounded-full bg-[#FAF0D4] px-3 py-1 text-xs font-extrabold text-[#231705]">
                    {p.timeline}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-black text-[#0F172A]">
                  {p.subtitle}
                </h3>

                <ul className="mt-4 space-y-2 text-sm text-slate-700">
                  {p.zones.map((z) => (
                    <li key={z} className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-[#B88428]" />
                      <span>{z}</span>
                    </li>
                  ))}
                </ul>

                {idx < ROADMAP_PHASES.length - 1 && (
                  <span
                    className="hidden lg:flex absolute top-1/2 -right-4 z-10 h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-[#D4A24C] text-sm font-black text-[#231705] shadow"
                    aria-hidden="true"
                  >
                    →
                  </span>
                )}
              </div>
            ))}
          </div>

          <p className="mt-6 rounded-2xl border border-slate-200 bg-white px-5 py-4 text-sm font-medium text-slate-700">
            Each zone uses movable structures, so its position can shift as
            the main park&apos;s later phases are built. Partners can join any
            phase; early partners get first choice of location and longer
            lock-ins.
          </p>
        </div>
      </section>

      {/* Meet the Promoter & 5-Step Process */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Upgraded Split Editorial Promoter Card */}
          <div
            className="overflow-hidden rounded-[32px] border border-slate-200 bg-slate-50 shadow-lg shadow-slate-900/5"
            data-aos="fade-up"
          >
            <div className="grid lg:grid-cols-12">
              {/* Left Portrait Panel */}
              <div className="relative min-h-[300px] bg-black lg:col-span-4">
                <img
                  src="/images/promoter-raghav.jpg"
                  alt="Raghav Ranjan Arora — Promoter, Novas Valley, New Chandigarh"
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-5 text-center">
                  <p className="text-xs font-extrabold tracking-widest text-[#D4A24C] uppercase">
                    Promoter
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-zinc-200">
                    Novas Valley, New Chandigarh
                  </p>
                </div>
              </div>

              {/* Right Editorial Bio & Highlights */}
              <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-8">
                <span className="inline-block w-fit rounded-full bg-[#FAF0D4] px-3.5 py-1 text-xs font-extrabold tracking-widest text-[#231705] uppercase">
                  Meet the Promoter
                </span>
                <h2 className="mt-3 text-3xl font-black tracking-tight text-[#0F172A] sm:text-4xl">
                  Raghav Ranjan Arora
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  Raghav Ranjan Arora leads the development of Novas Valley, New Chandigarh,
                  bringing together 50 acres of adventure sports,
                  hospitality, and family entertainment with partner-ready
                  infrastructure across 21 zones.
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-2.5">
                  {[
                    "50-Acre Master Plan",
                    "21 Partner-Ready Zones",
                    "Direct Promoter Terms",
                  ].map((pill) => (
                    <span
                      key={pill}
                      className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-bold text-[#0F172A]"
                    >
                      {pill}
                    </span>
                  ))}
                  <a
                    href={CONTACT_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-auto rounded-full bg-[#D4A24C] px-5 py-2 text-xs font-extrabold text-[#231705] transition hover:bg-[#B88428]"
                  >
                    Connect Directly →
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* How to Get Started — Connected 5-Step Timeline */}
          <div className="mt-20">
            <div className="text-center" data-aos="fade-up">
              <span className="inline-block rounded-full bg-[#FAF0D4] px-3.5 py-1 text-xs font-extrabold tracking-widest text-[#231705] uppercase">
                Let&apos;s Build It Together
              </span>
              <h2 className="mt-3 text-3xl font-black tracking-tight text-[#0F172A] sm:text-5xl">
                <WordReveal text="Next steps" staggerMs={60} />
              </h2>
            </div>

            <div className="relative mt-12">
              {/* Connecting Desktop Timeline Bar */}
              <div
                className="pointer-events-none hidden lg:block absolute top-11 right-12 left-12 h-0.5 bg-gradient-to-r from-[#B88428] via-slate-200 to-[#B88428]"
                aria-hidden="true"
              />

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
                {GETTING_STARTED_STEPS.map((item, idx) => {
                  const isEdge = idx === 0 || idx === GETTING_STARTED_STEPS.length - 1;
                  return (
                    <div
                      key={item.step}
                      data-aos="fade-up"
                      data-aos-delay={idx * 70}
                      className="relative flex flex-col justify-between rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span
                            className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-full text-sm font-black shadow-sm ${
                              isEdge
                                ? "bg-[#D4A24C] text-[#231705]"
                                : "bg-[#0F172A] text-white"
                            }`}
                          >
                            {item.step}
                          </span>
                          <span className="text-3xl font-black text-slate-100 select-none">
                            0{item.step}
                          </span>
                        </div>
                        <h3 className="mt-5 text-base font-extrabold text-[#0F172A]">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-slate-600">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
