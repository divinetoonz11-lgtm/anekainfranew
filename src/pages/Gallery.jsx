import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { Button } from '@/components/ui/button';
import SEO from '@/components/SEO';

const Gallery = () => {
  const [filter, setFilter] = useState('all');
  const [index, setIndex] = useState(-1);

  const images = [
    // Construction Images
    { src: 'https://images.unsplash.com/photo-1703051284065-ea2d546172ed', type: 'construction', title: 'Active RCC Construction' },
    { src: 'https://images.unsplash.com/photo-1681241120333-d85b8278fa25', type: 'construction', title: 'High-Rise Steel Framework' },
    { src: 'https://images.unsplash.com/photo-1698127091046-3e260f65d6d8', type: 'construction', title: 'Institutional Building' },
    { src: 'https://images.unsplash.com/photo-1689574666542-86c3dc6e717e', type: 'construction', title: 'Modern Residential Complex' },
    { src: 'https://images.unsplash.com/photo-1665476271924-a8e238d3d7b3', type: 'construction', title: 'Completed High-Rise Tower' },
    { src: 'https://images.unsplash.com/photo-1661050481715-9814880c51a1', type: 'construction', title: 'Industrial Facility' },
    { src: 'https://images.unsplash.com/photo-1612878100556-032bbf1b3bab', type: 'construction', title: 'Site Engineering Team' },
    { src: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5', type: 'construction', title: 'Infrastructure Development' },
    
    // Interior Images
    { src: 'https://images.unsplash.com/photo-1685946973834-81f1c465ec0c', type: 'interior', title: 'Corporate Office Interior' },
    { src: 'https://images.unsplash.com/photo-1699842223719-630261e5b56c', type: 'interior', title: 'Luxury Bungalow Living Room' },
    { src: 'https://images.unsplash.com/photo-1697638164340-6c5fc558bdf2', type: 'interior', title: 'Executive Office Suite' },
    { src: 'https://images.unsplash.com/photo-1700995577988-81c9550aa64b', type: 'interior', title: 'Co-Working Space' },
    { src: 'https://images.unsplash.com/photo-1682579401399-f65e193d6389', type: 'interior', title: 'Retail Showroom' },
    { src: 'https://images.unsplash.com/photo-1680007889201-114ac772447d', type: 'interior', title: 'Modern Apartment Living' },
    { src: 'https://images.unsplash.com/photo-1684143121047-efc80eaca129', type: 'interior', title: 'Office Workstations' },
    { src: 'https://images.unsplash.com/photo-1694678902977-e1ad83139572', type: 'interior', title: 'Contemporary Kitchen' }
  ];

  const filteredImages = filter === 'all' ? images : images.filter(img => img.type === filter);

  return (
    <>
      <SEO 
        title="Project Gallery | Aneka Infra Pvt Ltd" 
        description="Browse our gallery of construction and interior design projects."
      />

      <section className="bg-muted py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4 text-primary">Project Gallery</h1>
          <p className="text-xl text-gray-600">Visual stories of our craftsmanship</p>
        </div>
      </section>

      <section className="py-8 bg-white sticky top-[72px] z-30 shadow-sm border-b border-gray-100">
        <div className="container mx-auto px-4 flex justify-center gap-4">
          {['all', 'construction', 'interior'].map((f) => (
            <Button
              key={f}
              onClick={() => setFilter(f)}
              variant={filter === f ? 'default' : 'outline'}
              className={`capitalize ${filter === f ? 'bg-accent text-white border-accent' : 'bg-white text-primary border-gray-300 hover:border-accent hover:text-accent'}`}
            >
              {f}
            </Button>
          ))}
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredImages.map((img, i) => (
              <motion.div
                key={i}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="aspect-square cursor-pointer overflow-hidden rounded-lg shadow-sm hover:shadow-xl transition-all"
                onClick={() => setIndex(i)}
              >
                <img
                  src={img.src}
                  alt={img.title}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Lightbox
        open={index >= 0}
        index={index}
        close={() => setIndex(-1)}
        slides={filteredImages.map(img => ({ src: img.src, title: img.title }))}
      />
    </>
  );
};

export default Gallery;