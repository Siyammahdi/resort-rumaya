import { useState } from 'react';
import { ArrowLeft, Maximize, Users, Bed, Eye, Calendar, Compass, Star, ChevronRight, Check } from 'lucide-react';
import { SUITES } from '../data';

interface SuiteDetailViewProps {
  suiteId: string;
  onNavigate: (route: string, itemId?: string) => void;
}

export default function SuiteDetailView({ suiteId, onNavigate }: SuiteDetailViewProps) {
  const suite = SUITES.find((s) => s.id === suiteId) || SUITES[0];
  const [successMsg, setSuccessMsg] = useState(false);

  const handleBookRedirect = () => {
    // Navigate to booking page, state will read it
    onNavigate('book', suite.id);
  };

  return (
    <div className="w-full pt-32 pb-24 relative bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Back Link Row */}
        <button
          onClick={() => onNavigate('suites')}
          className="group flex items-center gap-2 mb-10 text-xs font-sans uppercase tracking-widest text-[#22211E]/55 hover:text-[#22211E] transition-colors focus:outline-none cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" />
          <span>Back to Our Suites</span>
        </button>

        {/* Big Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* LEFT - Main Editorial Info & Imagery */}
          <div className="lg:col-span-8 flex flex-col gap-12">
            
            {/* Title & Tagline */}
            <div>
              <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-[#8E8372] block mb-3">
                Restored Suite Profile
              </span>
              <h1 className="font-serif text-4xl md:text-6xl font-light tracking-tight text-[#22211E] mb-6">
                {suite.name}
              </h1>
              <p className="font-serif text-xl md:text-2xl text-[#22211E]/80 italic leading-relaxed font-light max-w-2xl">
                “{suite.tagline}”
              </p>
            </div>

            {/* Immersive Photo Full */}
            <div className="relative aspect-[16/9] overflow-hidden bg-gray-200 border border-[#22211E]/5">
              <img
                src={suite.imageUrl}
                alt={suite.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Structured Specifications Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-8 border-y border-[#22211E]/10 my-4 text-center">
              <div>
                <span className="block text-[10px] font-sans uppercase tracking-[0.2em] text-[#8E8372] mb-1">Dimensions</span>
                <span className="font-serif text-lg text-[#22211E]">{suite.size} Area</span>
              </div>
              <div>
                <span className="block text-[10px] font-sans uppercase tracking-[0.2em] text-[#8E8372] mb-1">Capacity</span>
                <span className="font-serif text-lg text-[#22211E]">{suite.capacity}</span>
              </div>
              <div>
                <span className="block text-[10px] font-sans uppercase tracking-[0.2em] text-[#8E8372] mb-1">Bed Type</span>
                <span className="font-serif text-lg text-[#22211E]">{suite.bed}</span>
              </div>
              <div>
                <span className="block text-[10px] font-sans uppercase tracking-[0.2em] text-[#8E8372] mb-1">The View</span>
                <span className="font-serif text-lg text-[#22211E]">{suite.view}</span>
              </div>
            </div>

            {/* Long Editorial Essay */}
            <div className="prose max-w-none text-[#22211E]/80 space-y-6 font-sans text-sm tracking-wide leading-relaxed">
              <h3 className="font-serif text-xl md:text-2xl text-[#22211E] font-light uppercase tracking-wider mb-4">
                The Architectural Vision
              </h3>
              <p>{suite.longDescription}</p>
              <p>
                As part of our commitment to somatic recovery, high-impact blue spectrum light sources and synthetic polymers have been thoroughly barred. Instead, touch structures are shaped by unvarnished cypress timbers, hand-buffed raw stones, clay-salt plaster, and local heavy woven linen and cotton drapes.
              </p>
            </div>

            {/* Core Features & Amenities Inclusions */}
            <div className="bg-[#EFECE6]/50 p-8 md:p-12 border border-[#22211E]/5 my-6">
              <h3 className="font-sans text-[10px] tracking-[0.2em] uppercase font-bold text-[#8E8372] mb-8">
                Chamber Amenities & Inclusions
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {suite.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-[#8E8372] mt-0.5" />
                    <span className="font-sans text-xs text-[#22211E]/85 tracking-wide">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Symmetrical Rest Quote */}
            <div className="border-[#8E8372]/30 border-l-4 pl-6 italic font-serif text-sm text-[#22211E]/65 leading-relaxed my-4 block">
              “Every item of furniture has a human maker. In modern design, simplicity is often mechanical. Here, simplicity is organic and speaks of hands, timber, and time.”
            </div>

          </div>

          {/* RIGHT - Sidebar Sticky Booking Box */}
          <div className="lg:col-span-4 sticky top-28 h-fit">
            <div className="bg-[#EFECE6] border border-[#22211E]/10 p-8 shadow-sm">
              <div className="border-b border-[#22211E]/10 pb-6 mb-8 text-center">
                <span className="font-sans text-[10px] tracking-[0.2em] text-[#8E8372] uppercase block mb-2">Chamber Rate</span>
                <span className="font-serif text-3xl font-light text-[#22211E]">${suite.pricePerNight}</span>
                <span className="font-sans text-[11px] text-[#22211E]/40 uppercase tracking-widest block mt-1">/ Night • Free Breakfast</span>
              </div>

              <div className="space-y-4 font-sans text-xs text-[#22211E]/70 mb-8 leading-relaxed">
                <div className="flex justify-between">
                  <span>Size</span>
                  <span className="font-semibold text-[#22211E]">{suite.size}</span>
                </div>
                <div className="flex justify-between">
                  <span>Bedding</span>
                  <span className="font-semibold text-[#22211E]">{suite.bed}</span>
                </div>
                <div className="flex justify-between">
                  <span>Capacity</span>
                  <span className="font-semibold text-[#22211E]">{suite.capacity}</span>
                </div>
                <div className="flex justify-between">
                  <span>View</span>
                  <span className="font-semibold text-[#22211E]">{suite.view}</span>
                </div>
              </div>

              <button
                onClick={handleBookRedirect}
                className="w-full bg-[#22211E] hover:bg-[#8E8372] text-[#FAF9F6] py-4 text-xs font-sans uppercase font-medium tracking-[0.2em] transform active:scale-95 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                Reserve Suite
              </button>

              <p className="text-[10px] text-center text-[#22211E]/40 font-sans uppercase tracking-[0.15em] mt-4 leading-relaxed">
                *Flexible cancellations up to 7 days before check-in. Zero booking margins.
              </p>
            </div>

            <div className="bg-transparent border border-[#22211E]/10 py-6 px-8 mt-6">
              <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-[#8E8372] block mb-2">Guest Services</span>
              <p className="font-sans text-xs text-[#22211E]/60 leading-relaxed tracking-wide">
                Have specific constraints, private arrival requirements, or sommelier preferences? Reach our host desk directly.
              </p>
              <button
                onClick={() => onNavigate('contact')}
                className="text-xs uppercase font-sans tracking-widest text-[#8E8372] hover:text-[#22211E] mt-4 block p-0"
              >
                Contact Concierge &rarr;
              </button>
            </div>
          </div>

        </div>
        
      </div>
    </div>
  );
}
