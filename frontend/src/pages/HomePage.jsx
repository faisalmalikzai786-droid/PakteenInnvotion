import HeroSection from '../components/home/HeroSection';
import AboutSection from '../components/home/AboutSection';
import ServicesSection from '../components/home/ServicesSection';
import TechnologyCursorShowcase from '../components/home/TechnologyCursorShowcase';
import TechnologiesSection from '../components/home/TechnologiesSection';
import WhatWeBuildSection from '../components/home/WhatWeBuildSection';
import PortfolioSection from '../components/home/PortfolioSection';
import WhyChooseUsSection from '../components/home/WhyChooseUsSection';
import ContactTestimonialsSection from '../components/home/ContactTestimonialsSection';
import HomepageCTA from '../components/home/HomepageCTA';

export default function HomePage() {
  return (
    <>
      <div className="homepage-canvas">
        <div className="homepage-ambient" aria-hidden="true" />
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <TechnologyCursorShowcase />
        <TechnologiesSection />
        <WhatWeBuildSection />
        <PortfolioSection />
        <WhyChooseUsSection />
        <ContactTestimonialsSection />
      </div>
      <HomepageCTA />
    </>
  );
}
