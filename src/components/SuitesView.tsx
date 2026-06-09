import { useState } from 'react';
import { ArrowRight, Compass, Maximize, Users, Bed, Eye } from 'lucide-react';
import { SUITES } from '../data';
import { Suite } from '../types';

interface SuitesViewProps {
  onNavigate: (route: string, itemId?: string) => void;
}

export default function SuitesView({ onNavigate }: SuitesViewProps) {
  const [filterView, setFilterView] = useState('all');
  const [sortBy, setSortBy] = useState('default');

  const filteredSuites = SUITES.filter((suite) => {
    if (filterView === 'all') return true;
    if (filterView === 'ocean') return suite.view.toLowerCase().includes('ocean') || suite.view.toLowerCase().includes('sea');
    if (filterView === 'garden') return suite.view.toLowerCase().includes('garden') || suite.view.toLowerCase().includes('atrium');
    return true;
  });

  const sortedSuites = [...filteredSuites].sort((a, b) => {
    if (sortBy === 'price-asc') return a.pricePerNight - b.pricePerNight;
    if (sortBy === 'price-desc') return b.pricePerNight - a.pricePerNight;
    if (sortBy === 'size-desc') return parseInt(b.size) - parseInt(a.size);
    return 0; // default order
  });

  return (
    <div className="w-full pt-32 pb-24 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header Block */}
        <div className="max-w-3xl mb-16">
          <span className="text-[10px] uppercase font-sans tracking-[0.3em] text-[#8E8372] mb-4 block">
            The Chambers
          </span>
          <h1 className="font-serif text-4xl md:text-6xl font-light tracking-tight text-[#22211E] mb-6">
            Refined Living Spaces <span className="block font-medium italic text-[#22211E]/80">Of Solitary Calms</span>
          </h1>
          <p className="font-serif text-lg text-[#22211E]/70 font-light leading-relaxed italic">
            Each space operates as a personal courtyard. Wrapped in porous limestone columns, fitted with loomed linen beddings and deep baths sculpted in dark slate.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="bg-[#EFECE6]/70 border border-[#22211E]/10 p-5 mb-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 whitespace-nowrap">
          {/* View Filter */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 md:pb-0">
            <span className="font-sans text-[10px] tracking-widest text-[#22211E]/40 uppercase mr-4">Views:</span>
            {[
              { id: 'all', label: 'All Horizons' },
              { id: 'ocean', label: 'Seascapes' },
              { id: 'garden', label: 'Gardens & Courtyards' },
            ].map((btn) => (
              <button
                key={btn.id}
                onClick={() => setFilterView(btn.id)}
                className={`px-4 py-2 text-xs font-sans uppercase tracking-widest border transition-all cursor-pointer ${
                  filterView === btn.id
                    ? 'bg-[#22211E] text-[#FAF9F6] border-[#22211E]'
                    : 'bg-transparent text-[#22211E]/70 border-[#22211E]/10 hover:border-[#22211E]'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>

          {/* Sorter Selector */}
          <div className="flex items-center gap-3">
            <span className="font-sans text-[10px] tracking-widest text-[#22211E]/40 uppercase">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent border-b border-[#22211E]/15 py-1 text-xs font-sans text-[#22211E] tracking-wider focus:outline-none focus:border-[#8E8372] cursor-pointer"
            >
              <option value="default">Architectural Balance</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="size-desc">Sizing: Roomiest First</option>
            </select>
          </div>
        </div>

        {/* Suites Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {sortedSuites.map((suite) => (
            <div
              key={suite.id}
              className="group bg-transparent border border-[#22211E]/5 hover:border-[#22211E]/15 p-6 flex flex-col justify-between transition-all duration-500"
            >
              <div>
                {/* Image Wrap */}
                <div className="relative aspect-[16/10] overflow-hidden mb-8 bg-gray-200">
                  <img
                    src={suite.imageUrl}
                    alt={suite.name}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-[#FAF9F6]/90 backdrop-blur-xs text-[#22211E] text-[10px] font-sans uppercase tracking-[0.2em] px-3 py-1 font-semibold">
                    {suite.size}
                  </div>
                </div>

                {/* Info Text */}
                <div className="flex justify-between items-baseline mb-4">
                  <h2 className="font-serif text-2xl font-light text-[#22211E]">
                    {suite.name}
                  </h2>
                  <span className="font-mono text-sm text-[#8E8372] font-semibold">
                    ${suite.pricePerNight} <span className="text-[10px] text-[#22211E]/45 font-sans uppercase">/ night</span>
                  </span>
                </div>

                <p className="font-serif text-sm italic text-[#22211E]/75 mb-6 leading-relaxed">
                  {suite.tagline}
                </p>
                <p className="font-sans text-xs text-[#22211E]/65 leading-relaxed mb-8">
                  {suite.description}
                </p>

                {/* Technical Icons Ribbon */}
                <div className="grid grid-cols-3 gap-4 border-y border-[#22211E]/10 py-5 my-6 text-[11px] font-sans uppercase tracking-widest text-[#22211E]/70 text-center">
                  <div className="flex flex-col items-center gap-1.5 border-r border-[#22211E]/10">
                    <Maximize className="w-4 h-4 text-[#8E8372]" />
                    <span>{suite.size} Area</span>
                  </div>
                  <div className="flex flex-col items-center gap-1.5 border-r border-[#22211E]/10">
                    <Users className="w-4 h-4 text-[#8E8372]" />
                    <span>{suite.capacity}</span>
                  </div>
                  <div className="flex flex-col items-center gap-1.5">
                    <Bed className="w-4 h-4 text-[#8E8372]" />
                    <span>{suite.bed}</span>
                  </div>
                </div>
              </div>

              {/* Action Rows */}
              <div className="flex items-center justify-between mt-4">
                <span className="font-sans text-[10px] tracking-[0.15em] uppercase text-[#22211E]/45">
                  View: {suite.view}
                </span>

                <div className="flex items-center gap-4">
                  <button
                    onClick={() => onNavigate('suite-detail', suite.id)}
                    className="flex items-center gap-1 text-xs font-sans uppercase tracking-widest text-[#22211E] hover:text-[#8E8372] font-semibold transition-colors focus:outline-none cursor-pointer"
                  >
                    <span>View Detail</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Quiet Luxury Note */}
        <div className="mt-24 text-center border-t border-[#22211E]/10 pt-16 max-w-xl mx-auto">
          <Compass className="w-8 h-8 text-[#8E8372] mx-auto mb-6 animate-spin-slow" />
          <p className="font-serif text-lg text-[#22211E]/60 italic font-light">
            “Silence is the foundational element around which our chambers are designed. There are zero digital displays or mechanical distractions. Just pure restoration of the human rhythm.”
          </p>
        </div>

      </div>
    </div>
  );
}
