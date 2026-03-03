import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Calendar, CheckCircle, ArrowLeft, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import SEO from '@/components/SEO';

const ProjectDetail = () => {
  const { id } = useParams();
  
  // Mock data - in real app fetch from PB based on ID
  const project = {
    title: 'Riverside Commercial Complex',
    location: 'Mumbai',
    type: 'Construction',
    client: 'Riverside Developers',
    timeline: '18 Months',
    desc: 'A state-of-the-art commercial complex featuring 15 floors of premium office space, retail outlets on ground levels, and 3 levels of basement parking. The project involved deep excavation, complex structural steel works, and high-end façade glazing.',
    scope: [
      'Civil & Structural Construction',
      'MEP Services Installation',
      'Façade Glazing & Cladding',
      'Landscape Development',
      'Interior Finishing for Common Areas'
    ],
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab',
    gallery: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00',
      'https://images.unsplash.com/photo-1486718448742-163732cd1544'
    ]
  };

  return (
    <>
      <SEO 
        title={`${project.title} | Aneka Infra Projects`} 
        description={`Details about ${project.title} project by Aneka Infra Pvt Ltd.`}
      />

      <div className="bg-white min-h-screen pb-20">
        {/* Hero Image */}
        <div className="h-[50vh] relative">
          <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/30"></div>
          <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black/60 to-transparent">
            <div className="container mx-auto">
              <Link to="/projects" className="text-white/90 hover:text-white flex items-center gap-2 mb-4">
                <ArrowLeft className="w-4 h-4" /> Back to Projects
              </Link>
              <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-2">{project.title}</h1>
              <div className="flex items-center gap-4 text-white/90">
                <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {project.location}</span>
                <span className="bg-accent text-white px-2 py-0.5 rounded text-sm font-bold">{project.type}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 -mt-10 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
                <h2 className="text-2xl font-bold text-primary mb-4">Project Overview</h2>
                <p className="text-gray-600 leading-relaxed mb-6">{project.desc}</p>
                
                <h3 className="text-xl font-bold text-primary mb-4">Scope of Work</h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {project.scope.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-gray-600">
                      <CheckCircle className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
                <h2 className="text-2xl font-bold text-primary mb-4">Project Gallery</h2>
                <div className="grid grid-cols-2 gap-4">
                  {project.gallery.map((img, i) => (
                    <img key={i} src={img} alt="Gallery" className="rounded-lg w-full h-48 object-cover hover:opacity-90 transition-opacity cursor-pointer" />
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                <h3 className="text-lg font-bold text-primary mb-4 border-b border-gray-100 pb-2">Project Details</h3>
                <div className="space-y-4">
                  <div>
                    <span className="text-sm text-gray-500 block">Client</span>
                    <span className="font-medium text-primary">{project.client}</span>
                  </div>
                  <div>
                    <span className="text-sm text-gray-500 block">Timeline</span>
                    <span className="font-medium text-primary flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-accent" /> {project.timeline}
                    </span>
                  </div>
                  <div>
                    <span className="text-sm text-gray-500 block">Status</span>
                    <span className="text-green-600 font-medium">Completed</span>
                  </div>
                </div>
              </div>

              <div className="bg-primary text-white p-6 rounded-xl shadow-lg">
                <h3 className="text-lg font-bold mb-4">Interested in similar projects?</h3>
                <p className="text-gray-300 mb-6 text-sm">Contact us to discuss your requirements.</p>
                <Link to="/contact">
                  <Button className="w-full bg-accent text-white hover:bg-white hover:text-primary">Contact Us</Button>
                </Link>
              </div>
              
              <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary hover:text-white">
                <Download className="w-4 h-4 mr-2" /> Download Case Study
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProjectDetail;