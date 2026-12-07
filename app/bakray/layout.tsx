import { buildPageMetadata, buildBreadcrumbJsonLd, SITE_URL } from "@/lib/seo";
import { GOATS } from "@/lib/goats";

export const metadata = buildPageMetadata({
  title: "Premium Bakray – Purebred Goats in Lahore",
  description:
    "Browse healthy Barbari, Beetal, Boer, Rajanpuri, Nuqri, Teddy, Desi, and Gulabi goats for Aqeeqah, Sadqah, and Eid Qurbani in Lahore.",
  path: "/bakray",
  image: "/bakray/Barbari-Bakra.png",
  keywords: [
    "Bakray Lahore",
    "Barbari Bakra for Sale",
    "Beetal Bakra Lahore",
    "Qurbani Goats Lahore",
  ],
});

export default function BakrayLayout({ children }: { children: React.ReactNode }) {
  const collectionJsonLd = [
    buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Bakray", path: "/bakray" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Purebred Bakray Collection",
      url: `${SITE_URL}/bakray`,
      mainEntity: {
        "@type": "ItemList",
        itemListElement: GOATS.map((goat, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: goat.name,
          url: `${SITE_URL}/bakray/${goat.slug}`,
          image: `${SITE_URL}${goat.image}`,
        })),
      },
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />
      {children}
    </>
  );
}
