import {
  buildPageMetadata,
  buildBreadcrumbJsonLd,
  SITE_URL,
  SITE_NAME,
} from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Founder & CEO Message – Shah Zaman",
  description:
    "Read the leadership message from Al-Barbari Goat Farming founder Shah Zaman on purity, customer trust, and ethical livestock rearing in Lahore.",
  path: "/ceo",
});

export default function CeoLayout({ children }: { children: React.ReactNode }) {
  const ceoJsonLd = [
    buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "CEO Message", path: "/ceo" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "ProfilePage",
      url: `${SITE_URL}/ceo`,
      mainEntity: {
        "@type": "Person",
        name: "Shah Zaman",
        jobTitle: "Founder & CEO",
        worksFor: {
          "@type": "Organization",
          name: SITE_NAME,
          url: SITE_URL,
        },
      },
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ceoJsonLd) }}
      />
      {children}
    </>
  );
}
