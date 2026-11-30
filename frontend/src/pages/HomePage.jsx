import HeroSection from '../components/home/HeroSection';
import AboutSection from '../components/home/AboutSection';
import ServicesSection from '../components/home/ServicesSection';
import TechnologiesSection from '../components/home/TechnologiesSection';
import PortfolioSection from '../components/home/PortfolioSection';
import ContactTestimonialsSection from '../components/home/ContactTestimonialsSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <TechnologiesSection />
      <PortfolioSection />
      <ContactTestimonialsSection />
    </>
  );
}
