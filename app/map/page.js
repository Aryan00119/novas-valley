import HeroSection from "@/components/HeroSection";

export const metadata = {
  title: "3D Interactive Master Plan | Novas Valley, New Chandigarh",
  description:
    "Explore all 57 sections of the Novas Valley, New Chandigarh 50-acre Master Concept Plan in an interactive 3D map.",
};

export default function MapOnlyPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <HeroSection />
    </main>
  );
}
