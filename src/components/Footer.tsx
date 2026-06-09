import { useState, FormEvent } from 'react';
import { Compass, Mail, ArrowUpRight, Check } from 'lucide-react';

interface FooterProps {
  onNavigate: (route: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="bg-[#22211E] text-[#FAF9F6] pt-24 pb-12 border-t border-[#FAF9F6]/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 pb-20 border-b border-[#FAF9F6]/5">
        
        {/* Left Column - Brand Description */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <span className="font-serif text-3xl tracking-[0.25em] font-light uppercase block mb-6">
              RUMAYA
            </span>
            <p className="font-serif text-lg md:text-xl text-[#FAF9F6]/75 max-w-md leading-relaxed italic font-light">
              “One of the calmest stays we’ve ever experienced. A silent block of sanctuary sculpted directly in stone.”
            </p>
          </div>
          <div className="mt-12 flex items-center gap-2 text-[11px] font-sans text-[#FAF9F6]/40 tracking-widest uppercase">
            <Compass className="w-4 h-4 animate-spin-slow text-[#8E8372]" />
            <span>34° 52&apos; N, 128° 41&apos; E • Coastal Sanctuary</span>
          </div>
        </div>

        {/* Center Lists - Explore and Curated */}
        <div className="lg:col-span-3 grid grid-cols-2 gap-8 text-[#FAF9F6]/80">
          <div>
            <h4 className="font-sans text-[10px] tracking-[0.2em] uppercase font-semibold text-[#8E8372] mb-6">
              Explore
            </h4>
            <ul className="flex flex-col gap-4 text-xs font-sans tracking-wider">
              <li>
                <button
                  onClick={() => onNavigate('home')}
                  className="hover:text-[#FAF9F6] transition-colors focus:outline-none cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('suites')}
                  className="hover:text-[#FAF9F6] transition-colors focus:outline-none cursor-pointer"
                >
                  Suites
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('dining')}
                  className="hover:text-[#FAF9F6] transition-colors focus:outline-none cursor-pointer"
                >
                  Dining
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('wellness')}
                  className="hover:text-[#FAF9F6] transition-colors focus:outline-none cursor-pointer"
                >
                  Wellness
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-sans text-[10px] tracking-[0.2em] uppercase font-semibold text-[#8E8372] mb-6">
              The Retreat
            </h4>
            <ul className="flex flex-col gap-4 text-xs font-sans tracking-wider">
              <li>
                <button
                  onClick={() => onNavigate('experiences')}
                  className="hover:text-[#FAF9F6] transition-colors focus:outline-none cursor-pointer"
                >
                  Experiences
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('gatherings')}
                  className="hover:text-[#FAF9F6] transition-colors focus:outline-none cursor-pointer"
                >
                  Gatherings
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('journal')}
                  className="hover:text-[#FAF9F6] transition-colors focus:outline-none cursor-pointer"
                >
                  Journal
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('contact')}
                  className="hover:text-[#FAF9F6] transition-colors focus:outline-none cursor-pointer"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Right Column - Newsletter */}
        <div className="lg:col-span-4">
          <h4 className="font-sans text-[10px] tracking-[0.2em] uppercase font-semibold text-[#8E8372] mb-6">
            The Journal Leaflet
          </h4>
          <p className="font-serif text-sm text-[#FAF9F6]/60 leading-relaxed max-w-sm mb-6 font-light">
            Receive seasonal essays on slow living, culinary rituals, and preview access to upcoming boutique retreats.
          </p>

          <form onSubmit={handleSubscribe} className="relative mt-4">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              required
              className="w-full bg-transparent border-b border-[#FAF9F6]/20 py-3.5 pr-12 text-sm font-sans tracking-wider placeholder-[#FAF9F6]/35 text-[#FAF9F6] focus:outline-none focus:border-[#8E8372] transition-colors"
            />
            <button
              type="submit"
              disabled={subscribed}
              className="absolute right-0 top-1/2 -translate-y-1/2 text-[#FAF9F6]/60 hover:text-[#FAF9F6] transition-colors p-2"
              aria-label="Subscribe to newsletter"
            >
              {subscribed ? (
                <Check className="w-4 h-4 text-emerald-500" />
              ) : (
                <ArrowUpRight className="w-4.5 h-4.5" />
              )}
            </button>
          </form>
          {subscribed && (
            <p className="text-xs text-emerald-500 font-sans tracking-wide mt-3 animate-pulse">
              Thank you. You have been added to our private register.
            </p>
          )}
        </div>
      </div>

      {/* Bottom Section */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-12 flex flex-col md:flex-row items-center justify-between gap-6 text-[#FAF9F6]/40 text-[11px] font-sans tracking-widest uppercase">
        <div className="flex flex-wrap items-center gap-6 justify-center md:justify-start">
          <span>&copy; {new Date().getFullYear()} Rumaya Studio. All Rights Reserved.</span>
          <span className="hidden md:inline">•</span>
          <span>Designed with Refined Calmness</span>
        </div>
        <div className="flex items-center gap-8">
          <a href="#instagram" className="hover:text-[#FAF9F6] transition-colors">Instagram</a>
          <a href="#pinterest" className="hover:text-[#FAF9F6] transition-colors">Pinterest</a>
          <a href="#journal" className="hover:text-[#FAF9F6] transition-colors">Mailing List</a>
          <button 
            onClick={() => onNavigate('admin')} 
            className="hover:text-[#FAF9F6] text-[#FAF9F6]/15 transition-colors cursor-pointer text-[10px] font-mono tracking-widest lowercase border-l border-[#FAF9F6]/5 pl-4 focus:outline-none"
            title="Curator Portal"
          >
            portal
          </button>
        </div>
      </div>
    </footer>
  );
}
