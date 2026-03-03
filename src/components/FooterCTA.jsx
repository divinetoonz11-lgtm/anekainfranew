import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const FooterCTA = () => {
  return (
    <section className="py-24 bg-[#2B2B2B] text-white text-center">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">Ready to Discuss Your Project?</h2>
        <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto font-light">
          Connect with our team for a professional consultation and let's build the future together.
        </p>
        <Link to="/contact">
          <Button size="lg" className="bg-[#C9A24D] text-white hover:bg-white hover:text-[#2B2B2B] font-bold text-lg px-12 py-8 h-auto shadow-xl transition-all rounded-full">
            Contact Us <ArrowRight className="ml-2 w-6 h-6" />
          </Button>
        </Link>
      </div>
    </section>
  );
};

export default FooterCTA;