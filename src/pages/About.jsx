import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Target, Eye, Shield, Award, Users, Lightbulb, ClipboardCheck, ShieldCheck, MessageSquare, Clock, HeartHandshake as Handshake, Building2, Hammer, Landmark, Factory, Armchair, Home, Trophy, Briefcase, Smile, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import SEO from '@/components/SEO';

const About = () => {
  // Data definitions
  const strengths = [
    { icon: ClipboardCheck, title: 'Structured Planning', desc: 'Meticulous project planning ensuring seamless execution from day one.' },
    { icon: Award, title: 'Quality-Driven', desc: 'Adhering to rigorous quality standards and best construction practices.' },
    { icon: ShieldCheck, title: 'Safety-First', desc: 'Zero-tolerance policy on safety, ensuring a secure environment for all.' },
    { icon: MessageSquare, title: 'Transparent Comms', desc: 'Open lines of communication with regular updates and honest reporting.' },
    { icon: Clock, title: 'Timely Delivery', desc: 'Commitment to meeting deadlines without compromising on quality.' },
    { icon: Handshake, title: 'Long-Term Relations', desc: 'Building lasting partnerships based on trust and mutual success.' }
  ];

  const sectors = [
    { icon: Hammer, title: 'Civil & Infrastructure', desc: 'Large-scale civil works and infrastructure development.' },
    { icon: Building2, title: 'RCC & High-Rise', desc: 'Complex structural engineering for skyline-defining towers.' },
    { icon: Landmark, title: 'Govt & Institutional', desc: 'Public sector projects of national importance.' },
    { icon: Factory, title: 'Industrial & Commercial', desc: 'Robust facilities for manufacturing and commerce.' },
    { icon: Armchair, title: 'Corporate Interiors', desc: 'Modern, ergonomic workspaces for leading enterprises.' },
    { icon: Home, title: 'Luxury Residential', desc: 'Bespoke interior fit-outs for premium living spaces.' }
  ];

  const metrics = [
    { value: '15+', label: 'Years Experience', icon: Trophy },
    { value: '₹90Cr+', label: 'Project Value', icon: Briefcase },
    { value: '25+', label: 'Projects Done', icon: Building2 },
    { value: '100%', label: 'Client Satisfaction', icon: Smile }
  ];

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <>
      <SEO 
        title="About Aneka Infra Pvt Ltd | Building Trust Through Excellence" 
        description="Aneka Infra Pvt Ltd - 15+ years of expertise in civil construction and premium interiors. Committed to quality, safety, and integrity."
      />

      {/* Task 1: Hero Section */}
      <section className="relative py-24 md:py-32 bg-gradient-to-b from-gray-50 to-[#F5F5F5] overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-30"></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="max-w-4xl mx-auto"
          >
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-[#1A1A1A] mb-6 leading-tight">
              About Aneka Infra Private Limited
            </h1>
            <div className="w-24 h-1.5 bg-[#C9A24D] mx-auto mb-8 rounded-full"></div>
            <p className="text-xl md:text-2xl text-gray-600 font-heading font-light tracking-wide">
              Building Trust Through Excellence & Expertise
            </p>
          </motion.div>
        </div>
      </section>

      {/* Task 2: Company Overview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative rounded-2xl overflow-hidden shadow-2xl h-[500px]"
            >
              <img 
                src="https://images.unsplash.com/photo-1612878100556-032bbf1b3bab" 
                alt="Professional construction site with engineers supervising work" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-60"></div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#1A1A1A] mb-8">
                Who We Are
              </h2>
              <div className="space-y-6 text-lg text-gray-600 font-sans leading-relaxed">
                <p>
                  <span className="font-bold text-[#1A1A1A]">Aneka Infra Private Limited</span> is a premier construction and infrastructure development company with over <span className="text-[#C9A24D] font-bold">15+ years of experience</span> in delivering excellence. Headquartered in Mumbai, we have established ourselves as a trusted partner for complex civil execution and premium interior fit-outs.
                </p>
                <p>
                  Our journey is defined by a relentless pursuit of quality. We believe that every structure we build and every space we design is a testament to our engineering discipline and aesthetic vision. From high-rise residential towers to state-of-the-art corporate offices, our portfolio reflects our versatility and commitment.
                </p>
                <p>
                  Driven by a <span className="text-[#C9A24D] font-bold">quality-driven approach</span>, we integrate modern construction technologies with time-tested methodologies to ensure durability, safety, and sustainability in every project.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Task 3: Mission, Vision & Values */}
      <section className="py-20 bg-[#F5F5F5]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Mission */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white p-10 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border-t-4 border-[#C9A24D] group"
            >
              <div className="w-16 h-16 bg-[#F5F5F5] rounded-full flex items-center justify-center mb-6 text-[#C9A24D] group-hover:bg-[#C9A24D] group-hover:text-white transition-colors">
                <Target className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-[#1A1A1A] mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To deliver high-quality construction and interior solutions with unwavering commitment to safety, quality, and client satisfaction.
              </p>
            </motion.div>

            {/* Vision */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white p-10 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border-t-4 border-[#1A1A1A] group"
            >
              <div className="w-16 h-16 bg-[#F5F5F5] rounded-full flex items-center justify-center mb-6 text-[#1A1A1A] group-hover:bg-[#1A1A1A] group-hover:text-white transition-colors">
                <Eye className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-[#1A1A1A] mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To be a trusted partner for infrastructure and interior projects, recognized for engineering excellence, reliability, and innovation.
              </p>
            </motion.div>

            {/* Values */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="bg-white p-10 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border-t-4 border-[#C9A24D] group"
            >
              <div className="w-16 h-16 bg-[#F5F5F5] rounded-full flex items-center justify-center mb-6 text-[#C9A24D] group-hover:bg-[#C9A24D] group-hover:text-white transition-colors">
                <Shield className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-[#1A1A1A] mb-4">Our Values</h3>
              <ul className="space-y-3 text-gray-600">
                {['Quality', 'Safety', 'Integrity', 'Transparency', 'Excellence'].map((val, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-[#C9A24D]" />
                    <span>{val}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Task 4: Leadership & Experience */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-2 lg:order-1"
            >
              <h2 className="text-4xl font-serif font-bold text-[#1A1A1A] mb-4">
                Leadership & Expertise
              </h2>
              <h3 className="text-xl font-heading font-medium text-[#C9A24D] mb-6">
                15+ Years of Proven Industry Experience
              </h3>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Our leadership team brings decades of hands-on experience in the construction industry. With a deep understanding of civil engineering principles and modern project management methodologies, we guide every project from conception to completion.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                We pride ourselves on our technical expertise in both structural execution and fine interior detailing. This dual capability allows us to offer holistic solutions, ensuring that the structural integrity of a building perfectly complements its interior aesthetics.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 lg:order-2 relative rounded-2xl overflow-hidden shadow-2xl h-[400px]"
            >
              <img 
                src="https://images.unsplash.com/photo-1493882552576-fce827c6161e" 
                alt="Aneka Infra Leadership Team" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Task 5: Core Strengths */}
      <section className="py-20 bg-[#F5F5F5]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-[#1A1A1A] mb-4">Why We Stand Out</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Our core strengths that drive project success</p>
          </div>
          
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {strengths.map((item, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-gray-100 group"
              >
                <div className="w-14 h-14 bg-[#F5F5F5] rounded-full flex items-center justify-center mb-6 text-[#1A1A1A] group-hover:bg-[#C9A24D] group-hover:text-white transition-colors">
                  <item.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-heading font-bold text-[#1A1A1A] mb-3">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Task 6: Project Expertise */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-[#1A1A1A] mb-4">Our Expertise Across Sectors</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Comprehensive solutions for diverse construction needs</p>
          </div>

          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {sectors.map((item, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 flex items-start gap-4 group"
              >
                <div className="w-12 h-12 bg-[#F5F5F5] rounded-lg flex items-center justify-center shrink-0 text-[#C9A24D] group-hover:bg-[#1A1A1A] group-hover:text-white transition-colors">
                  <item.icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-heading font-bold text-[#1A1A1A] mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Task 7: Track Record */}
      <section className="py-20 bg-[#1A1A1A] text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold mb-4">Our Track Record</h2>
            <div className="w-20 h-1 bg-[#C9A24D] mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {metrics.map((metric, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-6 border border-white/10 rounded-xl bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-colors"
              >
                <div className="text-5xl font-serif font-bold text-[#C9A24D] mb-4">{metric.value}</div>
                <div className="text-lg font-medium text-gray-300">{metric.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Task 8: Commitment to Excellence */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-serif font-bold text-[#1A1A1A] mb-6">
                Our Commitment
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                At Aneka Infra, we don't just build structures; we build <span className="text-[#C9A24D] font-bold">lasting relationships</span>. Our commitment to excellence goes beyond the physical construction. It encompasses the trust we earn from our clients through transparency, integrity, and consistent performance.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                We understand that every project is a significant investment for our clients. That's why we treat every site with the same level of care and dedication, ensuring that the final outcome not only meets but exceeds expectations.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative rounded-2xl overflow-hidden shadow-2xl h-[400px]"
            >
              <img 
                src="https://images.unsplash.com/photo-1612878100556-032bbf1b3bab" 
                alt="Project execution and quality control on site" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Task 9: Call to Action */}
      <section className="py-24 bg-[#F5F5F5] text-center">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#1A1A1A] mb-6">
              Ready to Partner With Us?
            </h2>
            <p className="text-xl text-gray-600 mb-10">
              Let's discuss your project requirements and bring your vision to life.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button size="lg" className="bg-[#1A1A1A] text-white hover:bg-[#C9A24D] px-10 py-6 text-lg rounded-full shadow-lg transition-all w-full sm:w-auto">
                  Get Consultation
                </Button>
              </Link>
              <Link to="/projects">
                <Button size="lg" variant="outline" className="border-[#1A1A1A] text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white px-10 py-6 text-lg rounded-full shadow-lg transition-all w-full sm:w-auto">
                  View Our Projects <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default About;