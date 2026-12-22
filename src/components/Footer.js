import Link from "next/link";
import { Facebook, Instagram, Youtube, Mail, Phone, MapPin } from "lucide-react";

export default function Footer({ dict, locale }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-background-light pt-20 pb-10 border-t border-white/5 overflow-hidden">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="gradient-blob bg-primary-700/10 w-[500px] h-[500px] bottom-0 left-[20%]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* Company Info */}
          <div className="flex flex-col gap-6">
            <Link href={`/${locale}/`} prefetch={false} className="flex items-center gap-2 mb-2">
              <div className="bg-white px-3 py-1 rounded-xl flex items-center justify-center h-14 sm:h-16 w-[150px] sm:w-[180px] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/new-tuwa-logo.webp"
                  alt="Tuwa Business Solutions Logo - Business Setup & PRO Services Qatar"
                  title="Tuwa Business Solutions Qatar"
                  width={180}
                  height={64}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain scale-[1.35]"
                />
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              {dict?.description || "Trusted. Professional. Reliable. Empowering entrepreneurs, startups, and enterprises to establish and grow in Qatar with expert corporate solutions."}
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.facebook.com/tuwatranslations/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Tuwa Business Solutions on Facebook"
                className="w-10 h-10 rounded-full glass flex items-center justify-center text-gray-300 hover:text-white hover:bg-[#1877F2] transition-all"
              >
                <Facebook size={18} aria-hidden="true" />
                <span className="sr-only">Facebook</span>
              </a>
              <a
                href="https://www.instagram.com/tuwa.business_services/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Tuwa Business Solutions on Instagram"
                className="w-10 h-10 rounded-full glass flex items-center justify-center text-gray-300 hover:text-white hover:bg-[#E4405F] transition-all"
              >
                <Instagram size={18} aria-hidden="true" />
                <span className="sr-only">Instagram</span>
              </a>
              <a
                href="https://www.youtube.com/@TUWATRANSLATIONS"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Subscribe to Tuwa Business Solutions on YouTube"
                className="w-10 h-10 rounded-full glass flex items-center justify-center text-gray-300 hover:text-white hover:bg-[#FF0000] transition-all"
              >
                <Youtube size={18} aria-hidden="true" />
                <span className="sr-only">YouTube</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="text-white font-semibold mb-8 text-lg relative inline-block">
              {dict?.quick_links || "Quick Links"}
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-primary-500 rounded-full"></span>
            </h2>
            <ul className="flex flex-col gap-4">
              {[
                { name: dict?.quick_links_about || "About Us", href: `/${locale}/about-us/` },
                { name: dict?.quick_links_process || "Our Process", href: `/${locale}/our-process/` },
                { name: dict?.quick_links_industries || "Industries We Serve", href: `/${locale}/industries-we-serve/` },
                { name: dict?.quick_links_careers || "Careers", href: `/${locale}/careers/` },
                { name: dict?.quick_links_blog || "Blog", href: `/${locale}/blog/` }
              ].map((item) => (
                <li key={item.name} className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-gray-600 shrink-0"></div>
                  <Link href={item.href} prefetch={false} className="text-gray-400 hover:text-primary-400 text-sm transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h2 className="text-white font-semibold mb-8 text-lg relative inline-block">
              {dict?.services_title || "Our Services"}
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-primary-500 rounded-full"></span>
            </h2>
            <ul className="flex flex-col gap-4">
              {[
                { name: dict?.services_list_1 || 'Business Setup Qatar', href: `/${locale}/services/business-setup-agency-in-qatar/` },
                { name: dict?.services_list_2 || 'PRO Services', href: `/${locale}/services/pro-services-company-in-qatar/` },
                { name: dict?.services_list_3 || 'Certified Legal Translation', href: `/${locale}/services/legal-translation-services-in-qatar/` },
                { name: dict?.services_list_4 || 'Document Attestation', href: `/${locale}/services/document-attestation/` },
                { name: dict?.services_list_5 || 'Debt Recovery', href: `/${locale}/services/debt-recovery-agency-in-qatar/` }
              ].map((item) => (
                <li key={item.name} className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-gray-600 shrink-0"></div>
                  <Link href={item.href} prefetch={false} className="text-gray-400 hover:text-primary-400 text-sm transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h2 className="text-white font-semibold mb-8 text-lg relative inline-block">
              {dict?.contact_title || "Contact Us"}
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-primary-500 rounded-full"></span>
            </h2>
            <ul className="flex flex-col gap-5">
              <li className="flex items-start gap-3">
                <MapPin className="text-primary-500 shrink-0 mt-0.5" size={18} />
                <a href="https://maps.app.goo.gl/gbSQ4TXG9TjGBkY16" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary-400 text-sm leading-relaxed transition-colors">
                  {dict?.address || "7H23+73C, Al Matar Al Qadeem Street, Doha, Qatar"}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-primary-500 shrink-0" size={18} />
                <a href="tel:+97477323214" className="text-gray-400 hover:text-primary-400 text-sm transition-colors">
                  +974 7732 3214
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-primary-500 shrink-0" size={18} />
                <a href="mailto:info@tuwabusiness.com" className="text-gray-400 hover:text-primary-400 text-sm transition-colors">
                  info@tuwabusiness.com
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>© {currentYear} {dict?.rights || "Tuwa Business Solutions. All rights reserved."}</p>
          <div className="flex gap-6">
            <Link href={`/${locale}/privacy/`} prefetch={false} className="hover:text-white transition-colors">{dict?.privacy || "Privacy Policy"}</Link>
            <Link href={`/${locale}/terms/`} prefetch={false} className="hover:text-white transition-colors">{dict?.terms || "Terms of Service"}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
