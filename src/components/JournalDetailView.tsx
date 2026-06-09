import { ArrowLeft, Clock, Calendar, Bookmark, Heart, Send, Compass } from 'lucide-react';
import { JOURNAL_POSTS } from '../data';

interface JournalDetailViewProps {
  postId: string;
  onNavigate: (route: string, itemId?: string) => void;
}

export default function JournalDetailView({ postId, onNavigate }: JournalDetailViewProps) {
  const post = JOURNAL_POSTS.find((p) => p.id === postId) || JOURNAL_POSTS[0];

  return (
    <div className="w-full pt-32 pb-24 relative bg-[#FAF9F6]">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        
        {/* Back Link Row */}
        <button
          onClick={() => onNavigate('journal')}
          className="group flex items-center gap-2 mb-10 text-xs font-sans uppercase tracking-widest text-[#22211E]/55 hover:text-[#22211E] transition-colors focus:outline-none cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" />
          <span>Back to Journal Essays</span>
        </button>

        {/* Content Structure */}
        <article className="space-y-10">
          
          {/* Header Metadata */}
          <div className="border-b border-[#22211E]/10 pb-8">
            <span className="font-sans text-[10px] tracking-[0.25em] font-semibold text-[#8E8372] uppercase block mb-4">
              Rumaya Chronicle • {post.category}
            </span>
            <h1 className="font-serif text-3xl md:text-5xl font-light tracking-tight text-[#22211E] mb-6 leading-tight">
              {post.title}
            </h1>
            
            <div className="flex flex-wrap items-center justify-between gap-4 text-xs font-sans text-[#22211E]/50 tracking-wider uppercase pt-2">
              <div className="flex items-center gap-6">
                <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4 text-[#8E8372]" /> {post.date}</span>
                <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-[#8E8372]" /> {post.readTime}</span>
              </div>
              <span className="text-[#8E8372] font-semibold">Author: Rumaya Editorial Desk</span>
            </div>
          </div>

          {/* Immersive Photo banner */}
          <div className="relative aspect-[16/9] overflow-hidden bg-gray-200 border border-[#22211E]/5">
            <img
              src={post.imageUrl}
              alt={post.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Excerpt Section */}
          <p className="font-serif text-xl italic text-[#22211E]/75 leading-relaxed border-l-4 border-[#8E8372]/40 pl-6 my-10 font-light">
            {post.excerpt}
          </p>

          {/* Rich Content Render block */}
          <div className="font-sans text-sm md:text-base leading-relaxed tracking-wider text-[#22211E]/80 space-y-8 pr-0 md:pr-4">
            
            {/* Split paragraphs to render naturally */}
            {post.content.split('\n\n').map((paragraph, idx) => {
              // Simple checker if it contains Markdown subheadings e.g. ##
              if (paragraph.trim().startsWith('##')) {
                const headerText = paragraph.replace('##', '').trim();
                return (
                  <h2 key={idx} className="font-serif text-xl md:text-3xl text-[#22211E] font-light uppercase tracking-wider pt-6 pb-2 border-b border-[#22211E]/10">
                    {headerText}
                  </h2>
                );
              }
              
              // Standard Paragraph
              return (
                <p key={idx} className="whitespace-pre-line leading-relaxed">
                  {paragraph.trim()}
                </p>
              );
            })}

          </div>

          {/* Symmetrical Post Footer */}
          <div className="border-t border-[#22211E]/10 pt-10 mt-16 flex items-center justify-between text-[#22211E]/40 text-xs font-sans tracking-widest uppercase">
            <span>Rumaya Essays Volume IV</span>
            <div className="flex items-center gap-6">
              <button className="hover:text-[#8E8372] transition-colors flex items-center gap-1 cursor-pointer"><Heart className="w-4 h-4" /> Save</button>
              <button className="hover:text-[#8E8372] transition-colors flex items-center gap-1 cursor-pointer"><Send className="w-4 h-4" /> Share</button>
            </div>
          </div>

        </article>

        {/* Dynamic Navigation for other stories */}
        <div className="mt-28 py-16 border-t border-[#22211E]/10">
          <h4 className="font-sans text-[10px] tracking-[0.25em] uppercase font-bold text-[#8E8372] mb-12 text-center">
            Explore Other Chronicle Essays
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {JOURNAL_POSTS.filter((p) => p.id !== post.id).slice(0, 2).map((otherPost) => (
              <div
                key={otherPost.id}
                onClick={() => onNavigate('journal-detail', otherPost.id)}
                className="group cursor-pointer bg-[#EFECE6]/40 p-6 border border-[#22211E]/5 hover:bg-[#EFECE6]/80 transition-all duration-300"
              >
                <span className="font-sans text-[9px] uppercase tracking-widest text-[#8E8372] font-semibold block mb-2">{otherPost.category}</span>
                <h3 className="font-serif text-lg md:text-xl font-light text-[#22211E] group-hover:text-[#8E8372] transition-colors line-clamp-1">{otherPost.title}</h3>
                <p className="font-sans text-xs text-[#22211E]/60 line-clamp-2 mt-2 leading-relaxed">{otherPost.excerpt}</p>
                <span className="text-[10px] font-sans tracking-widest uppercase text-[#22211E] font-medium block mt-6">&larr; Read essay</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
