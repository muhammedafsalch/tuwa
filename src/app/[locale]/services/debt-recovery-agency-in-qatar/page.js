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
  Scale,
  TrendingUp,
  HeartPulse,
  BadgeAlert,
  Clock
} from "lucide-react";
import Link from "next/link";
import FAQAccordion from "@/components/ui/FAQAccordion";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  
  return {
    title: "Debt Recovery Agency in Qatar | Tuwa Business Services",
    description: "Looking for a debt recovery agency in Qatar? Tuwa Business Services helps businesses recover unpaid invoices and outstanding commercial debts.",
    alternates: {
      canonical: `https://www.tuwabusiness.com/${locale}/services/debt-recovery-agency-in-qatar/`,
      languages: {
        'en': 'https://www.tuwabusiness.com/en/services/debt-recovery-agency-in-qatar/',
        'ar': 'https://www.tuwabusiness.com/ar/services/debt-recovery-agency-in-qatar/',
        'ml': 'https://www.tuwabusiness.com/ml/services/debt-recovery-agency-in-qatar/',
        'x-default': 'https://www.tuwabusiness.com/en/services/debt-recovery-agency-in-qatar/',
      }
    },
    openGraph: {
      title: "Debt Recovery Agency in Qatar | Tuwa Business Services",
      description: "Looking for a debt recovery agency in Qatar? Tuwa Business Services helps businesses recover unpaid invoices and outstanding commercial debts.",
      url: `https://www.tuwabusiness.com/${locale}/services/debt-recovery-agency-in-qatar/`,
    }
  };
}

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ar' }, { locale: 'ml' }];
}

export default async function DebtRecoveryAgencyPage({ params }) {
  const { locale } = await params;

  const faqItems = [
    {
      question: "What types of debts does Tuwa Business Services help recover in Qatar?",
      answer: "We assist businesses with recovering unpaid commercial invoices, contractual payments, supplier dues, service fees, rent arrears and bounced cheque-related debts. Disputed claims may also be considered if sufficient supporting documents are available."
    },
    {
      question: "What is the minimum debt amount required for recovery?",
      answer: "The general minimum amount for accepting a debt recovery case is QAR 15,000. There is no fixed maximum limit. Each case is assessed based on its documents, nature and recovery prospects."
    },
    {
      question: "What documents are required to initiate a debt recovery case?",
      answer: "Commonly required documents include invoices, statements of account, purchase orders, delivery notes, balance confirmations and relevant email correspondence. Additional documents may be requested depending on the case."
    },
    {
      question: "How long does the debt recovery process take in Qatar?",
      answer: "The process may take approximately six months, depending on the complexity of the case, availability of documents, debtor response, settlement negotiations and legal proceedings. The actual timeline may vary."
    },
    {
      question: "Does Tuwa Business Services handle legal proceedings for debt recovery?",
      answer: "We assist with legal documentation, case filing coordination and follow-ups through appropriate legal channels and qualified legal professionals where required. We also provide follow-up support regarding court judgment execution procedures."
    },
    {
      question: "Can Tuwa help recover debts arising from bounced cheques?",
      answer: "Yes. We assist businesses with bounced cheque-related debt recovery by reviewing supporting documents and coordinating the appropriate recovery procedures."
    },
    {
      question: "Are disputed commercial debts eligible for recovery?",
      answer: "Yes. Disputed debts may be considered if the creditor has sufficient supporting documents to establish the payment claim. Each case is reviewed individually before acceptance."
    },
    {
      question: "How much does debt recovery service cost in Qatar?",
      answer: "The applicable fees depend on the debt amount, case complexity and recovery requirements. Our team explains the proposed fees and process before proceeding with a case."
    },
    {
      question: "Will I receive updates during the debt recovery process?",
      answer: "Yes. A dedicated point of contact provides progress updates through WhatsApp, phone or email, keeping you informed about important developments and next steps."
    },
    {
      question: "Is debt recovery guaranteed?",
      answer: "No. Recovery cannot be guaranteed, as the outcome depends on the supporting evidence, debtor's financial circumstances, response and applicable legal procedures."
    },
    {
      question: "Does Tuwa Business Services provide debt recovery outside Qatar?",
      answer: "Our debt recovery services are currently focused on cases within Qatar. We do not provide cross-border debt recovery services."
    },
    {
      question: "How can I start a debt recovery case with Tuwa Business Services?",
      answer: "Contact our team with details of the outstanding debt and available supporting documents. We will review the information, assess the case, and explain the possible recovery approach."
    }
  ];

  const reviews = [
    { name: "Ahmed Rahman", quote: "Tuwa Business Services handled our debt recovery matter professionally. Their communication was clear, and they kept us informed about the progress at every stage." },
    { name: "Faisal Mohammed", quote: "The team followed a structured approach to our outstanding payments and explained the available options clearly. We appreciated their regular updates and professional support." },
    { name: "Joseph Mathew", quote: "Working with Tuwa Business Services was a positive experience. They reviewed our documents carefully and guided us through the recovery process with transparency." },
    { name: "Salman Khalid", quote: "Tuwa provided consistent support in addressing our overdue commercial payments. Their team was approachable, responsive, and professional throughout the process." }
  ];

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Commercial Debt Recovery Services in Qatar",
    "serviceType": "Debt Recovery Agency",
    "provider": { "@id": "https://www.tuwabusiness.com/#organization" },
    "areaServed": { "@type": "Country", "name": "Qatar" },
    "description": "Looking for a debt recovery agency in Qatar? Tuwa Business Services helps businesses recover unpaid invoices and outstanding commercial debts.",
    "url": `https://www.tuwabusiness.com/${locale}/services/debt-recovery-agency-in-qatar/`,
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
                  Professional Debt Recovery Agency in Qatar
                </h1>
                <p className="text-2xl sm:text-3xl text-primary-400 font-semibold mb-4 lg:mb-6">
                  Your Outstanding Payments Deserve a Way Forward.
                </p>
                <p className="text-lg sm:text-xl text-gray-300 mb-8 lg:mb-10 leading-relaxed max-w-xl mx-auto lg:mx-0">
                  Get the right support to pursue unpaid invoices, resolve payment delays and recover outstanding business debts.
                </p>
              </Reveal>

              <Reveal delay={0.3}>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-4 lg:gap-6">
                  <Button href="#about-services" variant="primary" className="w-full sm:w-auto min-w-[170px] text-base px-8 py-4 text-center justify-center">
                    Know More
                  </Button>
                  <Button href="#cta" variant="outline" className="w-full sm:w-auto min-w-[170px] text-base px-8 py-4 text-center justify-center">
                    Connect With Us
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
                    src="/images/debt_recovery_hero.webp" 
                    alt="Commercial Debt Recovery Agency and Unpaid Invoice Collection in Qatar - Tuwa Business" 
                    title="Debt Recovery Agency in Doha, Qatar"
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

      {/* Introduction */}
      <section id="about-services" className="container max-w-7xl mx-auto px-6 lg:px-12 xl:px-20 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <Reveal>
              <h2 className="text-3xl lg:text-5xl font-bold text-white mb-4">Professional Debt Recovery Services in Qatar</h2>
              <h3 className="text-xl text-primary-400 font-semibold mb-6">From Unpaid Invoices to Practical Recovery Solutions</h3>
              <p className="text-gray-300 text-lg mb-6 leading-relaxed font-medium">
                Unpaid invoices and delayed payments can affect cash flow, business operations, and financial stability. Tuwa Business Services provides professional debt recovery services in Qatar, helping businesses pursue outstanding payments through a structured and transparent approach.
              </p>
              <p className="text-gray-400 leading-relaxed">
                From verifying supporting documents and negotiating with debtors to coordinating legal proceedings and following up on court judgments, we support clients throughout the recovery process.
              </p>
            </Reveal>
          </div>
          <div className="lg:w-1/2 w-full grid grid-cols-2 gap-4">
             <GlassCard className="p-6 flex flex-col items-center justify-center text-center">
               <FileCheck size={40} className="text-primary-400 mb-4" />
               <span className="text-white font-bold">Document Verification</span>
             </GlassCard>
             <GlassCard className="p-6 flex flex-col items-center justify-center text-center">
               <Scale size={40} className="text-primary-400 mb-4" />
               <span className="text-white font-bold">Debtor Negotiation</span>
             </GlassCard>
             <GlassCard className="p-6 flex flex-col items-center justify-center text-center">
               <Building2 size={40} className="text-primary-400 mb-4" />
               <span className="text-white font-bold">Legal Recovery</span>
             </GlassCard>
             <GlassCard className="p-6 flex flex-col items-center justify-center text-center">
               <ShieldCheck size={40} className="text-primary-400 mb-4" />
               <span className="text-white font-bold">Judgment Execution</span>
             </GlassCard>
          </div>
        </div>
      </section>

      {/* Our Debt Recovery Services */}
      <section className="container max-w-7xl mx-auto px-6 lg:px-12 xl:px-20 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Reveal>
            <h2 className="text-3xl lg:text-5xl font-bold mb-4">Professional Debt Recovery Services in Qatar</h2>
            <h3 className="text-xl text-primary-400 font-semibold mb-4">Practical Support at Every Stage of Debt Recovery</h3>
            <p className="text-gray-400">Debt recovery support for businesses pursuing outstanding payments in Qatar.</p>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { 
              title: "Commercial Debt Recovery", 
              desc: "Recovering outstanding payments arising from business transactions.",
              icon: Briefcase
            },
            { 
              title: "Unpaid Invoice Recovery", 
              desc: "Pursuing overdue invoices and unpaid customer balances.",
              icon: FileText
            },
            { 
              title: "Debt Negotiation and Settlement", 
              desc: "Facilitating discussions for amicable settlements and repayment arrangements.",
              icon: Scale
            },
            { 
              title: "Document Verification and Debt Assessment", 
              desc: "Reviewing supporting documents and assessing recovery claims.",
              icon: Search
            },
            { 
              title: "Legal Documentation Support", 
              desc: "Preparing and coordinating documents for legal proceedings.",
              icon: FileCheck
            },
            { 
              title: "Civil Case Filing Support", 
              desc: "Assisting with documentation and civil case filing coordination.",
              icon: Building2
            },
            { 
              title: "Court Proceedings Follow-up", 
              desc: "Following up on case progress with relevant legal professionals.",
              icon: Landmark
            },
            { 
              title: "Judgment Execution Follow-up", 
              desc: "Following up on court judgment execution procedures.",
              icon: CheckSquare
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

      {/* Types of Debts We Help Recover */}
      <section className="container max-w-7xl mx-auto px-6 lg:px-12 xl:px-20 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Reveal>
            <h2 className="text-3xl lg:text-5xl font-bold mb-4">Types of Outstanding Debts We Handle in Qatar</h2>
            <h3 className="text-xl text-primary-400 font-semibold mb-4">Different Debts. A Clear Path to Recovery.</h3>
            <p className="text-gray-400">We assist businesses with recovering various types of outstanding commercial payments.</p>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              title: "Unpaid Commercial Invoices",
              desc: "Support with recovering overdue invoices arising from business transactions and supplies."
            },
            {
              title: "Outstanding Contractual Payments",
              desc: "Assistance with pursuing unpaid amounts under contracts and service agreements."
            },
            {
              title: "Overdue Supplier Payments",
              desc: "Recovery support for unpaid supplier dues and outstanding trading payments."
            },
            {
              title: "Unpaid Service Fees",
              desc: "Assistance with recovering outstanding fees for services already provided."
            },
            {
              title: "Bounced Cheque-Related Debts",
              desc: "Support with documentation and appropriate legal recovery procedures involving bounced cheques."
            },
            {
              title: "Disputed Commercial Debts",
              desc: "Assessment and recovery support for disputed payment claims with sufficient supporting evidence."
            },
            {
              title: "Rent Arrears",
              desc: "Assistance with pursuing outstanding rental payments, subject to case assessment."
            }
          ].map((item, i) => (
            <Reveal key={i} delay={i * 0.1} fullHeight>
              <GlassCard className="group h-full flex flex-col hover:border-primary-500/50">
                <div className="w-12 h-12 rounded-xl bg-primary-500/10 flex items-center justify-center text-primary-400 mb-6 group-hover:scale-110 group-hover:bg-primary-500 group-hover:text-white transition-all duration-300">
                  <ShieldCheck size={24} />
                </div>
                <h3 className="text-lg font-bold text-white mb-3 group-hover:text-primary-400 transition-colors">{item.title}</h3>
                <p className="text-gray-400 text-sm flex-grow">{item.desc}</p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Our Debt Recovery Process in Qatar */}
      <section className="container max-w-7xl mx-auto px-6 lg:px-12 xl:px-20 relative z-10">
        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 lg:p-16">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Reveal>
              <h2 className="text-3xl lg:text-5xl font-bold mb-4">How Our Debt Recovery Process Works</h2>
              <h3 className="text-xl text-primary-400 font-semibold mb-4">A Clear Process. A Focused Approach to Recovery.</h3>
              <p className="text-gray-400">Understand the key steps we follow to assess, pursue, and follow up on outstanding debts.</p>
            </Reveal>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {[
              { 
                title: "Initial Enquiry", 
                desc: "Understand the outstanding amount, debtor details, and nature of the transaction.",
                icon: Search
              },
              { 
                title: "Document Collection & Verification", 
                desc: "Review invoices, statements of account, purchase orders, delivery notes, and supporting evidence.",
                icon: FileText
              },
              { 
                title: "Case Assessment", 
                desc: "Evaluate the available documents, outstanding amount, and recovery prospects before accepting the case.",
                icon: Calculator
              },
              { 
                title: "Recovery Strategy & Engagement", 
                desc: "Explain the proposed recovery approach, applicable fees and necessary procedures.",
                icon: Settings
              },
              { 
                title: "Debtor Communication & Follow-ups", 
                desc: "Contact debtors professionally, issue payment requests, and follow up on outstanding amounts.",
                icon: MessageCircle
              },
              { 
                title: "Negotiation and Settlement", 
                desc: "Facilitate discussions to explore amicable settlements and repayment arrangements.",
                icon: Scale
              },
              { 
                title: "Legal Action Support", 
                desc: "Coordinate legal documentation and case filing through appropriate legal channels.",
                icon: Building2
              },
              { 
                title: "Progress Updates & Case Closure", 
                desc: "Provide regular updates until recovery, an agreed settlement or discontinuation of further action.",
                icon: PackageCheck
              }
            ].map((step, i) => {
              const Icon = step.icon;
              return (
                <Reveal key={i} delay={i * 0.1} fullHeight>
                  <div className="relative z-10 bg-black/40 p-6 rounded-2xl border border-white/10 hover:border-primary-500/30 transition-colors h-full flex flex-col">
                    <div className="text-6xl font-black text-white/5 absolute top-2 right-4 select-none pointer-events-none font-mono">
                      {i + 1 < 10 ? `0${i + 1}` : i + 1}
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

      {/* Why Choose Tuwa Business Services */}
      <section className="relative bg-white/5 border-y border-white/10">
        <div className="container max-w-7xl mx-auto px-6 lg:px-12 xl:px-20 py-24 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Reveal>
              <h2 className="text-3xl lg:text-5xl font-bold mb-4">Why Businesses Choose Tuwa for Debt Recovery in Qatar</h2>
              <h3 className="text-xl text-primary-400 font-semibold mb-4">A Professional Approach. Clear Communication. Focused Recovery.</h3>
              <p className="text-gray-400">We combine practical recovery support with transparent communication and a case-by-case approach.</p>
            </Reveal>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { 
                title: "Three Years of Debt Recovery Experience", 
                desc: "Three years of experience supporting businesses with commercial debt recovery in Qatar." 
              },
              { 
                title: "Case-by-Case Assessment", 
                desc: "Every claim is assessed based on its documents, value, and recovery prospects." 
              },
              { 
                title: "Thorough Document Verification", 
                desc: "Supporting records are reviewed to establish the basis of each recovery claim." 
              },
              { 
                title: "Transparent Process and Fees", 
                desc: "Clear explanations of the proposed approach, applicable fees, and next steps." 
              },
              { 
                title: "Professional Debtor Communication", 
                desc: "Respectful communication and structured follow-ups to pursue outstanding business payments." 
              },
              { 
                title: "Legal Recovery Support", 
                desc: "Coordination of required documentation and legal procedures through appropriate legal channels." 
              },
              { 
                title: "Dedicated Point of Contact", 
                desc: "Consistent assistance and regular updates from a dedicated contact throughout the process." 
              },
              { 
                title: "Confidential Handling", 
                desc: "Careful handling of business, financial, and case information throughout the recovery process." 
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

      {/* Industries We Serve */}
      <section className="container max-w-7xl mx-auto px-6 lg:px-12 xl:px-20 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Reveal>
            <h2 className="text-3xl lg:text-5xl font-bold mb-4">Debt Recovery Services for Businesses Across Various Industries</h2>
            <h3 className="text-xl text-primary-400 font-semibold mb-4">Supporting Businesses Across Qatar’s Commercial Landscape</h3>
            <p className="text-gray-400">We assist businesses across different sectors in pursuing overdue invoices and outstanding commercial payments.</p>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[
            {
              title: "Trading and Distribution",
              desc: "Support with recovering unpaid invoices and outstanding payments from business transactions.",
              icon: Briefcase
            },
            {
              title: "Healthcare and Medical Services",
              desc: "Assistance with pursuing overdue payments for medical services and related business transactions.",
              icon: HeartPulse
            },
            {
              title: "Education and Training",
              desc: "Recovery support for outstanding fees and unpaid contractual payments.",
              icon: Award
            },
            {
              title: "Hospitality and Tourism",
              desc: "Assistance with recovering unpaid invoices and overdue payments for services provided.",
              icon: Building2
            },
            {
              title: "Small and Medium-Sized Enterprises (SMEs)",
              desc: "Practical recovery support to help SMEs address delayed payments and outstanding debts.",
              icon: CheckSquare
            },
            {
              title: "Startups and Growing Businesses",
              desc: "Assistance with pursuing unpaid commercial dues and maintaining better control over receivables.",
              icon: TrendingUp
            },
            {
              title: "Large Corporations",
              desc: "Structured support for handling outstanding invoices and complex commercial payment claims.",
              icon: Landmark
            }
          ].map((industry, i) => {
            const Icon = industry.icon;
            return (
              <Reveal key={i} delay={i * 0.1} fullHeight>
                <GlassCard className="group h-full flex flex-col hover:border-primary-500/50">
                  <div className="w-12 h-12 rounded-xl bg-primary-500/10 flex items-center justify-center text-primary-400 mb-6 group-hover:scale-110 group-hover:bg-primary-500 group-hover:text-white transition-all duration-300">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-3 group-hover:text-primary-400 transition-colors">{industry.title}</h3>
                  <p className="text-gray-400 text-sm flex-grow">{industry.desc}</p>
                </GlassCard>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Client Reviews */}
      <section className="container max-w-7xl mx-auto px-6 lg:px-12 xl:px-20 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Reveal>
            <h2 className="text-3xl lg:text-5xl font-bold mb-4">What Our Clients Say About Tuwa Business Services</h2>
            <h3 className="text-xl text-primary-400 font-semibold mb-4">Built on Trust, Professionalism and Client Relationships</h3>
            <p className="text-gray-400 mb-6">Hear from clients about their experience working with Tuwa Business Services.</p>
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

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              name: "Ahmed Rahman",
              location: "Doha, Qatar",
              quote: "Tuwa Business Services handled our debt recovery matter professionally. Their communication was clear, and they kept us informed about the progress at every stage."
            },
            {
              name: "Faisal Mohammed",
              location: "Al Wakrah, Qatar",
              quote: "The team followed a structured approach to our outstanding payments and explained the available options clearly. We appreciated their regular updates and professional support."
            },
            {
              name: "Joseph Mathew",
              location: "Lusail, Qatar",
              quote: "Working with Tuwa Business Services was a positive experience. They reviewed our documents carefully and guided us through the recovery process with transparency."
            },
            {
              name: "Salman Khalid",
              location: "Al Rayyan, Qatar",
              quote: "Tuwa provided consistent support in addressing our overdue commercial payments. Their team was approachable, responsive, and professional throughout the process."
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
                      <div className="text-gray-400 text-xs">{review.location}</div>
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
            <h2 className="text-2xl lg:text-3xl font-bold mb-6">How a Debt Recovery Agency Supports Businesses in Qatar</h2>
            <div className="text-gray-300 space-y-4">
              <p>
                A debt recovery agency in Qatar helps businesses pursue overdue invoices and outstanding commercial payments through structured recovery procedures. Unpaid debts can affect cash flow and business operations, making timely follow-up important.
              </p>
              <p>
                Tuwa Business Services supports businesses with commercial debt recovery through document verification, debtor communication, settlement discussions and legal recovery coordination. With three years of experience and Ministry of Commerce and Industry approval to provide recovery services, the team assesses each case individually.
              </p>
              
              <h3 className="text-xl font-bold text-white mt-8 mb-4">Commercial Debt Recovery: What Does the Process Involve?</h3>
              <p>
                Commercial debt recovery involves pursuing unpaid amounts arising from business transactions, contracts and service agreements. The process generally includes:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-400">
                <li><strong className="text-white">Case Assessment:</strong> Reviewing the debt amount, debtor details and recovery prospects.</li>
                <li><strong className="text-white">Document Verification:</strong> Checking invoices, statements, purchase orders and supporting records.</li>
                <li><strong className="text-white">Debtor Communication:</strong> Issuing payment requests and following up professionally.</li>
                <li><strong className="text-white">Negotiation:</strong> Exploring amicable settlements and repayment arrangements.</li>
                <li><strong className="text-white">Legal Recovery Support:</strong> Coordinating documentation and relevant legal procedures through appropriate channels.</li>
                <li><strong className="text-white">Judgment Follow-up:</strong> Following up on court judgment execution procedures.</li>
              </ul>
              
              <h3 className="text-xl font-bold text-white mt-8 mb-4">What Types of Commercial Debts Can Be Recovered?</h3>
              <p>
                Tuwa Business Services assists businesses with different outstanding commercial payments, including:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-400">
                <li>Unpaid commercial invoices</li>
                <li>Outstanding contractual payments</li>
                <li>Overdue supplier dues</li>
                <li>Unpaid service fees</li>
                <li>Bounced cheque-related debts</li>
                <li>Disputed commercial claims with supporting evidence</li>
                <li>Rent arrears, subject to case assessment</li>
              </ul>
              <p className="text-gray-300 font-medium">
                The general minimum amount for accepting a case is QAR 15,000. Each claim is assessed based on its supporting documents and recovery prospects.
              </p>

              <h3 className="text-xl font-bold text-white mt-8 mb-4">How Long Does Debt Recovery Take in Qatar?</h3>
              <p>
                Debt recovery may take approximately six months, depending on the case. Document availability, debtor response, settlement negotiations, and legal proceedings can affect the timeline. Tuwa keeps clients informed through a dedicated point of contact and regular updates.
              </p>

              <h3 className="text-xl font-bold text-white mt-8 mb-4">Choosing a Debt Recovery Agency in Qatar</h3>
              <p>
                Businesses should consider an agency's experience, transparency, documentation process, and approach to debtor communication. Tuwa Business Services brings three years of experience in commercial debt recovery, with particular experience supporting trading businesses. Its approach focuses on professional communication, confidential handling and practical recovery options.
              </p>
              <p className="text-gray-400 italic">
                While successful recovery cannot be guaranteed, each case is assessed individually to identify suitable next steps.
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
                    <span className="text-primary-400 font-bold tracking-widest uppercase text-sm">Debt Recovery Consultation</span>
                  </div>
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-6 leading-tight">
                    Take the Next Step Towards Recovering Your Outstanding Payments
                  </h2>
                  <p className="text-gray-300 text-lg sm:text-xl leading-relaxed">
                    Discuss your outstanding payments with our team and explore the available recovery options.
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
                    <span className="leading-snug text-center sm:text-left">Discuss Your Debt Recovery Case</span>
                  </a>
                  <a
                    href="tel:+97477323214"
                    className="flex flex-1 sm:flex-initial items-center justify-center gap-3 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white px-6 sm:px-8 py-4 rounded-xl font-bold text-base sm:text-lg shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all min-h-[62px] whitespace-nowrap"
                  >
                    <Phone size={24} fill="currentColor" className="shrink-0" />
                    <span className="leading-snug text-center sm:text-left">Talk to Our Experts</span>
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
                Answers to Common Questions About Debt Recovery in Qatar
              </h3>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <FAQAccordion items={[
              {
                question: "What types of debts does Tuwa Business Services help recover in Qatar?",
                answer: "We assist businesses with recovering unpaid commercial invoices, contractual payments, supplier dues, service fees, rent arrears and bounced cheque-related debts. Disputed claims may also be considered if sufficient supporting documents are available."
              },
              {
                question: "What is the minimum debt amount required for recovery?",
                answer: "The general minimum amount for accepting a debt recovery case is QAR 15,000. There is no fixed maximum limit. Each case is assessed based on its documents, nature and recovery prospects."
              },
              {
                question: "What documents are required to initiate a debt recovery case?",
                answer: "Commonly required documents include invoices, statements of account, purchase orders, delivery notes, balance confirmations and relevant email correspondence. Additional documents may be requested depending on the case."
              },
              {
                question: "How long does the debt recovery process take in Qatar?",
                answer: "The process may take approximately six months, depending on the complexity of the case, availability of documents, debtor response, settlement negotiations and legal proceedings. The actual timeline may vary."
              },
              {
                question: "Does Tuwa Business Services handle legal proceedings for debt recovery?",
                answer: "We assist with legal documentation, case filing coordination and follow-ups through appropriate legal channels and qualified legal professionals where required. We also provide follow-up support regarding court judgment execution procedures."
              },
              {
                question: "Can Tuwa help recover debts arising from bounced cheques?",
                answer: "Yes. We assist businesses with bounced cheque-related debt recovery by reviewing supporting documents and coordinating the appropriate recovery procedures."
              },
              {
                question: "Are disputed commercial debts eligible for recovery?",
                answer: "Yes. Disputed debts may be considered if the creditor has sufficient supporting documents to establish the payment claim. Each case is reviewed individually before acceptance."
              },
              {
                question: "How much does debt recovery service cost in Qatar?",
                answer: "The applicable fees depend on the debt amount, case complexity and recovery requirements. Our team explains the proposed fees and process before proceeding with a case."
              },
              {
                question: "Will I receive updates during the debt recovery process?",
                answer: "Yes. A dedicated point of contact provides progress updates through WhatsApp, phone or email, keeping you informed about important developments and next steps."
              },
              {
                question: "Is debt recovery guaranteed?",
                answer: "No. Recovery cannot be guaranteed, as the outcome depends on the supporting evidence, debtor's financial circumstances, response and applicable legal procedures."
              },
              {
                question: "Does Tuwa Business Services provide debt recovery outside Qatar?",
                answer: "Our debt recovery services are currently focused on cases within Qatar. We do not provide cross-border debt recovery services."
              },
              {
                question: "How can I start a debt recovery case with Tuwa Business Services?",
                answer: "Contact our team with details of the outstanding debt and available supporting documents. We will review the information, assess the case, and explain the possible recovery approach."
              }
            ]} />
          </Reveal>
        </div>
      </section>
    </div>
  );
}

