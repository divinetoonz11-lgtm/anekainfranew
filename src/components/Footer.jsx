import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react';
import { FooterLogo } from './LogoVariants';

const Footer = () => {
  return (
    <footer className="bg-[#F5F5F5] text-[#1A1A1A] pt-20 pb-10 border-t border-gray-200 font-sans">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Company Info */}
          <div className="space-y-6">
            <Link to="/" className="block">
              <FooterLogo className="h-14" />
            </Link>
            <p className="text-gray-600 text-sm leading-relaxed">
              Aneka Infra Pvt Ltd is a premier construction and infrastructure development company committed to delivering excellence. We build strong foundations for the future with integrity and innovation.
            </p>
            <div className="flex gap-4">
              <a href="#" className="bg-white p-2.5 rounded-full shadow-sm hover:bg-[#C9A24D] hover:text-white transition-colors border border-gray-200">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="bg-white p-2.5 rounded-full shadow-sm hover:bg-[#C9A24D] hover:text-white transition-colors border border-gray-200">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="bg-white p-2.5 rounded-full shadow-sm hover:bg-[#C9A24D] hover:text-white transition-colors border border-gray-200">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <div className="text-lg font-heading font-bold mb-6 text-[#1A1A1A] border-b-2 border-[#C9A24D] inline-block pb-1">Quick Links</div>
            <ul className="space-y-3">
              <li><Link to="/" className="text-gray-600 hover:text-[#C9A24D] transition-colors text-sm font-medium">Home</Link></li>
              <li><Link to="/about" className="text-gray-600 hover:text-[#C9A24D] transition-colors text-sm font-medium">About Us</Link></li>
              <li><Link to="/projects" className="text-gray-600 hover:text-[#C9A24D] transition-colors text-sm font-medium">Projects</Link></li>
              <li><Link to="/gallery" className="text-gray-600 hover:text-[#C9A24D] transition-colors text-sm font-medium">Gallery</Link></li>
              <li><Link to="/contact" className="text-gray-600 hover:text-[#C9A24D] transition-colors text-sm font-medium">Contact Us</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <div className="text-lg font-heading font-bold mb-6 text-[#1A1A1A] border-b-2 border-[#C9A24D] inline-block pb-1">Our Services</div>
            <ul className="space-y-3">
              <li><Link to="/services" className="text-gray-600 hover:text-[#C9A24D] transition-colors text-sm font-medium">Civil Construction</Link></li>
              <li><Link to="/interiors" className="text-gray-600 hover:text-[#C9A24D] transition-colors text-sm font-medium">Interior Design</Link></li>
              <li><Link to="/services" className="text-gray-600 hover:text-[#C9A24D] transition-colors text-sm font-medium">Infrastructure Development</Link></li>
              <li><Link to="/services" className="text-gray-600 hover:text-[#C9A24D] transition-colors text-sm font-medium">Project Planning</Link></li>
              <li><Link to="/interiors" className="text-gray-600 hover:text-[#C9A24D] transition-colors text-sm font-medium">Turnkey Execution</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <div className="text-lg font-heading font-bold mb-6 text-[#1A1A1A] border-b-2 border-[#C9A24D] inline-block pb-1">Contact Us</div>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#C9A24D] shrink-0 mt-1" />
                <span className="text-gray-600 text-sm leading-relaxed">
                  Innov8 Solitaire Corporate Park, 7th Floor, Unit 1171–1172, Andheri (East), Mumbai – 400093
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#C9A24D] shrink-0" />
                <a href="tel:+918887587494" className="text-gray-600 hover:text-[#1A1A1A] transition-colors text-sm font-medium">
                  +91 88875 87494
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#C9A24D] shrink-0" />
                <a href="mailto:business@anekainfra.com" className="text-gray-600 hover:text-[#1A1A1A] transition-colors text-sm font-medium">
                  business@anekainfra.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-300 pt-8 text-center">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Aneka Infra Pvt Ltd – All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;