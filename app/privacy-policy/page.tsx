import type { Metadata } from "next";
import Link from "next/link";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "Read how AL Barbari Goat Farming collects, uses, and protects your contact and order details when arranging livestock, Aqeeqah, and Sadqah services.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#f8faf9] font-sans text-[#0a1a0f] pt-[120px] pb-24 px-6">
      <div className="max-w-4xl mx-auto bg-white rounded-[32px] border border-gray-100 shadow-sm p-8 md:p-14">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#12823b] block mb-3">
          Legal Information
        </span>
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-[#0a1a0f] mb-6">
          Privacy Policy
        </h1>
        <p className="text-gray-600 leading-relaxed mb-8">
          AL Barbari Goat Farming respects your privacy. This policy explains
          what information we receive when you contact us or place livestock,
          Aqeeqah, Sadqah, or Qurbani bookings in Lahore.
        </p>

        <div className="space-y-8 text-gray-600 leading-relaxed">
          <section>
            <h2 className="text-2xl font-serif font-bold text-[#0a1a0f] mb-3">
              Information We Collect
            </h2>
            <p>
              When you reach out via our contact forms, booking forms, phone, or
              WhatsApp, we only receive the details you choose to share—such as
              your name, phone number, delivery address in Lahore, and specific
              service notes (for example, names to recite during Aqeeqah).
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif font-bold text-[#0a1a0f] mb-3">
              How We Use Your Information
            </h2>
            <p>
              Your details are used solely to coordinate goat selection,
              veterinary verification, Shariah-compliant slaughtering, video
              confirmations, meat distribution, and doorstep delivery. We never
              sell or rent your personal contact information to third parties.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif font-bold text-[#0a1a0f] mb-3">
              Contact Us
            </h2>
            <p>
              For privacy questions or data removal requests, email us at{" "}
              <a
                href="mailto:infoalbarbarigoatfarming@gmail.com"
                className="text-[#12823b] font-semibold underline"
              >
                infoalbarbarigoatfarming@gmail.com
              </a>{" "}
              or visit our{" "}
              <Link href="/contact" className="text-[#12823b] font-semibold underline">
                Contact page
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
