import React from 'react';
import SEO from '@/components/SEO';
import HeroSlider from '@/components/HeroSlider';
import CompanyIntroduction from '@/components/CompanyIntroduction';
import CoreCapabilities from '@/components/CoreCapabilities';
import ImpactMetrics from '@/components/ImpactMetrics';
import FeaturedProjects from '@/components/FeaturedProjects';
import InteriorVertical from '@/components/InteriorVertical';
import WhyChooseUs from '@/components/WhyChooseUs';
import Reviews from '@/components/Reviews'; // ✅ Added
import FooterCTA from '@/components/FooterCTA';

const Home = () => {
  return (
    <>
      <SEO 
        title="Aneka Infra Pvt Ltd — Infrastructure & Construction | Mumbai" 
        description="Professional construction, civil & infrastructure development services in Mumbai. Building strong infrastructure for the future."
      />
      
      <main className="flex flex-col w-full overflow-x-hidden">
        <HeroSlider />
        <CompanyIntroduction />
        <CoreCapabilities />
        <ImpactMetrics />
        <FeaturedProjects />
        <InteriorVertical />
        <WhyChooseUs />
        
        {/* ✅ Reviews Section Added Here */}
        <Reviews />
        
        <FooterCTA />
      </main>
    </>
  );
};

export default Home;