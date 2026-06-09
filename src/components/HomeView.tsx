import { useState, useEffect, FormEvent } from 'react';
import { motion } from 'motion/react';
import { Calendar, Compass, ArrowRight, Star, ArrowUpRight, Check } from 'lucide-react';
import { SUITES, DINING_VENUES, WELLNESS_SPACES, EXPERIENCES } from '../data';

interface HomeViewProps {
  onNavigate: (route: string, itemId?: string) => void;
}

export default function HomeView({ onNavigate }: HomeViewProps) {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [bookingFields, setBookingFields] = useState({
    checkIn: '',
    checkOut: '',
    guests: '2',
  });

  const testimonials = [
    {
      quote: "One of the calmest stays we’ve ever experienced. Every wooden block, porous stone, and stream of water whispers pure peace.",
      author: "Beatrice & James",
      location: "London, UK"
    },
    {
      quote: "We came for a weekend and stayed for a month. The raw design, the local wood-grill dinners, and the sound of sea wind stands alone.",
      author: "Marcus Chen",
      location: "Singapore"
    },
    {
      quote: "An architectural masterpiece in warm minimalism. It strips away the noise and leaves you with raw sky and infinite horizons.",
      author: "Elena Rostova",
      location: "Berlin, DE"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const handleQuickBook = (e: FormEvent) => {
    e.preventDefault();
    // Navigate to booking page with prefilled parameters
    onNavigate('book');
  };

  return (
    <div className="w-full relative overflow-x-hidden">
      
      {/* SECTION 1: HERO - Dramatic Editorial Sanctuary */}
      <section className="relative min-h-screen flex items-center justify-center bg-[#E5E1DA] pt-24 pb-20">
        {/* Cinematic Backdrop Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=85&w=1920"
            alt="Rumaya Clifftop Pool Sanctuary"
            className="w-full h-full object-cover brightness-[0.7] focus:outline-none"
            referrerPolicy="no-referrer"
          />
          {/* Elegant Slate Shade Overlay */}
          <div className="absolute inset-x-0 bottom-0 h-96 bg-gradient-to-t from-[#FAF9F6] to-transparent" />
        </div>

        {/* Hero Copy Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-8 text-[#FAF9F6] flex flex-col items-start">
            <span className="font-sans text-xs tracking-[0.25em] uppercase font-medium bg-[#8E8372]/30 backdrop-blur-sm px-4 py-1.5 rounded-full mb-6">
              Boutique Hotel & Resort
            </span>
            <h1 className="font-serif text-5xl md:text-8xl tracking-tight leading-[0.95] font-light mb-6">
              Open Air.
              <span className="block font-medium italic text-[#FAF9F6]/85">Slowly.</span>
            </h1>
            <p className="font-serif text-lg md:text-2xl text-[#FAF9F6]/85 font-light leading-relaxed max-w-2xl mb-8 italic">
              A clifftop sanctuary of warm stone and raw timbers, meticulously sculpted for quiet reflection and somatic recovery.
            </p>
          </div>

          <div className="lg:col-span-4 flex justify-end">
            <button
              onClick={() => onNavigate('suites')}
              className="group flex items-center justify-between gap-6 border border-[#FAF9F6]/30 hover:border-[#FAF9F6] bg-transparent hover:bg-[#FAF9F6] text-[#FAF9F6] hover:text-[#22211E] font-sans text-xs uppercase tracking-widest py-5 px-8 rounded-none transition-all duration-500 w-full md:w-auto cursor-pointer"
            >
              <span>Explore Accommodations</span>
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 1B: QUICK BOOKING BAR */}
      <section className="relative z-20 max-w-5xl mx-auto -mt-16 px-6 md:px-12">
        <div className="bg-[#FAF9F6] border border-[#22211E]/10 p-4 md:p-6 shadow-2xl rounded-none grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
          <div>
            <label className="block text-[10px] font-sans tracking-widest text-[#22211E]/50 uppercase mb-2">Check In</label>
            <input
              type="date"
              defaultValue="2026-06-15"
              className="w-full bg-[#FAF9F6] border-b border-[#22211E]/15 py-1 text-xs font-sans text-[#22211E] tracking-wider focus:outline-none focus:border-[#8E8372]"
            />
          </div>
          <div>
            <label className="block text-[10px] font-sans tracking-widest text-[#22211E]/50 uppercase mb-2">Check Out</label>
            <input
              type="date"
              defaultValue="2026-06-22"
              className="w-full bg-[#FAF9F6] border-b border-[#22211E]/15 py-1 text-xs font-sans text-[#22211E] tracking-wider focus:outline-none focus:border-[#8E8372]"
            />
          </div>
          <div>
            <label className="block text-[10px] font-sans tracking-widest text-[#22211E]/50 uppercase mb-2">Guests</label>
            <select
              defaultValue="2"
              className="w-full bg-[#FAF9F6] border-b border-[#22211E]/15 py-1.5 text-xs font-sans text-[#22211E] tracking-wider focus:outline-none focus:border-[#8E8372]"
            >
              <option value="1">1 Guest</option>
              <option value="2">2 Guests</option>
              <option value="3">3 Guests</option>
              <option value="4">4 Guests</option>
            </select>
          </div>
          <button
            onClick={handleQuickBook}
            className="w-full bg-[#22211E] hover:bg-[#8E8372] text-[#FAF9F6] hover:text-[#FAF9F6] py-3.5 text-xs font-sans uppercase font-medium tracking-[0.2em] transform active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
          >
            <Calendar className="w-4 h-4" />
            Check Suites
          </button>
        </div>
      </section>

      {/* SECTION 2: INFINITE TEXT SCROLLING BANNER */}
      <section className="bg-[#22211E] py-6 overflow-hidden my-16 border-y border-[#FAF9F6]/10">
        <div className="flex whitespace-nowrap animate-marquee">
          <div className="flex gap-16 text-[10px] font-sans uppercase tracking-[0.3em] text-[#FAF9F6]/45 select-none text-center items-center">
            <span>• Suites & Sanctuary</span>
            <span>• Open Fire Dining</span>
            <span>• Restorative Bathhouse</span>
            <span>• Elevated Yoga Shala</span>
            <span>• Curated Coast Sails</span>
            <span>• Quiet Horizons</span>
            <span>• Art Of Slow Living</span>
            <span>• Symmetrical Rest</span>
            
            {/* Repeat to make infinite screen-fill */}
            <span>• Suites & Sanctuary</span>
            <span>• Open Fire Dining</span>
            <span>• Restorative Bathhouse</span>
            <span>• Elevated Yoga Shala</span>
            <span>• Curated Coast Sails</span>
            <span>• Quiet Horizons</span>
            <span>• Art Of Slow Living</span>
            <span>• Symmetrical Rest</span>
          </div>
        </div>
      </section>

      {/* SECTION 3: THE PILOSOPHY: "Slow Down." (The "Slowly" block) */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-16 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        <div className="lg:col-span-6 flex flex-col items-start">
          <span className="text-[10px] uppercase font-sans tracking-[0.3em] text-[#8E8372] mb-4 block">
            Our Core Philosophy
          </span>
          <h2 className="font-serif text-3xl md:text-5xl tracking-tight leading-tight mb-8 font-light text-[#22211E]">
            At Rumaya, we believe in the <span className="italic">luxury of time</span> and the quiet poetry of raw, organic materials.
          </h2>
          <div className="space-y-6 text-[#22211E]/75 font-sans text-sm tracking-wide leading-relaxed">
            <p>
              We established Rumaya as a counter-weight to the accelerating pace of daily life. Our structures do not force their presence on the soil; they embrace natural stone columns, weathered timber finishes, and open corridors that let the coast breeze whisper freely.
            </p>
            <p>
              Every ritual is slowed down. In the morning, savor cedar-fired pour-over coffees in your private courtyard. At dusk, immerse yourself inside mineral baths sculpted directly from deep limestone quarries. Here, luxury isn’t about excess — it represents the total absence of pressure.
            </p>
          </div>
          <button
            onClick={() => onNavigate('contact')}
            className="flex items-center gap-2 border-b border-[#22211E] hover:border-[#8E8372] pb-1.5 mt-8 font-sans text-xs uppercase tracking-widest text-[#22211E] hover:text-[#8E8372] transition-colors cursor-pointer"
          >
            <span>Read Our Story</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Symmetrical Parallax Picture Side */}
        <div className="lg:col-span-6 relative aspect-[4/5] overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=85&w=1200"
            alt="Rumaya Architectural Courtyard"
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-[1200ms]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-8 right-8 bg-[#FAF9F6] p-6 border border-[#22211E]/5 max-w-[200px]">
            <p className="font-serif text-xs italic text-[#22211E]/70 mb-2">Architectural Rest</p>
            <p className="font-sans text-[10px] tracking-widest uppercase text-[#22211E] font-medium">Limestone & Local Cypress Wood</p>
          </div>
        </div>
      </section>

      {/* SECTION 4: THE SUITES SHOWCASE - Modern Elegance */}
      <section className="bg-[#EAE8E2] py-24 border-y border-[#22211E]/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
            <div>
              <span className="text-[10px] uppercase font-sans tracking-[0.3em] text-[#8E8372] mb-4 block">
                Quiet Accommodations
              </span>
              <h2 className="font-serif text-3xl md:text-5xl font-light tracking-tight text-[#22211E]">
                Restored Spaces of <span className="italic">Pure Symmetrical Quiet</span>
              </h2>
            </div>
            <button
              onClick={() => onNavigate('suites')}
              className="font-sans text-xs uppercase tracking-widest border border-[#22211E] hover:bg-[#22211E] hover:text-[#FAF9F6] text-[#22211E] px-6 py-3 transition-colors duration-300 w-fit cursor-pointer"
            >
              Learn All Suites
            </button>
          </div>

          {/* Suites Grid Preview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SUITES.slice(0, 3).map((suite) => (
              <div
                key={suite.id}
                className="group bg-[#FAF9F6] border border-[#22211E]/5 flex flex-col justify-between"
              >
                <div className="relative aspect-[3/2] overflow-hidden bg-gray-200">
                  <img
                    src={suite.imageUrl}
                    alt={suite.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 bg-[#FAF9F6]/80 text-[#22211E] text-[10px] font-sans uppercase tracking-[0.2em] px-3 py-1 font-semibold backdrop-blur-xs">
                    {suite.size}
                  </div>
                </div>

                <div className="p-8 flex-grow flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="font-serif text-xl md:text-2xl font-light text-[#22211E]">
                        {suite.name}
                      </h3>
                      <span className="font-mono text-xs text-[#8E8372]">
                        From ${suite.pricePerNight}
                      </span>
                    </div>
                    <p className="font-serif text-sm italic text-[#22211E]/75 mb-6 leading-relaxed">
                      {suite.tagline}
                    </p>
                    <p className="font-sans text-xs text-[#22211E]/60 mb-6 leading-relaxed line-clamp-3">
                      {suite.description}
                    </p>
                  </div>

                  <div className="border-t border-[#22211E]/10 pt-6 mt-4 flex items-center justify-between">
                    <span className="font-sans text-[10px] tracking-widest text-[#22211E]/40 uppercase">
                      {suite.view}
                    </span>
                    <button
                      onClick={() => onNavigate('suite-detail', suite.id)}
                      className="group flex items-center gap-1.5 focus:outline-none cursor-pointer text-xs font-sans font-medium uppercase tracking-widest text-[#22211E] hover:text-[#8E8372] transition-colors"
                    >
                      <span>Explore</span>
                      <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: DUAL TEASERS: Culinary & Thermal Bathhouse */}
      <section className="bg-[#FAF9F6] py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Teaser 1: Dining */}
          <div className="flex flex-col justify-between bg-[#EFECE6]/50 p-8 md:p-12 border border-[#22211E]/5">
            <div>
              <span className="text-[10px] uppercase font-sans tracking-[0.3em] text-[#8E8372] mb-4 block">
                Hearth & Timber
              </span>
              <h3 className="font-serif text-2xl md:text-4xl text-[#22211E] font-light mb-6">
                Culinary Sourced in <span className="italic">Nourished Soils</span>
              </h3>
              <p className="font-sans text-xs text-[#22211E]/70 leading-relaxed max-w-md mb-8">
                Every dish crafted at The Pavilion utilizes natural fire cooking and stone mills. We support regenerative local sea-harvesters and orchard growers to turn humble ingredients into stellar, warm feasts.
              </p>
              <div className="relative aspect-[16/10] overflow-hidden mb-8">
                <img
                  src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&q=85&w=800"
                  alt="Pavilion Dining Vibe"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-[1200ms]"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            <button
              onClick={() => onNavigate('dining')}
              className="flex items-center gap-2 text-xs font-sans uppercase font-medium tracking-widest text-[#22211E] hover:text-[#8E8372] pb-1 border-b border-[#22211E] hover:border-[#8E8372] w-fit transition-all cursor-pointer"
            >
              <span>Explore The Menus</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Teaser 2: Wellness */}
          <div className="flex flex-col justify-between bg-[#EFECE6]/50 p-8 md:p-12 border border-[#22211E]/5">
            <div>
              <span className="text-[10px] uppercase font-sans tracking-[0.3em] text-[#8E8372] mb-4 block">
                Contrast Therapy
              </span>
              <h3 className="font-serif text-2xl md:text-4xl text-[#22211E] font-light mb-6">
                A Somatic Vault of <span className="italic">Dark Slate Silent Baths</span>
              </h3>
              <p className="font-sans text-xs text-[#22211E]/70 leading-relaxed max-w-md mb-8">
                Designed to quiet the over-stimulated mind. Realign your biology inside heated mineral rock reservoirs, cedar sweating cabinets, and high-contrast cold plunge pools tailored to restore deep sleep cycles.
              </p>
              <div className="relative aspect-[16/10] overflow-hidden mb-8">
                <img
                  src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=85&w=800"
                  alt="Thermal Bath Vibe"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-[1200ms]"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            <button
              onClick={() => onNavigate('wellness')}
              className="flex items-center gap-2 text-xs font-sans uppercase font-medium tracking-widest text-[#22211E] hover:text-[#8E8372] pb-1 border-b border-[#22211E] hover:border-[#8E8372] w-fit transition-all cursor-pointer"
            >
              <span>Restore Equilibrium</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </section>

      {/* SECTION 6: HERO CULMINATION EXPERIENCES: PRIVATE BOAT JOURNEY */}
      <section className="bg-[#22211E] py-28 text-[#FAF9F6] relative overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img
            src="https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&q=85&w=1920"
            alt="Sea horizon background"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-7">
            <span className="text-[10px] uppercase font-sans tracking-[0.3em] text-[#8E8372] mb-6 block">
              Curated Guest Journey
            </span>
            <h2 className="font-serif text-4xl md:text-6xl font-light tracking-tight leading-tight mb-8">
              A Private Boat Journey <span className="block font-medium italic text-[#FAF9F6]/85">Along the Coast</span>
            </h2>
            <p className="font-serif text-lg text-[#FAF9F6]/80 font-light italic leading-relaxed max-w-xl mb-8">
              “We sailed between steep limestone walls as morning fog rose from the tides. Our chef unpacked fresh rosemary bread and still-warm salted cheese directly on open water.”
            </p>
            <div className="flex flex-wrap gap-8 text-[#FAF9F6]/40 text-xs font-mono tracking-wider uppercase mb-12">
              <div>
                <span className="text-[#8E8372] block font-sans text-[10px] tracking-widest font-semibold mb-1">Duration</span>
                <span>Half Day (4 hours)</span>
              </div>
              <div>
                <span className="text-[#8E8372] block font-sans text-[10px] tracking-widest font-semibold mb-1">Inclusions</span>
                <span>Yacht, Sommelier & Picnic</span>
              </div>
              <div>
                <span className="text-[#8E8372] block font-sans text-[10px] tracking-widest font-semibold mb-1">Schedule</span>
                <span>Daily • By Booking</span>
              </div>
            </div>
            <button
              onClick={() => onNavigate('experiences')}
              className="border border-[#FAF9F6] bg-[#FAF9F6] text-[#22211E] hover:bg-[#8E8372] hover:border-[#8E8372] hover:text-[#FAF9F6] font-sans text-xs uppercase font-medium tracking-[0.2em] px-8 py-4 transition-all duration-300 cursor-pointer"
            >
              Book Curated Journey
            </button>
          </div>

          <div className="lg:col-span-5 relative aspect-[1/1] overflow-hidden border border-[#FAF9F6]/10">
            <img
              src="https://images.unsplash.com/photo-1505262890012-029291d6f9e5?auto=format&fit=crop&q=85&w=1200"
              alt="Private teak boat"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* SECTION 7: EDITORIAL TESTIMONIALS SLIDER - Dynamic Quote */}
      <section className="bg-[#FAF9F6] py-28 relative">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <span className="text-[10px] uppercase font-sans tracking-[0.3em] text-[#8E8372] mb-12 block">
            Guest Testimonies
          </span>

          <div className="min-h-[220px] flex items-center justify-center">
            <motion.div
              key={activeTestimonial}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <p className="font-serif text-2xl md:text-4xl text-[#22211E]/95 leading-relaxed font-light italic">
                “{testimonials[activeTestimonial].quote}”
              </p>
              <div className="pt-6">
                <span className="font-sans text-xs uppercase tracking-widest text-[#22211E] font-medium block">
                  {testimonials[activeTestimonial].author}
                </span>
                <span className="font-sans text-[10px] uppercase tracking-widest text-[#22211E]/40">
                  {testimonials[activeTestimonial].location}
                </span>
              </div>
            </motion.div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center items-center gap-3 mt-12">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveTestimonial(index)}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 p-0 cursor-pointer ${
                  activeTestimonial === index ? 'bg-[#8E8372] scale-150' : 'bg-[#22211E]/15'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>

        </div>
      </section>

      {/* SECTION 8: STORY AND JOURNAL ARTICLE PEEK */}
      <section className="bg-[#EAE8E2] py-24 border-t border-[#22211E]/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
            <div>
              <span className="text-[10px] uppercase font-sans tracking-[0.3em] text-[#8E8372] mb-4 block">
                The Ledger
              </span>
              <h2 className="font-serif text-3xl md:text-5xl font-light tracking-tight text-[#22211E]">
                Rumaya Journal <span className="italic">&amp; Essays</span>
              </h2>
            </div>
            <button
              onClick={() => onNavigate('journal')}
              className="flex items-center gap-2 border-b border-[#22211E] hover:border-[#8E8372] pb-1 font-sans text-xs uppercase tracking-widest text-[#22211E] hover:text-[#8E8372] transition-colors cursor-pointer"
            >
              <span>Explore Leaflets</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Journal Grid Preview */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            
            {/* Story 1 */}
            <div
              className="group cursor-pointer flex flex-col justify-between"
              onClick={() => onNavigate('journal-detail', 'art-of-slow-living')}
            >
              <div>
                <div className="relative aspect-[16/10] overflow-hidden mb-6 bg-gray-200">
                  <img
                    src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=85&w=800"
                    alt="The Architecture of Solitude"
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-[#FAF9F6] text-[#22211E] text-[10px] font-sans uppercase tracking-widest px-3 py-1 font-medium">
                    Philosophy
                  </div>
                </div>
                <div className="flex items-center justify-between text-[11px] font-sans text-[#22211E]/40 tracking-wider uppercase mb-3">
                  <span>August 24, 2026</span>
                  <span>5 mins read</span>
                </div>
                <h3 className="font-serif text-2xl font-light text-[#22211E] mb-3 group-hover:text-[#8E8372] transition-colors">
                  The Architecture of Solitude: Designing Rumaya
                </h3>
                <p className="font-sans text-xs text-[#22211E]/70 leading-relaxed line-clamp-2">
                  How we worked with local stonemasons and raw cedar details to form spaces that naturally invite silence, pause, and light.
                </p>
              </div>
              <span className="flex items-center gap-1 mt-6 text-xs font-sans uppercase tracking-widest font-semibold text-[#8E8372] group-hover:text-[#22211E] transition-colors">
                <span>Read Essay</span>
                <ArrowRight className="w-4 h-4" />
              </span>
            </div>

            {/* Story 2 */}
            <div
              className="group cursor-pointer flex flex-col justify-between"
              onClick={() => onNavigate('journal-detail', 'sourcing-sea-salt')}
            >
              <div>
                <div className="relative aspect-[16/10] overflow-hidden mb-6 bg-gray-200">
                  <img
                    src="https://images.unsplash.com/photo-1518133683791-0b9de5a0992e?auto=format&fit=crop&q=85&w=800"
                    alt="Harvesting Cliff Salt"
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-[#FAF9F6] text-[#22211E] text-[10px] font-sans uppercase tracking-widest px-3 py-1 font-medium">
                    Gastronomy
                  </div>
                </div>
                <div className="flex items-center justify-between text-[11px] font-sans text-[#22211E]/40 tracking-wider uppercase mb-3">
                  <span>July 12, 2026</span>
                  <span>4 mins read</span>
                </div>
                <h3 className="font-serif text-2xl font-light text-[#22211E] mb-3 group-hover:text-[#8E8372] transition-colors">
                  Nourishment from the Shore: Harvesting Cliff Salt
                </h3>
                <p className="font-sans text-xs text-[#22211E]/70 leading-relaxed line-clamp-2">
                  A morning walk with our culinary team as they gather raw salt crystals from clifftop rock basins to cure our evening coastal catches.
                </p>
              </div>
              <span className="flex items-center gap-1 mt-6 text-xs font-sans uppercase tracking-widest font-semibold text-[#8E8372] group-hover:text-[#22211E] transition-colors">
                <span>Read Essay</span>
                <ArrowRight className="w-4 h-4" />
              </span>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 9: CTA - Begin Your Journey */}
      <section className="bg-[#E5E1DA] py-32 text-center border-t border-[#22211E]/10">
        <div className="max-w-3xl mx-auto px-6">
          <span className="text-[10px] uppercase font-sans tracking-[0.3em] text-[#8E8372] mb-6 block">
            The Retrospective Pause
          </span>
          <h2 className="font-serif text-4xl md:text-7xl font-light tracking-tight leading-tight mb-8 text-[#22211E]">
            Begin Your Story <span className="block font-medium italic text-[#22211E]/80">With Rumaya</span>
          </h2>
          <p className="font-sans text-xs text-[#22211E]/70 tracking-wide max-w-md mx-auto leading-relaxed mb-12">
            Disconnect from the sensory noise of busy calendars. Reclaim the quiet space of slow living, warm tea, and horizons crafted in pure stone.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={() => onNavigate('book')}
              className="w-full sm:w-auto bg-[#22211E] hover:bg-[#8E8372] border border-[#22211E] hover:border-[#8E8372] text-[#FAF9F6] font-sans text-xs uppercase font-semibold tracking-[0.2em] px-8 py-5 transition-all duration-300 cursor-pointer"
            >
              Reserve Accommodation
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="w-full sm:w-auto bg-transparent hover:bg-white/20 border border-[#22211E]/20 text-[#22211E] font-sans text-xs uppercase tracking-widest px-8 py-5 transition-all duration-300 cursor-pointer"
            >
              Get In Touch
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
