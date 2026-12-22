import Reveal from "@/components/animations/Reveal";
import GlassCard from "@/components/ui/GlassCard";
import RequestQuoteForm from "@/components/forms/RequestQuoteForm";
import { getDictionary } from "@/i18n/getDictionary";

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const { locale } = resolvedParams;
  const dictObj = await getDictionary(locale);
  const dict = dictObj['quote']?.metadata;

  const title = dict?.title || "Request a Quote | Tuwa Business Solutions";
  const description = dict?.description || "Request a customized quote for business setup, PRO services, legal translation and other corporate solutions in Qatar. Get transparent pricing today.";

  return {
    title,
    description,
    alternates: {
      canonical: `https://www.tuwabusiness.com/${locale}/request-quote/`,
      languages: {
        'en': 'https://www.tuwabusiness.com/en/request-quote/',
        'ar': 'https://www.tuwabusiness.com/ar/request-quote/',
        'ml': 'https://www.tuwabusiness.com/ml/request-quote/',
        'x-default': 'https://www.tuwabusiness.com/en/request-quote/',
      }
    },
    openGraph: {
      title,
      description,
      url: `https://www.tuwabusiness.com/${locale}/request-quote/`
    }
  };
}

export default async function RequestQuotePage({ params }) {
  const resolvedParams = await params;
  const { locale } = resolvedParams;
  const dictObj = await getDictionary(locale);
  const dict = dictObj.quote;

  return (
    <div className="flex flex-col pb-24 pt-32">
      <section className="container mx-auto px-6 relative z-10 mb-16">
        <div className="max-w-3xl text-center mx-auto">
          <Reveal>
            <h1 className="text-4xl lg:text-5xl font-bold leading-tight mb-6">
              {dict?.hero?.title_1 || "Request a"} <span className="text-gradient-premium">{dict?.hero?.title_2 || "Custom Quote"}</span>
            </h1>
            <p className="text-lg text-gray-300">
              {dict?.hero?.desc || "Provide us with some details about your requirements, and our team will get back to you with a comprehensive proposal and transparent pricing."}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="container mx-auto px-6 relative z-10">
        <Reveal delay={0.1}>
          <GlassCard className="max-w-4xl mx-auto p-8 lg:p-12">
            <RequestQuoteForm dict={dict} />
          </GlassCard>
        </Reveal>
      </section>
    </div>
  );
}
