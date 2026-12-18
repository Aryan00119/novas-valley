"use client";

import { useCallback } from "react";
import NcmpNavbar from "@/components/ncmp/NcmpNavbar";
import AosInit from "@/components/ncmp/AosInit";
import NcmpHero from "@/components/ncmp/NcmpHero";
import NcmpOpportunity from "@/components/ncmp/NcmpOpportunity";
import NcmpMasterPlan from "@/components/ncmp/NcmpMasterPlan";
import NcmpPartnerModels from "@/components/ncmp/NcmpPartnerModels";
import NcmpZonesGrid from "@/components/ncmp/NcmpZonesGrid";
import NcmpFlagship from "@/components/ncmp/NcmpFlagship";
import NcmpMediaSections from "@/components/ncmp/NcmpMediaSections";
import NcmpRoadmapAndTeam from "@/components/ncmp/NcmpRoadmapAndTeam";
import NcmpContactAndFooter from "@/components/ncmp/NcmpContactAndFooter";
import { buildWhatsappUrl, ZONES_DATA } from "@/data/ncmpData";

export default function NcmpSitePage() {
  const openWhatsApp = useCallback((message) => {
    const url = buildWhatsappUrl(message);
    window.open(url, "_blank", "noopener,noreferrer");
  }, []);

  const handleSelectPartnerType = useCallback(
    (type) => {
      openWhatsApp(
        `Hi Raghav, I'm interested in becoming a ${type} partner at Novas Valley, New Chandigarh.`
      );
    },
    [openWhatsApp]
  );

  const handleExpressInterest = useCallback(
    (zoneId) => {
      const zone = ZONES_DATA.find((z) => z.id === zoneId);
      const zoneLabel = zone ? `Zone #${zone.id} (${zone.name})` : `Zone #${zoneId}`;
      openWhatsApp(
        `Hi Raghav, I'd like to express interest in ${zoneLabel} at Novas Valley, New Chandigarh.`
      );
    },
    [openWhatsApp]
  );

  const handleDiscussFlagship = useCallback(() => {
    openWhatsApp(
      "Hi Raghav, I'd like to discuss the Flagship Dirt Bike Track (Zone #1) at Novas Valley, New Chandigarh."
    );
  }, [openWhatsApp]);

  return (
    <div className="min-h-screen bg-white text-[#0F172A]">
      <AosInit />
      <NcmpNavbar />
      <main>
        <NcmpHero />
        <NcmpOpportunity />
        <NcmpMasterPlan onExpressInterest={handleExpressInterest} />
        <NcmpPartnerModels onSelectPartnerType={handleSelectPartnerType} />
        <NcmpZonesGrid onExpressInterest={handleExpressInterest} />
        <NcmpFlagship onDiscussFlagship={handleDiscussFlagship} />
        <NcmpMediaSections />
        <NcmpRoadmapAndTeam />
        <NcmpContactAndFooter />
      </main>
    </div>
  );
}
