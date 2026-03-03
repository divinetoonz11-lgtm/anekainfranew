import React, { useState } from 'react';
import { Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/components/ui/use-toast';

const InteriorConsultationForm = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    type: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.email || !formData.message) {
      toast({ title: "Please fill all required fields", variant: "destructive" });
      return;
    }
    
    // Simulate API call
    setTimeout(() => {
      toast({
        title: "Request Sent Successfully!",
        description: "Our team will contact you shortly.",
      });
      setFormData({ name: '', phone: '', email: '', type: '', message: '' });
    }, 1000);
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200 h-full">
      <div className="bg-[#2B2B2B] p-6 text-white">
        <h2 className="text-2xl font-bold">Book a Consultation</h2>
        <p className="text-gray-300 text-sm">Speak with our interior experts today</p>
      </div>
      
      <form onSubmit={handleSubmit} className="p-8 space-y-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Name *</label>
          <Input 
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            placeholder="Your Name" 
            className="bg-[#FAFAF8] border-gray-200"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Phone *</label>
            <Input 
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
              placeholder="+91 98765 43210" 
              className="bg-[#FAFAF8] border-gray-200"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Email *</label>
            <Input 
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              placeholder="email@example.com" 
              className="bg-[#FAFAF8] border-gray-200"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Project Type</label>
          <Select 
            value={formData.type}
            onValueChange={(v) => setFormData({...formData, type: v})}
          >
            <SelectTrigger className="bg-[#FAFAF8] border-gray-200">
              <SelectValue placeholder="Select Project Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="office">Commercial Office</SelectItem>
              <SelectItem value="residential">Residential</SelectItem>
              <SelectItem value="retail">Retail / Hospitality</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Message *</label>
          <Textarea 
            value={formData.message}
            onChange={(e) => setFormData({...formData, message: e.target.value})}
            placeholder="Tell us about your project requirements..." 
            className="h-32 bg-[#FAFAF8] border-gray-200" 
          />
        </div>

        <Button type="submit" className="w-full bg-[#2B2B2B] hover:bg-[#C9A24D] text-white py-6 text-lg font-semibold transition-colors">
          Send Request <Send className="ml-2 w-5 h-5" />
        </Button>
      </form>
    </div>
  );
};

export default InteriorConsultationForm;