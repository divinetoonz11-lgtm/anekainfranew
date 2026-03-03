import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Hammer, Building, Factory, Home, Armchair } from 'lucide-react';

const capabilities = [
  {
    icon: Building2,
    title: 'Civil & Infrastructure',
    desc: 'Large-scale civil execution.'
  },
  {
    icon: Hammer,
    title: 'RCC Structures',
    desc: 'High-rise & complex builds.'
  },
  {
    icon: Building,
    title: 'Institutional',
    desc: 'Government & public projects.'
  },
  {
    icon: Factory,
    title: 'Industrial',
    desc: 'Factories & warehouses.'
  },
  {
    icon: Armchair,
    title: 'Corporate Interiors',
    desc: 'Modern office fit-outs.'
  },
  {
    icon: Home,
    title: 'Luxury Residential',
    desc: 'Premium home interiors.'
  }
];

const CoreCapabilities = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-[#1A1A1A] mb-4">Our Core Competencies</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Delivering excellence across diverse construction verticals</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {capabilities.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-[#F5F5F5] p-6 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col items-center text-center h-full border border-transparent hover:border-[#C9A24D]/30 group"
            >
              <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center mb-4 text-[#C9A24D] shadow-sm group-hover:bg-[#C9A24D] group-hover:text-white transition-colors">
                <item.icon className="w-7 h-7" />
              </div>
              <h3 className="text-base font-bold text-[#1A1A1A] mb-2 leading-tight">{item.title}</h3>
              <p className="text-xs text-gray-600">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoreCapabilities;