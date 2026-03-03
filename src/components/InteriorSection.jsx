import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const InteriorSection = () => {
  return (
    <section className="py-20 bg-[#F2F2F2]">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 w-full"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1655314873087-a3ca9343e8cf" 
                alt="Premium Interior Design" 
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-60"></div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 w-full"
          >
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-[#2B2B2B] mb-6">
              Premium Interior <span className="text-[#C9A24D]">Fit-Outs</span>
            </h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Transform your spaces with our expert interior design and execution services. We specialize in creating functional, aesthetic, and inspiring environments for corporate offices, luxury residences, and commercial establishments.
            </p>
            <ul className="space-y-4 mb-10">
              {['Turnkey Interior Execution', 'Corporate Office Fit-outs', 'Luxury Residential Interiors', 'Furniture & Fixtures'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-gray-700 font-medium">
                  <div className="w-2 h-2 bg-[#C9A24D] rounded-full"></div>
                  {item}
                </li>
              ))}
            </ul>
            <Link to="/interiors">
              <Button size="lg" className="bg-[#2B2B2B] text-white hover:bg-[#C9A24D] px-8 py-6 text-lg shadow-lg transition-all">
                Explore Interior Projects <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default InteriorSection;