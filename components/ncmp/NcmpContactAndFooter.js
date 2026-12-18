"use client";

import { CONTACT_INFO, SITE_META } from "@/data/ncmpData";
import { NcmpLogo } from "./NcmpNavbar";
import WordReveal from "./WordReveal";

export default function NcmpContactAndFooter() {
  return (
    <>
      <section id="contact" className="bg-slate-50 py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6" data-aos="fade-up">
              <span className="inline-block rounded-full bg-[#FAF0D4] px-3.5 py-1 text-xs font-extrabold tracking-widest text-[#231705] uppercase">
                Contact &amp; Partnerships
              </span>
              <h2 className="mt-3 text-3xl font-black tracking-tight text-[#0F172A] sm:text-5xl">
                <WordReveal text="Start a partnership conversation" staggerMs={60} />
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                Connect directly on WhatsApp to discuss your preferred
                partnership model and zones, receive unit economics, and
                schedule a walkthrough of the 50-acre site.
              </p>
              <a
                href={CONTACT_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#D4A24C] px-7 py-3.5 text-sm font-extrabold text-[#231705] shadow-md transition hover:bg-[#B88428]"
              >
                Partner With Us on WhatsApp →
              </a>
            </div>

            {/* Direct Contact Card */}
            <aside className="lg:col-span-6" data-aos="fade-up" data-aos-delay="120">
              <div className="rounded-[30px] bg-black p-7 text-white shadow-xl sm:p-8">
                <p className="text-xs font-extrabold tracking-widest text-[#D4A24C] uppercase">
                  Direct Contact
                </p>
                <h3 className="mt-2 text-2xl font-extrabold">
                  {CONTACT_INFO.name}
                </h3>
                <p className="text-sm font-medium text-zinc-400">
                  {CONTACT_INFO.role}
                </p>

                <div className="mt-6 space-y-3 text-sm">
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 font-semibold text-white transition hover:bg-white/10"
                  >
                    <span className="text-[#D4A24C]">📞</span>
                    <span>{CONTACT_INFO.phoneDisplay}</span>
                  </a>

                  <a
                    href={CONTACT_INFO.emailHref}
                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 font-semibold text-white transition hover:bg-white/10"
                  >
                    <span className="text-[#D4A24C]">✉️</span>
                    <span>{CONTACT_INFO.email}</span>
                  </a>

                  <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-zinc-300">
                    <span className="text-[#D4A24C]">📍</span>
                    <span>{CONTACT_INFO.location}</span>
                  </div>
                </div>

                <a
                  href={CONTACT_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#D4A24C] py-3 text-sm font-extrabold text-[#231705] shadow-md transition hover:bg-[#B88428]"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Pure Black Footer */}
      <footer className="border-t border-white/10 bg-black pt-14 pb-24 text-zinc-400 sm:pb-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 border-b border-white/10 pb-10 md:grid-cols-3">
            <div>
              <NcmpLogo light />
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {SITE_META.name} ({SITE_META.shortName}) — A 50-acre adventure,
                sports and leisure destination in {SITE_META.locationTag}.
              </p>
            </div>

            <div>
              <h4 className="text-xs font-extrabold tracking-widest text-[#F28C28] uppercase">
                Quick Links
              </h4>
              <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
                {[
                  ["#opportunity", "Opportunity"],
                  ["#master-plan", "Master Plan"],
                  ["#partner-models", "Partner Models"],
                  ["#zones", "21 Zones"],
                  ["#flagship", "Flagship Zone"],
                  ["#roadmap", "Roadmap"],
                  ["#contact", "Contact"],
                ].map(([href, label]) => (
                  <li key={href}>
                    <a
                      href={href}
                      className="transition hover:text-[#F28C28]"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-extrabold tracking-widest text-[#F28C28] uppercase">
                Contact
              </h4>
              <p className="mt-3 text-sm font-semibold text-white">
                {CONTACT_INFO.name}
              </p>
              <p className="text-xs text-slate-400">{CONTACT_INFO.role}</p>
              <p className="mt-2 text-sm">
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="hover:text-[#F28C28]"
                >
                  {CONTACT_INFO.phoneDisplay}
                </a>{" "}
                ·{" "}
                <a
                  href={CONTACT_INFO.emailHref}
                  className="hover:text-[#F28C28]"
                >
                  {CONTACT_INFO.email}
                </a>
              </p>
              <p className="mt-1 text-xs text-slate-400">
                {CONTACT_INFO.location}
              </p>
            </div>
          </div>

          <div className="mt-8 space-y-2 text-xs leading-relaxed text-slate-400">
            <p>
              All costs, prices and revenue figures on this site are indicative
              planning estimates, not quotes or guarantees, and will be
              confirmed zone by zone during partner discussions. Images are
              artist&apos;s impressions / indicative.
            </p>
            <p className="flex flex-wrap items-center justify-between gap-2 pt-2 text-slate-300">
              <span>
                © 2026 Novas Valley, New Chandigarh. Confidential partnership
                information.
              </span>
            </p>
          </div>
        </div>
      </footer>

      {/* Floating Mobile WhatsApp CTA Bar */}
      <div className="fixed inset-x-3 bottom-3 z-40 flex items-center gap-2 md:hidden">
        <a
          href={CONTACT_INFO.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 rounded-full bg-[#D4A24C] py-3 text-center text-xs font-extrabold text-[#231705] shadow-lg"
        >
          Partner With Us on WhatsApp
        </a>
      </div>
    </>
  );
}
