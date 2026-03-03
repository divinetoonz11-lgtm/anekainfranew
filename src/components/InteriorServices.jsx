import React from 'react';
import { PaintBucket, Hammer, Zap, Sofa, Lightbulb, Layers, Grid } from 'lucide-react';

const services = [
  { icon: PaintBucket, title: 'Interior Design & Space Planning', desc: 'Conceptual layouts and 3D visualization.' },
  { icon: Hammer, title: 'Turnkey Interior Execution', desc: 'End-to-end project management and build.' },
  { icon: Zap, title: 'MEP Coordination', desc: 'Mechanical, Electrical, and Plumbing integration.' },
  { icon: Sofa, title: 'FF&E Procurement', desc: 'Sourcing Furniture, Fixtures & Equipment.' },
  { icon: Lightbulb, title: 'Lighting Design', desc: 'Strategic lighting for ambiance and function.' },
  { icon: Layers, title: 'Flooring & Wall Finishes', desc: 'Premium tiling, painting, and cladding.' },
  { icon: Grid, title: 'False Ceiling & Acoustics', desc: 'Sound control and aesthetic ceiling solutions.' }
];

const InteriorServices = () => {
  return (
    <section className="py-20 bg-[#FAFAF8]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-[#2B2B2B] mb-4">Our Interior Services</h2>
          <p className="text-gray-600">Comprehensive solutions for every aspect of your interior project</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-all border border-gray-100">
              <div className="w-12 h-12 bg-[#F2F2F2] rounded-lg flex items-center justify-center mb-4 text-[#C9A24D]">
                <service.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-[#2B2B2B] mb-2">{service.title}</h3>
              <p className="text-sm text-gray-600">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InteriorServices;