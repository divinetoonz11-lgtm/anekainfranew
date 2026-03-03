import React from 'react';
import { Phone, Mail, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const StickyContactButtons = () => {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
      <motion.a
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        href="tel:+918887587494"
        className="bg-primary text-white p-3 md:p-4 rounded-full shadow-lg hover:bg-secondary transition-colors flex items-center justify-center border-2 border-accent"
        aria-label="Call us"
        title="Call Us"
      >
        <Phone className="w-5 h-5 md:w-6 md:h-6" />
      </motion.a>
      
      <motion.a
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        transition={{ delay: 0.1 }}
        href="https://wa.me/918887587494"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-[#25D366] text-white p-3 md:p-4 rounded-full shadow-lg hover:bg-[#20BA5A] transition-colors flex items-center justify-center"
        aria-label="WhatsApp us"
        title="WhatsApp"
      >
        <MessageCircle className="w-5 h-5 md:w-6 md:h-6" />
      </motion.a>

      <motion.a
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        transition={{ delay: 0.2 }}
        href="mailto:business@anekainfra.com"
        className="bg-secondary text-white p-3 md:p-4 rounded-full shadow-lg hover:bg-primary transition-colors flex items-center justify-center"
        aria-label="Email us"
        title="Email Us"
      >
        <Mail className="w-5 h-5 md:w-6 md:h-6" />
      </motion.a>
    </div>
  );
};

export default StickyContactButtons;