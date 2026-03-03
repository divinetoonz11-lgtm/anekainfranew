import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Shield, Clock, MessageSquare } from 'lucide-react';

const reasons = [
  {
    icon: CheckCircle,
    title: 'Quality-Driven Execution',
    desc: 'Adhering to the highest standards of construction quality with rigorous checks.'
  },
  {
    icon: Shield,
    title: 'Safety-First Culture',
    desc: 'Zero compromise on site safety, compliance, and worker welfare.'
  },
  {
    icon: Clock,
    title: 'Timely Delivery',
    desc: 'Proven track record of completing complex projects on schedule and within budget.'
  },
  {
    icon: MessageSquare,
    title: 'Transparent Communication',
    desc: 'Clear, consistent updates and honest reporting throughout the project lifecycle.'
  }
];

const WhyChooseUs = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-[#1A1A1A] mb-4">Why Choose Aneka Infra</h2>
          <p className="text-gray-600">Our commitment to excellence sets us apart</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-[#F5F5F5] p-8 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all text-center group"
            >
              <div className="w-16 h-16 mx-auto bg-white rounded-full flex items-center justify-center mb-6 text-[#C9A24D] group-hover:bg-[#C9A24D] group-hover:text-white transition-colors shadow-sm">
                <item.icon className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-[#1A1A1A] mb-3">{item.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;