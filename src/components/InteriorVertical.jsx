import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const InteriorVertical = () => {
  return (
    <section className="py-24 bg-[#F5F5F5]">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 w-full"
          >
            <div className="relative rounded-xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1697638164340-6c5fc558bdf2" 
                alt="Premium Corporate Office Interior Fit-Out" 
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-40"></div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 w-full"
          >
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-[#1A1A1A] mb-6 leading-tight">
              Premium Interior <span className="text-[#C9A24D]">Fit-Outs</span>
            </h2>
            <div className="w-20 h-1 bg-[#C9A24D] mb-8"></div>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              We bring engineering discipline to interior execution. From corporate offices to luxury residences, our team ensures precise fit-outs, high-quality finishes, and timely delivery of your vision. Our approach combines aesthetic elegance with functional durability.
            </p>
            <Link to="/interiors">
              <Button size="lg" className="bg-[#1A1A1A] text-white hover:bg-[#C9A24D] px-10 py-6 text-lg shadow-lg transition-all rounded-none">
                Explore Interior Projects <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default InteriorVertical;