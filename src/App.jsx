import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import StickyContactButtons from '@/components/StickyContactButtons';
import Home from '@/pages/Home';
import About from '@/pages/About';
import Services from '@/pages/Services';
import Interiors from '@/pages/Interiors';
import Projects from '@/pages/Projects';
import ProjectDetail from '@/pages/ProjectDetail';
import Gallery from '@/pages/Gallery';
import Contact from '@/pages/Contact';
import { Toaster } from '@/components/ui/toaster';

function App() {
  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen font-sans text-secondary">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/interiors" element={<Interiors />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:id" element={<ProjectDetail />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
        <StickyContactButtons />
        <Toaster />
      </div>
    </BrowserRouter>
  );
}

export default App;