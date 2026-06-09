import { Clock, Compass, Activity, Smile, ArrowRight } from 'lucide-react';
import { WELLNESS_SPACES } from '../data';

interface WellnessViewProps {
  onNavigate: (route: string) => void;
}

export default function WellnessView({ onNavigate }: WellnessViewProps) {
  return (
    <div className="w-full pt-32 pb-24 relative bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header Block */}
        <div className="max-w-3xl mb-20">
          <span className="text-[10px] uppercase font-sans tracking-[0.3em] text-[#8E8372] mb-4 block">
            The Somatic Restoration
          </span>
          <h1 className="font-serif text-4xl md:text-6xl font-light tracking-tight text-[#22211E] mb-6">
            Sanctuaries for <span className="block font-medium italic text-[#22211E]/80">Body and Breath</span>
          </h1>
          <p className="font-serif text-lg text-[#22211E]/75 font-light leading-relaxed italic">
            Contrast-temperature therapy chambers designed to reset deep stress levels. Heated volcanic mineral slate beds, saltwater plunge tubs, and sky-welcoming yoga decks.
          </p>
        </div>

        {/* Wellness Spaces Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {WELLNESS_SPACES.map((space) => (
            <div
              key={space.id}
              className="bg-[#EFECE6]/50 border border-[#22211E]/5 p-6 md:p-10 flex flex-col justify-between"
            >
              <div>
                {/* Photo Aspect */}
                <div className="relative aspect-[16/10] overflow-hidden bg-gray-200 border border-[#22211E]/5 mb-8">
                  <img
                    src={space.imageUrl}
                    alt={space.name}
                    className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-[1200ms]"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-4 right-4 bg-[#FAF9F6]/95 backdrop-blur-xs text-[#22211E] text-[10px] font-sans uppercase tracking-[0.16em] px-3.5 py-1.5 flex items-center gap-1.5 font-medium">
                    <Clock className="w-3.5 h-3.5 text-[#8E8372]" />
                    <span>{space.hours}</span>
                  </div>
                </div>

                <span className="text-[10px] uppercase font-sans tracking-[0.2em] text-[#8E8372] mb-3 block">
                  Wellness Chamber
                </span>
                <h2 className="font-serif text-2xl md:text-3xl text-[#22211E] font-light mb-4">
                  {space.name}
                </h2>
                <p className="font-serif text-base italic text-[#22211E]/75 mb-4 leading-relaxed">
                  “{space.tagline}”
                </p>
                <p className="font-sans text-xs text-[#22211E]/65 leading-relaxed tracking-wider mb-8">
                  {space.description}
                </p>

                {/* Sub-Treatments */}
                <div className="border-t border-[#22211E]/10 pt-6 mt-6">
                  <h4 className="font-sans text-[10px] tracking-[0.2em] uppercase font-bold text-[#8E8372] mb-4 flex items-center gap-2">
                    <Activity className="w-4 h-4" />
                    Focus Ritual Inclusions
                  </h4>
                  <ul className="space-y-3 font-serif text-sm text-[#22211E]/80 leading-relaxed font-light">
                    {space.treatments.map((treatment, index) => (
                      <li key={index} className="flex items-start gap-2.5">
                        <span className="text-[#8E8372]">&bull;</span>
                        <span>{treatment}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action */}
              <div className="border-t border-[#22211E]/10 pt-6 mt-10">
                <button
                  onClick={() => onNavigate('contact')}
                  className="flex items-center gap-2 text-xs font-sans uppercase tracking-widest font-semibold text-[#22211E] hover:text-[#8E8372] transition-colors focus:outline-none cursor-pointer"
                >
                  <span>Inquire Appointment Slot</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Holistic Nervous Reset Cycle */}
        <div className="mt-28 py-16 border-t border-[#22211E]/10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-4">
            <span className="text-[10px] uppercase font-sans tracking-[0.3em] text-[#8E8372] mb-4 block">
              Restoration Science
            </span>
            <h3 className="font-serif text-2xl md:text-3xl text-[#22211E] font-light leading-tight">
              The Self-Guided Contrast Circuit
            </h3>
            <p className="font-sans text-xs text-[#22211E]/60 leading-relaxed mt-4">
              To trigger the deep, parasympathetic nervous system recovery, we suggest visiting the Bathhouse around sunrise or sunset for our contrast circuit.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-[#EFECE6]/50 border border-[#22211E]/5 p-6">
              <span className="font-mono text-xs text-[#8E8372] font-bold block mb-4">Stage I • 15 Mins</span>
              <h4 className="font-serif text-lg text-[#22211E] font-medium mb-2">Charcoal Steam</h4>
              <p className="font-sans text-[11px] text-[#22211E]/70 leading-relaxed">
                Expand capillaries, sweat out residual stress inside dense, moisture-rich cedar heated vapor layers.
              </p>
            </div>
            <div className="bg-[#EFECE6]/50 border border-[#22211E]/5 p-6">
              <span className="font-mono text-xs text-[#8E8372] font-bold block mb-4">Stage II • 30 Secs</span>
              <h4 className="font-serif text-lg text-[#22211E] font-medium mb-2">Ocean Plunge</h4>
              <p className="font-sans text-[11px] text-[#22211E]/70 leading-relaxed">
                Dip instantly into the volcanic slate cold reservoir at 11&deg;C. Triggers a strong somatic focus rush.
              </p>
            </div>
            <div className="bg-[#EFECE6]/50 border border-[#22211E]/5 p-6">
              <span className="font-mono text-xs text-[#8E8372] font-bold block mb-4">Stage III • 20 Mins</span>
              <h4 className="font-serif text-lg text-[#22211E] font-medium mb-2">Slate Heavy Rest</h4>
              <p className="font-sans text-[11px] text-[#22211E]/70 leading-relaxed">
                Melt into slate-slabs warmed with geothermal convection. Experience a quiet, heavy rest.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
