import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const viewport: Viewport = {
  themeColor: "#FF6B00",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://tushti.in"),
  title: {
    default: "Tushti Beverages | Premium Fruit Drink with Nata De Coco | Rajkot, Gujarat",
    template: "%s | Tushti Beverages",
  },
  description:
    "Tushti — Real Fruit. Real Taste. Premium fruit beverages with Nata De Coco. Available in Litchi, Mango, Strawberry, Blueberry, Pineapple, Guava & Jamun. Made in Rajkot, Gujarat, India.",
  keywords: [
    "Tushti Beverages",
    "Fruit Drink Rajkot",
    "Nata De Coco Drink India",
    "Fruit Juice Gujarat",
    "Best Fruit Drink Brand",
    "Tushti Fruit Drink",
    "Premium Fruit Beverage India",
    "Tushit Beverages",
    "Litchi Drink India",
    "Mango Drink Gujarat",
  ],
  authors: [{ name: "Tushit Beverages", url: "https://tushti.in" }],
  creator: "Tushit Beverages",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://tushti.in",
    siteName: "Tushti Beverages",
    title: "Tushti Beverages | Taste Happiness In Every Sip",
    description:
      "Premium fruit beverages with real fruit taste and Nata De Coco. Made in Gujarat, India. Refreshing India, one bottle at a time.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Tushti Beverages — Taste Happiness In Every Sip",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tushti Beverages | Taste Happiness In Every Sip",
    description: "Premium fruit beverages with Nata De Coco. Made in Rajkot, Gujarat.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  verification: { google: "your-google-verification-code" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} scroll-smooth`} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Tushit Beverages",
              alternateName: "Tushti Beverages",
              url: "https://tushti.in",
              logo: "https://tushti.in/logo.png",
              description:
                "Premium fruit beverages brand from Rajkot, Gujarat. Manufacturer of Tushti fruit drinks with Nata De Coco.",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Somnath 2, Street No.7, Raiya Road",
                addressLocality: "Rajkot",
                addressRegion: "Gujarat",
                postalCode: "360007",
                addressCountry: "IN",
              },
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+91-6356396104",
                contactType: "customer service",
                availableLanguage: ["Hindi", "English", "Gujarati"],
              },
              sameAs: [
                "https://instagram.com/tushtibeverages",
                "https://facebook.com/tushtibeverages",
              ],
            }),
          }}
        />
      </head>
      <body className="font-body antialiased bg-white text-dark overflow-x-hidden" suppressHydrationWarning>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
