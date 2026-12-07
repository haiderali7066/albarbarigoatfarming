import { buildPageMetadata, buildBreadcrumbJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Contact Us – 24/7 Goat Orders in Lahore",
  description:
    "Contact Al-Barbari Goat Farming via WhatsApp or phone for goat prices, Sadqah and Aqeeqah bookings, overseas orders, and Lahore farm visits.",
  path: "/contact",
});

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Can I visit the farm to select my animal?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Absolutely! We welcome customers to visit our farm to personally inspect and select their desired animals. Please contact us via WhatsApp to schedule your visit.",
        },
      },
      {
        "@type": "Question",
        name: "Do you offer home delivery in Lahore?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, we provide safe and secure home delivery across all areas of Lahore right to your doorstep.",
        },
      },
      {
        "@type": "Question",
        name: "Can overseas Pakistanis order Sadqah/Qurbani?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, we specialize in assisting overseas Pakistanis. We offer full video proof of the animal selection, Shariah-compliant slaughter, and meat distribution.",
        },
      },
    ],
  };

  const structuredData = [
    buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Contact Us", path: "/contact" },
    ]),
    faqJsonLd,
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      {children}
    </>
  );
}
