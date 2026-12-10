export const dynamic = 'force-static';

export default function sitemap() {
  const baseUrl = 'https://www.tuwabusiness.com';

  const buildEntry = (path, { changeFrequency, priority }) => ({
    url: `${baseUrl}/en${path}`,
    lastModified: new Date(),
    changeFrequency,
    priority,
    alternates: {
      languages: {
        en: `${baseUrl}/en${path}`,
        ar: `${baseUrl}/ar${path}`,
        ml: `${baseUrl}/ml${path}`,
      },
    },
  });

  const services = [
    'business-setup-agency-in-qatar',
    'pro-services-company-in-qatar',
    'legal-translation-services-in-qatar',
    'document-attestation',
    'debt-recovery-agency-in-qatar',
    'immigration-services',
  ];

  const blogs = [
    'how-to-start-a-business-in-qatar',
    'start-a-company-in-qatar',
    'business-licensing-guide',
    'importance-of-certified-translation',
    'document-attestation-process',
    'debt-recovery-solutions',
    'moph-watheq-registration',
  ];

  const staticRoutes = [
    '/',
    '/about-us/',
    '/services/',
    '/contact/',
    '/request-quote/',
    '/careers/',
    '/blog/',
    '/our-process/',
    '/industries-we-serve/',
    '/core-advantage/',
    '/privacy/',
    '/terms/',
  ];

  const staticEntries = staticRoutes.map((route) =>
    buildEntry(route, {
      changeFrequency: route === '/' ? 'weekly' : 'monthly',
      priority: route === '/' ? 1.0 : 0.8,
    })
  );

  const serviceEntries = services.map((service) =>
    buildEntry(`/services/${service}/`, {
      changeFrequency: 'monthly',
      priority: 0.9,
    })
  );

  const blogEntries = blogs.map((blog) =>
    buildEntry(`/blog/${blog}/`, {
      changeFrequency: 'weekly',
      priority: 0.7,
    })
  );

  return [...staticEntries, ...serviceEntries, ...blogEntries];
}
