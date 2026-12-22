import Reveal from "@/components/animations/Reveal";
import GlassCard from "@/components/ui/GlassCard";
import Button from "@/components/ui/Button";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Clock, FileText, CheckSquare } from "lucide-react";
import { getDictionary } from "@/i18n/getDictionary";

import LegalTranslationPage from "../legal-translation-services-in-qatar/page";
import BusinessSetupPage from "../business-setup-agency-in-qatar/page";
import DebtRecoveryAgencyPage from "../debt-recovery-agency-in-qatar/page";
import ProServicesPage from "../pro-services-company-in-qatar/page";

export async function generateStaticParams() {
  const services = [
    "business-setup",
    "business-setup-agency-in-qatar",
    "pro-services",
    "pro-services-company-in-qatar",
    "legal-translation",
    "legal-translation-services-in-qatar",
    "document-attestation",
    "debt-recovery",
    "debt-recovery-agency-in-qatar",
    "immigration-services"
  ];
  return services.map((service) => ({
    service: service,
  }));
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  if (resolvedParams.service === 'business-setup' || resolvedParams.service === 'business-setup-agency-in-qatar') {
    return {
      title: "Business Setup in Qatar | Company Formation Services",
      description: "Business setup in Qatar with support for company formation, registration, licensing, approvals and other business setup requirements.",
      alternates: {
        canonical: `https://www.tuwabusiness.com/${resolvedParams.locale || 'en'}/services/business-setup-agency-in-qatar/`
      }
    };
  }
  if (resolvedParams.service === 'pro-services' || resolvedParams.service === 'pro-services-company-in-qatar') {
    return {
      title: "PRO Services in Qatar | Tuwa Business",
      description: "Get reliable PRO services in Qatar with Tuwa Business. We handle company documentation, government approvals, licence renewals and Qatar visa procedures.",
      alternates: {
        canonical: `https://www.tuwabusiness.com/${resolvedParams.locale || 'en'}/services/pro-services-company-in-qatar/`
      }
    };
  }
  if (resolvedParams.service === 'legal-translation' || resolvedParams.service === 'legal-translation-services-in-qatar') {
    return {
      title: "Certified Legal Translation Services in Qatar | Tuwa Business",
      description: "Need legal translation services in Qatar? Get accurate translations for legal, personal, business, and official documents, tailored to your requirements.",
      alternates: {
        canonical: `https://www.tuwabusiness.com/${resolvedParams.locale || 'en'}/services/legal-translation-services-in-qatar/`
      }
    };
  }
  if (resolvedParams.service === 'debt-recovery' || resolvedParams.service === 'debt-recovery-agency-in-qatar') {
    return {
      title: "Debt Recovery Agency in Qatar | Tuwa Business Services",
      description: "Looking for a debt recovery agency in Qatar? Tuwa Business Services helps businesses recover unpaid invoices and outstanding commercial debts.",
      alternates: {
        canonical: `https://www.tuwabusiness.com/${resolvedParams.locale || 'en'}/services/debt-recovery-agency-in-qatar/`
      }
    };
  }
  const locale = resolvedParams.locale || 'en';
  const title = resolvedParams.service.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  const pageUrl = `https://www.tuwabusiness.com/${locale}/services/${resolvedParams.service}/`;
  return {
    title: `${title} Services in Qatar | Tuwa Business Solutions`,
    description: `Expert ${title} services in Qatar by Tuwa Business Solutions. We provide end-to-end corporate solutions, ensuring 100% compliance and accelerated delivery.`,
    keywords: `${title} Qatar, ${title} Services Doha, Best ${title} Agency Qatar, Tuwa Business Solutions, Corporate Services Qatar`,
    alternates: {
      canonical: pageUrl,
      languages: {
        'en': `https://www.tuwabusiness.com/en/services/${resolvedParams.service}/`,
        'ar': `https://www.tuwabusiness.com/ar/services/${resolvedParams.service}/`,
        'ml': `https://www.tuwabusiness.com/ml/services/${resolvedParams.service}/`,
        'x-default': `https://www.tuwabusiness.com/en/services/${resolvedParams.service}/`,
      }
    },
    openGraph: {
      title: `${title} Services in Qatar | Tuwa Business Solutions`,
      description: `Expert ${title} services in Qatar. We provide end-to-end corporate solutions, ensuring 100% compliance.`,
      url: pageUrl,
    }
  };
}

export default async function ServiceDetailsPage({ params }) {
  const resolvedParams = await params;
  const { locale, service } = resolvedParams;

  if (service === 'business-setup' || service === 'business-setup-agency-in-qatar') {
    return (
      <>
        {service === 'business-setup' && (
          <script
            dangerouslySetInnerHTML={{
              __html: `window.location.replace('/${locale}/services/business-setup-agency-in-qatar/');`
            }}
          />
        )}
        <BusinessSetupPage params={params} />
      </>
    );
  }

  if (service === 'pro-services' || service === 'pro-services-company-in-qatar') {
    return (
      <>
        {service === 'pro-services' && (
          <script
            dangerouslySetInnerHTML={{
              __html: `window.location.replace('/${locale}/services/pro-services-company-in-qatar/');`
            }}
          />
        )}
        <ProServicesPage params={params} />
      </>
    );
  }

  if (service === 'legal-translation' || service === 'legal-translation-services-in-qatar') {
    return (
      <>
        {service === 'legal-translation' && (
          <script
            dangerouslySetInnerHTML={{
              __html: `window.location.replace('/${locale}/services/legal-translation-services-in-qatar/');`
            }}
          />
        )}
        <LegalTranslationPage params={params} />
      </>
    );
  }

  if (service === 'debt-recovery' || service === 'debt-recovery-agency-in-qatar') {
    return (
      <>
        {service === 'debt-recovery' && (
          <script
            dangerouslySetInnerHTML={{
              __html: `window.location.replace('/${locale}/services/debt-recovery-agency-in-qatar/');`
            }}
          />
        )}
        <DebtRecoveryAgencyPage params={params} />
      </>
    );
  }

  const dictObj = await getDictionary(locale);
  const dict = dictObj.service_details;
  
  // Use the slug to get the localized service content, fallback to english title generation if not found
  const serviceContent = dict[service] || {
    title: service.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' '),
    desc: "Professional, reliable, and expedited services tailored to your specific business requirements in Qatar.",
    overview: "Navigating the corporate landscape in Qatar requires deep understanding of local laws, ministry regulations, and correct documentation."
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": `${serviceContent.title} in Qatar`,
    "serviceType": serviceContent.title,
    "description": serviceContent.desc,
    "provider": { "@id": "https://www.tuwabusiness.com/#organization" },
    "areaServed": { "@type": "Country", "name": "Qatar" },
    "url": `https://www.tuwabusiness.com/${locale}/services/${service}/`
  };

  return (
    <div className="flex flex-col pb-24 pt-32">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <section className="container mx-auto px-6 relative z-10 mb-16">
        <Link href={`/${locale}/services/`} prefetch={false} className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8">
           <ArrowLeft size={16} /> {dict?.back_to_services || "Back to Services"}
        </Link>
        
        <div className="max-w-3xl">
          <Reveal>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6 border-primary-500/30">
              <span className="text-sm font-medium text-primary-400">{dict?.our_services || "Our Services"}</span>
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-6">
              <span className="text-gradient-premium">{serviceContent.title}</span>
            </h1>
            <p className="text-lg text-gray-300 mb-8">
              {serviceContent.desc}
            </p>
            <div className="flex gap-4">
              <Button href={`/${locale}/request-quote/`} variant="primary">{dict?.get_quote || "Get a Quote"}</Button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-3 gap-12">
          
          <div className="lg:col-span-2 flex flex-col gap-12">
            <Reveal delay={0.1}>
              <GlassCard className="p-8">
                <h2 className="text-2xl font-bold text-white mb-4">{dict?.service_overview || "Service Overview"}</h2>
                <p className="text-gray-300 leading-relaxed mb-6">
                  {serviceContent.overview}
                </p>
              </GlassCard>
            </Reveal>

            <Reveal delay={0.2}>
              <GlassCard className="p-8 bg-primary-900/10">
                <h2 className="text-2xl font-bold text-white mb-6">{dict?.key_benefits || "Key Benefits"}</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    dict?.ben_1 || "100% Legal Compliance", 
                    dict?.ben_2 || "Dedicated Account Manager", 
                    dict?.ben_3 || "Fast-tracked Processing", 
                    dict?.ben_4 || "Transparent Pricing Structure",
                    dict?.ben_5 || "End-to-End Handling",
                    dict?.ben_6 || "Multilingual Support"
                  ].map((benefit, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="text-primary-400 mt-1 shrink-0" size={18} />
                      <span className="text-gray-200">{benefit}</span>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </Reveal>
          </div>

          <div className="flex flex-col gap-6">
            <Reveal delay={0.3}>
              <GlassCard className="p-6">
                <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <FileText className="text-primary-400" size={20} /> {dict?.requirements || "Requirements"}
                </h2>
                <ul className="flex flex-col gap-3 text-sm text-gray-300">
                  <li className="flex items-start gap-2"><CheckSquare className="text-gray-500 mt-0.5 shrink-0" size={14} /> {dict?.req_1 || "Valid Passport / QID Copies"}</li>
                  <li className="flex items-start gap-2"><CheckSquare className="text-gray-500 mt-0.5 shrink-0" size={14} /> {dict?.req_2 || "Commercial Registration (if applicable)"}</li>
                  <li className="flex items-start gap-2"><CheckSquare className="text-gray-500 mt-0.5 shrink-0" size={14} /> {dict?.req_3 || "Completed Application Forms"}</li>
                  <li className="flex items-start gap-2"><CheckSquare className="text-gray-500 mt-0.5 shrink-0" size={14} /> {dict?.req_4 || "Power of Attorney (if required)"}</li>
                </ul>
              </GlassCard>
            </Reveal>

            <Reveal delay={0.4}>
              <GlassCard className="p-6 bg-accent-900/10 border-accent-500/20">
                <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <Clock className="text-accent-400" size={20} /> {dict?.processing_time || "Processing Time"}
                </h2>
                <div className="text-3xl font-bold text-white mb-2">3-5 <span className="text-lg text-gray-400 font-normal">{dict?.business_days || "Business Days"}</span></div>
                <p className="text-xs text-gray-400 leading-relaxed">
                  {dict?.processing_note || "*Estimated time based on standard ministry processing. Some complex cases may require additional time."}
                </p>
              </GlassCard>
            </Reveal>
            
            <Reveal delay={0.5}>
               <div className="mt-4">
                  <Button href={`/${locale}/contact/`} variant="outline" className="w-full">{dict?.contact_support || "Contact Support"}</Button>
               </div>
            </Reveal>
          </div>

        </div>
      </section>
    </div>
  );
}
