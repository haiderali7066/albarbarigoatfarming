import type { Metadata } from "next";
import Link from "next/link";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms & Conditions",
  description:
    "Review the service terms and conditions for livestock purchases, Aqeeqah, Sadqah, and doorstep delivery with AL Barbari Goat Farming in Lahore.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#f8faf9] font-sans text-[#0a1a0f] pt-[120px] pb-24 px-6">
      <div className="max-w-4xl mx-auto bg-white rounded-[32px] border border-gray-100 shadow-sm p-8 md:p-14">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#12823b] block mb-3">
          Service Guidelines
        </span>
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-[#0a1a0f] mb-6">
          Terms &amp; Conditions
        </h1>
        <p className="text-gray-600 leading-relaxed mb-8">
          These terms outline how livestock purchases, Aqeeqah, Sadqah, and
          Qurbani bookings are arranged with AL Barbari Goat Farming.
        </p>

        <div className="space-y-8 text-gray-600 leading-relaxed">
          <section>
            <h2 className="text-2xl font-serif font-bold text-[#0a1a0f] mb-3">
              Livestock Availability &amp; Pricing
            </h2>
            <p>
              All goats are subject to live availability and current market weight
              estimates. Final animal selection and confirmed pricing are shared
              with you directly via WhatsApp or in person at our Lahore farm
              before booking confirmation.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif font-bold text-[#0a1a0f] mb-3">
              Aqeeqah, Sadqah &amp; Delivery Arrangements
            </h2>
            <p>
              Slaughtering, video proof, charity distribution, and home delivery
              across Lahore are scheduled according to the options agreed upon
              at the time of booking.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif font-bold text-[#0a1a0f] mb-3">
              Questions &amp; Support
            </h2>
            <p>
              If you have questions about an active booking, please reach out on
              our{" "}
              <Link href="/contact" className="text-[#12823b] font-semibold underline">
                Contact page
              </Link>{" "}
              or call +92 328 0425087.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
