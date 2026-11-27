export const metadata = {
  title: "Tuwa Business Solutions | Business Setup & PRO Services in Qatar",
  description: "Your Trusted Partner for Business Setup, PRO Services & Corporate Solutions in Qatar.",
  alternates: {
    canonical: "https://www.tuwabusiness.com/en/",
  },
};

export default function HomeLayout({ children }) {
  return (
    <>
      <head>
        <meta httpEquiv="refresh" content="0;url=/en/" />
        <script
          dangerouslySetInnerHTML={{
            __html: "window.location.replace('/en/');",
          }}
        />
      </head>
      {children}
    </>
  );
}
