import { useState, FormEvent } from 'react';
import { Compass, Mail, Phone, MapPin, Send, HelpCircle, ChevronDown, ChevronUp, Check } from 'lucide-react';

export default function ContactView() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'General Inquiry',
    dates: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  
  // Accordion indices state
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: "Where is Rumaya located and how do I arrive?",
      a: "Rumaya is situated on an elevated coastal headland at 34° 52' N, 128° 41' E. The nearest regional airport is a 45-minute drive away. We arrange direct private sedan transfers with local drivers for all our guests. If arriving by sailboat, our private anchorage basin is available by pre-registration."
    },
    {
      q: "What is your cancellation and reservation modification policy?",
      a: "Understanding the fluid nature of travel schedules, we permit complimentary cancellation or dates modification up to 7 days prior to your registered check-in morning. Cancellations inside 7 days incur a 50% reservation margin penalty."
    },
    {
      q: "Why are there no digital displays or televisions in the suites?",
      a: "To encourage somatic recovery, sound sleep cycles, and mental reset. Rumaya represents a space of total digital detachment. We offer acoustic soundscapes, carefully curated library texts, stargazing binoculars, and clay watercolor palettes in place of electronic monitors."
    },
    {
      q: "Is there a dining limit or scheduling required for The Pavilion?",
      a: "Breakfast is complimentary and served open-schedule from 7:00 AM until 10:30 AM. Dinner bookings at our hearth kitchen are highly sought-after. Each guest is automatically guaranteed table availability; however, you can pre-coordinate special dietary profiles with Chef Elena before your stay."
    },
    {
      q: "What is contrast temperature wellness and is it included?",
      a: "Yes, access to our Thermal Bathhouse, cold slate basins, charcoal steam cabinets, and suspended Yoga Elevation Shalas are fully complimentary for all registered guests. We recommend scheduling a private consultation with our somatic hosts to coordinate ideal circuit flows."
    }
  ];

  const handleInquirySubmit = (e: FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      // Save to localStorage so admin has access to inquiries
      const newInquiry = {
        id: `INQ-${Math.floor(100000 + Math.random() * 900000)}`,
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        dates: formData.dates || "None specified",
        message: formData.message,
        createdDate: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        status: 'unread'
      };

      try {
        const existingRaw = localStorage.getItem('rumaya_inquiries');
        let inquiries = [];
        if (existingRaw) {
          inquiries = JSON.parse(existingRaw);
        }
        inquiries = [newInquiry, ...inquiries];
        localStorage.setItem('rumaya_inquiries', JSON.stringify(inquiries));
      } catch (err) {
        console.error('Failed to persist contact inquiry', err);
      }

      setSubmitted(true);
      setFormData({
        name: '',
        email: '',
        subject: 'General Inquiry',
        dates: '',
        message: '',
      });
      setTimeout(() => setSubmitted(false), 8000);
    }
  };

  return (
    <div className="w-full pt-32 pb-24 relative bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header Block */}
        <div className="max-w-3xl mb-20">
          <span className="text-[10px] uppercase font-sans tracking-[0.3em] text-[#8E8372] mb-4 block">
            The Host Desk
          </span>
          <h1 className="font-serif text-4xl md:text-6xl font-light tracking-tight text-[#22211E] mb-6">
            Begin Your Stay <span className="block font-medium italic text-[#22211E]/80">With Us</span>
          </h1>
          <p className="font-serif text-lg text-[#22211E]/75 font-light leading-relaxed italic">
            Reach our regional reservations Desk, arrange special clifftop arrivals, outline sommelier tastes, or query simple somatic details. Our hosts are on-desk daily.
          </p>
        </div>

        {/* Form and info split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-28">
          
          {/* LEFT - Form Block */}
          <div className="lg:col-span-7 bg-[#EFECE6]/50 p-8 md:p-12 border border-[#22211E]/5">
            <h3 className="font-serif text-2xl font-light text-[#22211E] mb-8">
              Send a Host Inquiry
            </h3>

            {submitted ? (
              <div className="bg-emerald-50 border border-emerald-500/25 p-8 text-center space-y-4">
                <div className="w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center mx-auto text-[#FAF9F6] animate-bounce">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="font-serif text-xl text-emerald-800 font-medium">Message Dispatched Securely</h4>
                <p className="font-sans text-xs text-emerald-700/80 leading-relaxed max-w-sm mx-auto">
                  Our resident guest host has registered your profile and will reply with coordinate details to your inbox within the hour.
                </p>
              </div>
            ) : (
              <form onSubmit={handleInquirySubmit} className="space-y-6">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] font-sans uppercase tracking-widest text-[#22211E]/50 mb-2"> Your Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. John Doe"
                      className="w-full bg-[#FAF9F6] border border-[#22211E]/10 py-3 px-4 text-xs font-sans text-[#22211E] focus:outline-none focus:border-[#8E8372] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-sans uppercase tracking-widest text-[#22211E]/50 mb-2">Email Address</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. john@domain.com"
                      className="w-full bg-[#FAF9F6] border border-[#22211E]/10 py-3 px-4 text-xs font-sans text-[#22211E] focus:outline-none focus:border-[#8E8372] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] font-sans uppercase tracking-widest text-[#22211E]/50 mb-2">Subject</label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full bg-[#FAF9F6] border border-[#22211E]/10 py-3 px-4 text-xs font-sans text-[#22211E] focus:outline-none focus:border-[#8E8372] transition-all"
                    >
                      <option value="General Inquiry">General Sanctuary Inquiry</option>
                      <option value="Host Service">Private Arrival Concierge</option>
                      <option value="Gathering">Gatherings or Weddings Inquiries</option>
                      <option value="Somatic Consulting">Somatic Recovery Booking</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-sans uppercase tracking-widest text-[#22211E]/50 mb-2">Intended Stay Dates (Optional)</label>
                    <input
                      type="text"
                      value={formData.dates}
                      onChange={(e) => setFormData({ ...formData, dates: e.target.value })}
                      placeholder="e.g. June 15 - June 22"
                      className="w-full bg-[#FAF9F6] border border-[#22211E]/10 py-3 px-4 text-xs font-sans text-[#22211E] focus:outline-none focus:border-[#8E8372] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-sans uppercase tracking-widest text-[#22211E]/50 mb-2 font-medium">Your Message Detail</label>
                  <textarea
                    required
                    rows={6}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Outline special diet plans, flight coordinate details, or custom timing constraints..."
                    className="w-full bg-[#FAF9F6] border border-[#22211E]/10 py-3 px-4 text-xs font-sans text-[#22211E] leading-relaxed focus:outline-none focus:border-[#8E8372] transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-[#22211E] hover:bg-[#8E8372] text-[#FAF9F6] font-sans text-xs uppercase font-medium tracking-[0.2em] py-4 transition-all duration-300 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  Dispatch Host inquiry
                </button>

              </form>
            )}
          </div>

          {/* RIGHT - Info Columns */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="space-y-10">
              <h3 className="font-serif text-2xl font-light text-[#22211E]">
                Sanctuary Coordinates
              </h3>
              
              <div className="space-y-6 text-sm text-[#22211E]/80 font-sans tracking-wide">
                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-[#8E8372] mt-0.5 shrink-0" />
                  <div>
                    <span className="block text-[10px] uppercase tracking-widest text-[#22211E]/40 font-semibold mb-1">Resort Address</span>
                    <p className="leading-relaxed">342 Clifftop Terrace Road, Yeosu Coastline Basin, South Korea</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail className="w-5 h-5 text-[#8E8372] mt-0.5 shrink-0" />
                  <div>
                    <span className="block text-[10px] uppercase tracking-widest text-[#22211E]/40 font-semibold mb-1">Electronic Mailbox</span>
                    <p className="hover:text-[#8E8372] transition-colors">hosts@rumaya-resort.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="w-5 h-5 text-[#8E8372] mt-0.5 shrink-0" />
                  <div>
                    <span className="block text-[10px] uppercase tracking-widest text-[#22211E]/40 font-semibold mb-1">Direct Dial (Desk)</span>
                    <p className="leading-relaxed">+82 (0) 61 283 9102</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="border border-[#22211E]/10 p-6 bg-[#EFECE6]/30 mt-12">
              <span className="text-[10px] uppercase font-sans tracking-[0.2em] text-[#8E8372] block mb-2 font-medium">Anchorage Anchorage</span>
              <p className="font-sans text-xs text-[#22211E]/60 leading-relaxed">
                Registered sails can access our coastal cove and secure mooring systems. Coordinate tide times and anchors depth with our harbour master 48h before arrival.
              </p>
            </div>
          </div>

        </div>

        {/* FAQ Section - Interactive custom accordions */}
        <div className="border-t border-[#22211E]/10 pt-20 max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <HelpCircle className="w-8 h-8 text-[#8E8372] mx-auto mb-4" />
            <h3 className="font-serif text-3xl font-light text-[#22211E]">
              Frequently Asked Details
            </h3>
            <p className="font-sans text-xs text-[#22211E]/50 uppercase tracking-widest mt-2">
              Arranging peace of mind before you set foot
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={index}
                  className="border border-[#22211E]/10 bg-[#EFECE6]/25 hover:bg-[#EFECE6]/50 transition-all rounded-none overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="w-full text-left py-5 px-6 flex justify-between items-center gap-4 focus:outline-none cursor-pointer"
                  >
                    <span className="font-serif text-base md:text-lg text-[#22211E] font-medium leading-snug">
                      {faq.q}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-4.5 h-4.5 text-[#8E8372] shrink-0" />
                    ) : (
                      <ChevronDown className="w-4.5 h-4.5 text-[#8E8372] shrink-0" />
                    )}
                  </button>
                  
                  {isOpen && (
                    <div className="px-6 pb-6 pt-1 text-xs md:text-sm font-sans tracking-wide leading-relaxed text-[#22211E]/75 border-t border-[#22211E]/5 transition-all animate-fade-in">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
