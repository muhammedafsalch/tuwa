import Reveal from "@/components/animations/Reveal";
import GlassCard from "@/components/ui/GlassCard";
import { getDictionary } from "@/i18n/getDictionary";

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const { locale } = resolvedParams;
  const dictObj = await getDictionary(locale);
  const dict = dictObj['privacy']?.metadata;
  
  const title = dict?.title || "Privacy Policy | Tuwa Business Solutions";
  const description = dict?.description || "Privacy Policy for Tuwa Business Solutions.";
  
  return {
    title,
    description,
    alternates: {
      canonical: `https://www.tuwabusiness.com/${locale}/privacy/`,
      languages: {
        'en': 'https://www.tuwabusiness.com/en/privacy/',
        'ar': 'https://www.tuwabusiness.com/ar/privacy/',
        'ml': 'https://www.tuwabusiness.com/ml/privacy/',
      }
    },
    openGraph: {
      title,
      description,
      url: `https://www.tuwabusiness.com/${locale}/privacy/`
    }
  };
}

export default async function PrivacyPage({ params }) {
  const resolvedParams = await params;
  const { locale } = resolvedParams;
  const dictObj = await getDictionary(locale);
  const dict = dictObj.privacy;

  return (
    <div className="flex flex-col pb-24 pt-32">
      <section className="container mx-auto px-6 relative z-10 mb-12">
        <div className="max-w-4xl mx-auto">
          <Reveal>
            <h1 className="text-4xl lg:text-5xl font-bold leading-tight mb-6">{dict?.title || "Privacy Policy"}</h1>
            <p className="text-gray-400 mb-8">{dict?.last_updated || "Last updated: August 2026"}</p>
          </Reveal>
          
          <Reveal delay={0.1}>
            <GlassCard className="p-8 lg:p-12 prose prose-invert max-w-none">
              {(dict?.sections || []).map((section, idx) => (
                <div key={idx}>
                  <h2 className="text-2xl font-bold text-white mb-4">{section.title}</h2>
                  <p className="text-gray-300 mb-6">{section.desc}</p>
                </div>
              ))}
            </GlassCard>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
