import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Play, Pause } from 'lucide-react';
import { Button } from '@/components/ui/button';

const InteriorBackgroundVideo = () => {
  const [isPlaying, setIsPlaying] = useState(true);

  const togglePlay = () => {
    const video = document.getElementById('hero-video');
    if (video) {
      if (isPlaying) video.pause();
      else video.play();
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden bg-black">
      <div className="absolute inset-0 z-0">
        <video
          id="hero-video"
          autoPlay
          loop
          muted
          playsInline
          poster="https://images.unsplash.com/photo-1700809888987-cf2b29ecbd2c"
          className="w-full h-full object-cover opacity-60"
        >
          {/* Using a high-quality stock video that represents modern interiors */}
          <source src="https://assets.mixkit.co/videos/preview/mixkit-modern-office-meeting-room-26444-large.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/20 to-black/80"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10 text-center">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto"
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-white mb-6 leading-tight drop-shadow-lg">
            Premium Interior Fit-Outs Executed with <span className="text-[#C9A24D]">Engineering Control</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-10 font-light tracking-wide drop-shadow-md">
            Corporate • Co-Working • Residential • Commercial
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/projects">
              <Button size="lg" className="bg-[#C9A24D] text-white hover:bg-[#b08d42] px-8 py-6 text-lg font-semibold w-full sm:w-auto shadow-lg">
                View Interior Projects
              </Button>
            </Link>
            <a href="#consultation">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-black px-8 py-6 text-lg font-semibold w-full sm:w-auto shadow-lg backdrop-blur-sm">
                Book Consultation
              </Button>
            </a>
          </div>
        </motion.div>
      </div>

      <button 
        onClick={togglePlay}
        className="absolute bottom-8 right-8 z-20 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm transition-all"
        aria-label={isPlaying ? "Pause video" : "Play video"}
      >
        {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
      </button>
    </section>
  );
};

export default InteriorBackgroundVideo;