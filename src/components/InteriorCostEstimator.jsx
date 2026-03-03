import React, { useState } from 'react';
import { Calculator, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/components/ui/use-toast';

const InteriorCostEstimator = () => {
  const { toast } = useToast();
  const [calcData, setCalcData] = useState({
    type: 'office',
    area: 1000,
    finish: 'standard',
    furniture: 'partial'
  });
  const [estimate, setEstimate] = useState(null);

  const calculateEstimate = () => {
    const baseRates = { office: 1500, coworking: 1800, flat: 2000, bungalow: 2500, retail: 2200 };
    const finishMultipliers = { basic: 1, standard: 1.2, premium: 1.5, luxury: 2.0 };
    const furnitureRates = { none: 0, partial: 500, full: 1000 };
    
    let rate = baseRates[calcData.type] * finishMultipliers[calcData.finish];
    rate += furnitureRates[calcData.furniture];
    
    const total = rate * calcData.area;
    setEstimate({
      low: Math.round(total * 0.9),
      high: Math.round(total * 1.1),
      rate: Math.round(rate)
    });
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200">
      <div className="bg-white p-6 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="bg-[#F2F2F2] p-2 rounded-lg text-[#C9A24D]">
            <Calculator className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-[#2B2B2B]">Interior Cost Estimator</h2>
            <p className="text-gray-500 text-sm">Get an indicative quote for your project</p>
          </div>
        </div>
      </div>
      
      <div className="p-8 space-y-6">
        <div>
          <Label className="text-gray-700 mb-2 block">Property Type</Label>
          <Select 
            value={calcData.type} 
            onValueChange={(v) => setCalcData({...calcData, type: v})}
          >
            <SelectTrigger className="bg-[#FAFAF8] border-gray-200">
              <SelectValue placeholder="Select type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="office">Commercial Office</SelectItem>
              <SelectItem value="coworking">Co-Working Space</SelectItem>
              <SelectItem value="flat">Residential Flat</SelectItem>
              <SelectItem value="bungalow">Luxury Bungalow</SelectItem>
              <SelectItem value="retail">Retail / Showroom</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label className="text-gray-700 mb-2 block">Carpet Area (sq. ft.)</Label>
          <Input 
            type="number" 
            value={calcData.area} 
            onChange={(e) => setCalcData({...calcData, area: Number(e.target.value)})}
            className="bg-[#FAFAF8] border-gray-200"
          />
        </div>

        <div>
          <Label className="mb-3 block text-gray-700">Finish Level</Label>
          <RadioGroup 
            value={calcData.finish} 
            onValueChange={(v) => setCalcData({...calcData, finish: v})}
            className="grid grid-cols-2 gap-3"
          >
            {['basic', 'standard', 'premium', 'luxury'].map((opt) => (
              <div key={opt} className="flex items-center space-x-2 border border-gray-200 p-3 rounded-lg hover:bg-[#FAFAF8] transition-colors cursor-pointer">
                <RadioGroupItem value={opt} id={opt} />
                <Label htmlFor={opt} className="capitalize cursor-pointer text-gray-600 font-medium">{opt}</Label>
              </div>
            ))}
          </RadioGroup>
        </div>

        <div>
          <Label className="mb-3 block text-gray-700">Furniture Requirement</Label>
          <RadioGroup 
            value={calcData.furniture} 
            onValueChange={(v) => setCalcData({...calcData, furniture: v})}
            className="flex gap-4"
          >
            <div className="flex items-center space-x-2"><RadioGroupItem value="none" id="f-none" /><Label htmlFor="f-none" className="text-gray-600">None</Label></div>
            <div className="flex items-center space-x-2"><RadioGroupItem value="partial" id="f-partial" /><Label htmlFor="f-partial" className="text-gray-600">Partial</Label></div>
            <div className="flex items-center space-x-2"><RadioGroupItem value="full" id="f-full" /><Label htmlFor="f-full" className="text-gray-600">Full</Label></div>
          </RadioGroup>
        </div>

        <Button onClick={calculateEstimate} className="w-full bg-[#C9A24D] text-white hover:bg-[#b08d42] py-6 text-lg font-semibold">
          Calculate Estimate
        </Button>

        {estimate && (
          <div className="mt-6 p-6 bg-[#FAFAF8] rounded-xl border border-gray-200 animate-in fade-in slide-in-from-top-4">
            <div className="text-center border-b border-gray-200 pb-4 mb-4">
              <p className="text-sm text-gray-500 uppercase tracking-wide font-semibold">Estimated Cost Range</p>
              <div className="text-3xl font-bold text-[#2B2B2B] mt-2">
                ₹{(estimate.low).toLocaleString()} - ₹{(estimate.high).toLocaleString()}
              </div>
              <p className="text-sm text-gray-500 mt-1">Approx. ₹{estimate.rate}/sq.ft.</p>
            </div>
            <p className="text-xs text-gray-400 text-center italic">
              *Final cost subject to site evaluation and material selection.
            </p>
            <Button className="w-full mt-4 bg-[#2B2B2B] text-white hover:bg-gray-800">
              Request Detailed Quote
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default InteriorCostEstimator;