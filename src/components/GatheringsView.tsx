import { Users, Compass, Check, Calendar, ArrowRight } from 'lucide-react';
import { GATHERINGS } from '../data';

interface GatheringsViewProps {
  onNavigate: (route: string) => void;
}

export default function GatheringsView({ onNavigate }: GatheringsViewProps) {
  return (
    <div className="w-full pt-32 pb-24 relative bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header Block */}
        <div className="max-w-3xl mb-20">
          <span className="text-[10px] uppercase font-sans tracking-[0.3em] text-[#8E8372] mb-4 block">
            The Assemblies
          </span>
          <h1 className="font-serif text-4xl md:text-6xl font-light tracking-tight text-[#22211E] mb-6">
            Venues Designed for <span className="block font-medium italic text-[#22211E]/80">Meaningful Moments</span>
          </h1>
          <p className="font-serif text-lg text-[#22211E]/75 font-light leading-relaxed italic">
            Whether wedding vows framed by ocean tides, raw wood communal flatbread banquets inside botanical glasshouses, or quiet alignment retreats.
          </p>
        </div>

        {/* Venues Grid Display */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {GATHERINGS.map((venue) => (
            <div
              key={venue.id}
              className="bg-[#EFECE6]/50 border border-[#22211E]/5 p-6 md:p-10 flex flex-col justify-between"
            >
              <div>
                {/* Photo Aspect */}
                <div className="relative aspect-[16/10] overflow-hidden bg-gray-200 border border-[#22211E]/5 mb-8">
                  <img
                    src={venue.imageUrl}
                    alt={venue.name}
                    className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-[1200ms]"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 bg-[#FAF9F6]/95 backdrop-blur-xs text-[#22211E] text-[10px] font-sans uppercase tracking-[0.16em] px-4 py-2 flex items-center gap-2 font-medium">
                    <Users className="w-4 h-4 text-[#8E8372]" />
                    <span>{venue.capacity}</span>
                  </div>
                </div>

                <span className="text-[10px] uppercase font-sans tracking-[0.2em] text-[#8E8372] mb-3 block">
                  Event Canvas
                </span>
                <h2 className="font-serif text-2xl md:text-3xl text-[#22211E] font-light mb-4">
                  {venue.name}
                </h2>
                <p className="font-serif text-base italic text-[#22211E]/75 mb-4 leading-relaxed">
                  “{venue.tagline}”
                </p>
                <p className="font-sans text-xs text-[#22211E]/65 leading-relaxed tracking-wider mb-8">
                  {venue.description}
                </p>

                {/* Venue Specifications List */}
                <div className="border-t border-[#22211E]/10 pt-6 mt-6">
                  <h4 className="font-sans text-[10px] tracking-[0.2em] uppercase font-bold text-[#8E8372] mb-4">
                    Venue Features & Specs
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                    {venue.features.map((feat, index) => (
                      <li key={index} className="flex items-start gap-2 text-xs font-sans text-[#22211E]/80 tracking-wide leading-relaxed">
                        <Check className="w-4 h-4 text-[#8E8372] mt-0.5 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action */}
              <div className="border-t border-[#22211E]/10 pt-6 mt-10 flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="font-sans text-[10px] tracking-widest uppercase text-[#22211E]/40">
                  Capacity: {venue.capacity}
                </span>
                <button
                  onClick={() => onNavigate('contact')}
                  className="w-full sm:w-auto bg-[#22211E] hover:bg-[#8E8372] text-[#FAF9F6] font-sans text-xs uppercase tracking-widest px-6 py-3 transition-colors cursor-pointer"
                >
                  Request Consultation Bar &rarr;
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Tailored Arrangements Note */}
        <div className="mt-28 bg-[#EFECE6] border border-[#22211E]/10 p-8 md:p-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-8">
              <span className="text-[10px] uppercase font-sans tracking-[0.3em] text-[#8E8372] mb-4 block">
                Tailored Occasions
              </span>
              <h3 className="font-serif text-2xl md:text-3xl text-[#22211E] font-light mb-6">
                Custom Gatherings & Collaborative Retreats
              </h3>
              <p className="font-sans text-xs text-[#22211E]/70 leading-relaxed">
                Our host team works directly with curators, authors, silent meditators, culinary innovators, and couples to construct seamless, bespoke timelines. Whether coordinating acoustic setups, custom botanical drapes, sommelier selections, or private sea tours.
              </p>
            </div>
            <div className="lg:col-span-4 flex justify-end">
              <button
                onClick={() => onNavigate('contact')}
                className="w-full sm:w-auto border border-[#22211E] hover:bg-[#22211E] hover:text-[#FAF9F6] text-[#22211E] font-sans text-xs uppercase tracking-[0.2em] px-8 py-4.5 rounded-none transition-colors duration-300 cursor-pointer"
              >
                Inquire Proposal Form
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
