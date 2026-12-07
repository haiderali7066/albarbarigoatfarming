import Link from "next/link";

export default function NotFound() {
  return (
    <section className="min-h-[70vh] flex items-center justify-center px-4 pt-32 pb-20 bg-[#f8faf9]">
      <div className="max-w-lg w-full bg-white rounded-3xl p-8 sm:p-12 text-center shadow-sm border border-gray-100">
        <span className="inline-block px-4 py-1.5 rounded-full bg-[#ffc222]/20 text-[#0a1a0f] text-xs font-bold uppercase tracking-widest mb-4">
          404 — Page Not Found
        </span>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#0a1a0f] mb-4">
          This page doesn&apos;t exist
        </h1>
        <p className="text-gray-600 text-sm sm:text-base mb-8 leading-relaxed">
          The page you are looking for may have been moved or removed. Explore our purebred livestock collection or return home.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#12823b] text-white font-bold text-sm hover:bg-[#0e6b30] transition-colors"
          >
            Back to Home
          </Link>
          <Link
            href="/bakray"
            className="w-full sm:w-auto px-7 py-3.5 rounded-full border border-gray-200 text-[#0a1a0f] font-bold text-sm hover:border-[#12823b] transition-colors"
          >
            Browse Bakray
          </Link>
        </div>
      </div>
    </section>
  );
}
