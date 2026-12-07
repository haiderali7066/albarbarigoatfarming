import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  FaWhatsapp,
  FaCheckCircle,
  FaArrowLeft,
  FaWeightHanging,
  FaRegCalendarAlt,
  FaLeaf,
  FaTooth,
  FaShieldAlt,
  FaTruck,
} from "react-icons/fa";
import { GOATS, GOAT_BY_SLUG } from "@/lib/goats";
import { SITE_URL, SITE_NAME, buildBreadcrumbJsonLd } from "@/lib/seo";

const WHATSAPP_NUMBER = "923280425087";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return GOATS.map((goat) => ({ slug: goat.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = GOAT_BY_SLUG[slug];

  if (!product) {
    return {
      title: "Goat Not Found",
      robots: { index: false, follow: false },
    };
  }

  const title = `${product.name} (${product.weight}) – Purebred Livestock`;
  const description = `${product.desc} Available for Aqeeqah, Sadqah, and Eid Qurbani with doorstep delivery in Lahore.`;
  const url = `${SITE_URL}/bakray/${product.slug}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${product.name} | ${SITE_NAME}`,
      description,
      url,
      siteName: SITE_NAME,
      images: [{ url: product.image, alt: product.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.name} | ${SITE_NAME}`,
      description,
      images: [product.image],
    },
  };
}

export default async function ProductDetailsPage({ params }: PageProps) {
  const { slug } = await params;
  const product = GOAT_BY_SLUG[slug];

  if (!product) {
    notFound();
  }

  const waMessage = encodeURIComponent(
    `Hello Al-Barbari Farm! I am interested in booking the "${product.name}". Please share the price and delivery details.`
  );
  const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${waMessage}`;

  const productJsonLd = [
    buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Bakray", path: "/bakray" },
      { name: product.name, path: `/bakray/${product.slug}` },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: product.name,
      image: `${SITE_URL}${product.image}`,
      description: product.desc,
      brand: {
        "@type": "Brand",
        name: SITE_NAME,
      },
      category: "Livestock / Goats",
      offers: {
        "@type": "Offer",
        availability: "https://schema.org/InStock",
        priceCurrency: "PKR",
        url: `${SITE_URL}/bakray/${product.slug}`,
        areaServed: "Lahore, Pakistan",
      },
    },
  ];

  return (
    <div className="bg-[#fafafa] min-h-screen font-sans pb-24 md:pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-24 md:pt-32 pb-16">
        <Link
          href="/bakray"
          className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-gray-500 hover:text-[#12823b] transition-colors mb-8 md:mb-12 group w-max"
        >
          <FaArrowLeft className="transform group-hover:-translate-x-1 transition-transform" />
          Back to Collection
        </Link>

        <div className="flex flex-col lg:flex-row gap-10 xl:gap-16">
          <div className="w-full lg:w-1/2 flex flex-col gap-4">
            <div className="relative w-full aspect-[4/5] md:aspect-square bg-white rounded-3xl overflow-hidden shadow-[0_10px_40px_rgba(0,0,0,0.08)] border border-gray-100">
              <div className="absolute top-6 left-6 z-20 bg-[#ffc222] text-[#0a1a0f] text-xs font-black uppercase tracking-widest py-2 px-4 rounded-full shadow-lg">
                {product.tag}
              </div>
              <Image
                src={product.image}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transform hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a1a0f]/30 to-transparent pointer-events-none" />
            </div>

            <div className="hidden lg:grid grid-cols-2 gap-4 mt-4">
              <div className="bg-white p-4 rounded-2xl border border-gray-100 flex items-center gap-3 shadow-sm">
                <FaShieldAlt className="text-2xl text-[#12823b]" />
                <div>
                  <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">
                    Guarantee
                  </p>
                  <p className="text-sm font-bold text-[#0a1a0f]">
                    100% Healthy
                  </p>
                </div>
              </div>
              <div className="bg-white p-4 rounded-2xl border border-gray-100 flex items-center gap-3 shadow-sm">
                <FaTruck className="text-2xl text-[#12823b]" />
                <div>
                  <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">
                    Transport
                  </p>
                  <p className="text-sm font-bold text-[#0a1a0f]">
                    Safe Delivery
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full lg:w-1/2 flex flex-col">
            <div className="flex items-center gap-2 mb-3">
              <FaCheckCircle className="text-[#12823b] text-lg" />
              <span className="text-[#12823b] font-bold tracking-[0.1em] uppercase text-xs">
                Verified Pure Breed
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#0a1a0f] font-serif mb-6 leading-tight">
              {product.name}
            </h1>

            <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-8 md:mb-10">
              {product.desc}
            </p>

            <div className="grid grid-cols-2 gap-4 md:gap-6 mb-10">
              {[
                {
                  icon: FaWeightHanging,
                  label: "Live Weight",
                  value: product.weight,
                },
                { icon: FaRegCalendarAlt, label: "Age", value: product.age },
                { icon: FaTooth, label: "Teeth", value: product.teeth },
                { icon: FaLeaf, label: "Diet", value: product.diet },
              ].map((spec, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-gray-100 rounded-2xl p-4 md:p-5 flex flex-col gap-3 shadow-[0_4px_15px_rgba(0,0,0,0.03)] hover:border-[#12823b]/30 transition-colors"
                >
                  <spec.icon className="text-2xl text-[#ffc222]" />
                  <div>
                    <p className="text-[10px] md:text-xs text-gray-500 font-bold uppercase tracking-widest mb-1">
                      {spec.label}
                    </p>
                    <p className="text-sm md:text-base font-bold text-[#0a1a0f]">
                      {spec.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-[#0a1a0f] rounded-3xl p-6 md:p-8 relative overflow-hidden shadow-2xl mt-auto hidden md:block">
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#12823b] rounded-full blur-2xl opacity-50" />

              <div className="relative z-10 flex flex-col xl:flex-row items-center justify-between gap-6">
                <div>
                  <p className="text-[#ffc222] font-bold uppercase tracking-widest text-xs mb-1">
                    Pricing & Availability
                  </p>
                  <p className="text-white text-lg font-medium">
                    Contact for current market rates.
                  </p>
                </div>
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full xl:w-auto flex items-center justify-center gap-3 bg-[#12823b] text-white py-4 px-8 rounded-xl font-bold uppercase tracking-widest hover:bg-[#ffc222] hover:text-[#0a1a0f] transition-all duration-300 shadow-lg transform hover:-translate-y-1"
                >
                  <FaWhatsapp className="text-2xl" />
                  Book Now
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-8 lg:hidden">
              <div className="bg-white p-3 rounded-xl border border-gray-100 flex items-center gap-2 shadow-sm">
                <FaShieldAlt className="text-xl text-[#12823b]" />
                <p className="text-xs font-bold text-[#0a1a0f]">100% Healthy</p>
              </div>
              <div className="bg-white p-3 rounded-xl border border-gray-100 flex items-center gap-2 shadow-sm">
                <FaTruck className="text-xl text-[#12823b]" />
                <p className="text-xs font-bold text-[#0a1a0f]">
                  Safe Delivery
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 p-4 pb-safe z-50 md:hidden shadow-[0_-10px_20px_rgba(0,0,0,0.05)]">
        <a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-center gap-2 bg-[#12823b] text-white py-3.5 px-4 rounded-xl font-bold uppercase tracking-widest text-sm shadow-md active:scale-95 transition-transform"
        >
          <FaWhatsapp className="text-xl" />
          Book on WhatsApp
        </a>
      </div>
    </div>
  );
}