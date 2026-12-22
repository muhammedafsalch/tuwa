"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Globe, ChevronDown, ChevronRight, ArrowRight } from "lucide-react";
import Button from "./ui/Button";

export default function Navbar({ dict, servicesDict, locale }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef(null);
  const timeoutRef = useRef(null);

  // Generate localized path for switching languages
  const getLocalizedPath = (targetLocale) => {
    if (!pathname) return `/${targetLocale}`;
    const segments = pathname.split('/');
    segments[1] = targetLocale;
    return segments.join('/');
  };

  const servicesList = [
    { name: servicesDict?.s1?.title || "Business Setup", slug: "business-setup-agency-in-qatar" },
    { name: servicesDict?.s2?.title || "PRO Services", slug: "pro-services-company-in-qatar" },
    { name: servicesDict?.s3?.title || "Legal Translation", slug: "legal-translation-services-in-qatar" },
    { name: servicesDict?.s4?.title || "Document Attestation", slug: "document-attestation" },
    { name: servicesDict?.s5?.title || "Debt Recovery", slug: "debt-recovery-agency-in-qatar" },
    { name: servicesDict?.s6?.title || "Immigration Services", slug: "immigration-services" },
  ];

  const allServicesLabel = servicesDict?.btn || "View All Services";

  const otherNavLinks = [
    { name: dict?.about_us || "About Us", href: `/${locale}/about-us` },
    { name: dict?.blog || "Blog", href: `/${locale}/blog` },
    { name: dict?.contact || "Contact", href: `/${locale}/contact` },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [mobileMenuOpen]);

  // Close menus on route change and check hash for smooth scrolling
  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
    setLangDropdownOpen(false);

    if (typeof window !== "undefined" && window.location.hash) {
      const hash = window.location.hash.replace("#", "");
      if (hash) {
        setTimeout(() => {
          const el = document.getElementById(hash);
          if (el) {
            el.scrollIntoView({ behavior: "smooth" });
          }
        }, 150);
      }
    }
  }, [pathname]);

  // Click outside to close desktop dropdown
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setServicesOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setServicesOpen(false);
    }, 150);
  };

  const handleToggleServices = (e) => {
    e.preventDefault();
    setServicesOpen((prev) => !prev);
  };

  const handleServiceClick = () => {
    setServicesOpen(false);
    setMobileMenuOpen(false);
    setMobileServicesOpen(false);
  };

  const handleAllServicesClick = () => {
    setServicesOpen(false);
    setMobileMenuOpen(false);
    setMobileServicesOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled ? "bg-white shadow-lg py-3" : "bg-transparent py-5"
        }`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center">
          <Link href={`/${locale}/`} prefetch={false} className="relative z-50 flex items-center gap-2">
            <div className="px-3 py-1 rounded-xl flex items-center justify-center h-14 sm:h-16 w-[150px] sm:w-[180px] overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                src="/new-tuwa-logo.webp" 
                alt="Tuwa Business Solutions - Business Setup and PRO Services in Qatar" 
                title="Tuwa Business Solutions Qatar"
                width={180}
                height={64}
                className={`w-full h-full object-contain scale-[1.35] transition-all duration-300 ${!scrolled ? "brightness-0 invert" : ""}`}
              />
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {/* Services Dropdown Item */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <button
                type="button"
                onClick={handleToggleServices}
                className={`flex items-center gap-1.5 transition-colors text-sm font-bold tracking-wide focus:outline-none cursor-pointer py-1 ${
                  servicesOpen
                    ? (scrolled ? "text-primary-600" : "text-primary-400")
                    : (scrolled ? "text-gray-800 hover:text-primary-600" : "text-gray-200 hover:text-white")
                }`}
                aria-expanded={servicesOpen}
              >
                <span>{dict?.services || "Services"}</span>
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-200 ${servicesOpen ? "rotate-180 text-primary-500" : ""}`}
                />
              </button>

              <AnimatePresence>
                {servicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.16, ease: "easeOut" }}
                    className="absolute top-full left-1/2 -translate-x-1/2 pt-2.5 z-50 min-w-[270px]"
                  >
                    <div className="relative bg-white rounded-2xl shadow-[0_20px_45px_-10px_rgba(0,0,0,0.18)] border border-gray-100 py-2.5 px-1.5 text-start">
                      {/* Caret arrow pointing up */}
                      <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3.5 h-3.5 bg-white rotate-45 border-t border-l border-gray-200/90 shadow-[-2px_-2px_4px_rgba(0,0,0,0.03)]" />

                      <div className="relative z-10 flex flex-col space-y-0.5">
                        {servicesList.map((service) => (
                          <Link
                            key={service.slug}
                            href={`/${locale}/services/${service.slug}/`}
                            prefetch={false}
                            onClick={handleServiceClick}
                            className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium text-gray-700 hover:text-primary-600 hover:bg-slate-50 transition-colors group"
                          >
                            <span className="truncate">{service.name}</span>
                            <ChevronRight
                              size={14}
                              className="text-gray-400 group-hover:text-primary-600 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 rtl:rotate-180 transition-all opacity-0 group-hover:opacity-100 shrink-0 ms-2"
                            />
                          </Link>
                        ))}

                        <div className="pt-2 mt-1.5 border-t border-gray-100">
                          <Link
                            href={`/${locale}/services/`}
                            prefetch={false}
                            onClick={handleAllServicesClick}
                            className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold text-primary-600 hover:bg-primary-50 transition-colors group"
                          >
                            <span>{allServicesLabel}</span>
                            <ArrowRight
                              size={14}
                              className="group-hover:translate-x-1 rtl:group-hover:-translate-x-1 rtl:rotate-180 transition-transform shrink-0 ms-2"
                            />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Other Navigation Links */}
            {otherNavLinks.map((link) => (
              <Link
                key={link.name}
                href={`${link.href}/`}
                prefetch={false}
                className={`transition-colors text-sm font-bold tracking-wide ${
                  scrolled ? "text-gray-800 hover:text-primary-600" : "text-gray-200 hover:text-white"
                }`}
              >
                {link.name}
              </Link>
            ))}

            <Button href={`/${locale}/request-quote/`} variant="primary" className="py-2.5 px-6 text-sm">
              {dict?.request_quote || "Request Quote"}
            </Button>

            {/* Language Switcher */}
            <div className="relative z-50 ml-4 rtl:ml-0 rtl:mr-4">
              <button 
                type="button"
                aria-label="Select website language"
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className={`flex items-center gap-2 transition-colors ${
                  scrolled ? "text-gray-800 hover:text-primary-600" : "text-gray-300 hover:text-white"
                }`}
              >
                <Globe size={20} />
                <span className="text-sm font-bold uppercase">{locale}</span>
              </button>
              
              <AnimatePresence>
                {langDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 rtl:right-auto rtl:left-0 mt-4 py-2 w-36 bg-[#0B1120] border border-white/10 rounded-xl shadow-2xl overflow-hidden"
                  >
                    {[
                      { code: 'en', label: 'English' },
                      { code: 'ar', label: 'العربية' },
                      { code: 'ml', label: 'മലയാളം' }
                    ].map((lang) => (
                      <Link 
                        key={lang.code}
                        href={getLocalizedPath(lang.code)}
                        prefetch={false}
                        onClick={() => setLangDropdownOpen(false)}
                        className={`block px-4 py-2 text-sm transition-colors ${locale === lang.code ? 'text-primary-400 font-bold bg-white/5' : 'text-gray-300 hover:text-white hover:bg-white/5'}`}
                      >
                        {lang.label}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* Mobile Toggle */}
          <button
            className={`lg:hidden relative z-50 p-2 ${scrolled ? "text-gray-900" : "text-white"}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </header>

      {/* Fullscreen Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { delay: 0.3 } }}
            className="fixed inset-0 z-40 bg-[#070B17]/95 backdrop-blur-2xl flex flex-col justify-start pt-24 pb-12 px-6 overflow-y-auto"
          >
            {/* Background elements for mobile menu */}
            <div className="absolute inset-0 z-[-1] overflow-hidden pointer-events-none">
              <div className="gradient-blob bg-primary-600/30 w-[300px] h-[300px] top-[10%] right-[-100px]" />
              <div className="gradient-blob bg-accent-500/20 w-[400px] h-[400px] bottom-[10%] left-[-150px] animation-delay-2000" />
            </div>

            <nav className="flex flex-col gap-5 mt-4 max-w-lg mx-auto w-full">
              {/* Services Accordion Item */}
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ delay: 0.1, duration: 0.3 }}
                className="border-b border-white/10 pb-4"
              >
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                  className="flex items-center justify-between w-full text-3xl sm:text-4xl font-bold text-white hover:text-primary-400 transition-colors text-start"
                >
                  <span>{dict?.services || "Services"}</span>
                  <ChevronDown
                    size={28}
                    className={`text-primary-400 transition-transform duration-300 ${
                      mobileServicesOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {mobileServicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden flex flex-col space-y-2 pt-3 ps-3 border-s-2 border-primary-500/40 ms-2 mt-3"
                    >
                      {servicesList.map((service) => (
                        <Link
                          key={service.slug}
                          href={`/${locale}/services/${service.slug}/`}
                          prefetch={false}
                          onClick={handleServiceClick}
                          className="text-base sm:text-lg font-medium text-gray-300 hover:text-white py-2 flex items-center justify-between transition-colors"
                        >
                          <span>{service.name}</span>
                          <ChevronRight size={16} className="text-gray-500 rtl:rotate-180" />
                        </Link>
                      ))}
                      <Link
                        href={`/${locale}/services/`}
                        prefetch={false}
                        onClick={handleAllServicesClick}
                        className="text-base sm:text-lg font-semibold text-primary-400 hover:text-white transition-colors py-2.5 pt-3 border-t border-white/10 flex items-center gap-2"
                      >
                        <span>{allServicesLabel}</span>
                        <ArrowRight size={16} className="rtl:rotate-180" />
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Other Navigation Links */}
              {otherNavLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ delay: 0.15 + i * 0.05, duration: 0.3 }}
                  className="border-b border-white/10 pb-4"
                >
                  <Link
                    href={`${link.href}/`}
                    prefetch={false}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-3xl sm:text-4xl font-bold text-white block hover:text-primary-400 transition-colors"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}

              {/* Mobile Language Switcher */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ delay: 0.35 }}
                className="flex items-center gap-3 pt-3"
              >
                <Globe size={20} className="text-primary-400" />
                <span className="text-sm font-semibold text-gray-400">Language:</span>
                <div className="flex items-center gap-2">
                  {[
                    { code: 'en', label: 'EN' },
                    { code: 'ar', label: 'العربية' },
                    { code: 'ml', label: 'മലയാളം' }
                  ].map((lang) => (
                    <Link
                      key={lang.code}
                      href={getLocalizedPath(lang.code)}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`px-3 py-1 rounded-lg text-sm font-bold transition-colors ${
                        locale === lang.code
                          ? "bg-primary-500 text-white shadow-md shadow-primary-500/20"
                          : "bg-white/5 text-gray-300 hover:text-white hover:bg-white/10"
                      }`}
                    >
                      {lang.label}
                    </Link>
                  ))}
                </div>
              </motion.div>

              {/* Request a Quote Button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ delay: 0.4 }}
                className="mt-6"
              >
                <Button href={`/${locale}/request-quote`} onClick={() => setMobileMenuOpen(false)} className="w-full text-center justify-center">
                  {dict?.request_quote || "Request a Quote"}
                </Button>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
