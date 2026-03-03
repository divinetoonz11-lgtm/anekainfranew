import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';

const projects = [
  {
    id: 1,
    title: 'Skyline Residential Towers',
    location: 'Mumbai, Maharashtra',
    type: 'High-Rise Residential',
    image: 'https://images.unsplash.com/photo-1665476271924-a8e238d3d7b3',
    desc: 'Luxury high-rise residential complex with premium facilities and modern architecture.',
    alt: 'Completed high-rise residential tower in Mumbai'
  },
  {
    id: 2,
    title: 'National Institute Campus',
    location: 'Pune, Maharashtra',
    type: 'Institutional Project',
    image: 'https://images.unsplash.com/photo-1698127091046-3e260f65d6d8',
    desc: 'Expansive educational campus with state-of-the-art academic and administrative blocks.',
    alt: 'Modern government institutional building campus'
  },
  {
    id: 3,
    title: 'Emerald Greens Estate',
    location: 'Bangalore, Karnataka',
    type: 'Premium Residential',
    image: 'https://images.unsplash.com/photo-1689574666542-86c3dc6e717e',
    desc: 'Sustainable residential community featuring eco-friendly design and lush landscapes.',
    alt: 'Premium residential apartment complex with greenery'
  }
];

const FeaturedProjects = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-[#1A1A1A] mb-4">Featured Projects</h2>
            <p className="text-gray-600 text-lg">Showcasing our engineering excellence</p>
          </div>
          <Link to="/projects" className="hidden md:block">
            <Button variant="outline" className="border-[#C9A24D] text-[#C9A24D] hover:bg-[#C9A24D] hover:text-white rounded-none px-6">
              View All Projects <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
            >
              <div className="h-72 overflow-hidden relative">
                <img 
                  src={project.image} 
                  alt={project.alt} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />
                <div className="absolute top-4 right-4 bg-[#1A1A1A] text-white text-xs font-bold px-3 py-1 rounded uppercase tracking-wider">
                  {project.type}
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-xl font-bold text-[#1A1A1A] mb-2">{project.title}</h3>
                <div className="flex items-center gap-2 text-gray-500 text-sm mb-4">
                  <MapPin className="w-4 h-4 text-[#C9A24D]" />
                  {project.location}
                </div>
                <p className="text-gray-600 text-sm mb-6 line-clamp-2 leading-relaxed">{project.desc}</p>
                <Link to="/projects">
                  <Button className="w-full bg-[#F5F5F5] text-[#1A1A1A] hover:bg-[#C9A24D] hover:text-white transition-colors rounded-md font-medium">
                    View Details
                  </Button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 text-center md:hidden">
          <Link to="/projects">
            <Button variant="outline" className="border-[#C9A24D] text-[#C9A24D] hover:bg-[#C9A24D] hover:text-white w-full rounded-none">
              View All Projects <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProjects;