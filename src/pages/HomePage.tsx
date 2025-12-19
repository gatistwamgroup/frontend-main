import React, { useEffect } from 'react';
import HeroSection from '../components/home/HeroSection';
import WhyUsSection from '../components/home/WhyUsSection';
import WhatWeOfferSection from '../components/home/WhatWeOfferSection';
import BrandsSection from '../components/home/BrandsSection';
import BusinessGrowthSection from '../components/home/BusinessGrowthSection';
import CaseStudiesSection from '../components/home/CaseStudiesSection';
import TestimonialsSection from '../components/home/TestimonialsSection';
import CtaSection from '../components/home/CtaSection';
import FaqSection from '../components/home/FaqSection';
import { Helmet } from 'react-helmet-async';


const HomePage: React.FC = () => {
  // Update document title
  useEffect(() => {
    document.title = 'Best Digital Marketing Agency in Anand | SEO & Web Development – Gatistwam';
  }, []);

  return (
    <>
    <Helmet>
          <title>
            Best Digital Marketing Agency in Anand | SEO & Web Development – Gatistwam
          </title>

          <meta name="description" content="Gatistwam is a trusted digital marketing agency in Anand offering SEO, social media marketing, Google Ads and website development for local businesses."/>
          <meta name="keywords"content="Best digital marketing agency in anand, Best seo company in anand, Best social media marketing anand, Bestwebsite development anand"/>
          <link rel="canonical" href="https://www.gatistwam.com/" />
          <script type="application/ld+json">
          {`
          {
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "Gatistwam - Digital Marketing Agency in Anand",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Anand",
              "addressRegion": "Gujarat",
              "addressCountry": "IN"
            },
            "url": "https://www.gatistwam.com",
            "telephone": "+919274524365",
            "areaServed": "Anand",
            "sameAs": [
              "https://www.facebook.com/people/Gatistwam/61575698426330/",
              "https://www.instagram.com/gatistwamofficial/"
            ]
          }
          `}
          </script>

      </Helmet>
      <HeroSection />
      <WhyUsSection />
      <WhatWeOfferSection />
      <BrandsSection />
      <BusinessGrowthSection />
      <CaseStudiesSection />
      <TestimonialsSection />
      <CtaSection />
      <FaqSection />
    </>
  );
};

export default HomePage;