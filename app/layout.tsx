
import type { Metadata } from "next";
import { Inter, Playfair_Display, Noto_Nastaliq_Urdu } from "next/font/google";
import Script from "next/script";
import "./globals.css";

import FloatingNavbar from "@/components/navbar";
import Footer from "@/components/footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import FloatingGoatChatLazy from "@/components/FloatingGoatChatLazy";
import { SITE_URL, SITE_NAME, SOCIAL_PROFILES } from "@/lib/seo";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const nastaliq = Noto_Nastaliq_Urdu({
  subsets: ["arabic"],
  weight: ["400", "700"],
  variable: "--font-nastaliq",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: "AL Barbari Goat Farming – Premium Bakray & Aqeeqah Lahore",
    template: "%s | AL Barbari Goat Farming",
  },

  description:
    "Discover healthy, vaccinated Barbari, Beetal, and Boer goats for Aqeeqah, Sadqah, and Qurbani with doorstep delivery across Lahore.",

  keywords: [
    "Al Barbari Goat Farming",
    "البربری گوٹ فارمنگ",
    "Barbari goats",
    "Goat farming Lahore",
    "Buy goats online Lahore",
    "Aqeeqah goats Lahore",
    "Sadqah goats Lahore",
    "Qurbani goats Lahore",
    "Healthy goats Lahore",
    "Livestock farm Pakistan",
    "Goat delivery Lahore",
  ],

  manifest: "/manifest.webmanifest",

  verification: {
    google: "5QHV2-VJ5a_i3WKRqYXH7T8FSfiABzroaQp87ewO1OA",
  },

  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },

  openGraph: {
    title: "AL Barbari Goat Farming – Premium Bakray & Aqeeqah Lahore",
    description:
      "Healthy, vaccinated Barbari goats for Aqeeqah, Sadqah, Qurbani, and family meals with trusted farm-to-home delivery in Lahore.",
    url: SITE_URL,
    siteName: SITE_NAME,
    images: [
      {
        url: "/logo.png",
        width: 512,
        height: 512,
        alt: "AL Barbari Goat Farming Logo",
      },
    ],
    locale: "en_PK",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "AL Barbari Goat Farming – Premium Bakray & Aqeeqah Lahore",
    description:
      "Healthy, vaccinated Barbari goats for Aqeeqah, Sadqah, Qurbani & family meals in Lahore.",
    images: ["/logo.png"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-video-preview": -1,
      "max-snippet": -1,
    },
  },

  alternates: {
    canonical: SITE_URL,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      name: SITE_NAME,
      alternateName: "البربری گوٹ فارمنگ",
      description:
        "Trusted goat farm in Lahore providing healthy, vaccinated goats for Aqeeqah, Sadqah, Eid Qurbani, and family meals with doorstep delivery.",
      image: `${SITE_URL}/logo.png`,
      "@id": `${SITE_URL}/#localbusiness`,
      url: SITE_URL,
      email: "infoalbarbarigoatfarming@gmail.com",
      telephone: ["+923280425087", "+923277666764"],
      sameAs: SOCIAL_PROFILES,
      areaServed: {
        "@type": "City",
        name: "Lahore",
      },
      address: {
        "@type": "PostalAddress",
        streetAddress: "Main Ferozpur Road Near Ghazi Road",
        addressLocality: "Lahore",
        addressRegion: "Punjab",
        addressCountry: "PK",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 31.47,
        longitude: 74.35,
      },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "08:00",
        closes: "20:00",
      },
      priceRange: "$$",
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      inLanguage: "en-PK",
    },
  ];

  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} ${nastaliq.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <head>
        {/* Google Ads Global Site Tag */}
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=AW-18631433179"
          strategy="afterInteractive"
        />

        <Script id="google-ads-tag" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-18631433179');
          `}
        </Script>

        {/* Local Business & Website Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>

      <body className="bg-[#f8faf9] font-sans antialiased text-[#0a1a0f] selection:bg-[#ffc222] selection:text-[#0a1a0f]">
        <FloatingNavbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <WhatsAppButton />
        <FloatingGoatChatLazy />
      </body>
    </html>
  );
}
