"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { CONTACT_INFO } from "@/data/ncmpData";

const NAV_LINKS = [
  { id: "opportunity", label: "Opportunity" },
  { id: "master-plan", label: "Master Plan" },
  { id: "partner-models", label: "Partner Models" },
  { id: "zones", label: "Zones" },
  { id: "flagship", label: "Flagship" },
  { id: "roadmap", label: "Roadmap" },
  { id: "contact", label: "Contact" },
];

export function NcmpLogo({ light = false }) {
  return (
    <span className="inline-flex items-center">
      <img
        src="/images/novas-logo.png"
        alt="Novas Valley Logo"
        className={`w-auto object-contain ${
          light ? "h-28 sm:h-32 -my-6" : "h-24 sm:h-28 -my-7"
        }`}
      />
    </span>
  );
}

export default function NcmpNavbar() {
  const [activeId, setActiveId] = useState("opportunity");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      Boolean
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0.05 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-black/95 backdrop-blur-xl">
      <div className="flex w-full items-center justify-between px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <a
            href="#top"
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A24C] rounded-lg"
            aria-label="Novas Valley, New Chandigarh Home"
          >
            <NcmpLogo />
          </a>
          <Link
            href="/"
            className="hidden sm:inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-bold text-white shadow-xs transition hover:border-[#D4A24C] hover:bg-[#D4A24C]/15"
          >
            ← 3D Map
          </Link>
        </div>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 rounded-full bg-white/5 p-1 ring-1 ring-white/10 lg:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A24C] ${
                  isActive
                    ? "bg-[#D4A24C] text-[#231705] shadow-xs"
                    : "text-zinc-300 hover:text-white"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={CONTACT_INFO.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[#D4A24C] px-4 py-2 text-xs font-extrabold text-[#231705] shadow-sm transition hover:bg-[#B88428] focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:px-5 sm:text-sm"
          >
            Partner With Us
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white lg:hidden cursor-pointer"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-black px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-2">
            <Link
              href="/"
              className="rounded-2xl bg-[#D4A24C]/15 px-3.5 py-2.5 text-sm font-bold text-[#D4A24C]"
            >
              ← Back to Interactive 3D Map
            </Link>
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setMobileOpen(false)}
                className="rounded-2xl px-3.5 py-2 text-sm font-semibold text-zinc-200 hover:bg-white/5"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
