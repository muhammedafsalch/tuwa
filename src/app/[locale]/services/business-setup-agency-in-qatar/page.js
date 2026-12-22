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
  ShieldCheck
} from "lucide-react";
import Link from "next/link";
import FAQAccordion from "@/components/ui/FAQAccordion";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  
  return {
    title: "Business Setup in Qatar | Company Formation Services - Tuwa Business",
    description: "Business setup in Qatar with support for company formation, registration, licensing, approvals and other business setup requirements.",
    alternates: {
      canonical: `https://www.tuwabusiness.com/${locale}/services/business-setup-agency-in-qatar/`,
      languages: {
        'en': 'https://www.tuwabusiness.com/en/services/business-setup-agency-in-qatar/',
        'ar': 'https://www.tuwabusiness.com/ar/services/business-setup-agency-in-qatar/',
        'ml': 'https://www.tuwabusiness.com/ml/services/business-setup-agency-in-qatar/',
        'x-default': 'https://www.tuwabusiness.com/en/services/business-setup-agency-in-qatar/',
      }
    },
    openGraph: {
      title: "Business Setup in Qatar | Company Formation Services - Tuwa Business",
      description: "Business setup in Qatar with support for company formation, registration, licensing, approvals and other business setup requirements.",
      url: `https://www.tuwabusiness.com/${locale}/services/business-setup-agency-in-qatar/`,
    }
  };
}

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ar' }, { locale: 'ml' }];
}

export default async function BusinessSetupPage({ params }) {
  const { locale } = await params;

  const faqItems = [
    {
      question: "What types of companies can I set up in Qatar?",
      answer: "Tuwa supports LLCs, sole establishments, partnership companies, limited partnerships and branches of foreign companies."
    },
    {
      question: "Can Tuwa help with company registration and incorporation?",
      answer: "Yes. Tuwa provides support from company incorporation and registration through the required setup stages."
    },
    {
      question: "Can Tuwa help with obtaining a Commercial Registration (CR) and trade licence?",
      answer: "Yes. Tuwa assists with CR issuance and amendments, as well as trade licence issuance and amendments."
    },
    {
      question: "Can foreign investors set up a company in Qatar?",
      answer: "Yes. Foreign investors can have up to 100% ownership in permitted activities, subject to applicable requirements."
    },
    {
      question: "What documents are required to set up a business in Qatar?",
      answer: "The required documents can include IDs or passports, incorporation documents, address or lease documents, and other activity-specific requirements."
    },
    {
      question: "Does the business setup process vary by activity?",
      answer: "Yes. Certain business activities may require additional approvals from relevant authorities, including environmental, sports, educational, cultural or traffic authorities."
    },
    {
      question: "When can a newly established business start operating in Qatar?",
      answer: "A business can start operations once the required commercial licence has been obtained. Qatar's Ministry of Commerce and Industry states that a commercial licence is required before commencing operations."
    },
    {
      question: "Does Tuwa provide support after the company is established?",
      answer: "Yes. Tuwa provides ongoing PRO support, including staff visa applications, medical applications, labour approvals and Ministry of Municipality-related approvals."
    }
  ];

  const reviews = [
    { name: "Daniel Mathew", quote: "The business setup process was handled professionally, with clear communication at every step." },
    { name: "Sara Mohammed", quote: "Tuwa made the company registration process straightforward and kept me informed throughout." },
    { name: "Omar Hassan", quote: "The team provided helpful support with documentation and the required business setup procedures." },
    { name: "Fatima Ali", quote: "Professional service and quick responses made the entire setup process much easier." },
    { name: "Yusuf Kareem", quote: "Tuwa provided end-to-end support and guided us through the key steps of setting up our business." }
  ];

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Business Setup & Company Formation in Qatar",
    "serviceType": "Business Setup Agency",
    "provider": { "@id": "https://www.tuwabusiness.com/#organization" },
    "areaServed": { "@type": "Country", "name": "Qatar" },
    "description": "Business setup in Qatar with support for company formation, registration, licensing, approvals and other business setup requirements.",
    "url": `https://www.tuwabusiness.com/${locale}/services/business-setup-agency-in-qatar/`,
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
                  Business Setup in Qatar
                </h1>
                <p className="text-2xl sm:text-3xl text-primary-400 font-semibold mb-4 lg:mb-6">
                  From Paperwork to Practice, The Set-Up Starts Here.
                </p>
                <p className="text-lg sm:text-xl text-gray-300 mb-8 lg:mb-10 leading-relaxed max-w-xl mx-auto lg:mx-0">
                  Get end-to-end support for company formation, registration, licensing, approvals, and other business setup requirements in Qatar.
                </p>
              </Reveal>

              <Reveal delay={0.3}>
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 lg:gap-6">
                  <Button href="#about-services" variant="primary" className="w-full sm:w-auto text-base px-8 py-4">
                    Know More
                  </Button>
                  <Button href="#cta" variant="outline" className="w-full sm:w-auto text-base px-8 py-4">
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
                    src="/images/business_setup_hero.webp" 
                    alt="Business Setup and Company Formation Services in Qatar - Tuwa Business Solutions" 
                    title="Business Setup Agency in Doha, Qatar"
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
              <h2 className="text-3xl lg:text-5xl font-bold text-white mb-4">Company Formation in Qatar</h2>
              <h3 className="text-xl text-primary-400 font-semibold mb-6">Where Your Business Setup Takes Shape</h3>
              <p className="text-gray-300 text-lg mb-6 leading-relaxed font-medium">
                Setting up a business in Qatar involves more than completing registration paperwork. From choosing the right business structure and securing the required registrations to obtaining licences and activity-specific approvals, each step needs to be handled carefully.
              </p>
              <p className="text-gray-400 leading-relaxed">
                A business setup agency in Qatar can help coordinate these requirements, keeping the process organised from incorporation through the approvals needed to start operations. With the right support, businesses can manage documentation, registrations and government requirements more efficiently.
              </p>
            </Reveal>
          </div>
          <div className="lg:w-1/2 w-full grid grid-cols-2 gap-4">
             <GlassCard className="p-6 flex flex-col items-center justify-center text-center">
               <Building2 size={40} className="text-primary-400 mb-4" />
               <span className="text-white font-bold">Structuring</span>
             </GlassCard>
             <GlassCard className="p-6 flex flex-col items-center justify-center text-center">
               <FileCheck size={40} className="text-primary-400 mb-4" />
               <span className="text-white font-bold">Registration</span>
             </GlassCard>
             <GlassCard className="p-6 flex flex-col items-center justify-center text-center">
               <Award size={40} className="text-primary-400 mb-4" />
               <span className="text-white font-bold">Licensing</span>
             </GlassCard>
             <GlassCard className="p-6 flex flex-col items-center justify-center text-center">
               <ShieldCheck size={40} className="text-primary-400 mb-4" />
               <span className="text-white font-bold">Approvals</span>
             </GlassCard>
          </div>
        </div>
      </section>

      {/* Types of companies */}
      <section className="container max-w-7xl mx-auto px-6 lg:px-12 xl:px-20 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Reveal>
            <h2 className="text-3xl lg:text-5xl font-bold mb-4">Types of Companies in Qatar</h2>
            <h3 className="text-xl text-primary-400 font-semibold mb-4">The First Building Block of Your Qatar Business</h3>
            <p className="text-gray-400">From individual establishments to international branches, explore the structures that can shape your business journey in Qatar.</p>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              title: "Limited Liability Company (LLC)",
              desc: "For small, medium, and growing businesses across permitted activities."
            },
            {
              title: "Sole Establishment / Individual Establishment",
              desc: "For eligible individual entrepreneurs and professional activities."
            },
            {
              title: "Partnership Company",
              desc: "For businesses established by two or more partners."
            },
            {
              title: "Limited Partnership",
              desc: "Combines managing general partners with limited partners."
            },
            {
              title: "Branch of a Foreign Company",
              desc: "For overseas companies establishing a presence in Qatar."
            }
          ].map((service, i) => (
            <Reveal key={i} delay={i * 0.1} fullHeight>
              <GlassCard className="group h-full flex flex-col hover:border-primary-500/50">
                <div className="w-12 h-12 rounded-xl bg-primary-500/10 flex items-center justify-center text-primary-400 mb-6 group-hover:scale-110 group-hover:bg-primary-500 group-hover:text-white transition-all duration-300">
                  <Building2 size={24} />
                </div>
                <h3 className="text-lg font-bold text-white mb-3 group-hover:text-primary-400 transition-colors">{service.title}</h3>
                <p className="text-gray-400 text-sm flex-grow">{service.desc}</p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="container max-w-7xl mx-auto px-6 lg:px-12 xl:px-20 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Reveal>
            <h2 className="text-3xl lg:text-5xl font-bold mb-4">Our Services</h2>
            <h3 className="text-xl text-primary-400 font-semibold mb-4">The Services That Set Your Business in Motion</h3>
            <p className="text-gray-400">Explore the key services available for setting up your business in Qatar.</p>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: "Company Registration & Incorporation", desc: "Support with registering and incorporating your company in Qatar." },
            { title: "Trade Licence Assistance", desc: "Support with licence issuance and required amendments." },
            { title: "Trade Name Reservation", desc: "Assistance with reserving your approved business name." },
            { title: "Commercial Registration (CR)", desc: "Support with CR issuance and required amendments." },
            { title: "Articles of Association", desc: "Assistance with Articles of Association and related documents." },
            { title: "Establishment & Computer Card", desc: "Support with establishment, computer card, and company registrations." },
            { title: "Tax Registration", desc: "Assistance with completing the required tax registration." },
            { title: "Government Approvals", desc: "Support with required approvals for different business activities." },
            { title: "Corporate Bank Account Opening", desc: "Support from incorporation through corporate bank account opening." },
            { title: "Activity-Specific Approvals", desc: "Assistance with additional approvals required for specific activities." }
          ].map((service, i) => (
            <Reveal key={i} delay={i * 0.1} fullHeight>
              <GlassCard className="group h-full flex flex-col hover:border-primary-500/50">
                <div className="w-12 h-12 rounded-xl bg-primary-500/10 flex items-center justify-center text-primary-400 mb-6 group-hover:scale-110 group-hover:bg-primary-500 group-hover:text-white transition-all duration-300">
                  <Briefcase size={24} />
                </div>
                <h3 className="text-lg font-bold text-white mb-3 group-hover:text-primary-400 transition-colors">{service.title}</h3>
                <p className="text-gray-400 text-sm flex-grow">{service.desc}</p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="container max-w-7xl mx-auto px-6 lg:px-12 xl:px-20 relative z-10">
        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 lg:p-16">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Reveal>
              <h2 className="text-3xl lg:text-5xl font-bold mb-4">Key steps involved in setting up your business in Qatar</h2>
              <h3 className="text-xl text-primary-400 font-semibold mb-4">From Paperwork to Business Operations</h3>
              <p className="text-gray-400">Follow the key steps involved in setting up and getting your business ready to operate in Qatar.</p>
            </Reveal>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {[
              { title: "Choose the Business Activity", desc: "Decide what products or services the company will provide." },
              { title: "Select the Business Structure", desc: "Choose the appropriate legal form and ownership arrangement." },
              { title: "Reserve the Trade Name", desc: "Select and reserve an approved company name." },
              { title: "Prepare the Required Documents", desc: "Prepare IDs, passports and other required documents." },
              { title: "Obtain Initial Approvals", desc: "Get approvals from relevant authorities, where required." },
              { title: "Register the Company", desc: "Apply for the Commercial Registration (CR) and commercial licence." },
              { title: "Arrange the Business Premises", desc: "Complete lease and location requirements, where applicable." },
              { title: "Obtain Activity-Specific Approvals", desc: "Complete additional approvals required for certain activities." },
              { title: "Set Up Immigration and Employee Files", desc: "Complete required company, labour and immigration registrations." },
              { title: "Open a Corporate Bank Account", desc: "Submit company registration and supporting documents to the bank." },
              { title: "Complete Tax and Compliance Requirements", desc: "Complete required tax and other compliance obligations." },
              { title: "Start Operations", desc: "Begin operations once the required commercial licence is obtained." }
            ].map((step, i) => {
              const icons = [Search, Building2, CheckSquare, FileText, Settings, ShieldCheck, Upload, Briefcase, Calculator, Landmark, PackageCheck, Award];
              const Icon = icons[i % icons.length];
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

      {/* Why choose us */}
      <section className="relative bg-white/5 border-y border-white/10">
        <div className="container max-w-7xl mx-auto px-6 lg:px-12 xl:px-20 py-24 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Reveal>
              <h2 className="text-3xl lg:text-5xl font-bold mb-4">What Sets the Tuwa Experience Apart</h2>
              <h3 className="text-xl text-primary-400 font-semibold mb-4">The Support That Shapes the Experience</h3>
              <p className="text-gray-400">From set-up to ongoing requirements, support at every key step.</p>
            </Reveal>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "End-to-End Support", desc: "From business set-up to ongoing PRO, licensing and compliance support." },
              { title: "One Point of Contact", desc: "Coordinate multiple government and business-service requirements through Tuwa." },
              { title: "Practical Qatar Experience", desc: "Support with local government procedures and activity-specific requirements." },
              { title: "Accurate Documentation", desc: "Careful document preparation, checking and auditing to reduce errors." },
              { title: "Personalised Support", desc: "Solutions based on your activity, ownership and requirements." },
              { title: "Ongoing Business Support", desc: "Continued assistance with requirements after your company is established." },
              { title: "Professional & Responsive Service", desc: "Clear communication, quick responses and timely follow-up throughout." },
              { title: "Certified Translation Expertise", desc: "Certified translation support alongside business and corporate services." },
              { title: "Dedicated Support Team", desc: "A dedicated team and contact throughout the process." },
              { title: "Transparent Communication", desc: "Clear information about requirements, procedures, and expected steps." }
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

      {/* SEO Content */}
      <section className="container max-w-7xl mx-auto px-6 lg:px-12 xl:px-20 relative z-10">
        <GlassCard className="p-8 lg:p-12">
          <Reveal>
            <h2 className="text-2xl lg:text-3xl font-bold mb-6">Business Setup in Qatar: From Registration to Operations</h2>
            <div className="text-gray-300 space-y-4">
              <p>
                Business Setup in Qatar involves selecting the right structure, completing the required registrations and obtaining the licences and approvals needed for the chosen activity. Tuwa supports businesses throughout these stages, from company incorporation and Commercial Registration (CR) to licensing, tax registration and other required company registrations.
              </p>
              <p>
                As a business setup agency in Qatar, Tuwa helps coordinate the process based on the business activity, ownership and company structure.
              </p>
              
              <h3 className="text-xl font-bold text-white mt-8 mb-4">What the Setup Process Can Include</h3>
              <ul className="list-disc pl-6 space-y-2 text-gray-400">
                <li>Choosing the appropriate business structure</li>
                <li>Reserving the trade name</li>
                <li>Preparing required documents</li>
                <li>Obtaining the CR and commercial licence</li>
                <li>Completing activity-specific approvals</li>
                <li>Arranging company registrations and establishment card</li>
                <li>Completing tax registration</li>
                <li>Supporting corporate bank account opening</li>
              </ul>
              
              <h3 className="text-xl font-bold text-white mt-8 mb-4">Support Beyond Company Formation</h3>
              <p>
                Tuwa provides company formation in Qatar support through to the requirements needed to start operations. Additional support may include PRO services, staff visa applications, labour approvals, medical applications and Ministry of Municipality approvals.
              </p>
            </div>
          </Reveal>
        </GlassCard>
      </section>

      {/* Reviews */}
      <section className="container max-w-7xl mx-auto px-6 lg:px-12 xl:px-20 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Reveal>
            <h2 className="text-3xl lg:text-5xl font-bold mb-4">Customer Review</h2>
            <h3 className="text-xl text-primary-400 font-semibold mb-4">Hear From Our Clients</h3>
            <p className="text-gray-400 mb-6">Real experiences from clients who chose Tuwa.</p>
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
              name: "Daniel Mathew",
              quote: "The business setup process was handled professionally, with clear communication at every step."
            },
            {
              name: "Sara Mohammed",
              quote: "Tuwa made the company registration process straightforward and kept me informed throughout."
            },
            {
              name: "Omar Hassan",
              quote: "The team provided helpful support with documentation and the required business setup procedures."
            },
            {
              name: "Fatima Ali",
              quote: "Professional service and quick responses made the entire setup process much easier."
            },
            {
              name: "Yusuf Kareem",
              quote: "Tuwa provided end-to-end support and guided us through the key steps of setting up our business."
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
                      <div className="text-gray-400 text-xs">Verified Client</div>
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

      {/* CTA */}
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
                    <span className="text-primary-400 font-bold tracking-widest uppercase text-sm">Ready to Take the First Step Towards Your Qatar Business?</span>
                  </div>
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-6 leading-tight">
                    Take the next step with support throughout your business setup in Qatar.
                  </h2>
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
                    Talk to Our Experts
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <Reveal>
              <h2 className="text-3xl lg:text-5xl font-bold text-white mb-4">
                Frequently Asked Questions
              </h2>
              <h3 className="text-xl text-primary-400 font-semibold mb-4">
                Before You Begin: Answers to Common Questions
              </h3>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <FAQAccordion items={[
              {
                question: "What types of companies can I set up in Qatar?",
                answer: "Tuwa supports LLCs, sole establishments, partnership companies, limited partnerships and branches of foreign companies."
              },
              {
                question: "Can Tuwa help with company registration and incorporation?",
                answer: "Yes. Tuwa provides support from company incorporation and registration through the required setup stages."
              },
              {
                question: "Can Tuwa help with obtaining a Commercial Registration (CR) and trade licence?",
                answer: "Yes. Tuwa assists with CR issuance and amendments, as well as trade licence issuance and amendments."
              },
              {
                question: "Can foreign investors set up a company in Qatar?",
                answer: "Yes. Foreign investors can have up to 100% ownership in permitted activities, subject to applicable requirements."
              },
              {
                question: "What documents are required to set up a business in Qatar?",
                answer: "The required documents can include IDs or passports, incorporation documents, address or lease documents, and other activity-specific requirements."
              },
              {
                question: "Does the business setup process vary by activity?",
                answer: "Yes. Certain business activities may require additional approvals from relevant authorities, including environmental, sports, educational, cultural or traffic authorities."
              },
              {
                question: "When can a newly established business start operating in Qatar?",
                answer: "A business can start operations once the required commercial licence has been obtained. Qatar's Ministry of Commerce and Industry states that a commercial licence is required before commencing operations."
              },
              {
                question: "Does Tuwa provide support after the company is established?",
                answer: "Yes. Tuwa provides ongoing PRO support, including staff visa applications, medical applications, labour approvals and Ministry of Municipality-related approvals."
              }
            ]} />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
