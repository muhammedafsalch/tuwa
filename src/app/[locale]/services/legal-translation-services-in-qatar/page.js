import Image from "next/image";
import Button from "@/components/ui/Button";
import GlassCard from "@/components/ui/GlassCard";
import Reveal from "@/components/animations/Reveal";
import { CheckCircle2, FileText, Briefcase, HeartPulse, Settings, GraduationCap, Scale, Building2, Globe, FileCheck, ArrowRight, ArrowUpRight, Phone, MessageCircle, Star, ShieldCheck, Award, Upload, Search, Calculator, CheckSquare, PackageCheck } from "lucide-react";
import Link from "next/link";
import FAQAccordion from "@/components/ui/FAQAccordion";
import { getDictionary } from "@/i18n/getDictionary";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  
  let title = "Certified Legal Translation Services in Qatar | Tuwa Business";
  let description = "Need legal translation services in Qatar? Get accurate translations for legal, personal, business, and official documents, tailored to your requirements.";

  return {
    title,
    description,
    alternates: {
      canonical: `https://www.tuwabusiness.com/${locale}/services/legal-translation-services-in-qatar/`,
      languages: {
        'en': 'https://www.tuwabusiness.com/en/services/legal-translation-services-in-qatar/',
        'ar': 'https://www.tuwabusiness.com/ar/services/legal-translation-services-in-qatar/',
        'ml': 'https://www.tuwabusiness.com/ml/services/legal-translation-services-in-qatar/',
        'x-default': 'https://www.tuwabusiness.com/en/services/legal-translation-services-in-qatar/',
      }
    },
    openGraph: {
      title,
      description,
      url: `https://www.tuwabusiness.com/${locale}/services/legal-translation-services-in-qatar/`,
    }
  };
}

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ar' }, { locale: 'ml' }];
}

export default async function LegalTranslationPage({ params }) {
  const { locale } = await params;
  const dictObj = await getDictionary(locale);
  const dict = dictObj.legal_translation_page || dictObj.home;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Certified Legal Translation Services in Qatar",
    "serviceType": "Legal Translation",
    "provider": { "@id": "https://www.tuwabusiness.com/#organization" },
    "areaServed": { "@type": "Country", "name": "Qatar" },
    "description": "Need legal translation services in Qatar? Get accurate translations for legal, personal, business, and official documents, tailored to your requirements.",
    "url": `https://www.tuwabusiness.com/${locale}/services/legal-translation-services-in-qatar/`,
    ...(dict?.reviews?.items?.length ? {
      "review": dict.reviews.items.map((r) => ({
        "@type": "Review",
        "author": { "@type": "Person", "name": r.name },
        "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
        "reviewBody": r.quote
      }))
    } : {})
  };

  const faqSchema = dict?.faq?.items?.length ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": dict.faq.items.map((item) => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": { "@type": "Answer", "text": item.answer }
    }))
  } : null;

  return (
    <div className="flex flex-col gap-24 lg:gap-32 pb-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />}
      {/* Section 1 - Hero Section */}
      <section className="relative min-h-[85vh] lg:min-h-[80vh] flex items-center pt-32 pb-16 lg:pt-28 lg:pb-12 overflow-hidden">
        <div className="container max-w-7xl mx-auto px-6 lg:px-12 xl:px-20 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 xl:gap-20 items-center">
            <div className="max-w-2xl mx-auto lg:mx-0 text-center lg:text-left">
              <Reveal delay={0.1}>
                <h1 className="text-5xl sm:text-6xl lg:text-6xl xl:text-[4.5rem] font-bold leading-tight mb-4 lg:mb-6 text-white text-gradient-premium">
                  {dict?.hero?.title || "Trusted Legal Translation Services in Qatar"}
                </h1>
                <p className="text-2xl sm:text-3xl text-primary-400 font-semibold mb-4 lg:mb-6">
                  {dict?.hero?.copy || "When Accuracy Is Not Optional"}
                </p>
                <p className="text-lg sm:text-xl text-gray-300 mb-8 lg:mb-10 leading-relaxed max-w-xl mx-auto lg:mx-0">
                  {dict?.hero?.desc || "Professional translation services for documents across personal, legal, business, and official needs."}
                </p>
              </Reveal>

              <Reveal delay={0.3}>
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 lg:gap-6">
                  <Button href="#about-services" variant="primary" className="w-full sm:w-auto text-base px-8 py-4">
                    {dict?.hero?.btn_1 || "Know More"}
                  </Button>
                  <Button href="#cta" variant="outline" className="w-full sm:w-auto text-base px-8 py-4">
                    {dict?.hero?.btn_2 || "Connect With Us"}
                  </Button>
                </div>
              </Reveal>
            </div>

            <div className="relative mt-8 lg:mt-0 lg:h-[500px] xl:h-[550px] flex items-center justify-center">
              <Reveal delay={0.4} width="100%">
                <div className="relative w-full aspect-square max-w-md lg:max-w-[400px] xl:max-w-lg mx-auto">
                  <div className="absolute inset-0 bg-primary-600/30 rounded-full blur-[100px] pointer-events-none" />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img 
                    src="/images/legal_translation_hero_minimal.webp" 
                    alt="Certified Legal Translation Services in Qatar - Tuwa Business Solutions" 
                    title="Legal Translation Services in Doha, Qatar"
                    width={850}
                    height={850}
                    loading="eager"
                    fetchPriority="high"
                    decoding="sync"
                    className="relative z-10 w-full h-full object-cover rounded-[2rem] border border-white/10 shadow-2xl shadow-primary-500/20"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2 - About Services */}
      <section id="about-services" className="container max-w-7xl mx-auto px-6 lg:px-12 xl:px-20 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <Reveal>
              <h2 className="text-3xl lg:text-5xl font-bold text-white mb-4">{dict?.about?.title}</h2>
              <h3 className="text-xl text-primary-400 font-semibold mb-6">{dict?.about?.subtitle}</h3>
              <p className="text-gray-300 text-lg mb-6 leading-relaxed font-medium">
                {dict?.about?.desc}
              </p>
              <p className="text-gray-400 leading-relaxed">
                {dict?.about?.content}
              </p>
            </Reveal>
          </div>
          <div className="lg:w-1/2 w-full grid grid-cols-2 gap-4">
             <GlassCard className="p-6 flex flex-col items-center justify-center text-center">
               <ShieldCheck size={40} className="text-primary-400 mb-4" />
               <span className="text-white font-bold">Accuracy</span>
             </GlassCard>
             <GlassCard className="p-6 flex flex-col items-center justify-center text-center">
               <FileCheck size={40} className="text-primary-400 mb-4" />
               <span className="text-white font-bold">Clarity</span>
             </GlassCard>
             <GlassCard className="p-6 flex flex-col items-center justify-center text-center">
               <Award size={40} className="text-primary-400 mb-4" />
               <span className="text-white font-bold">Quality</span>
             </GlassCard>
             <GlassCard className="p-6 flex flex-col items-center justify-center text-center">
               <Star size={40} className="text-primary-400 mb-4" />
               <span className="text-white font-bold">Experience</span>
             </GlassCard>
          </div>
        </div>
      </section>

      {/* Section 3 - Services */}
      <section className="container max-w-7xl mx-auto px-6 lg:px-12 xl:px-20 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Reveal>
            <h2 className="text-3xl lg:text-5xl font-bold mb-4">{dict?.services?.title}</h2>
            <h3 className="text-xl text-primary-400 font-semibold mb-4">{dict?.services?.subtitle}</h3>
            <p className="text-gray-400">{dict?.services?.desc}</p>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {dict?.services?.items?.map((service, i) => (
            <Reveal key={i} delay={i * 0.1} fullHeight>
              <GlassCard className="group h-full flex flex-col hover:border-primary-500/50">
                <div className="w-12 h-12 rounded-xl bg-primary-500/10 flex items-center justify-center text-primary-400 mb-6 group-hover:scale-110 group-hover:bg-primary-500 group-hover:text-white transition-all duration-300">
                  <FileText size={24} />
                </div>
                <h3 className="text-lg font-bold text-white mb-3 group-hover:text-primary-400 transition-colors">{service.title}</h3>
                <p className="text-gray-400 text-sm flex-grow">{service.desc}</p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Section 4 - USP/Why Choose Us */}
      <section className="relative bg-white/5 border-y border-white/10">
        <div className="container max-w-7xl mx-auto px-6 lg:px-12 xl:px-20 py-24 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Reveal>
              <h2 className="text-3xl lg:text-5xl font-bold mb-4">{dict?.why?.title}</h2>
              <h3 className="text-xl text-primary-400 font-semibold mb-4">{dict?.why?.subtitle}</h3>
              <p className="text-gray-400">{dict?.why?.desc}</p>
            </Reveal>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {dict?.why?.items?.map((item, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div className="flex flex-col items-center justify-center text-center">
                  <div className="w-16 h-16 rounded-full glass mb-4 flex items-center justify-center text-primary-400 border border-primary-500/30">
                    <CheckCircle2 size={28} />
                  </div>
                  <h4 className="text-white font-bold mb-2">{item.title}</h4>
                  <p className="text-gray-400 text-sm">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5 - Languages */}
      <section className="container max-w-7xl mx-auto px-6 lg:px-12 xl:px-20 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Reveal>
            <h2 className="text-3xl lg:text-5xl font-bold mb-4">{dict?.languages?.title}</h2>
            <h3 className="text-xl text-primary-400 font-semibold mb-4">{dict?.languages?.subtitle}</h3>
            <p className="text-gray-400">{dict?.languages?.desc}</p>
          </Reveal>
        </div>
        
        <div className="flex flex-wrap justify-center gap-6">
          {dict?.languages?.items?.map((lang, i) => (
            <Reveal key={i} delay={i * 0.1} width="auto">
              <div className="bg-white/10 border border-white/20 px-8 py-4 rounded-full text-white font-bold text-lg flex items-center gap-3">
                <Globe size={20} className="text-primary-400" />
                {lang}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Section 6 - Documents Translated */}
      <section className="container max-w-7xl mx-auto px-6 lg:px-12 xl:px-20 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Reveal>
            <h2 className="text-3xl lg:text-5xl font-bold mb-4">{dict?.documents?.title}</h2>
            <h3 className="text-xl text-primary-400 font-semibold mb-4">{dict?.documents?.subtitle}</h3>
            <p className="text-gray-400">{dict?.documents?.desc}</p>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {dict?.documents?.categories?.map((cat, i) => (
            <Reveal key={i} delay={i * 0.1} fullHeight>
              <GlassCard className="h-full flex flex-col">
                <h4 className="text-xl font-bold text-white mb-6 pb-4 border-b border-white/10">{cat.title}</h4>
                <ul className="space-y-3 flex-grow">
                  {cat.items?.map((item, j) => (
                    <li key={j} className="flex items-start gap-3 text-gray-300">
                      <div className="mt-1 flex-shrink-0">
                        <CheckCircle2 size={16} className="text-primary-400" />
                      </div>
                      <span className="text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Reveal delay={0.2} width="auto">
            <Button href="tel:+97477323214" variant="primary" className="px-8 py-4 text-lg font-semibold shadow-lg shadow-primary-500/20">
              Contact Now: +974 7732 3214
            </Button>
          </Reveal>
        </div>
      </section>

      {/* Section 7 - The process */}
      <section className="container max-w-7xl mx-auto px-6 lg:px-12 xl:px-20 relative z-10">
        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 lg:p-16">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Reveal>
              <h2 className="text-3xl lg:text-5xl font-bold mb-4">{dict?.process?.title}</h2>
              <h3 className="text-xl text-primary-400 font-semibold mb-4">{dict?.process?.subtitle}</h3>
              <p className="text-gray-400">{dict?.process?.desc}</p>
            </Reveal>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 relative">
            {dict?.process?.steps?.map((step, i) => {
              const icons = [Upload, Search, Calculator, CheckSquare, Settings, PackageCheck];
              const Icon = icons[i % icons.length];
              return (
                <Reveal key={i} delay={i * 0.1} fullHeight>
                  <div className="relative z-10 bg-black/40 p-6 rounded-2xl border border-white/10 hover:border-primary-500/30 transition-colors h-full flex flex-col">
                    <div className="text-6xl sm:text-7xl lg:text-8xl font-black text-white/5 absolute top-2 right-4 select-none pointer-events-none font-mono">
                      0{i + 1}
                    </div>
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-12 h-12 rounded-full bg-primary-500 text-white font-bold flex items-center justify-center text-xl shadow-lg shadow-primary-500/30">
                        {i + 1}
                      </div>
                      <div className="text-primary-400 p-2 bg-primary-500/10 rounded-xl">
                        <Icon size={24} />
                      </div>
                    </div>
                    <h4 className="text-lg font-bold text-white mb-2">{step.title}</h4>
                    <p className="text-gray-400 text-sm flex-grow">{step.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 8 - Accepted By */}
      <section className="container max-w-7xl mx-auto px-6 lg:px-12 xl:px-20 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <Reveal>
            <h2 className="text-3xl lg:text-5xl font-bold mb-4">{dict?.accepted?.title}</h2>
            <h3 className="text-xl text-primary-400 font-semibold mb-4">{dict?.accepted?.subtitle}</h3>
            <p className="text-gray-400">{dict?.accepted?.desc}</p>
          </Reveal>
        </div>
        
        <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
          {dict?.accepted?.items?.map((item, i) => (
            <Reveal key={i} delay={i * 0.05} width="auto">
              <div className="bg-white/5 border border-white/10 hover:border-primary-500/50 px-6 py-3 rounded-xl text-gray-300 font-medium text-center transition-colors">
                {item}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Section 9 - Reviews */}
      <section className="container max-w-7xl mx-auto px-6 lg:px-12 xl:px-20 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Reveal>
            <h2 className="text-3xl lg:text-5xl font-bold mb-4">{dict?.reviews?.title || "Client Reviews"}</h2>
            <h3 className="text-xl text-primary-400 font-semibold mb-4">{dict?.reviews?.subtitle || "Hear From Our Clients"}</h3>
            <p className="text-gray-400 mb-6">{dict?.reviews?.desc || "Discover how clients value our certified translation services in Qatar."}</p>
            <div className="flex justify-center">
              <a
                href="https://maps.app.goo.gl/gbSQ4TXG9TjGBkY16"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-sm text-gray-200 hover:text-white hover:border-primary-500/50 transition-all shadow-md group"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                <span className="font-semibold text-yellow-400">5.0 ★</span>
                <span>Rated on Google</span>
                <span className="text-gray-400 group-hover:text-primary-400 underline underline-offset-2 ml-1">View Google Profile</span>
                <ArrowUpRight size={14} className="text-primary-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {dict?.reviews?.items?.map((review, i) => (
            <Reveal key={i} delay={i * 0.1} fullHeight>
              <GlassCard className="p-6 sm:p-8 h-full flex flex-col group hover:border-primary-500/30">
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white font-bold text-lg sm:text-xl uppercase shadow-inner">
                      {review.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="text-white font-bold text-sm sm:text-base leading-tight mb-1">{review.name}</h4>
                      <div className="text-gray-400 text-xs">2 months ago</div>
                    </div>
                  </div>
                  <a 
                    href="https://maps.app.goo.gl/gbSQ4TXG9TjGBkY16" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    title="View on Google Business Profile" 
                    className="flex-shrink-0 opacity-90 hover:opacity-100 hover:scale-110 transition-all"
                  >
                    <svg viewBox="0 0 24 24" width="24" height="24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                    </svg>
                  </a>
                </div>
                <div className="flex text-yellow-400 mb-4 drop-shadow-[0_0_8px_rgba(250,204,21,0.5)]">
                  {[...Array(5)].map((_, j) => <Star key={j} size={16} fill="currentColor" />)}
                </div>
                <p className="text-gray-300 text-sm sm:text-base italic flex-grow">"{review.quote}"</p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Section 10 - CTA */}
      <section id="cta" className="relative z-10 py-12">
        <div className="container max-w-7xl mx-auto px-6 lg:px-12 xl:px-20">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-r from-primary-900/80 via-[#1E1450]/90 to-[#0A1128] border border-primary-500/30 shadow-[0_0_80px_rgba(109,76,255,0.15)]">
              {/* Background ambient elements */}
              <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute -top-32 -left-32 w-96 h-96 bg-primary-500/20 rounded-full blur-[80px]"></div>
                <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-blue-500/20 rounded-full blur-[80px]"></div>
              </div>

              <div className="relative z-10 p-10 sm:p-14 lg:p-20 flex flex-col xl:flex-row items-center justify-between gap-12">
                <div className="text-center xl:text-left max-w-3xl">
                  <div className="flex items-center justify-center xl:justify-start gap-2 mb-4">
                    <div className="w-8 h-1 bg-primary-500 rounded-full"></div>
                    <span className="text-primary-400 font-bold tracking-widest uppercase text-sm">Get In Touch</span>
                  </div>
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-6 leading-tight">
                    {dict?.cta?.subtitle || "Don't let translation delays hold you back"}
                  </h2>
                  <p className="text-gray-300 text-lg sm:text-xl leading-relaxed">
                    {dict?.cta?.desc || "Get professional document translation with a process designed around your requirements."}
                  </p>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4 w-full xl:w-auto shrink-0">
                  <a
                    href="https://wa.me/97477323214"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-1 items-center justify-center gap-3 bg-[#25D366] hover:bg-[#1ebd5b] text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg shadow-[#25D366]/20 hover:shadow-[#25D366]/40 hover:-translate-y-1 transition-all"
                  >
                    <MessageCircle size={24} />
                    WhatsApp
                  </a>
                  <a
                    href="tel:+97477323214"
                    className="flex flex-1 items-center justify-center gap-3 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all"
                  >
                    <Phone size={24} fill="currentColor" />
                    Call Us
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 11 - FAQ Section */}
      <section className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <Reveal>
              <h2 className="text-3xl lg:text-5xl font-bold text-white mb-4">
                Frequently Asked Questions
              </h2>
              <h3 className="text-xl text-primary-400 font-semibold mb-4">
                Everything you need to know
              </h3>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <FAQAccordion items={dict?.faq?.items} />
          </Reveal>
        </div>
      </section>
    </div>
  );
}