import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/components/ui/use-toast';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import SEO from '@/components/SEO';

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    type: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would integrate with PocketBase
    toast({
      title: "Message Sent Successfully!",
      description: "We will get back to you shortly.",
    });
    setFormData({ name: '', company: '', phone: '', email: '', type: '', message: '' });
  };

  const mumbaiPosition = [19.1136, 72.8697]; // Approx Andheri East

  return (
    <>
      <SEO 
        title="Contact Aneka Infra Pvt Ltd — Mumbai" 
        description="Get in touch with Aneka Infra Pvt Ltd for construction and interior design inquiries. Located in Mumbai."
      />

      <section className="bg-muted py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4 text-primary">Contact Us</h1>
          <p className="text-xl text-gray-600">Let's Build Something Great Together</p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <h2 className="text-3xl font-heading font-bold text-primary">Get In Touch</h2>
              <p className="text-gray-600">
                Have a project in mind? Reach out to us for a consultation. Our team is ready to assist you with your construction and interior needs.
              </p>
              
              <div className="rounded-xl overflow-hidden shadow-lg h-64 mb-8">
                <img 
                  src="https://images.unsplash.com/photo-1686545684554-2694c9cee9e6" 
                  alt="Aneka Infra Office Team Workspace" 
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-muted p-3 rounded-lg text-accent">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-primary">Our Office</h3>
                    <p className="text-gray-600">
                      Innov8 Solitaire Corporate Park, 7th Floor,<br/>
                      Unit 1171–1172, Andheri (East),<br/>
                      Mumbai – 400093
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-muted p-3 rounded-lg text-accent">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-primary">Phone</h3>
                    <a href="tel:+918887587494" className="text-gray-600 hover:text-accent block">
                      +91 88875 87494
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-muted p-3 rounded-lg text-accent">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-primary">Email</h3>
                    <a href="mailto:business@anekainfra.com" className="text-gray-600 hover:text-accent block">
                      business@anekainfra.com
                    </a>
                  </div>
                </div>
              </div>

              {/* Map */}
              <div className="h-64 rounded-xl overflow-hidden shadow-lg border border-gray-200 mt-8">
                <MapContainer center={mumbaiPosition} zoom={13} className="h-full w-full">
                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />
                  <Marker position={mumbaiPosition}>
                    <Popup>Aneka Infra Pvt Ltd<br/>Andheri East, Mumbai</Popup>
                  </Marker>
                </MapContainer>
              </div>
            </div>

            {/* Form */}
            <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
              <h2 className="text-2xl font-bold text-primary mb-6">Send us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Name *</label>
                    <Input 
                      required 
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder="Your Name" 
                      className="bg-muted border-gray-200"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Company</label>
                    <Input 
                      value={formData.company}
                      onChange={(e) => setFormData({...formData, company: e.target.value})}
                      placeholder="Company Name" 
                      className="bg-muted border-gray-200"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Phone *</label>
                    <Input 
                      required 
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      placeholder="+91 98765 43210" 
                      className="bg-muted border-gray-200"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Email *</label>
                    <Input 
                      required 
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      placeholder="email@example.com" 
                      className="bg-muted border-gray-200"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Project Type *</label>
                  <Select 
                    required
                    value={formData.type}
                    onValueChange={(v) => setFormData({...formData, type: v})}
                  >
                    <SelectTrigger className="bg-muted border-gray-200">
                      <SelectValue placeholder="Select Project Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="residential">Residential Construction</SelectItem>
                      <SelectItem value="commercial">Commercial Construction</SelectItem>
                      <SelectItem value="interior">Interior Design</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Message *</label>
                  <Textarea 
                    required 
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    placeholder="Tell us about your project requirements..." 
                    className="h-32 bg-muted border-gray-200" 
                  />
                </div>

                <Button type="submit" className="w-full bg-primary hover:bg-secondary text-white py-6 text-lg">
                  Send Message <Send className="ml-2 w-5 h-5" />
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;