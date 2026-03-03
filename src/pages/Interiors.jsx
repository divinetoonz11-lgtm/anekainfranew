import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import SEO from '@/components/SEO';
import InteriorCostEstimator from '@/components/InteriorCostEstimator';
import InteriorServices from '@/components/InteriorServices';
import InteriorConsultationForm from '@/components/InteriorConsultationForm';
import InteriorBackgroundVideo from '@/components/InteriorBackgroundVideo';
import FeaturedInteriorProjects from '@/components/FeaturedInteriorProjects';

const Interiors = () => {
  const tabsData = [
    {
      id: 'corporate',
      label: 'Corporate Office',
      title: 'Corporate Office Interiors',
      desc: 'We design and execute high-performance workspaces that foster productivity and reflect your corporate identity. Our solutions range from open-plan layouts to executive suites, focusing on ergonomics, acoustics, and brand integration.',
      images: [
        { src: 'https://images.unsplash.com/photo-1684143121047-efc80eaca129', alt: 'Modern corporate workstations' },
        { src: 'https://images.unsplash.com/photo-1700809888987-cf2b29ecbd2c', alt: 'Corporate meeting room' },
        { src: 'https://images.unsplash.com/photo-1682400249568-49cb269bff98', alt: 'Office reception area' },
        { src: 'https://images.unsplash.com/photo-1684479350733-b70f1318d953', alt: 'Open office layout' },
        { src: 'https://images.unsplash.com/photo-1607615896122-6c919f897e55', alt: 'Ergonomic workstations' },
        { src: 'https://images.unsplash.com/photo-1697638164340-6c5fc558bdf2', alt: 'Executive office suite' }
      ]
    },
    {
      id: 'coworking',
      label: 'Co-Working',
      title: 'Co-Working Spaces',
      desc: 'Creating vibrant, flexible, and collaborative environments. Our co-working designs prioritize versatility, community interaction, and modern aesthetics to attract diverse professionals.',
      images: [
        { src: 'https://images.unsplash.com/photo-1564531718001-9813bc3fd35d', alt: 'Co-working collaboration area' },
        { src: 'https://images.unsplash.com/photo-1695847929111-75c83a303145', alt: 'Private meeting pods' },
        { src: 'https://images.unsplash.com/photo-1700995577988-81c9550aa64b', alt: 'Flexible workspace layout' },
        { src: 'https://images.unsplash.com/photo-1564531718001-9813bc3fd35d', alt: 'Community lounge area' },
        { src: 'https://images.unsplash.com/photo-1700995577988-81c9550aa64b', alt: 'Shared desk space' },
        { src: 'https://images.unsplash.com/photo-1517421054973-2ac2fb9b9ae6', alt: 'Modern co-working environment' }
      ]
    },
    {
      id: 'residential',
      label: 'Residential',
      title: 'Luxury Residential Interiors',
      desc: 'Bespoke interior solutions for luxury apartments and bungalows. We blend comfort with sophistication, using premium materials and personalized designs to create your dream home.',
      images: [
        { src: 'https://images.unsplash.com/photo-1680007889201-114ac772447d', alt: 'Luxury living room design' },
        { src: 'https://images.unsplash.com/photo-1694678902977-e1ad83139572', alt: 'Contemporary modular kitchen' },
        { src: 'https://images.unsplash.com/photo-1686040087857-9e3ab3947f41', alt: 'Master bedroom interior' },
        { src: 'https://images.unsplash.com/photo-1679540762602-1b1d8a1adc1d', alt: 'Luxury bungalow interior' },
        { src: 'https://images.unsplash.com/photo-1700884597572-45ea007196a8', alt: 'Modern apartment living area' },
        { src: 'https://images.unsplash.com/photo-1699842223719-630261e5b56c', alt: 'Premium residential finishes' }
      ]
    },
    {
      id: 'commercial',
      label: 'Commercial',
      title: 'Commercial & Retail Spaces',
      desc: 'Impactful designs for retail stores, showrooms, and hospitality venues. We focus on customer experience, flow, and visual merchandising to drive business success.',
      images: [
        { src: 'https://images.unsplash.com/photo-1682579401399-f65e193d6389', alt: 'Retail showroom interior' },
        { src: 'https://images.unsplash.com/photo-1585892125308-f7f0597764ff', alt: 'Commercial space fit-out' },
        { src: 'https://images.unsplash.com/photo-1656360088457-86db3d21ff6f', alt: 'Modern retail store design' },
        { src: 'https://images.unsplash.com/photo-1686545684554-2694c9cee9e6', alt: 'Commercial office reception' },
        { src: 'https://images.unsplash.com/photo-1600210733391-da51f4403c9b', alt: 'Boutique showroom display' },
        { src: 'https://images.unsplash.com/photo-1649404335127-2c52ac85aa4d', alt: 'Retail outlet interior' }
      ]
    }
  ];

  return (
    <>
      <SEO 
        title="Premium Interior Fit-Outs | Aneka Infra Pvt Ltd" 
        description="Expert interior design and turnkey execution for corporate, residential, and commercial spaces."
      />

      <InteriorBackgroundVideo />

      {/* Tabs Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="corporate" className="w-full">
            <div className="flex justify-center mb-12">
              <TabsList className="bg-[#F2F2F2] p-1 h-auto flex-wrap justify-center gap-2 rounded-full">
                {tabsData.map((tab) => (
                  <TabsTrigger 
                    key={tab.id} 
                    value={tab.id}
                    className="px-6 py-3 rounded-full text-sm md:text-base data-[state=active]:bg-[#2B2B2B] data-[state=active]:text-white transition-all"
                  >
                    {tab.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            {tabsData.map((tab) => (
              <TabsContent key={tab.id} value={tab.id} className="mt-0 focus-visible:outline-none">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="space-y-12"
                >
                  <div className="text-center max-w-3xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-[#2B2B2B] mb-4">{tab.title}</h2>
                    <p className="text-gray-600 text-lg leading-relaxed mb-6">{tab.desc}</p>
                    <Link to="/projects">
                      <Button className="bg-[#2B2B2B] text-white hover:bg-[#C9A24D]">
                        View {tab.label} Projects <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                    </Link>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {tab.images.map((img, idx) => (
                      <div key={idx} className="rounded-xl overflow-hidden shadow-lg group h-64">
                        <img 
                          src={img.src} 
                          alt={img.alt} 
                          className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                          loading="lazy"
                        />
                      </div>
                    ))}
                  </div>
                </motion.div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      <FeaturedInteriorProjects />
      <InteriorServices />

      {/* Estimator & Form Section */}
      <section className="py-20 bg-[#F2F2F2]" id="consultation">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <InteriorCostEstimator />
            <InteriorConsultationForm />
          </div>
        </div>
      </section>
    </>
  );
};

export default Interiors;