import Head from 'next/head';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import Integrations from '@/components/Integrations';
import Pricing from '@/components/Pricing';
import CaseStudies from '@/components/CaseStudies';
import Demo from '@/components/Demo';
import CTASection from '@/components/CTASection';
import Footer from '@/components/Footer';

export default function Home() {
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Chatomain",
    "url": "https://chatomain.com",
    "logo": "https://chatomain.com/logo.png",
    "sameAs": ["https://twitter.com/", "https://www.linkedin.com/"]
  };
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Chatomain",
    "applicationCategory": "BusinessApplication",
    "operatingSystem": "Any",
    "offers": {
      "@type": "Offer",
      "price": "29",
      "priceCurrency": "USD"
    }
  };

  return (
    <>
      <Head>
        <title>Chatomain – Real‑time Chat Support & Analytics</title>
        <meta name="description" content="Boost conversions with Chatomain’s smart chat support and engagement analytics. Real‑time insights, team performance, and seamless integrations." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href="https://chatomain.com/" />
        <meta property="og:title" content="Chatomain – Real‑time Chat Support & Analytics" />
        <meta property="og:description" content="Real‑time chat insights and engagement analytics to supercharge CX." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://chatomain.com/" />
        <meta property="og:image" content="/logo.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Chatomain – Real‑time Chat Support & Analytics" />
        <meta name="twitter:description" content="Smart chat support & analytics platform for growth teams." />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }} />
      </Head>

      <main className="font-sans">
        <Hero />
        <Features />
        <Integrations />
        <Pricing />
        <CaseStudies />
        <Demo />
        <CTASection />
      </main>

      <Footer />
    </>
  );
}