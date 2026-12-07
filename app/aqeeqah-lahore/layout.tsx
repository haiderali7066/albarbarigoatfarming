import { buildPageMetadata, buildBreadcrumbJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Aqeeqah in Lahore – Shariah Goat Booking",
  description:
    "Book healthy, organically raised goats for Aqeeqah in Lahore with transparent slaughtering, custom meat cuts, and reliable doorstep delivery.",
  path: "/aqeeqah-lahore",
  image: "/bakray/Aqeeqah.png",
  keywords: [
    "Aqeeqah in Lahore",
    "Aqeeqah Goat Lahore",
    "Online Aqeeqah Booking Lahore",
  ],
});

export default function AqeeqahLahoreLayout({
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
        name: "Where can I get an Aqeeqah goat in Lahore?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Al-Barbari Goat Farming provides Aqeeqah goat options in Lahore. Contact our team through WhatsApp to ask about current availability, pricing, and service arrangements.",
        },
      },
      {
        "@type": "Question",
        name: "How much does an Aqeeqah goat cost in Lahore?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Aqeeqah goat prices vary depending on the animal weight, breed, and current farm pricing. Contact our team directly for the latest options.",
        },
      },
      {
        "@type": "Question",
        name: "Can I book an Aqeeqah goat through WhatsApp?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. You can contact Al-Barbari through WhatsApp to discuss your Aqeeqah requirements, available goats, pricing, and arrangements.",
        },
      },
      {
        "@type": "Question",
        name: "Do you provide meat distribution arrangements?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Meat distribution arrangements can be discussed with our team when you book your Aqeeqah service.",
        },
      },
      {
        "@type": "Question",
        name: "What are the Islamic requirements for Aqeeqah?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Aqeeqah has specific Islamic guidance concerning the animal, timing, and sacrifice. For religious questions specific to your family, consult a qualified Islamic scholar.",
        },
      },
    ],
  };

  const structuredData = [
    buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Aqeeqah Lahore", path: "/aqeeqah-lahore" },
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
