export async function generateMetadata({ params }) {
  const { locale } = await params;

  return {
    title: "Interior & Carpentry Solutions | Tuwa Business Solutions",
    description: "Custom furniture manufacturing, built-in wardrobes, wooden wall paneling, and interior carpentry solutions in Qatar.",
    alternates: {
      canonical: `https://www.tuwabusiness.com/${locale}/interior/`,
      languages: {
        'en': 'https://www.tuwabusiness.com/en/interior/',
        'ar': 'https://www.tuwabusiness.com/ar/interior/',
        'ml': 'https://www.tuwabusiness.com/ml/interior/',
      }
    },
    openGraph: {
      title: "Interior & Carpentry Solutions | Tuwa Business Solutions",
      description: "Custom furniture manufacturing, built-in wardrobes, wooden wall paneling, and interior carpentry solutions in Qatar.",
      url: `https://www.tuwabusiness.com/${locale}/interior/`,
    }
  };
}

export default function InteriorLayout({ children }) {
  return children;
}
