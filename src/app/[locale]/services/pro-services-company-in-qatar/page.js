import Image from "next/image";
import Button from "@/components/ui/Button";
import GlassCard from "@/components/ui/GlassCard";
import Reveal from "@/components/animations/Reveal";
import { 
  Building2, 
  CheckCircle2, 
  FileText, 
  Briefcase, 
  Globe, 
  FileCheck, 
  ArrowRight, 
  ArrowUpRight,
  MessageCircle, 
  Phone, 
  Star, 
  Award, 
  Search, 
  Calculator, 
  CheckSquare, 
  PackageCheck,
  Settings,
  Upload,
  Landmark,
  ShieldCheck,
  Users,
  Clock,
  Stamp,
  FileSpreadsheet,
  BadgeAlert,
  HelpCircle,
  FileSignature,
  FileWarning,
  Stethoscope,
  UtensilsCrossed,
  Factory
} from "lucide-react";
import Link from "next/link";
import FAQAccordion from "@/components/ui/FAQAccordion";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  
  return {
    title: "PRO Services in Qatar | Tuwa Business",
    description: "Get reliable PRO services in Qatar with Tuwa Business. We handle company documentation, government approvals, licence renewals and Qatar visa procedures.",
    alternates: {
      canonical: `https://www.tuwabusiness.com/${locale}/services/pro-services-company-in-qatar/`,
      languages: {
        'en': 'https://www.tuwabusiness.com/en/services/pro-services-company-in-qatar/',
        'ar': 'https://www.tuwabusiness.com/ar/services/pro-services-company-in-qatar/',
        'ml': 'https://www.tuwabusiness.com/ml/services/pro-services-company-in-qatar/',
        'x-default': 'https://www.tuwabusiness.com/en/services/pro-services-company-in-qatar/',
      }
    },
    openGraph: {
      title: "PRO Services in Qatar | Tuwa Business",
      description: "Get reliable PRO services in Qatar with Tuwa Business. We handle company documentation, government approvals, licence renewals and Qatar visa procedures.",
      url: `https://www.tuwabusiness.com/${locale}/services/pro-services-company-in-qatar/`,
    }
  };
}

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ar' }, { locale: 'ml' }];
}

export default async function ProServicesPage({ params }) {
  const { locale } = await params;

  const faqItems = [
    {
      question: "What PRO services does Tuwa Business offer in Qatar?",
      answer: "Tuwa Business provides support with company formation, commercial registration, licence renewals, visa and QID procedures, work permits, document attestation, government approvals, regulatory documentation and other administrative requirements."
    },
    {
      question: "Which types of businesses can use your PRO services?",
      answer: "We support small and medium-sized businesses, mainland companies, free-zone businesses, restaurants, food establishments, clinics, medical centres, trading companies, contracting businesses and industrial companies."
    },
    {
      question: "Can you assist with visa applications and Qatar ID procedures?",
      answer: "Yes. We assist with visa applications, QID applications, renewals and replacements, work permits, employee status changes and other related immigration formalities."
    },
    {
      question: "How long does visa processing usually take?",
      answer: "The typical processing time is around 7–10 days. However, the actual timeline depends on the visa type, eligibility requirements, document completeness and the relevant authority's processing procedures."
    },
    {
      question: "Do you provide document attestation and legal translation services?",
      answer: "Yes. We assist with document preparation, certified legal translation, attestation and submission to the relevant authorities, depending on the requirements."
    },
    {
      question: "Do you offer monthly PRO service packages?",
      answer: "Yes. We provide customised monthly PRO packages for small, medium and large businesses, offering ongoing administrative support without the expense of maintaining a full-time in-house PRO employee."
    },
    {
      question: "How will I receive updates about my applications?",
      answer: "We create a dedicated WhatsApp group to share progress-based updates about applications, approvals, renewals and other ongoing procedures."
    },
    {
      question: "What happens if an application is delayed or requires corrections?",
      answer: "We identify the issue, inform you about any additional requirements and assist with the necessary corrections or documents. We also coordinate resubmissions and follow up with the relevant authority."
    },
    {
      question: "Can you handle urgent PRO requirements?",
      answer: "Yes. We assess urgent requests based on their deadlines, prioritise critical cases and initiate the required procedures promptly while keeping you informed of progress."
    }
  ];

  const reviews = [
    { name: "Aisha Rahman", quote: "Tuwa Business made managing our documentation and government procedures much easier. Their team was helpful, responsive, and clear throughout the process." },
    { name: "Mohammed Faisal", quote: "We appreciate the team's consistent follow-ups and professional approach. Their support helped us manage our business formalities more efficiently." },
    { name: "Daniel Thomas", quote: "The team provided clear guidance on the documents and procedures required. Communication was smooth, and we received regular updates on our applications." }
  ];

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "PRO Services & Government Liaison in Qatar",
    "serviceType": "Corporate PRO Services",
    "provider": { "@id": "https://www.tuwabusiness.com/#organization" },
    "areaServed": { "@type": "Country", "name": "Qatar" },
    "description": "Get reliable PRO services in Qatar with Tuwa Business. We handle company documentation, government approvals, licence renewals and Qatar visa procedures.",
    "url": `https://www.tuwabusiness.com/${locale}/services/pro-services-company-in-qatar/`,
    "review": reviews.map((r) => ({
      "@type": "Review",
      "author": { "@type": "Person", "name": r.name },
      "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
      "reviewBody": r.quote
    }))
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqItems.map((item) => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": { "@type": "Answer", "text": item.answer }
    }))
  };

  return (
    <div className="flex flex-col gap-24 lg:gap-32 pb-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      {/* Hero Section */}
      <section className="relative min-h-[85vh] lg:min-h-[80vh] flex items-center pt-32 pb-16 lg:pt-28 lg:pb-12 overflow-hidden">
        <div className="container max-w-7xl mx-auto px-6 lg:px-12 xl:px-20 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 xl:gap-20 items-center">
            <div className="max-w-2xl mx-auto lg:mx-0 text-center lg:text-left">
              <Reveal delay={0.1}>
                <h1 className="text-5xl sm:text-6xl lg:text-6xl xl:text-[4.5rem] font-bold leading-tight mb-4 lg:mb-6 text-white text-gradient-premium">
                  Trusted PRO Services in Qatar
                </h1>
                <p className="text-2xl sm:text-3xl text-primary-400 font-semibold mb-4 lg:mb-6">
                  Less Paperwork and More Progress for Your Business.
                </p>
                <p className="text-lg sm:text-xl text-gray-300 mb-8 lg:mb-10 leading-relaxed max-w-xl mx-auto lg:mx-0">
                  Simplifying government procedures, documentation, and essential business formalities across Qatar.
                </p>
              </Reveal>

              <Reveal delay={0.3}>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-4 lg:gap-6">
                  <Button href="#about-services" variant="primary" className="w-full sm:w-auto min-w-[170px] text-base px-8 py-4 text-center justify-center">
                    Learn More
                  </Button>
                  <Button href="#cta" variant="outline" className="w-full sm:w-auto min-w-[170px] text-base px-8 py-4 text-center justify-center">
                    Contact Us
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
                    src="/images/pro_services_hero.webp" 
                    alt="PRO Services and Government Liaison Support in Qatar - Tuwa Business Solutions" 
                    title="PRO Services Company in Doha, Qatar"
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

      {/* Introduction of Service - PRO Services */}
      <section id="about-services" className="container max-w-7xl mx-auto px-6 lg:px-12 xl:px-20 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <Reveal>
              <h2 className="text-3xl lg:text-5xl font-bold text-white mb-4">PRO Services Made Simple</h2>
              <h3 className="text-xl text-primary-400 font-semibold mb-6">Making Business Formalities Easier in Qatar</h3>
              <p className="text-gray-300 text-lg mb-6 leading-relaxed font-medium">
                Tuwa Business provides premium, comprehensive, flexible, and cost-effective PRO services in Qatar, helping businesses manage government procedures and essential administrative formalities.
              </p>
              <p className="text-gray-400 leading-relaxed">
                Our experienced team handles government documentation, approvals, licence renewals, and administrative formalities, helping companies manage these requirements efficiently. With personalised support tailored to different business needs, we help reduce operational costs and save valuable time without the need for a dedicated in-house PRO employee.
              </p>
            </Reveal>
          </div>
          <div className="lg:w-1/2 w-full grid grid-cols-2 gap-4">
             <GlassCard className="p-6 flex flex-col items-center justify-center text-center">
               <FileCheck size={40} className="text-primary-400 mb-4" />
               <span className="text-white font-bold">Government Approvals</span>
             </GlassCard>
             <GlassCard className="p-6 flex flex-col items-center justify-center text-center">
               <Users size={40} className="text-primary-400 mb-4" />
               <span className="text-white font-bold">Visa & QID Procedures</span>
             </GlassCard>
             <GlassCard className="p-6 flex flex-col items-center justify-center text-center">
               <Briefcase size={40} className="text-primary-400 mb-4" />
               <span className="text-white font-bold">Licence Renewals</span>
             </GlassCard>
             <GlassCard className="p-6 flex flex-col items-center justify-center text-center">
               <ShieldCheck size={40} className="text-primary-400 mb-4" />
               <span className="text-white font-bold">Regulatory Compliance</span>
             </GlassCard>
          </div>
        </div>
      </section>

      {/* Our PRO Services and Solutions */}
      <section className="container max-w-7xl mx-auto px-6 lg:px-12 xl:px-20 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Reveal>
            <h2 className="text-3xl lg:text-5xl font-bold mb-4">Complete PRO Services in Qatar for Your Business</h2>
            <h3 className="text-xl text-primary-400 font-semibold mb-4">From Company Formalities to Government Documentation</h3>
            <p className="text-gray-400">From company formalities to government approvals, find the support your business needs.</p>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: "Company Formation & Setup",
              desc: "Assistance with company registration, licensing and business amendments.",
              icon: Building2
            },
            {
              title: "Visa & Immigration Services",
              desc: "Support with visa applications, QID procedures and work permits.",
              icon: Users
            },
            {
              title: "Licence Renewals & Approvals",
              desc: "Assistance with licence renewals and government approvals.",
              icon: FileCheck
            },
            {
              title: "Document Attestation & Translation",
              desc: "Document preparation, certified translation and attestation support.",
              icon: Stamp
            },
            {
              title: "Government Portal Services",
              desc: "Online and manual applications, document submissions and follow-ups.",
              icon: Globe
            },
            {
              title: "Regulatory Compliance Support",
              desc: "Assistance with mandatory registrations and compliance documentation.",
              icon: ShieldCheck
            },
            {
              title: "Government Liaison & Follow-Up",
              desc: "Coordination with government departments and application tracking.",
              icon: Landmark
            },
            {
              title: "Monthly PRO Packages",
              desc: "Flexible PRO support without a full-time in-house employee.",
              icon: Award
            }
          ].map((service, i) => {
            const Icon = service.icon;
            return (
              <Reveal key={i} delay={i * 0.1} fullHeight>
                <GlassCard className="group h-full flex flex-col hover:border-primary-500/50">
                  <div className="w-12 h-12 rounded-xl bg-primary-500/10 flex items-center justify-center text-primary-400 mb-6 group-hover:scale-110 group-hover:bg-primary-500 group-hover:text-white transition-all duration-300">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-3 group-hover:text-primary-400 transition-colors">{service.title}</h3>
                  <p className="text-gray-400 text-sm flex-grow">{service.desc}</p>
                </GlassCard>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Why Choose Tuwa Business for PRO Services */}
      <section className="relative bg-white/5 border-y border-white/10">
        <div className="container max-w-7xl mx-auto px-6 lg:px-12 xl:px-20 py-24 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Reveal>
              <h2 className="text-3xl lg:text-5xl font-bold mb-4">The Right PRO Support for Your Business</h2>
              <h3 className="text-xl text-primary-400 font-semibold mb-4">Your Business Needs. Our Dedicated PRO Support.</h3>
              <p className="text-gray-400">Professional, flexible, and cost-effective PRO solutions to manage your business formalities in Qatar.</p>
            </Reveal>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Experienced PRO Team",
                desc: "Professional assistance with government documentation and administrative procedures."
              },
              {
                title: "Cost-Effective Solutions",
                desc: "Manage PRO requirements without hiring a dedicated in-house employee."
              },
              {
                title: "Flexible Service Packages",
                desc: "Tailored PRO support for small, medium, and large businesses."
              },
              {
                title: "Dedicated Point of Contact",
                desc: "A dedicated representative to manage your PRO requirements."
              },
              {
                title: "Personalised Assistance",
                desc: "Services tailored to your business structure and specific requirements."
              },
              {
                title: "Systematic Follow-Ups",
                desc: "Regular updates on applications, approvals, renewals and other procedures."
              },
              {
                title: "Confidential Document Handling",
                desc: "Responsible handling of personal, business and employee information."
              },
              {
                title: "Ongoing PRO Support",
                desc: "Continued assistance with documentation, renewals and compliance-related administrative tasks."
              }
            ].map((item, i) => (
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

      {/* Visa and Immigration Services */}
      <section className="container max-w-7xl mx-auto px-6 lg:px-12 xl:px-20 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Reveal>
            <h2 className="text-3xl lg:text-5xl font-bold mb-4">Visa and Immigration Support in Qatar</h2>
            <h3 className="text-xl text-primary-400 font-semibold mb-4">Making Visa Procedures Simpler, Every Step of the Way</h3>
            <p className="text-gray-400">Reliable assistance with visa applications, QID procedures and employment-related immigration formalities.</p>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: "Visa Application Assistance",
              desc: "Support with visa applications for employees, employers, business owners and investors.",
              icon: Users
            },
            {
              title: "Qatar ID (QID) Services",
              desc: "Assistance with QID applications, renewals and replacements.",
              icon: FileCheck
            },
            {
              title: "Work Permit Assistance",
              desc: "Support with work permits, labour approvals and employment-related formalities.",
              icon: Briefcase
            },
            {
              title: "Medical Fitness Procedures",
              desc: "Assistance with medical fitness test arrangements required for visa processing.",
              icon: Stethoscope
            },
            {
              title: "Family Visa Assistance",
              desc: "Support with dependent sponsorship for eligible spouses, children and family members.",
              icon: Users
            },
            {
              title: "Visa Status Adjustments",
              desc: "Assistance with visa status changes and related immigration procedures.",
              icon: Settings
            },
            {
              title: "Visa Issue Resolution",
              desc: "Support with visa rejections, application issues and expired visas, following ministry-approved procedures.",
              icon: ShieldCheck
            },
            {
              title: "Visa Requirements Guidance",
              desc: "Guidance on eligibility criteria, required documentation and applicable government fees.",
              icon: HelpCircle
            }
          ].map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal key={i} delay={i * 0.1} fullHeight>
                <GlassCard className="group h-full flex flex-col hover:border-primary-500/50">
                  <div className="w-12 h-12 rounded-xl bg-primary-500/10 flex items-center justify-center text-primary-400 mb-6 group-hover:scale-110 group-hover:bg-primary-500 group-hover:text-white transition-all duration-300">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-3 group-hover:text-primary-400 transition-colors">{item.title}</h3>
                  <p className="text-gray-400 text-sm flex-grow">{item.desc}</p>
                </GlassCard>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Government Approvals and Document Processing */}
      <section className="container max-w-7xl mx-auto px-6 lg:px-12 xl:px-20 relative z-10">
        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 lg:p-16">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Reveal>
              <h2 className="text-3xl lg:text-5xl font-bold mb-4">Government Approvals and Documentation Made Easier</h2>
              <h3 className="text-xl text-primary-400 font-semibold mb-4">Simplifying Documentation. Supporting Every Step.</h3>
              <p className="text-gray-400">Assistance with government approvals, official documentation, clearances and administrative procedures across Qatar.</p>
            </Reveal>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Commercial Registration & Licensing",
                desc: "Assistance with commercial registration, licence issuance, renewals and company amendments.",
                icon: Building2
              },
              {
                title: "Government Approvals & Clearances",
                desc: "Support with applications, required approvals and follow-ups with relevant authorities.",
                icon: ShieldCheck
              },
              {
                title: "Document Attestation & Translation",
                desc: "Certified legal translation, document attestation and official document preparation.",
                icon: Stamp
              },
              {
                title: "Immigration & Employee Clearances",
                desc: "Assistance with visa applications, QID procedures, work permits and employee formalities.",
                icon: Users
              },
              {
                title: "Municipal & Industry Approvals",
                desc: "Support with applicable municipal approvals, food establishment requirements and inspection-related documentation.",
                icon: Landmark
              },
              {
                title: "Government Portal Applications",
                desc: "Assistance with online applications, document uploads, submissions and application tracking.",
                icon: Globe
              },
              {
                title: "Company & Establishment Documentation",
                desc: "Support with establishment procedures, company information updates and licence documentation.",
                icon: FileText
              },
              {
                title: "Compliance & Renewal Documentation",
                desc: "Assistance with mandatory documentation, renewal deadlines and administrative notices.",
                icon: CheckSquare
              }
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <Reveal key={i} delay={i * 0.1} fullHeight>
                  <div className="bg-black/40 p-6 rounded-2xl border border-white/10 hover:border-primary-500/30 transition-colors h-full flex flex-col">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="text-primary-400 p-2.5 bg-primary-500/10 rounded-xl">
                        <Icon size={24} />
                      </div>
                    </div>
                    <h4 className="text-lg font-bold text-white mb-2">{item.title}</h4>
                    <p className="text-gray-400 text-sm flex-grow">{item.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Industries and Clients We Serve */}
      <section className="container max-w-7xl mx-auto px-6 lg:px-12 xl:px-20 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Reveal>
            <h2 className="text-3xl lg:text-5xl font-bold mb-4">PRO Support Across Industries</h2>
            <h3 className="text-xl text-primary-400 font-semibold mb-4">Different Businesses. Dedicated PRO Solutions.</h3>
            <p className="text-gray-400">Supporting businesses across Qatar with PRO services tailored to their industry, structure, and administrative requirements.</p>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {[
            {
              title: "Small & Medium Businesses",
              desc: "Flexible PRO support to manage essential documentation, approvals, and administrative procedures.",
              icon: Building2
            },
            {
              title: "Restaurants & Food Businesses",
              desc: "Support with municipal approvals, MOPH Watheq, menu registration and food establishment documentation.",
              icon: UtensilsCrossed
            },
            {
              title: "Clinics & Medical Centres",
              desc: "Assistance with administrative documentation, licence formalities and applicable health-sector approvals.",
              icon: Stethoscope
            },
            {
              title: "Trading & Contracting",
              desc: "Support with business documentation, government procedures and relevant regulatory requirements.",
              icon: Briefcase
            },
            {
              title: "Industrial Businesses",
              desc: "Assistance with company formalities, government documentation and applicable administrative procedures.",
              icon: Factory
            }
          ].map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal key={i} delay={i * 0.1} fullHeight>
                <GlassCard className="group h-full flex flex-col hover:border-primary-500/50">
                  <div className="w-12 h-12 rounded-xl bg-primary-500/10 flex items-center justify-center text-primary-400 mb-6 group-hover:scale-110 group-hover:bg-primary-500 group-hover:text-white transition-all duration-300">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-3 group-hover:text-primary-400 transition-colors">{item.title}</h3>
                  <p className="text-gray-400 text-sm flex-grow">{item.desc}</p>
                </GlassCard>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Our PRO Services Process */}
      <section className="container max-w-7xl mx-auto px-6 lg:px-12 xl:px-20 relative z-10">
        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 lg:p-16">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Reveal>
              <h2 className="text-3xl lg:text-5xl font-bold mb-4">A Clear Process. Hassle-Free PRO Support.</h2>
              <h3 className="text-xl text-primary-400 font-semibold mb-4">A Process Designed Around Your Requirements</h3>
              <p className="text-gray-400">A structured approach to understanding your requirements, managing government procedures, and completing your PRO service requests.</p>
            </Reveal>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 relative">
            {[
              {
                title: "Initial Enquiry & Consultation",
                desc: "Share your PRO requirements with our team.",
                icon: Search
              },
              {
                title: "Requirement Assessment",
                desc: "Understand the procedures, documents, fees and timelines involved.",
                icon: Calculator
              },
              {
                title: "Document Collection & Verification",
                desc: "Submit the required documents for review and verification.",
                icon: FileCheck
              },
              {
                title: "Application Preparation & Submission",
                desc: "We prepare and submit your applications to the relevant authorities.",
                icon: Upload
              },
              {
                title: "Government Coordination & Follow-Up",
                desc: "We track progress and assist with any additional requirements.",
                icon: Landmark
              },
              {
                title: "Document Handover & Completion",
                desc: "Receive your completed documents and ongoing follow-up support.",
                icon: PackageCheck
              }
            ].map((step, i) => {
              const Icon = step.icon;
              return (
                <Reveal key={i} delay={i * 0.1} fullHeight>
                  <div className="relative z-10 bg-black/40 p-6 rounded-2xl border border-white/10 hover:border-primary-500/30 transition-colors h-full flex flex-col">
                    <div className="text-6xl font-black text-white/5 absolute top-2 right-4 select-none pointer-events-none font-mono">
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

      {/* Client Reviews and Testimonials */}
      <section className="container max-w-7xl mx-auto px-6 lg:px-12 xl:px-20 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Reveal>
            <h2 className="text-3xl lg:text-5xl font-bold mb-4">What Our Clients Say</h2>
            <h3 className="text-xl text-primary-400 font-semibold mb-4">Trusted Support. Positive Experiences.</h3>
            <p className="text-gray-400 mb-6">Discover how businesses value professional assistance with their PRO services and administrative requirements.</p>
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
          {[
            {
              name: "Aisha Rahman",
              role: "Business Owner",
              quote: "Tuwa Business made managing our documentation and government procedures much easier. Their team was helpful, responsive, and clear throughout the process."
            },
            {
              name: "Mohammed Faisal",
              role: "Managing Director",
              quote: "We appreciate the team's consistent follow-ups and professional approach. Their support helped us manage our business formalities more efficiently."
            },
            {
              name: "Daniel Thomas",
              role: "Operations Manager",
              quote: "The team provided clear guidance on the documents and procedures required. Communication was smooth, and we received regular updates on our applications."
            }
          ].map((review, i) => (
            <Reveal key={i} delay={i * 0.1} fullHeight>
              <GlassCard className="p-6 sm:p-8 h-full flex flex-col group hover:border-primary-500/30">
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white font-bold text-lg sm:text-xl uppercase shadow-inner">
                      {review.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="text-white font-bold text-sm sm:text-base leading-tight mb-1">{review.name}</h4>
                      <div className="text-gray-400 text-xs">{review.role}</div>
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

      {/* SEO Content Section */}
      <section className="container max-w-7xl mx-auto px-6 lg:px-12 xl:px-20 relative z-10">
        <GlassCard className="p-8 lg:p-12">
          <Reveal>
            <h2 className="text-2xl lg:text-3xl font-bold mb-6">PRO Services in Qatar for Your Business</h2>
            <div className="text-gray-300 space-y-4">
              <p>
                Tuwa Business provides flexible and cost-effective PRO services in Qatar, helping businesses manage government documentation, approvals, visa procedures and licence renewals. Our experienced team simplifies administrative formalities through personalised support.
              </p>
              
              <h3 className="text-xl font-bold text-white mt-8 mb-4">What Do Our PRO Services Include?</h3>
              <p>Our services cover essential business and government requirements, including:</p>
              <ul className="list-disc pl-6 space-y-2 text-gray-400">
                <li><strong className="text-white">Company Formation:</strong> Registration, licensing and business amendments.</li>
                <li><strong className="text-white">Visa and Immigration:</strong> Visa applications, QID procedures and work permits.</li>
                <li><strong className="text-white">Licence Renewals:</strong> Commercial licence renewals and government approvals.</li>
                <li><strong className="text-white">Document Attestation:</strong> Document preparation, legal translation and attestation.</li>
                <li><strong className="text-white">Government Portals:</strong> Online applications, uploads and follow-ups.</li>
                <li><strong className="text-white">Compliance Support:</strong> Mandatory registrations and regulatory documentation.</li>
              </ul>
              
              <h3 className="text-xl font-bold text-white mt-8 mb-4">Choosing a PRO Services Company in Qatar</h3>
              <p>
                As a PRO services company in Qatar, Tuwa Business supports businesses across different industries with tailored administrative assistance.
              </p>
              <p className="font-semibold text-white">We serve:</p>
              <ul className="list-disc pl-6 space-y-2 text-gray-400">
                <li>Mainland and free-zone businesses</li>
                <li>Restaurants and food establishments</li>
                <li>Clinics and medical centres</li>
                <li>Trading, contracting and industrial companies</li>
                <li>Small and medium-sized businesses</li>
              </ul>

              <h3 className="text-xl font-bold text-white mt-8 mb-4">Looking for the Best PRO Service in Qatar?</h3>
              <p>
                Businesses seeking the best PRO service in Qatar can benefit from dedicated assistance, flexible monthly packages, systematic follow-ups and responsible document handling. Our team keeps clients informed through progress-based WhatsApp updates.
              </p>

              <h3 className="text-xl font-bold text-white mt-8 mb-4">PRO Services in Doha</h3>
              <p>
                Tuwa Business offers PRO services in Doha for company documentation, government approvals, visa procedures and other administrative requirements, helping businesses manage essential formalities efficiently.
              </p>
            </div>
          </Reveal>
        </GlassCard>
      </section>

      {/* Final CTA Section */}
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
                    <span className="text-primary-400 font-bold tracking-widest uppercase text-sm">Professional PRO Assistance</span>
                  </div>
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-6 leading-tight">
                    Ready to Simplify Your Business Formalities?
                  </h2>
                  <p className="text-gray-300 text-lg sm:text-xl leading-relaxed">
                    Let Tuwa Business Handle the Paperwork. Professional support for your business documentation, approvals, and PRO requirements.
                  </p>
                </div>
                
                <div className="flex flex-col sm:flex-row items-stretch justify-center xl:justify-end gap-4 w-full xl:w-auto shrink-0">
                  <a
                    href="https://wa.me/97477323214"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-1 sm:flex-initial items-center justify-center gap-3 bg-[#25D366] hover:bg-[#1ebd5b] text-white px-6 sm:px-8 py-4 rounded-xl font-bold text-base sm:text-lg shadow-lg shadow-[#25D366]/20 hover:shadow-[#25D366]/40 hover:-translate-y-0.5 transition-all min-h-[62px]"
                  >
                    <MessageCircle size={24} className="shrink-0" />
                    <span className="leading-snug text-center sm:text-left">Discuss Your PRO Requirements</span>
                  </a>
                  <a
                    href="tel:+97477323214"
                    className="flex flex-1 sm:flex-initial items-center justify-center gap-3 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white px-6 sm:px-8 py-4 rounded-xl font-bold text-base sm:text-lg shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all min-h-[62px] whitespace-nowrap"
                  >
                    <Phone size={24} fill="currentColor" className="shrink-0" />
                    <span className="leading-snug text-center sm:text-left">Talk to Our Team</span>
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <Reveal>
              <h2 className="text-3xl lg:text-5xl font-bold text-white mb-4">
                Frequently Asked Questions
              </h2>
              <h3 className="text-xl text-primary-400 font-semibold mb-4">
                Your PRO Services Questions, Answered
              </h3>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <FAQAccordion items={[
              {
                question: "What PRO services does Tuwa Business offer in Qatar?",
                answer: "Tuwa Business provides support with company formation, commercial registration, licence renewals, visa and QID procedures, work permits, document attestation, government approvals, regulatory documentation and other administrative requirements."
              },
              {
                question: "Which types of businesses can use your PRO services?",
                answer: "We support small and medium-sized businesses, mainland companies, free-zone businesses, restaurants, food establishments, clinics, medical centres, trading companies, contracting businesses and industrial companies."
              },
              {
                question: "Can you assist with visa applications and Qatar ID procedures?",
                answer: "Yes. We assist with visa applications, QID applications, renewals and replacements, work permits, employee status changes and other related immigration formalities."
              },
              {
                question: "How long does visa processing usually take?",
                answer: "The typical processing time is around 7–10 days. However, the actual timeline depends on the visa type, eligibility requirements, document completeness and the relevant authority's processing procedures."
              },
              {
                question: "Do you provide document attestation and legal translation services?",
                answer: "Yes. We assist with document preparation, certified legal translation, attestation and submission to the relevant authorities, depending on the requirements."
              },
              {
                question: "Do you offer monthly PRO service packages?",
                answer: "Yes. We provide customised monthly PRO packages for small, medium and large businesses, offering ongoing administrative support without the expense of maintaining a full-time in-house PRO employee."
              },
              {
                question: "How will I receive updates about my applications?",
                answer: "We create a dedicated WhatsApp group to share progress-based updates about applications, approvals, renewals and other ongoing procedures."
              },
              {
                question: "What happens if an application is delayed or requires corrections?",
                answer: "We identify the issue, inform you about any additional requirements and assist with the necessary corrections or documents. We also coordinate resubmissions and follow up with the relevant authority."
              },
              {
                question: "Can you handle urgent PRO requirements?",
                answer: "Yes. We assess urgent requests based on their deadlines, prioritise critical cases and initiate the required procedures promptly while keeping you informed of progress."
              }
            ]} />
          </Reveal>
        </div>
      </section>
    </div>
  );
}

