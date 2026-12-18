import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import { CONTACT_INFO, SITE_META } from "@/data/ncmpData";
import { SECTION_IMAGES } from "@/data/ncmpMedia";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-ncmp-heading",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ncmp-body",
});

export const metadata = {
  title: SITE_META.title,
  description: SITE_META.description,
  openGraph: {
    title: SITE_META.title,
    description: SITE_META.description,
    type: "website",
    locale: "en_IN",
    siteName: SITE_META.name,
    images: [{ url: SECTION_IMAGES.hero, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_META.title,
    description: SITE_META.description,
    images: [SECTION_IMAGES.hero],
  },
};

export default function SiteLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: SITE_META.name,
        alternateName: SITE_META.shortName,
        email: CONTACT_INFO.email,
        telephone: CONTACT_INFO.phoneDisplay,
        address: {
          "@type": "PostalAddress",
          addressLocality: "New Chandigarh",
          addressRegion: "Punjab",
          addressCountry: "IN",
        },
      },
      {
        "@type": "TouristAttraction",
        name: SITE_META.name,
        description: SITE_META.description,
        address: {
          "@type": "PostalAddress",
          addressLocality: "New Chandigarh",
          addressRegion: "Punjab",
          addressCountry: "IN",
        },
      },
    ],
  };

  return (
    <div
      className={`${jakarta.variable} ${inter.variable} min-h-screen bg-white text-[#0F172A]`}
      style={{ fontFamily: "var(--font-ncmp-body), sans-serif" }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </div>
  );
}
