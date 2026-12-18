"use client";

import { useState, useCallback, useEffect, useMemo, useRef } from "react";
import Link from "next/link";
import ParkMap3D, { MODEL_SCALE, ZONE_COLORS } from "./ParkMap3D";

const ZONE_ORDER = [
  "Resort",
  "Sports complex",
  "Water park",
  "Other activities",
  "Services",
  "Site-wide",
  "Entrance",
];

const LARGE_FLY_NUMS = new Set([21, 38, 40, 45, 46, 48, 49, 51]);
const PARKING_NUMS = [21, 40, 46, 49, 51];
const GENERIC_SITE_NUMS = new Set([4, 23, 55]);

function distanceSq3(a, b) {
  const dx = a[0] - b[0];
  const dy = a[1] - b[1];
  const dz = a[2] - b[2];
  return dx * dx + dy * dy + dz * dz;
}

export default function HeroSection({ onMapReady, onVisitSite } = {}) {
  const sectionRef = useRef(null);
  const markerRefs = useRef({});

  const [siteData, setSiteData] = useState(null);
  const [selectedId, setSelectedId] = useState(null);
  const [isMapReady, setIsMapReady] = useState(false);
  const [isListOpen, setIsListOpen] = useState(false);
  const [showLabels, setShowLabels] = useState(false);
  const [visibleZones, setVisibleZones] = useState(() =>
    Object.fromEntries(ZONE_ORDER.map((z) => [z, true]))
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [showControlsHelp, setShowControlsHelp] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(0.5);
  const [sliderZoom, setSliderZoom] = useState(0.5);
  const [flyTarget, setFlyTarget] = useState(null);
  const [resetTrigger, setResetTrigger] = useState(0);
  const [hudCoords, setHudCoords] = useState({ x: 0, z: 0, alt: 62 });

  // Non-blocking JSON load once on mount
  useEffect(() => {
    let active = true;
    fetch("/data/nova-valley-sections.json")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data) {
          setSiteData(data);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const sections = useMemo(() => siteData?.sections || [], [siteData]);

  const sectionsById = useMemo(
    () => Object.fromEntries(sections.map((s) => [s.id, s])),
    [sections]
  );

  const sectionsByLegendNo = useMemo(
    () => Object.fromEntries(sections.map((s) => [s.legend_no, s])),
    [sections]
  );

  // Build markers for all located_on_plan sections
  const allMarkers = useMemo(() => {
    const list = [];
    sections.forEach((sec) => {
      if (!sec.located_on_plan || !sec.positions?.length) return;
      const liftMeters = sec.legend_no === 38 ? 12 : 6;
      sec.positions.forEach((pos, idx) => {
        list.push({
          key: `${sec.id}-${idx}`,
          sectionId: sec.id,
          legendNo: sec.legend_no,
          name: sec.name,
          zone: sec.zone,
          worldPos: [
            pos.x * MODEL_SCALE,
            (pos.y + liftMeters) * MODEL_SCALE,
            pos.z * MODEL_SCALE,
          ],
        });
      });
    });
    return list;
  }, [sections]);

  const visibleMarkers = useMemo(() => {
    if (!showLabels) return [];
    return allMarkers.filter((m) => visibleZones[m.zone] !== false);
  }, [allMarkers, showLabels, visibleZones]);

  const selectedSection = selectedId ? sectionsById[selectedId] || null : null;

  const openSection = useCallback(
    (section, updateHash = true) => {
      if (!section) return;
      setSelectedId(section.id);

      if (updateHash && typeof window !== "undefined") {
        window.history.replaceState(null, "", `#${section.id}`);
      }

      if (section.located_on_plan && section.positions?.length > 0) {
        const p = section.positions[0];
        const tx = p.x * MODEL_SCALE;
        const ty = p.y * MODEL_SCALE;
        const tz = p.z * MODEL_SCALE;
        const distMeters = LARGE_FLY_NUMS.has(section.legend_no) ? 175 : 75;
        const distUnits = distMeters * MODEL_SCALE;
        // Elevated 3/4 view angle (~38 deg elevation, slight SE offset)
        const camY = ty + distUnits * 0.58;
        const camZ = tz + distUnits * 0.72;
        const camX = tx + distUnits * 0.36;
        setFlyTarget({
          pos: [camX, camY, camZ],
          target: [tx, ty, tz],
          seq: Date.now(),
        });
      }
    },
    []
  );

  const closeSection = useCallback(() => {
    setSelectedId(null);
    if (typeof window !== "undefined" && window.location.hash) {
      window.history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search
      );
    }
  }, []);

  // Deep link support (#s38)
  useEffect(() => {
    if (!sections.length || typeof window === "undefined") return;
    const applyHash = () => {
      const hash = window.location.hash.replace(/^#/, "");
      if (hash && sectionsById[hash]) {
        openSection(sectionsById[hash], false);
      }
    };
    applyHash();
    window.addEventListener("hashchange", applyHash);
    return () => window.removeEventListener("hashchange", applyHash);
  }, [sections, sectionsById, openSection]);

  // Escape key closes info panel or list
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        if (selectedId) {
          closeSection();
        } else if (isListOpen) {
          setIsListOpen(false);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedId, isListOpen, closeSection]);

  // Tolerant GLB mesh click handler
  const handleMeshClick = useCallback(
    (meshName, hitPoint) => {
      if (!sections.length) return;
      const rangeMatch = meshName.match(/\((\d+)(?:-(\d+))?\)/);

      if (rangeMatch) {
        const startNo = parseInt(rangeMatch[1], 10);
        const endNo = rangeMatch[2] ? parseInt(rangeMatch[2], 10) : startNo;
        const candidates = [];
        for (let n = startNo; n <= endNo; n++) {
          if (sectionsByLegendNo[n]) candidates.push(sectionsByLegendNo[n]);
        }
        if (!candidates.length) return;

        let chosen = candidates[0];
        if (candidates.length > 1 && hitPoint) {
          let bestDist = Infinity;
          candidates.forEach((sec) => {
            sec.positions?.forEach((pos) => {
              const wp = [pos.x * MODEL_SCALE, pos.y * MODEL_SCALE, pos.z * MODEL_SCALE];
              const d = distanceSq3(hitPoint, wp);
              if (d < bestDist) {
                bestDist = d;
                chosen = sec;
              }
            });
          });
        }
        openSection(chosen);
        return;
      }

      // Parked cars / planters -> nearest parking section (#21, #40, #46, #49, #51)
      if (/parked|car|planter/i.test(meshName) && hitPoint) {
        let nearest = null;
        let bestDist = Infinity;
        PARKING_NUMS.forEach((num) => {
          const sec = sectionsByLegendNo[num];
          if (!sec?.positions?.length) return;
          sec.positions.forEach((pos) => {
            const wp = [pos.x * MODEL_SCALE, pos.y * MODEL_SCALE, pos.z * MODEL_SCALE];
            const d = distanceSq3(hitPoint, wp);
            if (d < bestDist) {
              bestDist = d;
              nearest = sec;
            }
          });
        });
        if (nearest) {
          openSection(nearest);
        }
        return;
      }

      // Fallback for any clicked area without a numbered node name (e.g. lawns, spa, gardens, play area)
      if (hitPoint) {
        const maxRadiusSq = Math.pow(65 * MODEL_SCALE, 2);
        let bestSpecific = null;
        let bestSpecificDist = maxRadiusSq;
        let bestAny = null;
        let bestAnyDist = maxRadiusSq;

        sections.forEach((sec) => {
          if (!sec.located_on_plan || !sec.positions?.length) return;
          sec.positions.forEach((pos) => {
            const wp = [pos.x * MODEL_SCALE, pos.y * MODEL_SCALE, pos.z * MODEL_SCALE];
            const d = distanceSq3(hitPoint, wp);
            if (!GENERIC_SITE_NUMS.has(sec.legend_no) && d < bestSpecificDist) {
              bestSpecificDist = d;
              bestSpecific = sec;
            }
            if (d < bestAnyDist) {
              bestAnyDist = d;
              bestAny = sec;
            }
          });
        });

        const targetSec = bestSpecific || bestAny;
        if (targetSec) {
          openSection(targetSec);
        }
      }
    },
    [sections, sectionsByLegendNo, openSection]
  );

  const handleResetView = useCallback(() => {
    closeSection();
    setResetTrigger((prev) => prev + 1);
  }, [closeSection]);

  const handleFullscreen = useCallback(() => {
    if (!sectionRef.current) return;
    if (!document.fullscreenElement) {
      sectionRef.current.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  const handleSliderChange = (nextVal) => {
    const clamped = Math.max(0.05, Math.min(0.95, nextVal));
    setSliderZoom(clamped);
    setZoomLevel(clamped);
  };

  const toggleZone = (zone) => {
    setVisibleZones((prev) => ({ ...prev, [zone]: !prev[zone] }));
  };

  // Filtered & grouped sections for the collapsible list
  const groupedSections = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = sections.filter((s) => {
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        String(s.legend_no).includes(q) ||
        s.zone.toLowerCase().includes(q)
      );
    });
    const groups = new Map();
    ZONE_ORDER.forEach((z) => groups.set(z, []));
    filtered.forEach((s) => {
      if (!groups.has(s.zone)) groups.set(s.zone, []);
      groups.get(s.zone).push(s);
    });
    return Array.from(groups.entries()).filter(([, items]) => items.length > 0);
  }, [sections, searchQuery]);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden bg-white"
    >
      {/* Real Optical Liquid Glass SVG Refraction Filter */}
      <svg className="hidden" aria-hidden="true">
        <defs>
          <filter
            id="liquid-glass-refraction"
            x="-10%"
            y="-10%"
            width="120%"
            height="120%"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.015 0.02"
              numOctaves="2"
              seed="7"
              result="noise"
            />
            <feGaussianBlur in="noise" stdDeviation="1.5" result="softNoise" />
            <feDisplacementMap
              in="SourceGraphic"
              in2="softNoise"
              scale="18"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* Full-Bleed Interactive 3D GLB Map */}
      <ParkMap3D
        markers={visibleMarkers}
        markerRefs={markerRefs}
        flyTarget={flyTarget}
        zoomLevel={sliderZoom}
        ambientMotion={true}
        onMeshClick={handleMeshClick}
        onZoomChange={setZoomLevel}
        onHudUpdate={setHudCoords}
        onMapReady={() => {
          setIsMapReady(true);
          onMapReady?.();
        }}
        resetTrigger={resetTrigger}
      />

      {/* 3D-Projected Round Numbered Markers */}
      <div
        className={`pointer-events-none absolute inset-0 z-10 overflow-hidden transition-opacity duration-300 ${
          isMapReady ? "opacity-100" : "opacity-0"
        }`}
      >
        {isMapReady &&
          visibleMarkers.map((m) => {
            const isSelected = selectedId === m.sectionId;
            const bg = ZONE_COLORS[m.zone] || "#334155";
            return (
              <div
                key={m.key}
                ref={(el) => {
                  markerRefs.current[m.key] = el;
                }}
                className={`pointer-events-none absolute top-0 left-0 ${
                  isSelected ? "z-20" : "z-10"
                }`}
                style={{
                  opacity: 0,
                  willChange: "transform",
                }}
              >
                <button
                  type="button"
                  aria-label={`${m.legendNo}. ${m.name}`}
                  title={`${m.legendNo}. ${m.name}`}
                  onClick={() => openSection(sectionsById[m.sectionId])}
                  className={`pointer-events-auto flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-bold text-white shadow-md transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2 cursor-pointer ${
                    isSelected
                      ? "scale-125 ring-2 ring-white shadow-lg"
                      : "border border-white/80 hover:scale-110"
                  }`}
                  style={{ backgroundColor: bg }}
                >
                  {m.legendNo}
                </button>
              </div>
            );
          })}
      </div>

      {/* Top Header */}
      <header className="animate-hero-drop pointer-events-none relative z-20 mx-auto flex max-w-[1440px] items-center justify-between px-4 pt-3 sm:px-7 sm:pt-4">
        <button
          type="button"
          onClick={handleResetView}
          className="pointer-events-auto flex items-center cursor-pointer transition hover:scale-[1.03] -my-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded-xl"
          aria-label="Novas Valley Home"
        >
          <img
            src="/images/novas-logo.png"
            alt="Novas Valley Logo"
            className="h-20 w-auto object-contain sm:h-28 md:h-32"
          />
        </button>

        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsListOpen((prev) => !prev)}
            className={`rounded-full px-3.5 py-2 text-xs font-semibold shadow-md transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 sm:px-4 sm:text-sm ${
              isListOpen
                ? "bg-slate-900 text-white"
                : "liquid-glass-pill text-slate-800"
            }`}
            aria-expanded={isListOpen}
          >
            Sections ({sections.length || 57})
          </button>
          <Link
            href="/site"
            className="rounded-full bg-gradient-to-r from-sky-600 to-blue-600 px-3.5 py-2 text-xs font-semibold text-white shadow-lg shadow-sky-500/25 transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 sm:px-5 sm:text-sm"
          >
            Know More
          </Link>
          <button
            type="button"
            onClick={() => setShowControlsHelp((prev) => !prev)}
            className="liquid-glass-pill flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold text-slate-700 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            title="Game Controls"
            aria-label="Game Controls"
          >
            ?
          </button>
          <button
            type="button"
            onClick={handleFullscreen}
            className="liquid-glass-pill hidden sm:flex h-9 w-9 items-center justify-center rounded-full text-slate-700 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            title="Toggle Fullscreen"
            aria-label="Toggle Fullscreen"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
            </svg>
          </button>
        </div>
      </header>

      {/* Controls Help Popover */}
      {showControlsHelp && (
        <div className="pointer-events-auto absolute top-20 right-4 z-30 w-72 liquid-glass liquid-glass-refract rounded-3xl p-4 sm:right-7">
          <div className="relative z-10">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-sm font-bold text-slate-900">
                3D Map Controls
              </h3>
              <button
                type="button"
                onClick={() => setShowControlsHelp(false)}
                className="text-xs font-semibold text-slate-500 hover:text-slate-900 cursor-pointer"
              >
                Close
              </button>
            </div>
            <ul className="mt-2.5 space-y-1.5 text-xs text-slate-700">
              <li><strong>Click Building / Marker:</strong> Open section info</li>
              <li><strong>WASD / Arrows:</strong> Move across site</li>
              <li><strong>Shift:</strong> Sprint boost</li>
              <li><strong>Q / E:</strong> Lower / raise altitude</li>
              <li><strong>Left Drag:</strong> Rotate 3D camera</li>
              <li><strong>Right Drag / Scroll:</strong> Pan &amp; zoom</li>
            </ul>
            <p className="mt-2.5 font-mono text-[11px] text-slate-500">
              Pos X:{hudCoords.x} Z:{hudCoords.z} ALT:{hudCoords.alt}
            </p>
          </div>
        </div>
      )}

      {/* Collapsible Section List Drawer */}
      {isListOpen && (
        <aside
          aria-label="Master Concept Plan Sections"
          className="pointer-events-auto absolute top-18 left-3 right-3 bottom-24 z-30 flex flex-col rounded-3xl border border-white bg-white/94 p-4 shadow-2xl shadow-slate-900/15 backdrop-blur-2xl sm:top-22 sm:left-7 sm:right-auto sm:bottom-24 sm:w-[370px]"
        >
          {/* Header & Zone Summary */}
          <div className="flex items-start justify-between gap-2 border-b border-slate-200/80 pb-3">
            <div>
              <h2 className="font-display text-base font-bold text-slate-900">
                {siteData?.project || "Nova Valley Resort"}
              </h2>
              <p className="text-[11px] text-slate-600">
                {siteData?.location}
              </p>
              <p className="text-[10px] font-medium text-slate-500">
                {siteData?.drawing}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsListOpen(false)}
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-sm font-bold text-slate-600 hover:bg-slate-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
              aria-label="Close section list"
            >
              ×
            </button>
          </div>

          {/* 3 Zone Areas Summary */}
          {siteData?.zones && (
            <div className="mt-2.5 grid grid-cols-3 gap-1.5">
              {Object.entries(siteData.zones).map(([key, info]) => (
                <div
                  key={key}
                  className="rounded-xl bg-slate-50 px-2 py-1.5 border border-slate-200/70"
                >
                  <p className="truncate text-[10px] font-semibold text-slate-500">
                    {info.label || key}
                  </p>
                  <p className="text-xs font-bold text-slate-900">
                    {info.area_acre} ac
                  </p>
                  <p className="text-[10px] text-slate-500">
                    {Math.round(info.area_sqft).toLocaleString()} sq ft
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Search Box */}
          <div className="mt-2.5">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search section name or #..."
              aria-label="Search sections by name or legend number"
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/25"
            />
          </div>

          {/* Scrollable Grouped List */}
          <div className="mt-2.5 flex-1 overflow-y-auto pr-1 space-y-3">
            {groupedSections.map(([zone, items]) => (
              <div key={zone}>
                <div className="sticky top-0 z-10 flex items-center gap-1.5 bg-white/95 py-1 backdrop-blur">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: ZONE_COLORS[zone] || "#334155" }}
                  />
                  <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                    {zone} ({items.length})
                  </h3>
                </div>
                <ul className="mt-1 space-y-1">
                  {items.map((sec) => {
                    const isActive = selectedId === sec.id;
                    return (
                      <li key={sec.id}>
                        <button
                          type="button"
                          onClick={() => {
                            openSection(sec);
                            if (window.innerWidth < 640) {
                              setIsListOpen(false);
                            }
                          }}
                          className={`flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-xs transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                            isActive
                              ? "bg-slate-900 text-white"
                              : "bg-slate-50/80 text-slate-800 hover:bg-slate-100"
                          }`}
                        >
                          <span
                            className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white"
                            style={{ backgroundColor: ZONE_COLORS[sec.zone] || "#334155" }}
                          >
                            {sec.legend_no}
                          </span>
                          <span className="min-w-0 flex-1 truncate font-medium">
                            {sec.name}
                          </span>
                          {!sec.located_on_plan && (
                            <span
                              className={`shrink-0 rounded px-1.5 py-0.5 text-[9px] font-semibold ${
                                isActive
                                  ? "bg-white/20 text-white"
                                  : "bg-slate-200 text-slate-600"
                              }`}
                            >
                              List only
                            </span>
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </aside>
      )}

      {/* Selected Section Info Panel — Sidebar on Desktop, Bottom Sheet on Mobile */}
      {selectedSection && (
        <aside
          key={selectedSection.id}
          role="dialog"
          aria-label={`${selectedSection.legend_no}. ${selectedSection.name}`}
          className="pointer-events-auto fixed inset-x-3 bottom-3 z-40 max-h-[46vh] overflow-y-auto rounded-[24px] border border-white bg-white/95 p-4 shadow-2xl shadow-slate-900/20 backdrop-blur-2xl sm:absolute sm:inset-x-auto sm:top-22 sm:right-7 sm:bottom-auto sm:max-h-[calc(100vh-11rem)] sm:w-[360px]"
        >
          <div className="flex items-start justify-between gap-2 border-b border-slate-200/80 pb-2.5">
            <div className="min-w-0">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                {siteData?.project} · {siteData?.drawing}
              </p>
              <p className="truncate text-[11px] text-slate-500">
                {siteData?.location}
              </p>
            </div>
            <button
              type="button"
              onClick={closeSection}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-base font-bold text-slate-600 hover:bg-slate-100 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
              aria-label="Close section details"
            >
              ×
            </button>
          </div>

          <div className="mt-3 flex items-center gap-2.5">
            <span
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white shadow-sm"
              style={{
                backgroundColor: ZONE_COLORS[selectedSection.zone] || "#334155",
              }}
            >
              {selectedSection.legend_no}
            </span>
            <h2 className="font-display text-lg font-bold leading-tight text-slate-900">
              {selectedSection.name}
            </h2>
          </div>

          <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
            <span
              className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold text-white"
              style={{
                backgroundColor: ZONE_COLORS[selectedSection.zone] || "#334155",
              }}
            >
              {selectedSection.zone}
            </span>
            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
              {selectedSection.category}
            </span>
          </div>

          {selectedSection.area_sqft !== null &&
            selectedSection.area_sqm !== null && (
              <p className="mt-3 text-xs font-semibold text-slate-800">
                Area: {selectedSection.area_sqft.toLocaleString()} sq ft (
                {selectedSection.area_sqm.toLocaleString()} m²)
              </p>
            )}

          <p className="mt-2.5 text-xs leading-relaxed text-slate-700 sm:text-sm">
            {selectedSection.description}
          </p>
        </aside>
      )}

      {/* Bottom HUD: Left Zone Filter Chips & Labels Toggle | Right Zoom & View Site */}
      <div className="pointer-events-none absolute inset-x-0 bottom-3 z-20 mx-auto flex max-w-[1440px] flex-col justify-between gap-2.5 px-3 sm:bottom-4 sm:px-7 lg:flex-row lg:items-end">
        {/* Zone Filter Chips + Labels Toggle */}
        <div className="pointer-events-auto flex flex-wrap items-center gap-1.5 max-w-3xl">
          <button
            type="button"
            onClick={() => setShowLabels((prev) => !prev)}
            aria-pressed={showLabels}
            className={`rounded-full px-3 py-1.5 text-[11px] font-semibold transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
              showLabels
                ? "bg-slate-900 text-white shadow-sm"
                : "liquid-glass-pill text-slate-700"
            }`}
          >
            Labels {showLabels ? "On" : "Off"}
          </button>

          {ZONE_ORDER.map((zone) => {
            const active = visibleZones[zone] !== false;
            const col = ZONE_COLORS[zone] || "#334155";
            return (
              <button
                key={zone}
                type="button"
                onClick={() => toggleZone(zone)}
                aria-pressed={active}
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11px] font-semibold transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                  active
                    ? "bg-white/92 text-slate-900 shadow-sm border border-white"
                    : "bg-white/45 text-slate-500 border border-white/50 opacity-70"
                }`}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: col }}
                />
                {zone}
              </button>
            );
          })}
        </div>

        {/* Bottom-Right Zoom Slider, Reset & View Site */}
        <div className="pointer-events-auto flex flex-wrap items-center gap-2 self-start lg:self-end">
          {onVisitSite ? (
            <button
              type="button"
              onClick={onVisitSite}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#D4A24C] via-[#F2B84B] to-[#D4A24C] px-5 py-2 text-xs font-extrabold text-[#1E1404] shadow-xl shadow-amber-500/35 ring-2 ring-white/90 transition hover:scale-[1.04] hover:brightness-105 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 sm:text-sm"
            >
              <span className="h-2 w-2 rounded-full bg-[#1E1404] animate-pulse" />
              Visit Site <span aria-hidden="true">→</span>
            </button>
          ) : (
            <Link
              href="/site"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#D4A24C] via-[#F2B84B] to-[#D4A24C] px-5 py-2 text-xs font-extrabold text-[#1E1404] shadow-xl shadow-amber-500/35 ring-2 ring-white/90 transition hover:scale-[1.04] hover:brightness-105 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 sm:text-sm"
            >
              <span className="h-2 w-2 rounded-full bg-[#1E1404] animate-pulse" />
              Visit Site <span aria-hidden="true">→</span>
            </Link>
          )}

          <div className="liquid-glass flex items-center gap-1.5 rounded-full px-2.5 py-1">
            <button
              type="button"
              onClick={() => handleSliderChange(zoomLevel - 0.15)}
              className="flex h-6 w-6 items-center justify-center rounded-full text-sm font-bold text-slate-700 hover:bg-white/80 cursor-pointer"
              aria-label="Zoom out"
            >
              −
            </button>
            <input
              type="range"
              min="0.05"
              max="0.95"
              step="0.02"
              value={zoomLevel}
              onChange={(e) => handleSliderChange(parseFloat(e.target.value))}
              className="h-1.5 w-20 accent-sky-600 cursor-pointer"
              aria-label="Map zoom level"
            />
            <button
              type="button"
              onClick={() => handleSliderChange(zoomLevel + 0.15)}
              className="flex h-6 w-6 items-center justify-center rounded-full text-sm font-bold text-slate-700 hover:bg-white/80 cursor-pointer"
              aria-label="Zoom in"
            >
              +
            </button>
          </div>

          <button
            type="button"
            onClick={handleResetView}
            className="liquid-glass-pill flex h-8 w-8 items-center justify-center rounded-full text-slate-700 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            title="Reset 3D Camera"
            aria-label="Reset 3D Camera"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
              <path d="M3 3v5h5" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
