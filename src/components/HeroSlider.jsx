import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const slides = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1703051284065-ea2d546172ed',
    title: 'Building Excellence in Construction',
    subtitle: 'Delivering landmark infrastructure with engineering precision',
    alt: 'Active RCC construction site with workers and scaffolding'
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1681241120333-d85b8278fa25',
    title: 'Modern Workspaces for Tomorrow',
    subtitle: 'Creating corporate environments that inspire productivity',
    alt: 'High-rise steel framework construction against blue sky'
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1698127091046-3e260f65d6d8',
    title: 'Institutional Projects of National Importance',
    subtitle: 'Contributing to the nation\'s educational and public infrastructure',
    alt: 'Modern government institutional building architecture'
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1689574666542-86c3dc6e717e',
    title: 'Residential Projects Delivered with Integrity',
    subtitle: 'Homes built on the foundation of trust and quality',
    alt: 'Modern residential apartment complex development'
  },
  {
    id: 5,
    image: 'https://images.unsplash.com/photo-1685946973834-81f1c465ec0c',
    title: 'Premium Interior Fit-Outs with Precision',
    subtitle: 'Transforming spaces with meticulous attention to detail',
    alt: 'Sleek corporate office interior with modern workstations'
  },
  {
    id: 6,
    image: 'https://images.unsplash.com/photo-1699842223719-630261e5b56c',
    title: 'Luxury Interiors Executed with Expertise',
    subtitle: 'Bespoke designs for the most discerning clients',
    alt: 'Luxury bungalow interior living room design'
  }
];

const HeroSlider = () => {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <section 
      className="relative h-[600px] md:h-[700px] w-full overflow-hidden bg-[#1A1A1A]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent z-10" />
          <img
            src={slides[current].image}
            alt={slides[current].alt}
            className="w-full h-full object-cover"
            loading="eager"
          />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 z-20 flex items-center">
        <div className="container mx-auto px-4">
          <motion.div
            key={`text-${current}`}
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="max-w-3xl"
          >
            <div className="w-20 h-1 bg-[#C9A24D] mb-6"></div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-white mb-6 leading-tight drop-shadow-lg">
              {slides[current].title}
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-10 font-light tracking-wide drop-shadow-md max-w-2xl">
              {slides[current].subtitle}
            </p>
            <Link to="/projects">
              <Button 
                size="lg" 
                className="bg-transparent border-2 border-white text-white hover:bg-[#C9A24D] hover:border-[#C9A24D] hover:text-white font-medium text-lg px-10 py-6 h-auto rounded-none transition-all duration-300"
              >
                Explore Our Work <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <div className="absolute bottom-10 right-10 z-30 flex gap-4">
        <button 
          onClick={prevSlide}
          className="p-3 border border-white/30 hover:bg-white hover:text-[#1A1A1A] text-white transition-all rounded-full"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button 
          onClick={nextSlide}
          className="p-3 border border-white/30 hover:bg-white hover:text-[#1A1A1A] text-white transition-all rounded-full"
          aria-label="Next slide"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Dots */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              index === current ? 'bg-[#C9A24D] w-12' : 'bg-white/40 w-6 hover:bg-white'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSlider;