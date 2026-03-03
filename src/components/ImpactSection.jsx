import React from 'react';
import { motion } from 'framer-motion';

const metrics = [
  { value: '15+ Years', label: 'Leadership Experience' },
  { value: '₹90Cr+', label: 'Project Value Delivered' },
  { value: '25+', label: 'Major Projects Completed' }
];

const ImpactSection = () => {
  return (
    <section className="py-20 bg-[#F2F2F2] border-t border-gray-200">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center divide-y md:divide-y-0 md:divide-x divide-gray-300">
          {metrics.map((metric, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="py-8 md:py-0 px-4"
            >
              <div className="text-5xl md:text-6xl font-heading font-bold text-[#C9A24D] mb-4">
                {metric.value}
              </div>
              <div className="text-xl font-medium text-[#2B2B2B] uppercase tracking-wider">
                {metric.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImpactSection;