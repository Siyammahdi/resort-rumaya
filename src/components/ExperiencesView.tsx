import { Compass, Clock, Tag, ArrowRight, Star } from 'lucide-react';
import { EXPERIENCES } from '../data';

interface ExperiencesViewProps {
  onNavigate: (route: string) => void;
}

export default function ExperiencesView({ onNavigate }: ExperiencesViewProps) {
  return (
    <div className="w-full pt-32 pb-24 relative bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header Block */}
        <div className="max-w-3xl mb-20">
          <span className="text-[10px] uppercase font-sans tracking-[0.3em] text-[#8E8372] mb-4 block">
            The Curated Rituals
          </span>
          <h1 className="font-serif text-4xl md:text-6xl font-light tracking-tight text-[#22211E] mb-6">
            Curated Experiences <span className="block font-medium italic text-[#22211E]/80">To Enrich Your Stay</span>
          </h1>
          <p className="font-serif text-lg text-[#22211E]/75 font-light leading-relaxed italic">
            Wander beyond the brick and stone. Embark on custom clifftop stargazing pads, sail limestone channels on classic teak yachts, or learn local oil pressing rituals.
          </p>
        </div>

        {/* Experiences Horizontal / Rich List layout */}
        <div className="space-y-24">
          {EXPERIENCES.map((exp, index) => (
            <div
              key={exp.id}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-16 items-center ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              
              {/* Photo Frame */}
              <div
                className={`lg:col-span-5 relative aspect-[1/1] overflow-hidden bg-gray-200 border border-[#22211E]/5 ${
                  index % 2 === 1 ? 'lg:order-last' : ''
                }`}
              >
                <img
                  src={exp.imageUrl}
                  alt={exp.name}
                  className="w-full h-full object-cover hover:scale-[1.03] transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Text Context Frame */}
              <div className="lg:col-span-7 flex flex-col items-start justify-center">
                <div className="flex flex-wrap gap-4 text-[#8E8372] text-[10px] uppercase font-sans tracking-[0.2em] mb-4 items-center">
                  <span className="bg-[#8E8372]/15 px-3 py-1 font-semibold rounded-full uppercase">Guest Experience</span>
                  <span>&bull;</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {exp.duration}
                  </span>
                  {exp.price && (
                    <>
                      <span>&bull;</span>
                      <span className="flex items-center gap-1">
                        <Tag className="w-3.5 h-3.5" /> {exp.price}
                      </span>
                    </>
                  )}
                </div>

                <h2 className="font-serif text-2xl md:text-4xl text-[#22211E] font-light mb-6 leading-tight hover:text-[#8E8372] transition-colors">
                  {exp.name}
                </h2>
                
                <p className="font-serif text-base italic text-[#22211E]/75 mb-4 leading-relaxed font-light">
                  “{exp.tagline}”
                </p>

                <p className="font-sans text-xs text-[#22211E]/65 leading-relaxed tracking-wider mb-8">
                  {exp.description}
                </p>

                <div className="flex flex-wrap gap-4 w-full">
                  <button
                    onClick={() => onNavigate('contact')}
                    className="bg-[#22211E] hover:bg-[#8E8372] border border-[#22211E] hover:border-[#8E8372] text-[#FAF9F6] font-sans text-xs uppercase font-medium tracking-[0.16em] px-6 py-3.5 transition-colors cursor-pointer"
                  >
                    Hold Reservation Slot
                  </button>
                  <button
                    onClick={() => onNavigate('contact')}
                    className="bg-transparent hover:bg-[#EFECE6] border border-[#22211E]/15 text-[#22211E] font-sans text-xs uppercase tracking-widest px-6 py-3.5 transition-colors cursor-pointer"
                  >
                    Inquire Guest Pricing
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Philosophy Footer */}
        <div className="mt-28 py-16 border-t border-[#22211E]/10 text-center max-w-xl mx-auto">
          <Compass className="w-8 h-8 text-[#8E8372] mx-auto mb-6 animate-spin-slow" />
          <p className="font-serif text-lg text-[#22211E]/60 italic font-light leading-relaxed">
            “To experience is to slow down, to participate in the local rituals of harvesting, star-observing, and boat-steering without a single eye locked on mechanical dials.”
          </p>
        </div>

      </div>
    </div>
  );
}
