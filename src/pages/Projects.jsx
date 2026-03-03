import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import SEO from '@/components/SEO';

const Projects = () => {
  const [filter, setFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: 'Skyline Residential Towers',
      location: 'Mumbai, Maharashtra',
      type: 'construction',
      image: 'https://images.unsplash.com/photo-1665476271924-a8e238d3d7b3',
      desc: 'Luxury high-rise residential complex with premium facilities.'
    },
    {
      id: 2,
      title: 'National Institute Campus',
      location: 'Pune, Maharashtra',
      type: 'construction',
      image: 'https://images.unsplash.com/photo-1698127091046-3e260f65d6d8',
      desc: 'Expansive educational campus with state-of-the-art academic blocks.'
    },
    {
      id: 3,
      title: 'Emerald Greens Estate',
      location: 'Bangalore, Karnataka',
      type: 'construction',
      image: 'https://images.unsplash.com/photo-1689574666542-86c3dc6e717e',
      desc: 'Sustainable residential community featuring eco-friendly design.'
    },
    {
      id: 4,
      title: 'Corporate HQ Interiors',
      location: 'Mumbai, Maharashtra',
      type: 'interior',
      image: 'https://images.unsplash.com/photo-1685946973834-81f1c465ec0c',
      desc: 'Modern corporate headquarters with open-plan workstations.'
    },
    {
      id: 5,
      title: 'Luxury Bungalow',
      location: 'Alibaug, Maharashtra',
      type: 'interior',
      image: 'https://images.unsplash.com/photo-1699842223719-630261e5b56c',
      desc: 'Premium interior fit-out for a luxury vacation home.'
    },
    {
      id: 6,
      title: 'Tech Park Co-Working',
      location: 'Hyderabad, Telangana',
      type: 'interior',
      image: 'https://images.unsplash.com/photo-1700995577988-81c9550aa64b',
      desc: 'Vibrant co-working space designed for collaboration.'
    },
    {
      id: 7,
      title: 'Retail Showroom',
      location: 'Delhi, NCR',
      type: 'interior',
      image: 'https://images.unsplash.com/photo-1682579401399-f65e193d6389',
      desc: 'High-end retail showroom with custom display units.'
    },
    {
      id: 8,
      title: 'Industrial Complex',
      location: 'Gujarat',
      type: 'construction',
      image: 'https://images.unsplash.com/photo-1661050481715-9814880c51a1',
      desc: 'Large-scale industrial manufacturing facility construction.'
    }
  ];

  const filteredProjects = filter === 'all' ? projects : projects.filter(p => p.type === filter);

  return (
    <>
      <SEO 
        title="Construction & Interior Projects | Aneka Infra Pvt Ltd" 
        description="View our portfolio of completed construction and interior design projects in Mumbai."
      />

      <section className="bg-muted py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4 text-primary">Our Projects</h1>
          <p className="text-xl text-gray-600">Showcasing Excellence in Construction & Design</p>
        </div>
      </section>

      <section className="py-12 bg-white sticky top-[72px] z-30 shadow-sm border-b border-gray-100">
        <div className="container mx-auto px-4 flex justify-center gap-4">
          {['all', 'construction', 'interior'].map((f) => (
            <Button
              key={f}
              onClick={() => setFilter(f)}
              variant={filter === f ? 'default' : 'outline'}
              className={`capitalize ${filter === f ? 'bg-accent text-white border-accent' : 'bg-white text-primary border-gray-300 hover:border-accent hover:text-accent'}`}
            >
              {f} Projects
            </Button>
          ))}
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all group border border-gray-100"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                      project.type === 'construction' ? 'bg-primary text-white' : 'bg-accent text-white'
                    }`}>
                      {project.type}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-primary mb-2">{project.title}</h3>
                  <div className="flex items-center gap-2 text-gray-500 text-sm mb-3">
                    <MapPin className="w-4 h-4" />
                    {project.location}
                  </div>
                  <p className="text-gray-600 mb-4 line-clamp-2">{project.desc}</p>
                  <Link to={`/projects`}>
                    <Button variant="outline" className="w-full border-accent text-accent hover:bg-accent hover:text-white">
                      View Details <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Projects;