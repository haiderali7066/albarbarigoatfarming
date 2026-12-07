import {
  buildPageMetadata,
  buildBreadcrumbJsonLd,
  SITE_URL,
  SITE_NAME,
} from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Aqeeqah & Sadqah Services in Lahore",
  description:
    "Arrange 24/7 Shariah-compliant Sadqah and Aqeeqah goat sacrifices in Lahore with live video proof and direct meat distribution or home delivery.",
  path: "/aqeeqah-sadqa",
  image: "/bakray/Aqeeqah.png",
  keywords: [
    "Sadqah Goat Lahore",
    "Online Aqeeqah Service Lahore",
    "Shariah Compliant Sadqah",
    "Overseas Aqeeqah Pakistan",
  ],
});

export default function AqeeqahSadqaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const serviceJsonLd = [
    buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Aqeeqah & Sadqah", path: "/aqeeqah-sadqa" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Aqeeqah & Sadqah Goat Sacrifice Service",
      serviceType: "Shariah-Compliant Aqeeqah & Sadqah Livestock Service",
      url: `${SITE_URL}/aqeeqah-sadqa`,
      provider: {
        "@type": "LocalBusiness",
        "@id": `${SITE_URL}/#localbusiness`,
        name: SITE_NAME,
      },
      areaServed: {
        "@type": "City",
        name: "Lahore",
      },
      description:
        "24/7 Sadqah and Aqeeqah goat selection, name recitation video proof, hygienic cutting, and charity distribution or doorstep delivery in Lahore.",
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      {children}
    </>
  );
}
