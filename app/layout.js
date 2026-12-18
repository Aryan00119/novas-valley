import { Fredoka, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const fredoka = Fredoka({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "Novasvalley — Interactive 3D Amusement & Adventure Park",
  description:
    "Explore Novasvalley's rides, splash lagoon, sports arenas, and fairground in a live 3D interactive park map.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${fredoka.variable} ${plusJakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-white text-slate-900 font-sans selection:bg-sky-200 selection:text-slate-900">
        {children}
      </body>
    </html>
  );
}
