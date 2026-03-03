import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const featuredProjects = [
  {
    id: 1,
    title: 'Modern Corporate Office',
    desc: 'Open-plan workspace with ergonomic design and collaborative zones.',
    image: 'https://images.unsplash.com/photo-1558613847-e6802746513d'
  },
  {
    id: 2,
    title: 'Luxury Penthouse',
    desc: 'Bespoke residential interior with premium Italian marble finishes.',
    image: 'https://images.unsplash.com/photo-1693748792488-c0374f6ceb74'
  },
  {
    id: 3,
    title: 'Boutique Hotel Lobby',
    desc: 'Welcoming hospitality space featuring custom lighting and art installations.',
    image: 'https://images.unsplash.com/photo-1699842223719-630261e5b56c'
  },
  {
    id: 4,
    title: 'Tech Startup HQ',
    desc: 'Vibrant and flexible office environment designed for innovation.',
    image: 'https://images.unsplash.com/photo-1674257734266-93b4498051dc'
  }
];

const FeaturedInteriorProjects = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-[#2B2B2B] mb-4">Featured Interior Projects</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explore our portfolio of transformed spaces, where design meets functionality.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-[#FAFAF8] rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
            >
              <div className="h-64 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-[#2B2B2B] mb-2">{project.title}</h3>
                <p className="text-gray-600 text-sm mb-6 line-clamp-2">{project.desc}</p>
                <Link to="/projects">
                  <Button variant="outline" className="w-full border-[#C9A24D] text-[#C9A24D] hover:bg-[#C9A24D] hover:text-white transition-colors">
                    View Project <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedInteriorProjects;