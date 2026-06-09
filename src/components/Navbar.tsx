import { useState, useEffect } from 'react';
import { Menu, X, Calendar, Compass } from 'lucide-react';

interface NavbarProps {
  currentRoute: string;
  onNavigate: (route: string, itemId?: string) => void;
}

export default function Navbar({ currentRoute, onNavigate }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Suites', route: 'suites' },
    { label: 'Dining', route: 'dining' },
    { label: 'Wellness', route: 'wellness' },
    { label: 'Experiences', route: 'experiences' },
    { label: 'Gatherings', route: 'gatherings' },
    { label: 'Journal', route: 'journal' },
    { label: 'Contact', route: 'contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-[#FAF9F6]/90 backdrop-blur-md border-b border-[#22211E]/5 py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => {
            onNavigate('home');
            setIsOpen(false);
          }}
          className="group flex items-center gap-1.5 focus:outline-none"
        >
          <span className="font-serif text-2xl tracking-[0.2em] font-light text-[#22211E] uppercase group-hover:opacity-80 transition-all">
            Rumaya
          </span>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-10">
          {navItems.map((item) => (
            <button
              key={item.route}
              onClick={() => onNavigate(item.route)}
              className={`font-sans text-xs tracking-widest uppercase transition-all duration-300 relative py-1 focus:outline-none cursor-pointer ${
                currentRoute === item.route
                  ? 'text-[#8E8372] font-semibold'
                  : 'text-[#22211E]/70 hover:text-[#22211E]'
              }`}
            >
              {item.label}
              {currentRoute === item.route && (
                <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#8E8372]" />
              )}
            </button>
          ))}
        </nav>

        {/* Action Button */}
        <div className="hidden lg:flex items-center">
          <button
            onClick={() => onNavigate('book')}
            className="flex items-center gap-2 border border-[#22211E] bg-[#22211E] hover:bg-[#8E8372] hover:border-[#8E8372] text-[#FAF9F6] text-[11px] font-sans font-medium uppercase tracking-[0.15em] px-6 py-2.5 rounded-none transition-all duration-300 cursor-pointer"
          >
            <Calendar className="w-3.5 h-3.5" />
            Book Your Stay
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex lg:hidden items-center gap-4">
          <button
            onClick={() => onNavigate('book')}
            className="border border-[#22211E] bg-[#22211E] text-[#FAF9F6] text-[10px] uppercase font-sans tracking-widest px-4 py-2"
          >
            Book
          </button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-[#22211E] hover:text-[#8E8372] transition-colors focus:outline-none cursor-pointer p-1"
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="fixed inset-0 top-[65px] z-40 bg-[#FAF9F6] flex flex-col justify-between px-8 py-10 lg:hidden border-t border-[#22211E]/5 transition-all animate-fade-in">
          <nav className="flex flex-col gap-6">
            {navItems.map((item) => (
              <button
                key={item.route}
                onClick={() => {
                  onNavigate(item.route);
                  setIsOpen(false);
                }}
                className={`text-left font-serif text-2xl tracking-wide py-1 focus:outline-none ${
                  currentRoute === item.route
                    ? 'text-[#8E8372] italic font-medium'
                    : 'text-[#22211E]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex flex-col gap-6 mt-auto">
            <button
              onClick={() => {
                onNavigate('book');
                setIsOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 border border-[#22211E] bg-[#22211E] text-[#FAF9F6] font-sans text-xs uppercase font-medium tracking-[0.2em] py-4"
            >
              <Calendar className="w-4 h-4" />
              Book Accommodations
            </button>
            <div className="flex justify-between items-center text-[10px] font-sans text-[#22211E]/40 tracking-widest uppercase">
              <span>Rumaya Boutique resort</span>
              <span className="flex items-center gap-1">
                <Compass className="w-3.5 h-3.5" /> Tranquility awaits
              </span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
