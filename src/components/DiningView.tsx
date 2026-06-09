import { Calendar, Compass, Clock, Utensils, ArrowUpRight } from 'lucide-react';
import { DINING_VENUES } from '../data';

interface DiningViewProps {
  onNavigate: (route: string) => void;
}

export default function DiningView({ onNavigate }: DiningViewProps) {
  return (
    <div className="w-full pt-32 pb-24 relative bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header Section */}
        <div className="max-w-3xl mb-20">
          <span className="text-[10px] uppercase font-sans tracking-[0.3em] text-[#8E8372] mb-4 block">
            The Nourishment
          </span>
          <h1 className="font-serif text-4xl md:text-6xl font-light tracking-tight text-[#22211E] mb-6">
            Culinary Journeys <span className="block font-medium italic text-[#22211E]/80">Of Land & Sea</span>
          </h1>
          <p className="font-serif text-lg text-[#22211E]/75 font-light leading-relaxed italic">
            Nourishing, seasonal, and sourced entirely from local growers and direct clifftop rock pools. Guided by open-fire timber pits, wood embers, and deep clay ovens.
          </p>
        </div>

        {/* Establishments Block */}
        <div className="space-y-28">
          {DINING_VENUES.map((venue, index) => (
            <div
              key={venue.id}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-16 items-center ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              
              {/* Image Column */}
              <div
                className={`lg:col-span-6 relative aspect-[16/10] overflow-hidden bg-gray-200 border border-[#22211E]/5 ${
                  index % 2 === 1 ? 'lg:order-last' : ''
                }`}
              >
                <img
                  src={venue.imageUrl}
                  alt={venue.name}
                  className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-[1200ms]"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-6 left-6 bg-[#FAF9F6]/95 backdrop-blur-xs text-[#22211E] text-[10px] font-sans uppercase tracking-[0.2em] px-4 py-2 flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-[#8E8372]" />
                  <span>{venue.hours}</span>
                </div>
              </div>

              {/* Text / Info Column */}
              <div className="lg:col-span-6 flex flex-col items-start justify-center">
                <span className="font-sans text-[10px] tracking-[0.25em] uppercase text-[#8E8372] block mb-3">
                  Rumaya Est.
                </span>
                <h2 className="font-serif text-3xl md:text-4xl font-light tracking-tight text-[#22211E] mb-6">
                  {venue.name}
                </h2>
                <p className="font-serif text-lg text-[#22211E]/70 italic leading-relaxed font-light mb-4">
                  “{venue.tagline}”
                </p>
                <p className="font-sans text-sm text-[#22211E]/65 leading-relaxed tracking-wide mb-8">
                  {venue.description}
                </p>

                {/* Menu Highlights List */}
                <div className="w-full border-t border-[#22211E]/10 pt-6">
                  <h4 className="font-sans text-[10px] tracking-[0.2em] uppercase font-bold text-[#8E8372] mb-6 flex items-center gap-2">
                    <Utensils className="w-4 h-4" />
                    Bespoke Selection Highlights
                  </h4>
                  <ul className="space-y-4">
                    {venue.menuHighlights.map((dish, i) => (
                      <li key={i} className="flex justify-between items-start gap-4">
                        <span className="font-serif text-sm font-light text-[#22211E]">
                          {dish}
                        </span>
                        <span className="font-mono text-xs text-[#8E8372] font-semibold">
                          Preceded daily
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Sommelier / Wine Cellar Highlight Section */}
        <div className="bg-[#EFECE6]/50 border border-[#22211E]/10 py-16 px-8 md:px-16 mt-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <span className="text-[10px] uppercase font-sans tracking-[0.3em] text-[#8E8372] mb-4 block">
                The Wine Vault
              </span>
              <h3 className="font-serif text-2xl md:text-3xl text-[#22211E] font-light mb-6">
                Biodynamic Ferments & Natural Infusions
              </h3>
              <p className="font-sans text-xs text-[#22211E]/70 leading-relaxed max-w-xl">
                We believe in structural coherence. Our cellar houses organic wines selected exclusively from regional boutique vineyards that commit to zero synthetic input. Our resident sommelier hosts natural low-margin wine tastings every evening at 6 PM near the stone fireplace.
              </p>
            </div>
            <div className="lg:col-span-5 flex justify-end">
              <button
                onClick={() => onNavigate('contact')}
                className="w-full sm:w-auto bg-[#22211E] hover:bg-[#8E8372] text-[#FAF9F6] font-sans text-xs uppercase tracking-[0.2em] px-8 py-4.5 rounded-none transition-colors cursor-pointer"
              >
                Inquire Tasting Session
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
