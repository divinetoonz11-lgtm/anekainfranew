import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Briefcase, Building, Users } from 'lucide-react';

const metrics = [
  { value: '15+ Years', label: 'Leadership Experience', icon: Trophy },
  { value: '₹90Cr+', label: 'Project Value Delivered', icon: Briefcase },
  { value: '25+', label: 'Major Projects Completed', icon: Building },
  { value: '100%', label: 'Client Satisfaction', icon: Users }
];

const ImpactMetrics = () => {
  return (
    <section className="py-24 bg-white border-t border-gray-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-[#1A1A1A]">Our Track Record</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {metrics.map((metric, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 bg-[#F5F5F5] rounded-xl text-center hover:shadow-md transition-shadow border border-gray-100"
            >
              <div className="w-12 h-12 mx-auto mb-6 text-[#C9A24D]">
                <metric.icon className="w-full h-full" />
              </div>
              <div className="text-4xl font-serif font-bold text-[#1A1A1A] mb-3">
                {metric.value}
              </div>
              <div className="text-sm font-medium text-gray-600 uppercase tracking-wider">
                {metric.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImpactMetrics;