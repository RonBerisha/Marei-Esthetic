import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import "./marei.css";

const inter = Inter({ variable: "--font-sans", subsets: ["latin", "latin-ext"], weight: ["400", "500", "600"] });
const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Marei Esthetic · Studio estetike në Prishtinë",
  description:
    "Marei Esthetic në Prishtinë: manikyr, pedikyr, depilim me dyll, formësim vetullash, lash lift dhe nxirje. 5.0 yje nga 135 vlerësime në Google. Rezervoni në +383 44 200 757.",
  openGraph: {
    title: "Marei Esthetic · Prishtinë",
    description: "Thonj, depilim, vetulla, qerpikë dhe nxirje në një studio të qetë në zemër të Prishtinës.",
    images: ["/images/recepsioni.webp"],
    locale: "sq_AL",
  },
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%231F3A34'/%3E%3Ctext x='32' y='44' text-anchor='middle' font-family='Georgia,serif' font-size='34' fill='%23D5EAE1'%3EM%3C/text%3E%3C/svg%3E",
  },
};

export const viewport: Viewport = { themeColor: "#FAF6F1" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "NailSalon",
  name: "Marei Esthetic Prishtina",
  image: "/images/recepsioni.webp",
  telephone: "+383 44 200 757",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Rr. 43 Adrian Krasniqi",
    addressLocality: "Prishtinë",
    postalCode: "10000",
    addressCountry: "XK",
  },
  geo: { "@type": "GeoCoordinates", latitude: 42.6601116, longitude: 21.1668083 },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:30",
      closes: "18:30",
    },
  ],
  aggregateRating: { "@type": "AggregateRating", ratingValue: "5.0", reviewCount: "135" },
  sameAs: ["https://www.instagram.com/mareiesthetic"],
};

// Runs before paint: hides animated content only when motion will actually run,
// and shows everything again if the scripts never start.
const bootScript = `(function(d){d.classList.add('js');if(!matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('motion');setTimeout(function(){if(!window.__mareiMotion)d.classList.remove('motion')},4000)})(document.documentElement);`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sq" className={`${inter.variable} ${playfair.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
