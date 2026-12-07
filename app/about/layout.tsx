import {
  buildPageMetadata,
  buildBreadcrumbJsonLd,
  SITE_URL,
  SITE_NAME,
} from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "About Us – Heritage & Ethical Goat Farm",
  description:
    "Learn about Al-Barbari Goat Farming in Lahore—our organic nutrition standards, compassionate care, and commitment to Shariah-compliant livestock.",
  path: "/about",
});

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  const aboutJsonLd = [
    buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "About Us", path: "/about" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      name: `About ${SITE_NAME}`,
      url: `${SITE_URL}/about`,
      mainEntity: {
        "@type": "LocalBusiness",
        "@id": `${SITE_URL}/#localbusiness`,
        name: SITE_NAME,
      },
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />
      {children}
    </>
  );
}
