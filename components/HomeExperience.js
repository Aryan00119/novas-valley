"use client";

import { useState, useCallback, useEffect } from "react";
import NcmpSitePage from "@/app/site/page";
import HeroSection from "@/components/HeroSection";

export default function HomeExperience() {
  const [isMapReady, setIsMapReady] = useState(false);
  const [viewMode, setViewMode] = useState("site");
  const [showReadyPopup, setShowReadyPopup] = useState(false);

  const handleMapReady = useCallback(() => {
    setIsMapReady(true);
    if (typeof window !== "undefined" && /^#s\d+/i.test(window.location.hash)) {
      setViewMode("map");
      setShowReadyPopup(false);
      return;
    }
    setShowReadyPopup(true);
  }, []);

  useEffect(() => {
    if (viewMode === "map") {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [viewMode]);

  return (
    <div className="relative min-h-screen bg-white">
      {/* Website shown immediately while 3D Map loads in the background */}
      <div className={viewMode === "map" ? "hidden" : "block"}>
        <NcmpSitePage />
      </div>

      {/* Preloaded Interactive 3D Map */}
      <div
        className={`fixed inset-0 z-50 transition-opacity duration-500 ${
          viewMode === "map"
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        aria-hidden={viewMode !== "map"}
      >
        <HeroSection
          onMapReady={handleMapReady}
          onVisitSite={() => setViewMode("site")}
        />
      </div>

      {/* Pop-up shown once the 3D Map is loaded and ready */}
      {isMapReady && viewMode === "site" && showReadyPopup && (
        <div
          role="dialog"
          aria-label="3D Map Ready"
          className="fixed inset-x-4 bottom-16 z-40 mx-auto max-w-sm rounded-3xl border border-amber-300/60 bg-black/95 p-4 text-white shadow-2xl shadow-black/40 backdrop-blur-xl animate-hero-rise sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-[340px]"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D4A24C]/20 px-2.5 py-0.5 text-[10px] font-extrabold tracking-widest text-[#D4A24C] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D4A24C] animate-pulse" />
                3D Map Ready
              </span>
              <h3 className="mt-1.5 font-display text-base font-bold text-white">
                Explore the 3D Master Plan
              </h3>
              <p className="mt-0.5 text-xs text-zinc-300">
                The interactive 3D map of Nova Valley Resort is loaded and ready.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowReadyPopup(false)}
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/10 text-sm font-bold text-zinc-300 hover:bg-white/20 hover:text-white cursor-pointer"
              aria-label="Dismiss 3D map popup"
            >
              ×
            </button>
          </div>

          <div className="mt-3.5 flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setShowReadyPopup(false);
                setViewMode("map");
              }}
              className="flex-1 rounded-full bg-gradient-to-r from-[#D4A24C] via-[#F2B84B] to-[#D4A24C] py-2.5 text-xs font-extrabold text-[#1E1404] shadow-lg shadow-amber-500/25 transition hover:brightness-105 cursor-pointer"
            >
              View 3D Map →
            </button>
            <button
              type="button"
              onClick={() => setShowReadyPopup(false)}
              className="rounded-full border border-white/15 bg-white/5 px-3.5 py-2.5 text-xs font-semibold text-zinc-300 hover:bg-white/10 cursor-pointer"
            >
              Later
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
