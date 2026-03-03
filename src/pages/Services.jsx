import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Building2, Hammer, PaintBucket, Ruler, Truck, HardHat, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import SEO from '@/components/SEO';

const Services = () => {
  return (
    <>
      <SEO 
        title="Services — Aneka Infra Pvt Ltd" 
        description="Infrastructure, construction, and premium interior design services. Professional project planning and execution."
      />

      <section className="bg-muted py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4 text-primary">Our Services</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive solutions for Infrastructure and Interiors
          </p>
        </div>
      </section>

      {/* Infrastructure Pillar */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-12 items-start">
            <div className="lg:w-1/2">
              <div className="inline-block bg-muted text-primary px-4 py-2 rounded-full font-bold text-sm mb-4 border border-gray-200">
                PILLAR 01
              </div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-6">
                Infrastructure & Construction
              </h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                We provide end-to-end construction services for residential, commercial, and industrial projects. Our team ensures structural integrity, safety, and adherence to global standards.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                {[
                  { icon: Building2, text: 'Residential Construction' },
                  { icon: Building2, text: 'Commercial Buildings' },
                  { icon: Hammer, text: 'Civil & Structural Works' },
                  { icon: Truck, text: 'Infrastructure Development' },
                  { icon: Ruler, text: 'Project Planning' },
                  { icon: HardHat, text: 'Site Execution' }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 p-4 bg-muted rounded-lg">
                    <item.icon className="w-5 h-5 text-accent" />
                    <span className="font-medium text-primary">{item.text}</span>
                  </div>
                ))}
              </div>

              <Link to="/projects">
                <Button className="bg-primary text-white hover:bg-secondary">
                  View Construction Projects <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>
            <div className="lg:w-1/2 space-y-4">
              <img 
                src="https://images.unsplash.com/photo-1703051284065-ea2d546172ed" 
                alt="Active construction site with RCC work" 
                className="rounded-xl shadow-xl w-full h-64 object-cover"
                loading="lazy"
              />
              <img 
                src="https://images.unsplash.com/photo-1681241120333-d85b8278fa25" 
                alt="High-rise steel structure construction" 
                className="rounded-xl shadow-xl w-full h-64 object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Interiors Pillar */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row-reverse gap-12 items-start">
            <div className="lg:w-1/2">
              <div className="inline-block bg-white text-accent px-4 py-2 rounded-full font-bold text-sm mb-4 border border-accent/20">
                PILLAR 02
              </div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-6">
                Interiors & Turnkey Execution
              </h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                Transforming spaces into functional masterpieces. We specialize in turnkey interior solutions for offices, co-working spaces, and luxury residences.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                {[
                  { icon: PaintBucket, text: 'Interior Design' },
                  { icon: Hammer, text: 'Turnkey Execution' },
                  { icon: Building2, text: 'FF&E Procurement' },
                  { icon: Ruler, text: 'MEP Coordination' },
                  { icon: Lightbulb, text: 'Lighting Solutions' },
                  { icon: PaintBucket, text: 'Premium Finishes' }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 p-4 bg-white rounded-lg shadow-sm">
                    <item.icon className="w-5 h-5 text-accent" />
                    <span className="font-medium text-primary">{item.text}</span>
                  </div>
                ))}
              </div>

              <Link to="/interiors">
                <Button className="bg-accent text-white hover:bg-secondary">
                  Explore Interior Services <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>
            <div className="lg:w-1/2 space-y-4">
              <img 
                src="https://images.unsplash.com/photo-1685946973834-81f1c465ec0c" 
                alt="Modern corporate office interior design" 
                className="rounded-xl shadow-xl w-full h-64 object-cover"
                loading="lazy"
              />
              <img 
                src="https://images.unsplash.com/photo-1661050481715-9814880c51a1" 
                alt="Industrial facility interior" 
                className="rounded-xl shadow-xl w-full h-64 object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Process Flow */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-heading font-bold text-primary mb-12">Our Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { step: '01', title: 'Design', desc: 'Conceptualization and planning tailored to your vision.' },
              { step: '02', title: 'Execute', desc: 'Precision construction and installation with quality checks.' },
              { step: '03', title: 'Deliver', desc: 'On-time handover with complete satisfaction.' }
            ].map((item, index) => (
              <div key={index} className="relative p-8 rounded-xl bg-muted hover:shadow-lg transition-all">
                <div className="text-6xl font-bold text-gray-200 absolute top-4 right-4">{item.step}</div>
                <h3 className="text-2xl font-bold text-primary mb-4 relative z-10">{item.title}</h3>
                <p className="text-gray-600 relative z-10">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Services;