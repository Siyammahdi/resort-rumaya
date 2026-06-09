import { useState, useEffect, FormEvent } from 'react';
import { Calendar, Compass, CreditCard, ShieldCheck, Mail, User, Info, Check, Trash2, Key } from 'lucide-react';
import { SUITES } from '../data';
import { Booking } from '../types';

interface BookViewProps {
  initialSuiteId?: string;
  onNavigate: (route: string) => void;
}

export default function BookView({ initialSuiteId, onNavigate }: BookViewProps) {
  const [selectedSuiteId, setSelectedSuiteId] = useState(initialSuiteId || SUITES[0].id);
  const [checkIn, setCheckIn] = useState('2026-06-15');
  const [checkOut, setCheckOut] = useState('2026-06-22');
  const [guests, setGuests] = useState(2);
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [cardNo, setCardNo] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  const [pastBookings, setPastBookings] = useState<Booking[]>([]);
  const [successBooking, setSuccessBooking] = useState<Booking | null>(null);

  // Load existing records on load
  useEffect(() => {
    const records = localStorage.getItem('rumaya_bookings');
    if (records) {
      try {
        setPastBookings(JSON.parse(records));
      } catch (err) {
        console.error('Invalid local bookings cache');
      }
    }
  }, []);

  const activeSuite = SUITES.find((s) => s.id === selectedSuiteId) || SUITES[0];

  // Calculate stays length
  const date1 = new Date(checkIn);
  const date2 = new Date(checkOut);
  const diffTime = Math.abs(date2.getTime() - date1.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;

  const calculatedTotal = activeSuite.pricePerNight * diffDays;

  // Perform transaction complete
  const handleBookingSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerEmail || !cardNo) return;

    const newBooking: Booking = {
      id: `RM-${Math.floor(100000 + Math.random() * 900000)}`,
      suiteId: activeSuite.id,
      suiteName: activeSuite.name,
      checkIn,
      checkOut,
      guests,
      customerName,
      customerEmail,
      totalPrice: calculatedTotal,
      createdDate: new Date().toLocaleDateString(),
      status: 'confirmed',
    };

    const updated = [newBooking, ...pastBookings];
    setPastBookings(updated);
    localStorage.setItem('rumaya_bookings', JSON.stringify(updated));

    // Display confirmation
    setSuccessBooking(newBooking);

    // Reset inputs
    setCustomerName('');
    setCustomerEmail('');
    setCardNo('');
    setCardExpiry('');
    setCardCvv('');
  };

  const handleClearBooking = (id: string) => {
    const filtered = pastBookings.filter((b) => b.id !== id);
    setPastBookings(filtered);
    localStorage.setItem('rumaya_bookings', JSON.stringify(filtered));
  };

  return (
    <div className="w-full pt-32 pb-24 relative bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header Column */}
        <div className="max-w-3xl mb-16 text-center mx-auto">
          <span className="text-[10px] uppercase font-sans tracking-[0.3em] text-[#8E8372] mb-4 block">
            The Chambers Ledger
          </span>
          <h1 className="font-serif text-4xl md:text-6xl font-light tracking-tight text-[#22211E] mb-6">
            Bespoke Room Reservation
          </h1>
          <p className="font-serif text-lg text-[#22211E]/75 font-light leading-relaxed italic max-w-xl mx-auto">
            Review detailed suite availability, pre-select specialized stone courtyards, configure guest sizes, and complete local secure registration.
          </p>
        </div>

        {/* Successful Booking Box */}
        {successBooking ? (
          <div className="max-w-3xl mx-auto bg-green-50 border border-green-500/25 p-8 md:p-12 mb-16 relative">
            <div className="absolute top-6 right-6 flex items-center gap-1 bg-green-100 text-green-800 text-[10px] font-sans uppercase font-bold tracking-widest px-3 py-1">
              <Check className="w-4.5 h-4.5" /> Checked &amp; Locked
            </div>

            <div className="text-center space-y-4 mb-8 border-b border-green-500/10 pb-8">
              <span className="font-sans text-[11px] uppercase tracking-widest text-[#8E8372] block">Reservation Complete</span>
              <h2 className="font-serif text-3xl text-green-900 font-light tracking-tight">Your Stay is Securely Registered</h2>
              <p className="font-serif italic text-sm text-green-800/80 max-w-md mx-auto">
                “Pack light. Our hosts Elena and Marcus have locked your chambers. A warm organic citrus brew awaits your local clifftop arrival.”
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs font-sans text-green-900/85">
              <div className="space-y-4">
                <div>
                  <span className="text-green-700/50 uppercase tracking-widest text-[9px] block mb-0.5">Confirmation Key</span>
                  <span className="font-mono text-base font-semibold flex items-center gap-1">
                    <Key className="w-4 h-4 text-[#8E8372]" /> {successBooking.id}
                  </span>
                </div>
                <div>
                  <span className="text-green-700/50 uppercase tracking-widest text-[9px] block mb-0.5">Assigned Chambers</span>
                  <span className="font-serif text-base text-green-900 font-bold">{successBooking.suiteName}</span>
                </div>
                <div>
                  <span className="text-green-700/50 uppercase tracking-widest text-[9px] block mb-0.5">Guest Count</span>
                  <span>{successBooking.guests} Registered Guests</span>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <span className="text-green-700/50 uppercase tracking-widest text-[9px] block mb-0.5">Check In Window</span>
                  <span className="font-semibold">{successBooking.checkIn} (From 2:00 PM)</span>
                </div>
                <div>
                  <span className="text-green-700/50 uppercase tracking-widest text-[9px] block mb-0.5">Check Out Morning</span>
                  <span className="font-semibold">{successBooking.checkOut} (Before 11:00 AM)</span>
                </div>
                <div>
                  <span className="text-green-700/50 uppercase tracking-widest text-[9px] block mb-0.5">Total Lodging Cost</span>
                  <span className="text-base font-bold">${successBooking.totalPrice} USD (Paid in full)</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-green-500/10 flex justify-center gap-4">
              <button
                onClick={() => setSuccessBooking(null)}
                className="bg-green-800 hover:bg-green-900 text-white font-sans text-xs uppercase tracking-widest px-6 py-3 transition-colors cursor-pointer"
              >
                Book Another Chambers
              </button>
              <button
                onClick={() => onNavigate('home')}
                className="bg-transparent hover:bg-green-100 text-green-800 border border-green-800/25 font-sans text-xs uppercase tracking-widest px-6 py-3 transition-colors cursor-pointer"
              >
                Go Back Home
              </button>
            </div>
          </div>
        ) : (
          /* Main Interactive Reservation Form layout */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            {/* LEFT Column - Intake Reservation inputs */}
            <form onSubmit={handleBookingSubmit} className="lg:col-span-7 bg-[#EFECE6]/50 border border-[#22211E]/10 p-6 md:p-12 space-y-8">
              <h2 className="font-serif text-2xl font-light text-[#22211E] border-b border-[#22211E]/10 pb-4">
                Stay Particulars
              </h2>

              {/* Suite Selection */}
              <div>
                <label className="block text-[10px] font-sans uppercase tracking-[0.2em] text-[#22211E]/50 mb-3">Select Chambers</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {SUITES.map((suite) => (
                    <div
                      key={suite.id}
                      onClick={() => setSelectedSuiteId(suite.id)}
                      className={`p-4 border cursor-pointer flex flex-col justify-between transition-all ${
                        selectedSuiteId === suite.id
                          ? 'bg-[#22211E] text-[#FAF9F6] border-[#22211E]'
                          : 'bg-[#FAF9F6] text-[#22211E] border-[#22211E]/10 hover:border-[#22211E]'
                      }`}
                    >
                      <div>
                        <span className="font-serif text-base font-bold block">{suite.name}</span>
                        <span className="font-sans text-[10px] text-[#8E8372] block">{suite.size} • {suite.view}</span>
                      </div>
                      <span className="font-mono text-xs font-semibold block mt-4 self-end">
                        ${suite.pricePerNight} <span className="text-[9px] uppercase font-sans">/ night</span>
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CheckIn/CheckOut Date Pickers */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <label className="block text-[10px] font-sans uppercase tracking-widest text-[#22211E]/50 mb-2">Check In</label>
                  <input
                    type="date"
                    required
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full bg-[#FAF9F6] border border-[#22211E]/10 py-3 px-4 text-xs font-sans text-[#22211E] focus:outline-none focus:border-[#8E8372]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-sans uppercase tracking-widest text-[#22211E]/50 mb-2">Check Out</label>
                  <input
                    type="date"
                    required
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full bg-[#FAF9F6] border border-[#22211E]/10 py-3 px-4 text-xs font-sans text-[#22211E] focus:outline-none focus:border-[#8E8372]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-sans uppercase tracking-widest text-[#22211E]/50 mb-2">Guests count</label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(parseInt(e.target.value))}
                    className="w-full bg-[#FAF9F6] border border-[#22211E]/10 py-3.5 px-4 text-xs font-sans text-[#22211E] focus:outline-none focus:border-[#8E8372]"
                  >
                    <option value="1">1 Adult Guest</option>
                    <option value="2">2 Adult Guests</option>
                    <option value="3">3 Adult Guests</option>
                    <option value="4">4 Adult Guests</option>
                  </select>
                </div>
              </div>

              {/* Guest Profile and card Details */}
              <div className="space-y-6 pt-4 border-t border-[#22211E]/10">
                <h3 className="font-serif text-xl font-light text-[#22211E]">
                  Guest Particulars
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8E8372]" />
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full bg-[#FAF9F6] border border-[#22211E]/10 py-3.5 pl-10 pr-4 text-xs font-sans text-[#22211E] focus:outline-none focus:border-[#8E8372]"
                    />
                  </div>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8E8372]" />
                    <input
                      type="email"
                      required
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="Your email address"
                      className="w-full bg-[#FAF9F6] border border-[#22211E]/10 py-3.5 pl-10 pr-4 text-xs font-sans text-[#22211E] focus:outline-none focus:border-[#8E8372]"
                    />
                  </div>
                </div>
              </div>

              {/* Mock Credit Card */}
              <div className="space-y-6 pt-4 border-t border-[#22211E]/10">
                <div className="flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-[#8E8372]" />
                  <h3 className="font-serif text-xl font-light text-[#22211E]">
                    Card Ledger Entry
                  </h3>
                </div>
                
                <div className="space-y-4">
                  <input
                    type="text"
                    required
                    maxLength={19}
                    value={cardNo}
                    onChange={(e) => setCardNo(e.target.value)}
                    placeholder="Credit Card Number (Mock Check)"
                    className="w-full bg-[#FAF9F6] border border-[#22211E]/10 py-3.5 px-4 text-xs font-sans text-[#22211E] focus:outline-none focus:border-[#8E8372]"
                  />
                  
                  <div className="grid grid-cols-2 gap-6">
                    <input
                      type="text"
                      required
                      maxLength={5}
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      placeholder="Expiry (MM/YY)"
                      className="w-full bg-[#FAF9F6] border border-[#22211E]/10 py-3.5 px-4 text-xs font-sans text-[#22211E] focus:outline-none focus:border-[#8E8372]"
                    />
                    <input
                      type="password"
                      required
                      maxLength={3}
                      value={cardCvv}
                      onChange={(e) => setCardCvv(e.target.value)}
                      placeholder="CVV (3 Digits)"
                      className="w-full bg-[#FAF9F6] border border-[#22211E]/10 py-3.5 px-4 text-xs font-sans text-[#22211E] focus:outline-none focus:border-[#8E8372]"
                    />
                  </div>
                </div>

                <div className="flex gap-2 text-[10px] text-[#22211E]/50 font-sans tracking-wide bg-[#FAF9F6]/80 p-3 items-start border border-[#22211E]/5">
                  <ShieldCheck className="w-4 h-4 text-[#8E8372] shrink-0 mt-0.5" />
                  <span>
                    Your secure connection utilizes local sandboxed authorization frameworks. Zero merchant margins, direct ledger reservation.
                  </span>
                </div>
              </div>

              {/* Submit ledger button */}
              <button
                type="submit"
                className="w-full bg-[#22211E] hover:bg-[#8E8372] text-[#FAF9F6] py-5 text-xs font-sans uppercase font-semibold tracking-[0.2em] transform active:scale-[0.99] transition-all duration-300"
              >
                Confirm Luxury Reservation • ${calculatedTotal} USD
              </button>

            </form>

            {/* RIGHT Column - Invoice Calculations & Historic confirmation ledger */}
            <div className="lg:col-span-5 space-y-12 h-fit">
              
              {/* Receipt Breakdowns */}
              <div className="bg-[#EFECE6] border border-[#22211E]/10 p-8">
                <h3 className="font-sans text-[11px] uppercase tracking-[0.2em] font-bold text-[#8E8372] mb-6 block border-b border-[#22211E]/10 pb-3">
                  Summary Cost Breakdown
                </h3>

                <div className="space-y-4 font-sans text-xs text-[#22211E]/75 mb-6">
                  <div className="flex justify-between">
                    <span>Selected Chambers</span>
                    <span className="font-semibold text-[#22211E]">{activeSuite.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Chamber Daily Rate</span>
                    <span className="font-semibold text-[#22211E]">${activeSuite.pricePerNight} USD / Night</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Stay Duration</span>
                    <span className="font-semibold text-[#22211E]">{diffDays} Nights</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Complimentary Inclusions</span>
                    <span className="font-semibold text-emerald-700">Breakfast &amp; Wellness Circuit</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tax &amp; Service Margin</span>
                    <span className="font-mono text-[10px] text-[#8E8372]">Direct • Zero added</span>
                  </div>
                </div>

                <div className="border-t border-[#22211E]/10 pt-4 flex justify-between items-baseline">
                  <span className="font-serif text-base text-[#22211E] font-medium">Lodging Total</span>
                  <div className="text-right">
                    <span className="font-serif text-2xl font-bold text-[#22211E]">${calculatedTotal} USD</span>
                    <span className="block text-[8px] uppercase tracking-widest text-[#22211E]/40 font-sans mt-1">Paid in full securely</span>
                  </div>
                </div>
              </div>

              {/* Historic Ledger List */}
              {pastBookings.length > 0 && (
                <div className="bg-[#FAF9F6] border border-[#22211E]/15 p-6 space-y-6">
                  <h3 className="font-sans text-[10px] uppercase tracking-[0.2em] text-[#8E8372] font-semibold flex items-center justify-between border-b border-[#22211E]/5 pb-3">
                    <span>Confirmed Historic Ledger</span>
                    <span className="bg-[#8E8372]/20 px-2 py-0.5 rounded-full text-[9px]">{pastBookings.length} bookings</span>
                  </h3>

                  <div className="space-y-4 max-h-[300px] overflow-y-auto no-scrollbar">
                    {pastBookings.map((b) => (
                      <div key={b.id} className="bg-[#EFECE6]/40 p-4 border border-[#22211E]/5 flex items-start justify-between">
                        <div className="space-y-1">
                          <span className="font-mono text-[10px] font-semibold text-[#8E8372] block">{b.id} • {b.createdDate}</span>
                          <span className="font-serif text-sm font-bold text-[#22211E] block">{b.suiteName}</span>
                          <span className="font-sans text-[10px] text-[#22211E]/60 block">In: {b.checkIn} | Out: {b.checkOut}</span>
                          <span className="font-sans text-[10px] text-green-700 block font-semibold">Total Cost: ${b.totalPrice}</span>
                        </div>
                        <button
                          onClick={() => handleClearBooking(b.id)}
                          className="hover:text-red-500 text-[#22211E]/45 p-1 transition-colors cursor-pointer"
                          aria-label="Remove booking citation"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>

          </div>
        )}
      </div>
    </div>
  );
}
