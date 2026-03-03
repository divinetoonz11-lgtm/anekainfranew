import React from 'react';
import { motion } from 'framer-motion';

const CompanyIntroduction = () => {
  return (
    <section className="py-20 bg-[#F5F5F5]">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-[#1A1A1A] mb-6 leading-tight">
              Aneka Infra Private Limited <span className="text-[#C9A24D]">|</span> Building Trust Through Excellence
            </h2>
            <div className="w-24 h-1 bg-[#C9A24D] mx-auto mb-8"></div>
            <p className="text-xl text-gray-600 font-sans leading-relaxed">
              Professional Civil Construction & Premium Interior Execution Across India
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CompanyIntroduction;