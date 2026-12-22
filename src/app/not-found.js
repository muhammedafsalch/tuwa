import Link from "next/link";
import { ArrowLeft, Home, Briefcase, Phone, BookOpen } from "lucide-react";

export const metadata = {
  title: "Page Not Found (404) | Tuwa Business Solutions",
  description: "The page you are looking for could not be found. Explore our Business Setup, PRO Services, Legal Translation, and Debt Recovery solutions in Qatar.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <html lang="en">
      <body className="antialiased bg-[#070B17] text-white min-h-screen flex flex-col items-center justify-center px-6 py-16 font-sans">
        <div className="max-w-xl w-full text-center bg-white/[0.04] border border-white/10 rounded-3xl p-8 sm:p-12 shadow-2xl">
          <p className="text-sm font-bold uppercase tracking-widest text-[#22D3EE] mb-4">
            Error 404
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Page Not Found
          </h1>
          <p className="text-gray-300 text-base sm:text-lg mb-8 leading-relaxed">
            The page you requested could not be found or may have moved. Use the links below to explore Tuwa Business Solutions in Qatar.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
            <Link
              href="/en/"
              prefetch={false}
              className="inline-flex items-center justify-center gap-2 bg-[#0891B2] hover:bg-[#06B6D4] text-white font-semibold px-6 py-3.5 rounded-full transition-colors"
            >
              <Home size={18} />
              Go to Homepage
            </Link>
            <Link
              href="/en/contact/"
              prefetch={false}
              className="inline-flex items-center justify-center gap-2 border border-[#06B6D4] text-[#22D3EE] hover:bg-[#06B6D4]/10 font-semibold px-6 py-3.5 rounded-full transition-colors"
            >
              <Phone size={18} />
              Contact Us
            </Link>
          </div>

          <div className="pt-6 border-t border-white/10 flex flex-wrap justify-center gap-6 text-sm text-gray-400">
            <Link href="/en/services/" prefetch={false} className="inline-flex items-center gap-1.5 hover:text-[#22D3EE] transition-colors">
              <Briefcase size={15} />
              All Services
            </Link>
            <Link href="/en/blog/" prefetch={false} className="inline-flex items-center gap-1.5 hover:text-[#22D3EE] transition-colors">
              <BookOpen size={15} />
              Business Blog
            </Link>
            <Link href="/en/request-quote/" prefetch={false} className="inline-flex items-center gap-1.5 hover:text-[#22D3EE] transition-colors">
              <ArrowLeft size={15} />
              Request Quote
            </Link>
          </div>
        </div>
      </body>
    </html>
  );
}
