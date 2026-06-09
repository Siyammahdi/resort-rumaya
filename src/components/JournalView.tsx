import { useState } from 'react';
import { Compass, BookOpen, Clock, ArrowRight } from 'lucide-react';
import { JOURNAL_POSTS } from '../data';

interface JournalViewProps {
  onNavigate: (route: string, itemId?: string) => void;
}

export default function JournalView({ onNavigate }: JournalViewProps) {
  const [filterCategory, setFilterCategory] = useState('all');

  const categories = ['all', 'Design & Philosophy', 'Culinary Traditions', 'Somatic Recovery'];

  const filteredPosts = JOURNAL_POSTS.filter((post) => {
    if (filterCategory === 'all') return true;
    return post.category.toLowerCase() === filterCategory.toLowerCase();
  });

  return (
    <div className="w-full pt-32 pb-24 relative bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header Block */}
        <div className="max-w-3xl mb-16">
          <span className="text-[10px] uppercase font-sans tracking-[0.3em] text-[#8E8372] mb-4 block">
            The Ledger Book
          </span>
          <h1 className="font-serif text-4xl md:text-6xl font-light tracking-tight text-[#22211E] mb-6">
            The Rumaya Journal <span className="block font-medium italic text-[#22211E]/80">&amp; Chronicled Studies</span>
          </h1>
          <p className="font-serif text-lg text-[#22211E]/75 font-light leading-relaxed italic">
            Gathering organic architectural records, local salt harvesting journals, somatic contrast-circuits documentation, and slow seasonal updates.
          </p>
        </div>

        {/* Category Filters Bar */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar border-b border-[#22211E]/10 pb-4 mb-16 whitespace-nowrap">
          <span className="font-sans text-[10px] tracking-widest text-[#22211E]/40 uppercase mr-4">Sphere:</span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`px-4 py-2 text-xs font-sans uppercase tracking-widest border transition-all cursor-pointer ${
                filterCategory === cat
                  ? 'bg-[#22211E] text-[#FAF9F6] border-[#22211E]'
                  : 'bg-transparent text-[#22211E]/75 border-transparent hover:border-[#22211E]/15'
              }`}
            >
              {cat === 'all' ? 'All Ledger Postings' : cat}
            </button>
          ))}
        </div>

        {/* Journal Stories List - Editorial layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {filteredPosts.map((post) => (
            <article
              key={post.id}
              className="group cursor-pointer bg-[#EFECE6]/40 hover:bg-[#EFECE6]/80 p-6 flex flex-col justify-between border border-[#22211E]/5 transition-all duration-300"
              onClick={() => onNavigate('journal-detail', post.id)}
            >
              <div>
                {/* Photo Aspect */}
                <div className="relative aspect-[16/10] overflow-hidden bg-gray-200 border border-[#22211E]/5 mb-6">
                  <img
                    src={post.imageUrl}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-4 left-4 bg-[#FAF9F6] text-[#22211E] text-[9px] uppercase tracking-widest px-2.5 py-1 font-medium font-sans">
                    {post.category}
                  </span>
                </div>

                {/* Meta details */}
                <div className="flex items-center justify-between text-[11px] font-sans text-[#22211E]/40 tracking-wider uppercase mb-4">
                  <span>{post.date}</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-[#8E8372]" /> {post.readTime}
                  </span>
                </div>

                <h2 className="font-serif text-xl md:text-2xl font-light text-[#22211E] mb-4 group-hover:text-[#8E8372] transition-colors leading-snug">
                  {post.title}
                </h2>

                <p className="font-sans text-xs text-[#22211E]/65 leading-relaxed tracking-wider mb-6 line-clamp-3">
                  {post.excerpt}
                </p>
              </div>

              <div className="border-t border-[#22211E]/10 pt-4 mt-4 flex items-center justify-between">
                <span className="font-sans text-[9px] uppercase tracking-widest text-[#8E8372] font-semibold">
                  Read Essay
                </span>
                <ArrowRight className="w-4 h-4 text-[#8E8372] transform group-hover:translate-x-1.5 transition-transform" />
              </div>

            </article>
          ))}
        </div>

        {/* Outer Quote */}
        <div className="mt-28 border-t border-[#22211E]/10 pt-20 text-center max-w-xl mx-auto">
          <BookOpen className="w-8 h-8 text-[#8E8372] mx-auto mb-6" />
          <p className="font-serif text-lg text-[#22211E]/60 italic font-light">
            “The pages are slow-turns. Recalling old recipes of wood salt and local masonry ratios, so we do not forget our hands.”
          </p>
        </div>

      </div>
    </div>
  );
}
