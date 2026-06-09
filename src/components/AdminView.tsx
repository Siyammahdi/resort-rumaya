import { useState, useEffect, FormEvent } from 'react';
import { 
  Key, Lock, ShieldAlert, LogOut, Check, Trash2, Edit, Plus, X, 
  Search, Users, Activity, Coffee, Calendar, Compass, BookOpen, 
  Mail, Settings, RefreshCw, CheckCircle, Eye, AlertTriangle 
} from 'lucide-react';
import { 
  SUITES, DINING_VENUES, WELLNESS_SPACES, EXPERIENCES, GATHERINGS, JOURNAL_POSTS, 
  saveSuites, saveDining, saveWellness, saveExperiences, saveGatherings, saveJournal, resetSystemData 
} from '../data';
import { Suite, DiningVenue, WellnessSpace, CuratedExperience, GatheringVenue, JournalArticle, Booking } from '../types';

interface AdminViewProps {
  onNavigate: (route: string) => void;
}

interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  subject: string;
  dates: string;
  message: string;
  createdDate: string;
  status: 'read' | 'unread';
}

export default function AdminView({ onNavigate }: AdminViewProps) {
  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [authError, setAuthError] = useState('');

  // Tab State
  const [activeTab, setActiveTab] = useState<'bookings' | 'inquiries' | 'suites' | 'journal' | 'amenities' | 'settings'>('bookings');

  // Datasets representing local dynamic systems (reloaded from dynamic data.ts sources or local caches)
  const [localSuites, setLocalSuites] = useState<Suite[]>([]);
  const [localDining, setLocalDining] = useState<DiningVenue[]>([]);
  const [localWellness, setLocalWellness] = useState<WellnessSpace[]>([]);
  const [localExperiences, setLocalExperiences] = useState<CuratedExperience[]>([]);
  const [localGatherings, setLocalGatherings] = useState<GatheringVenue[]>([]);
  const [localJournal, setLocalJournal] = useState<JournalArticle[]>([]);
  const [localBookings, setLocalBookings] = useState<Booking[]>([]);
  const [localInquiries, setLocalInquiries] = useState<ContactInquiry[]>([]);

  // Search States
  const [bookingSearch, setBookingSearch] = useState('');
  const [inquirySearch, setInquirySearch] = useState('');

  // Selected Item details for edit/modal modals
  const [suiteEditId, setSuiteEditId] = useState<string | null>(null);
  const [suiteForm, setSuiteForm] = useState<Partial<Suite>>({
    id: '', name: '', tagline: '', description: '', longDescription: '',
    size: '', capacity: '', view: '', bed: '', pricePerNight: 0, imageUrl: '', features: []
  });

  const [journalEditId, setJournalEditId] = useState<string | null>(null);
  const [journalForm, setJournalForm] = useState<Partial<JournalArticle>>({
    id: '', title: '', slug: '', category: 'Design & Philosophy',
    date: '', readTime: '', excerpt: '', content: '', imageUrl: ''
  });

  const [amenityType, setAmenityType] = useState<'dining' | 'wellness' | 'experience' | 'gathering'>('dining');
  const [amenityEditId, setAmenityEditId] = useState<string | null>(null);
  const [amenityForm, setAmenityForm] = useState({
    id: '', name: '', tagline: '', description: '', hours: '', capacity: '', limit: '',
    menuHighlights: '', treatments: '', duration: '', price: '', imageUrl: '', features: ''
  });

  // Manual offline reservation variables
  const [showAddBooking, setShowAddBooking] = useState(false);
  const [newBooking, setNewBooking] = useState({
    suiteId: '', customerName: '', customerEmail: '', checkIn: '', checkOut: '', guests: 2
  });

  // Load passcode and check authentications from session
  useEffect(() => {
    const sessionAuth = sessionStorage.getItem('rumaya_admin_auth');
    if (sessionAuth === 'true') {
      setIsAuthenticated(true);
    }
    loadAllDatasets();
  }, []);

  const loadAllDatasets = () => {
    // Refresh states directly representing the current live datasets
    setLocalSuites([...SUITES]);
    setLocalDining([...DINING_VENUES]);
    setLocalWellness([...WELLNESS_SPACES]);
    setLocalExperiences([...EXPERIENCES]);
    setLocalGatherings([...GATHERINGS]);
    setLocalJournal([...JOURNAL_POSTS]);

    // Load bookings
    const storedBookings = localStorage.getItem('rumaya_bookings');
    if (storedBookings) {
      try { setLocalBookings(JSON.parse(storedBookings)); } catch (e) { setLocalBookings([]); }
    } else {
      setLocalBookings([]);
    }

    // Load inquiries
    const storedInquiries = localStorage.getItem('rumaya_inquiries');
    if (storedInquiries) {
      try { setLocalInquiries(JSON.parse(storedInquiries)); } catch (e) { setLocalInquiries([]); }
    } else {
      setLocalInquiries([]);
    }
  };

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    const loadedPasscode = localStorage.getItem('rumaya_admin_passcode') || 'rumaya2026';
    if (passcode === loadedPasscode) {
      setIsAuthenticated(true);
      sessionStorage.setItem('rumaya_admin_auth', 'true');
      setAuthError('');
      loadAllDatasets();
    } else {
      setAuthError('Unauthorized ledger passcode. Access denied.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('rumaya_admin_auth');
    setPasscode('');
  };

  // Auth passcode replacement
  const [newPassForm, setNewPassForm] = useState({ current: '', newPass: '', confirm: '' });
  const [passSuccess, setPassSuccess] = useState('');
  const [passError, setPassError] = useState('');

  const handlePassChange = (e: FormEvent) => {
    e.preventDefault();
    const currentStored = localStorage.getItem('rumaya_admin_passcode') || 'rumaya2026';
    if (newPassForm.current !== currentStored) {
      setPassError('Current passcode input is incorrect.');
      setPassSuccess('');
      return;
    }
    if (newPassForm.newPass !== newPassForm.confirm) {
      setPassError('New passcodes do not match.');
      setPassSuccess('');
      return;
    }
    if (newPassForm.newPass.trim().length < 4) {
      setPassError('Passcode must be at least 4 characters long.');
      setPassSuccess('');
      return;
    }
    localStorage.setItem('rumaya_admin_passcode', newPassForm.newPass.trim());
    setPassSuccess('Admin portal passcode updated successfully.');
    setPassError('');
    setNewPassForm({ current: '', newPass: '', confirm: '' });
  };

  // SYSTEM RESET ACTION
  const handleSystemRestore = () => {
    if (window.confirm('Restore ALL suites, dining, and experience configurations to original factory presets? Your custom inventory updates will be removed.')) {
      resetSystemData();
      localStorage.removeItem('rumaya_inquiries');
      localStorage.removeItem('rumaya_bookings');
      loadAllDatasets();
      alert('System presets loaded. Refreshing standard ledger...');
      window.location.reload();
    }
  };

  // INQUIRIES ACTIONS
  const toggleInquiryRead = (id: string) => {
    const updated = localInquiries.map(inq => {
      if (inq.id === id) {
        return { ...inq, status: inq.status === 'unread' ? 'read' : 'unread' as const };
      }
      return inq;
    });
    setLocalInquiries(updated);
    localStorage.setItem('rumaya_inquiries', JSON.stringify(updated));
  };

  const deleteInquiry = (id: string) => {
    if (window.confirm('Delete this guest letter permanently?')) {
      const updated = localInquiries.filter(inq => inq.id !== id);
      setLocalInquiries(updated);
      localStorage.setItem('rumaya_inquiries', JSON.stringify(updated));
    }
  };

  // RESERVATIONS ACTIONS
  const toggleBookingStatus = (id: string) => {
    const updated = localBookings.map(b => {
      if (b.id === id) {
        return { ...b, status: b.status === 'confirmed' ? 'pending' : 'confirmed' as const };
      }
      return b;
    });
    setLocalBookings(updated);
    localStorage.setItem('rumaya_bookings', JSON.stringify(updated));
  };

  const deleteBooking = (id: string) => {
    if (window.confirm('Delete this reservation from the master ledger?')) {
      const updated = localBookings.filter(b => b.id !== id);
      setLocalBookings(updated);
      localStorage.setItem('rumaya_bookings', JSON.stringify(updated));
    }
  };

  // Create Offline manual booking as Admin
  const handleAddManualBooking = (e: FormEvent) => {
    e.preventDefault();
    const suite = localSuites.find(s => s.id === newBooking.suiteId);
    if (!suite) {
      alert('Please select a valid chambers setting.');
      return;
    }
    const d1 = new Date(newBooking.checkIn);
    const d2 = new Date(newBooking.checkOut);
    const diffDays = Math.max(1, Math.ceil((d2.getTime() - d1.getTime()) / (1000 * 60 * 60 * 24)));
    const totalCost = suite.pricePerNight * diffDays;

    const manualBook: Booking = {
      id: `RM-${Math.floor(100000 + Math.random() * 900000)}`,
      suiteId: suite.id,
      suiteName: suite.name,
      checkIn: newBooking.checkIn,
      checkOut: newBooking.checkOut,
      guests: newBooking.guests,
      customerName: newBooking.customerName,
      customerEmail: newBooking.customerEmail,
      totalPrice: totalCost,
      createdDate: new Date().toLocaleDateString(),
      status: 'confirmed'
    };

    const updated = [manualBook, ...localBookings];
    setLocalBookings(updated);
    localStorage.setItem('rumaya_bookings', JSON.stringify(updated));
    setNewBooking({ suiteId: '', customerName: '', customerEmail: '', checkIn: '2026-06-15', checkOut: '2026-06-22', guests: 2 });
    setShowAddBooking(false);
  };

  // SUITES CRUD ACTIONS
  const selectSuiteForEdit = (suite: Suite) => {
    setSuiteEditId(suite.id);
    setSuiteForm({ ...suite });
  };

  const initNewSuiteForm = () => {
    setSuiteEditId('NEW');
    setSuiteForm({
      id: `suite-${Math.floor(1000 + Math.random() * 9000)}`,
      name: '',
      tagline: '',
      description: '',
      longDescription: '',
      size: '100 m²',
      capacity: '2 Adults',
      view: 'Ocean horizons',
      bed: 'King Bed',
      pricePerNight: 500,
      imageUrl: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&q=85&w=1200',
      features: ['Private Plunge Pool', 'Outdoor Stone Shower', 'Traditional Cedar Tub']
    });
  };

  const handleSuiteSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!suiteForm.name || !suiteForm.id) {
      alert('Suite ID and Name parameters are mandatory.');
      return;
    }

    let updatedSuites: Suite[] = [];
    if (suiteEditId === 'NEW') {
      // Check collision
      if (localSuites.some(s => s.id === suiteForm.id)) {
        alert('Suite ID already exists. Please pick a unique key.');
        return;
      }
      updatedSuites = [...localSuites, suiteForm as Suite];
    } else {
      updatedSuites = localSuites.map(s => s.id === suiteEditId ? (suiteForm as Suite) : s);
    }

    setLocalSuites(updatedSuites);
    saveSuites(updatedSuites);
    setSuiteEditId(null);
    alert('Chamber configuration updated on host system.');
  };

  const handleSuiteDelete = (id: string) => {
    if (window.confirm('Are you absolutely sure you want to delete this Suite from inventory?')) {
      const updated = localSuites.filter(s => s.id !== id);
      setLocalSuites(updated);
      saveSuites(updated);
    }
  };

  // JOURNAL CRUD ACTIONS
  const selectJournalForEdit = (post: JournalArticle) => {
    setJournalEditId(post.id);
    setJournalForm({ ...post });
  };

  const initNewJournalForm = () => {
    setJournalEditId('NEW');
    setJournalForm({
      id: `story-${Math.floor(1000 + Math.random() * 9000)}`,
      title: '',
      slug: '',
      category: 'Design & Philosophy',
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      readTime: '4 min read',
      excerpt: '',
      content: '',
      imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=85&w=1200'
    });
  };

  const handleJournalSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!journalForm.title || !journalForm.id) {
      alert('Chronicle ID and Title parameters are mandatory.');
      return;
    }

    const compiledSlug = journalForm.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const finalForm = { ...journalForm, slug: compiledSlug } as JournalArticle;

    let updatedJournal: JournalArticle[] = [];
    if (journalEditId === 'NEW') {
      if (localJournal.some(j => j.id === finalForm.id)) {
        alert('Chronicle ID already exists. Please choose a unique URL slug key.');
        return;
      }
      updatedJournal = [finalForm, ...localJournal];
    } else {
      updatedJournal = localJournal.map(j => j.id === journalEditId ? finalForm : j);
    }

    setLocalJournal(updatedJournal);
    saveJournal(updatedJournal);
    setJournalEditId(null);
    alert('Chronicle details written and posted to the Sanctuary Journal.');
  };

  const handleJournalDelete = (id: string) => {
    if (window.confirm('Delete this chronicle essay permanently?')) {
      const updated = localJournal.filter(j => j.id !== id);
      setLocalJournal(updated);
      saveJournal(updated);
    }
  };

  // AMENITIES AND SPACES CRUD ACTIONS (Dining, Wellness, Experiences, Events)
  const initAmenityNew = (type: 'dining' | 'wellness' | 'experience' | 'gathering') => {
    setAmenityType(type);
    setAmenityEditId('NEW');
    setAmenityForm({
      id: `${type}-${Math.floor(1000 + Math.random() * 9000)}`,
      name: '',
      tagline: '',
      description: '',
      hours: type === 'dining' || type === 'wellness' ? '8:00 AM - 10:00 PM' : '',
      capacity: type === 'gathering' ? 'Up to 60 guests' : '',
      limit: '',
      menuHighlights: type === 'dining' ? 'Menu Item 1, Menu Item 2' : '',
      treatments: type === 'wellness' ? 'Somatic Massage, Thermal Pool Plunge' : '',
      duration: type === 'experience' ? '2.3 hours' : '',
      price: type === 'experience' ? '$150 per session' : '',
      imageUrl: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&q=85&w=1200',
      features: type === 'gathering' ? 'Feature Item 1, Feature Item 2' : ''
    });
  };

  const selectAmenityForEdit = (type: 'dining' | 'wellness' | 'experience' | 'gathering', item: any) => {
    setAmenityType(type);
    setAmenityEditId(item.id);
    setAmenityForm({
      id: item.id,
      name: item.name,
      tagline: item.tagline,
      description: item.description,
      hours: item.hours || '',
      capacity: item.capacity || '',
      limit: '',
      menuHighlights: type === 'dining' ? item.menuHighlights?.join(', ') || '' : '',
      treatments: type === 'wellness' ? item.treatments?.join(', ') || '' : '',
      duration: type === 'experience' ? item.duration || '' : '',
      price: type === 'experience' ? item.price || '' : '',
      imageUrl: item.imageUrl || '',
      features: type === 'gathering' ? item.features?.join(', ') || '' : ''
    });
  };

  const handleAmenitySubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!amenityForm.name || !amenityForm.id) {
      alert('Key ID and Name parameters are mandatory.');
      return;
    }

    if (amenityType === 'dining') {
      const parsedHighlights = amenityForm.menuHighlights.split(',').map(s => s.trim()).filter(Boolean);
      const diningObj: DiningVenue = {
        id: amenityForm.id,
        name: amenityForm.name,
        tagline: amenityForm.tagline,
        description: amenityForm.description,
        hours: amenityForm.hours,
        menuHighlights: parsedHighlights,
        imageUrl: amenityForm.imageUrl
      };

      let updated: DiningVenue[] = [];
      if (amenityEditId === 'NEW') {
        if (localDining.some(d => d.id === diningObj.id)) { return alert('ID keys must be unique.'); }
        updated = [...localDining, diningObj];
      } else {
        updated = localDining.map(d => d.id === amenityEditId ? diningObj : d);
      }
      setLocalDining(updated);
      saveDining(updated);

    } else if (amenityType === 'wellness') {
      const parsedTreatments = amenityForm.treatments.split(',').map(s => s.trim()).filter(Boolean);
      const wellnessObj: WellnessSpace = {
        id: amenityForm.id,
        name: amenityForm.name,
        tagline: amenityForm.tagline,
        description: amenityForm.description,
        hours: amenityForm.hours,
        treatments: parsedTreatments,
        imageUrl: amenityForm.imageUrl
      };

      let updated: WellnessSpace[] = [];
      if (amenityEditId === 'NEW') {
        if (localWellness.some(w => w.id === wellnessObj.id)) { return alert('ID keys must be unique.'); }
        updated = [...localWellness, wellnessObj];
      } else {
        updated = localWellness.map(w => w.id === amenityEditId ? wellnessObj : w);
      }
      setLocalWellness(updated);
      saveWellness(updated);

    } else if (amenityType === 'experience') {
      const experienceObj: CuratedExperience = {
        id: amenityForm.id,
        name: amenityForm.name,
        tagline: amenityForm.tagline,
        description: amenityForm.description,
        duration: amenityForm.duration,
        price: amenityForm.price,
        imageUrl: amenityForm.imageUrl
      };

      let updated: CuratedExperience[] = [];
      if (amenityEditId === 'NEW') {
        if (localExperiences.some(ex => ex.id === experienceObj.id)) { return alert('ID keys must be unique.'); }
        updated = [...localExperiences, experienceObj];
      } else {
        updated = localExperiences.map(ex => ex.id === amenityEditId ? experienceObj : ex);
      }
      setLocalExperiences(updated);
      saveExperiences(updated);

    } else if (amenityType === 'gathering') {
      const parsedFeatures = amenityForm.features.split(',').map(s => s.trim()).filter(Boolean);
      const gatheringObj: GatheringVenue = {
        id: amenityForm.id,
        name: amenityForm.name,
        tagline: amenityForm.tagline,
        description: amenityForm.description,
        capacity: amenityForm.capacity,
        features: parsedFeatures,
        imageUrl: amenityForm.imageUrl
      };

      let updated: GatheringVenue[] = [];
      if (amenityEditId === 'NEW') {
        if (localGatherings.some(g => g.id === gatheringObj.id)) { return alert('ID keys must be unique.'); }
        updated = [...localGatherings, gatheringObj];
      } else {
        updated = localGatherings.map(g => g.id === amenityEditId ? gatheringObj : g);
      }
      setLocalGatherings(updated);
      saveGatherings(updated);
    }

    setAmenityEditId(null);
    alert(`Polished setting saved into Master ${amenityType} Ledger.`);
  };

  const handleAmenityDelete = (type: 'dining' | 'wellness' | 'experience' | 'gathering', id: string) => {
    if (!window.confirm(`Are you certain you wish to delete this ${type} item from public displays?`)) return;

    if (type === 'dining') {
      const updated = localDining.filter(d => d.id !== id);
      setLocalDining(updated); saveDining(updated);
    } else if (type === 'wellness') {
      const updated = localWellness.filter(w => w.id !== id);
      setLocalWellness(updated); saveWellness(updated);
    } else if (type === 'experience') {
      const updated = localExperiences.filter(ex => ex.id !== id);
      setLocalExperiences(updated); saveExperiences(updated);
    } else if (type === 'gathering') {
      const updated = localGatherings.filter(g => g.id !== id);
      setLocalGatherings(updated); saveGatherings(updated);
    }
  };

  // SEARCH FILTER COMPILATIONS
  const filteredBookingList = localBookings.filter(b => 
    b.customerName.toLowerCase().includes(bookingSearch.toLowerCase()) ||
    b.customerEmail.toLowerCase().includes(bookingSearch.toLowerCase()) ||
    b.id.toLowerCase().includes(bookingSearch.toLowerCase()) ||
    b.suiteName.toLowerCase().includes(bookingSearch.toLowerCase())
  );

  const filteredInquiryList = localInquiries.filter(i => 
    i.name.toLowerCase().includes(inquirySearch.toLowerCase()) ||
    i.email.toLowerCase().includes(inquirySearch.toLowerCase()) ||
    i.subject.toLowerCase().includes(inquirySearch.toLowerCase()) ||
    i.message.toLowerCase().includes(inquirySearch.toLowerCase())
  );


  // RENDER SECURITY SCREEN UNTIL PASSCODE SUCCESSFUL
  if (!isAuthenticated) {
    return (
      <div className="w-full min-h-screen pt-36 pb-24 relative bg-[#FAF9F6] flex flex-col items-center justify-center px-6">
        <div className="w-full max-w-md bg-[#EFECE6]/70 border border-[#22211E]/15 p-8 md:p-12 text-center space-y-8">
          <div className="w-16 h-16 bg-[#22211E] text-[#FAF9F6] mx-auto flex items-center justify-center rounded-none shadow-xs">
            <Lock className="w-7 h-7" />
          </div>

          <div className="space-y-3">
            <span className="text-[9px] uppercase font-sans tracking-[0.3em] text-[#8E8372] block">
              Rumaya Host Desk System
            </span>
            <h1 className="font-serif text-3xl font-light text-[#22211E]">
              Core Sanctuary Ledger
            </h1>
            <p className="font-sans text-[11px] text-[#22211E]/60 leading-relaxed max-w-xs mx-auto">
              Please declare your resident curator passcode to audit luxury room schedules and manage assets. (Default passcode: <span className="font-mono font-bold bg-[#FAF9F6] px-1 px-1.5 rounded-sm">rumaya2026</span>)
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div className="relative">
              <Key className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8E8372]" />
              <input
                type="password"
                required
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Declare Master Passcode"
                className="w-full bg-[#FAF9F6] border border-[#22211E]/15 py-3.5 pl-10 pr-4 text-xs font-sans text-[#22211E] text-center tracking-widest focus:outline-none focus:border-[#8E8372] transition-colors"
              />
            </div>

            {authError && (
              <p className="text-red-600 font-sans text-[10px] tracking-wide flex items-center justify-center gap-1">
                <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                <span>{authError}</span>
              </p>
            )}

            <button
              type="submit"
              className="w-full bg-[#22211E] hover:bg-[#8E8372] text-[#FAF9F6] font-sans text-xs uppercase font-medium tracking-[0.2em] py-4 transition-colors cursor-pointer"
            >
              Verify &amp; Unlock Console &rarr;
            </button>
          </form>

          <div className="border-t border-[#22211E]/10 pt-4 flex justify-between items-center text-[10px] font-sans text-[#22211E]/45 tracking-widest uppercase">
            <button 
              onClick={() => onNavigate('home')} 
              className="hover:text-[#22211E] transition-colors"
            >
              &larr; Return to Website
            </button>
            <span>SSL Secured</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full pt-32 pb-24 relative bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header Block with logout */}
        <div className="border-b border-[#22211E]/15 pb-8 mb-12 flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
          <div>
            <span className="text-[10px] uppercase font-sans tracking-[0.3em] text-[#8E8372] mb-3 block">
              Resident Curator Portal • SSL Mode
            </span>
            <h1 className="font-serif text-3xl md:text-5xl font-light tracking-tight text-[#22211E]">
              The Core <span className="font-medium italic text-[#22211E]/80">Sanctuary Ledger</span>
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={loadAllDatasets}
              className="flex items-center gap-2 bg-[#EFECE6]/80 hover:bg-[#EFECE6] border border-[#22211E]/10 text-[#22211E] font-sans text-[11px] uppercase tracking-widest px-4 py-2.5 transition-colors cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5 text-[#8E8372]" />
              Refresh Datasets
            </button>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 bg-[#22211E] hover:bg-[#8E8372] text-[#FAF9F6] font-sans text-[11px] uppercase tracking-widest px-4 py-2.5 transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Lock Console
            </button>
          </div>
        </div>

        {/* Dynamic Sidebar + Work area split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Navigation Controls Column */}
          <div className="lg:col-span-3 bg-[#EFECE6]/40 border border-[#22211E]/10 p-5 space-y-2">
            <span className="font-sans text-[9px] uppercase tracking-[0.2em] text-[#8E8372] block px-3.5 py-1 font-bold">Ledger Sub-Audits</span>
            
            {[
              { id: 'bookings', label: 'Suite Bookings', count: localBookings.length, icon: Calendar },
              { id: 'inquiries', label: 'Guest Letters', count: localInquiries.filter(i => i.status === 'unread').length, icon: Mail, highlight: true },
              { id: 'suites', label: 'Chambers Stock', count: localSuites.length, icon: Users },
              { id: 'journal', label: 'Chronicle stories', count: localJournal.length, icon: BookOpen },
              { id: 'amenities', label: 'Spaces & Services', icon: Compass },
              { id: 'settings', label: 'Curator configuration', icon: Settings },
            ].map((tab) => {
              const TabIcon = tab.icon;
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id as any);
                    setSuiteEditId(null);
                    setJournalEditId(null);
                    setAmenityEditId(null);
                  }}
                  className={`w-full text-left py-3 px-4 flex items-center justify-between text-xs font-sans uppercase tracking-widest transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#22211E] text-[#FAF9F6] font-semibold'
                      : 'bg-transparent text-[#22211E]/80 hover:bg-[#EFECE6]'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <TabIcon className={`w-4 h-4 ${isSelected ? 'text-[#8E8372]' : 'text-[#8E8372]/65'}`} />
                    <span>{tab.label}</span>
                  </span>
                  
                  {tab.count !== undefined && (
                    <span className={`px-1.5 py-0.5 rounded-full text-[9px] font-mono leading-none ${
                      isSelected 
                        ? 'bg-[#FAF9F6] text-[#22211E]' 
                        : tab.highlight && tab.count > 0
                          ? 'bg-amber-600 text-white font-bold'
                          : 'bg-[#22211E]/10 text-[#22211E]/60'
                    }`}>
                      {tab.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Core Audit Canvas Workspace */}
          <div className="lg:col-span-9 bg-white border border-[#22211E]/10 p-6 md:p-10 min-h-[500px]">
            
            {/* TAB I: BOOKINGS/RESERVATIONS GUEST LIST */}
            {activeTab === 'bookings' && (
              <div className="space-y-8">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#22211E]/10 pb-5">
                  <div>
                    <h2 className="font-serif text-2xl text-[#22211E]">Stay Bookings Master Roll</h2>
                    <p className="font-sans text-[11px] text-[#22211E]/55 uppercase tracking-widest">Auditing incoming clifftop reservation records</p>
                  </div>
                  <button
                    onClick={() => setShowAddBooking(!showAddBooking)}
                    className="bg-[#22211E] hover:bg-[#8E8372] text-[#FAF9F6] font-sans text-xs uppercase tracking-widest px-4 py-2.5 flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    Offline Walk-In Draft
                  </button>
                </div>

                {/* Walk-in Form block */}
                {showAddBooking && (
                  <form onSubmit={handleAddManualBooking} className="bg-[#EFECE6]/50 border border-[#22211E]/15 p-6 space-y-4">
                    <div className="flex items-center justify-between border-b border-[#22211E]/10 pb-2 mb-4">
                      <h4 className="font-serif text-sm font-bold text-[#22211E]">Create Walk-In Reservation Entry</h4>
                      <button type="button" onClick={() => setShowAddBooking(false)} className="text-[#22211E]/50 hover:text-red-500"><X className="w-4 h-4" /></button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-sans uppercase tracking-widest text-[#22211E]/50 mb-1">Select Chambers</label>
                        <select
                          required
                          value={newBooking.suiteId}
                          onChange={(e) => setNewBooking({...newBooking, suiteId: e.target.value})}
                          className="w-full bg-white border border-[#22211E]/15 p-2 text-xs font-sans text-[#22211E] focus:outline-none"
                        >
                          <option value="">-- Choose Assigned Chambers --</option>
                          {localSuites.map(s => (
                            <option key={s.id} value={s.id}>{s.name} (${s.pricePerNight}/night)</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-[10px] font-sans uppercase tracking-widest text-[#22211E]/50 mb-1">Guests Registration</label>
                        <select
                          value={newBooking.guests}
                          onChange={(e) => setNewBooking({...newBooking, guests: parseInt(e.target.value)})}
                          className="w-full bg-white border border-[#22211E]/15 p-2 text-xs font-sans text-[#22211E]"
                        >
                          <option value="1">1 Guest</option>
                          <option value="2">2 Guests</option>
                          <option value="3">3 Guests</option>
                          <option value="4">4 Guests</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-sans uppercase tracking-widest text-[#22211E]/50 mb-1">Guest Name</label>
                        <input
                          required
                          type="text"
                          value={newBooking.customerName}
                          onChange={(e) => setNewBooking({...newBooking, customerName: e.target.value})}
                          placeholder="e.g. Lady Margeret"
                          className="w-full bg-white border border-[#22211E]/15 p-2 text-xs font-sans text-[#22211E]"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-sans uppercase tracking-widest text-[#22211E]/50 mb-1">Email Address</label>
                        <input
                          required
                          type="email"
                          value={newBooking.customerEmail}
                          onChange={(e) => setNewBooking({...newBooking, customerEmail: e.target.value})}
                          placeholder="margeret@estate.com"
                          className="w-full bg-white border border-[#22211E]/15 p-2 text-xs font-sans text-[#22211E]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-sans uppercase tracking-widest text-[#22211E]/50 mb-1">Check-In Arrival</label>
                        <input
                          required
                          type="date"
                          value={newBooking.checkIn}
                          onChange={(e) => setNewBooking({...newBooking, checkIn: e.target.value})}
                          className="w-full bg-white border border-[#22211E]/15 p-2 text-xs font-sans text-[#22211E]"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-sans uppercase tracking-widest text-[#22211E]/50 mb-1">Check-Out Departure</label>
                        <input
                          required
                          type="date"
                          value={newBooking.checkOut}
                          onChange={(e) => setNewBooking({...newBooking, checkOut: e.target.value})}
                          className="w-full bg-white border border-[#22211E]/15 p-2 text-xs font-sans text-[#22211E]"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-[#22211E] hover:bg-[#8E8372] text-[#FAF9F6] py-3 text-xs font-sans uppercase tracking-widest font-semibold transition-colors"
                    >
                      Authenticate and Lock Room Booking
                    </button>
                  </form>
                )}

                {/* Search Bar */}
                <div className="relative">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8E8372]" />
                  <input
                    type="text"
                    value={bookingSearch}
                    onChange={(e) => setBookingSearch(e.target.value)}
                    placeholder="Search bookings by Guest Name, Confirmation Key, or Chambers..."
                    className="w-full bg-[#FAF9F6] border border-[#22211E]/10 py-3 pl-10 pr-4 text-xs font-sans text-[#22211E] focus:outline-none"
                  />
                </div>

                {/* Table list */}
                {filteredBookingList.length === 0 ? (
                  <div className="bg-[#EFECE6]/20 border border-[#22211E]/5 p-12 text-center space-y-2">
                    <Calendar className="w-8 h-8 text-[#8E8372]/50 mx-auto" />
                    <p className="font-serif text-base italic text-[#22211E]/60 font-light">No reservations registered in active ledger matching filters.</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto border border-[#22211E]/10">
                    <table className="w-full text-left font-sans text-xs border-collapse divide-y divide-[#22211E]/10">
                      <thead className="bg-[#EFECE6]/50 text-[9px] uppercase tracking-widest text-[#8E8372] font-semibold">
                        <tr>
                          <th className="p-4">Reference Key</th>
                          <th className="p-4">Registered Guest</th>
                          <th className="p-4">Chambers Allocation</th>
                          <th className="p-4">Calendar Bounds</th>
                          <th className="p-4">Collected Total</th>
                          <th className="p-4 text-right">Routines</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#22211E]/5 text-[#22211E]/80">
                        {filteredBookingList.map((b) => (
                          <tr key={b.id} className="hover:bg-[#EFECE6]/15 transition-colors">
                            <td className="p-4 font-mono font-bold text-[#8E8372] whitespace-nowrap">{b.id}</td>
                            <td className="p-4">
                              <span className="font-bold block text-sm text-[#22211E]">{b.customerName}</span>
                              <span className="text-[10px] text-[#22211E]/50 block font-light">{b.customerEmail}</span>
                            </td>
                            <td className="p-4 font-serif text-[#22211E] font-medium">{b.suiteName} <span className="font-sans text-[10px] text-[#8E8372] font-bold">(&times;{b.guests})</span></td>
                            <td className="p-4 whitespace-nowrap">
                              <span className="block font-semibold">{b.checkIn} &rarr;</span>
                              <span className="block text-[10px] text-[#22211E]/50 font-light">{b.checkOut}</span>
                            </td>
                            <td className="p-4 font-mono font-bold text-emerald-800 whitespace-nowrap">${b.totalPrice}</td>
                            <td className="p-4 text-right space-x-2 whitespace-nowrap">
                              <button
                                onClick={() => toggleBookingStatus(b.id)}
                                className={`text-[10px] uppercase font-semibold px-2 py-1 tracking-wider ${
                                  b.status === 'confirmed' 
                                    ? 'bg-emerald-100 text-emerald-800' 
                                    : 'bg-amber-100 text-amber-800'
                                }`}
                              >
                                {b.status === 'confirmed' ? 'Locked' : 'Review'}
                              </button>
                              <button
                                onClick={() => deleteBooking(b.id)}
                                className="text-red-500 hover:text-red-700 p-1 font-semibold hover:bg-red-50 focus:outline-none"
                                title="Purge citation"
                              >
                                <Trash2 className="w-4 h-4 inline" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* TAB II: INCOMING CONTACT INQUIRIES */}
            {activeTab === 'inquiries' && (
              <div className="space-y-8">
                <div className="border-b border-[#22211E]/10 pb-5">
                  <h2 className="font-serif text-2xl text-[#22211E]">The Guest Letters Desk</h2>
                  <p className="font-sans text-[11px] text-[#22211E]/55 uppercase tracking-widest">Auditing incoming electronic message jars from guests</p>
                </div>

                {/* Search Bar */}
                <div className="relative">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8E8372]" />
                  <input
                    type="text"
                    value={inquirySearch}
                    onChange={(e) => setInquirySearch(e.target.value)}
                    placeholder="Search incoming letters by sender, mail address, subject content..."
                    className="w-full bg-[#FAF9F6] border border-[#22211E]/10 py-3 pl-10 pr-4 text-xs font-sans text-[#22211E] focus:outline-none"
                  />
                </div>

                {filteredInquiryList.length === 0 ? (
                  <div className="bg-[#EFECE6]/20 border border-[#22211E]/5 p-12 text-center space-y-2">
                    <Mail className="w-8 h-8 text-[#8E8372]/50 mx-auto" />
                    <p className="font-serif text-base italic text-[#22211E]/60 font-light">No letters waiting on-desk.</p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {filteredInquiryList.map((inq) => (
                      <div 
                        key={inq.id} 
                        className={`border p-6 shadow-xs flex flex-col justify-between transition-all ${
                          inq.status === 'unread' 
                            ? 'bg-[#EFECE6]/35 border-[#8E8372] border-l-4' 
                            : 'bg-white border-[#22211E]/10 text-[#22211E]/75'
                        }`}
                      >
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#22211E]/5 pb-3 mb-4 text-[10px] font-sans uppercase tracking-widest text-[#22211E]/45">
                            <span className="font-mono text-xs font-bold text-[#8E8372]">{inq.id} &bull; {inq.createdDate}</span>
                            <div className="flex items-center gap-4">
                              <span>Sphere: <span className="font-bold text-[#22211E]">{inq.subject}</span></span>
                              {inq.dates && <span>Dates: <span className="font-bold text-[#22211E]">{inq.dates}</span></span>}
                            </div>
                          </div>

                          <h3 className="font-serif text-xl font-light text-[#22211E] mb-2">Subject: {inq.subject}</h3>
                          
                          <div className="mb-4">
                            <span className="font-sans text-xs text-[#22211E]/55 block">Sender Details</span>
                            <p className="font-sans text-xs text-[#22211E] font-semibold">{inq.name} &bull; <span className="font-mono font-medium underline text-[#8E8372]">{inq.email}</span></p>
                          </div>

                          <span className="font-sans text-xs text-[#22211E]/55 block mb-1">Message Context</span>
                          <p className="font-serif text-sm italic bg-white/70 border border-[#22211E]/5 p-4 rounded-none leading-relaxed text-[#22211E]/80 whitespace-pre-line">
                            “{inq.message}”
                          </p>
                        </div>

                        <div className="border-t border-[#22211E]/10 pt-4 mt-6 flex items-center justify-between text-xs font-sans tracking-widest uppercase">
                          <button
                            onClick={() => toggleInquiryRead(inq.id)}
                            className={`flex items-center gap-1 px-3 py-1.5 transition-colors cursor-pointer ${
                              inq.status === 'unread' 
                                ? 'bg-emerald-800 text-[#FAF9F6]'
                                : 'bg-[#EFECE6] text-[#22211E]/70 hover:text-emerald-800'
                            }`}
                          >
                            <CheckCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{inq.status === 'unread' ? 'Mark Read' : 'Unread Mark'}</span>
                          </button>

                          <button
                            onClick={() => deleteInquiry(inq.id)}
                            className="flex items-center gap-1 text-red-500 hover:text-red-700 hover:bg-red-50 px-3 py-1.5 transition-all text-[11px]"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Purge Letter</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB III: CHAMBERS INVENTORY STOCK */}
            {activeTab === 'suites' && (
              <div className="space-y-8">
                
                {/* Switch view if not Editing */}
                {suiteEditId === null ? (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between border-b border-[#22211E]/10 pb-5">
                      <div>
                        <h2 className="font-serif text-2xl text-[#22211E]">Chambers Registry Stock</h2>
                        <p className="font-sans text-[11px] text-[#22211E]/55 uppercase tracking-widest">Refine structural pricing, details, features of accommodation</p>
                      </div>
                      <button
                        onClick={initNewSuiteForm}
                        className="bg-[#22211E] hover:bg-[#8E8372] text-[#FAF9F6] font-sans text-xs uppercase tracking-widest px-4 py-2.5 flex items-center gap-2 transition-all cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                        Add New Chambers
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {localSuites.map((suite) => (
                        <div key={suite.id} className="border border-[#22211E]/10 bg-[#FAF9F6]/50 p-6 flex flex-col justify-between">
                          <div>
                            <div className="aspect-[16/10] bg-gray-200 border overflow-hidden mb-4 relative">
                              <img src={suite.imageUrl} alt={suite.name} className="w-full h-full object-cover" />
                              <span className="absolute top-3 right-3 bg-[#22211E] text-white font-mono text-xs font-bold px-2 px-1.5 py-0.5">${suite.pricePerNight} <span className="font-sans text-[9px] uppercase">/ night</span></span>
                            </div>

                            <span className="font-mono text-[9px] uppercase tracking-widest text-[#8E8372] font-semibold block">{suite.id} • {suite.size}</span>
                            <h3 className="font-serif text-xl text-[#22211E] leading-normal font-medium mt-1 mb-2">{suite.name}</h3>
                            <p className="font-serif text-xs italic text-[#22211E]/70 line-clamp-2 leading-relaxed">“{suite.tagline}”</p>
                            
                            <div className="grid grid-cols-3 gap-2 py-3 border-t border-b border-[#22211E]/5 my-3 text-[10px] font-sans text-[#22211E]/60 uppercase tracking-widest text-center">
                              <div>
                                <span className="block text-[#8E8372] font-medium text-[8px]">Guests limit</span>
                                <span className="font-bold text-[#22211E]">{suite.capacity}</span>
                              </div>
                              <div className="border-l border-r border-[#22211E]/10">
                                <span className="block text-[#8E8372] font-medium text-[8px]">Sight bounds</span>
                                <span className="font-bold text-[#22211E] line-clamp-1">{suite.view}</span>
                              </div>
                              <div>
                                <span className="block text-[#8E8372] font-medium text-[8px]">Bed Setup</span>
                                <span className="font-bold text-[#22211E]">{suite.bed}</span>
                              </div>
                            </div>

                            <div className="space-y-1">
                              <span className="text-[9px] font-sans uppercase tracking-widest text-[#8E8372] block">Features inclusions</span>
                              <p className="text-[10px] font-sans text-[#22211E]/75 line-clamp-2 leading-relaxed">{suite.features.join(', ')}</p>
                            </div>
                          </div>

                          <div className="border-t border-[#22211E]/10 pt-4 mt-6 flex items-center justify-between text-xs font-sans tracking-widest uppercase">
                            <button
                              onClick={() => selectSuiteForEdit(suite)}
                              className="bg-[#22211E] hover:bg-[#8E8372] text-[#FAF9F6] px-4 py-2 flex items-center gap-1.5 transition-colors cursor-pointer"
                            >
                              <Edit className="w-3.5 h-3.5" />
                              Edit Config
                            </button>

                            <button
                              onClick={() => handleSuiteDelete(suite.id)}
                              className="text-red-500 hover:text-red-700 hover:bg-red-50 px-4 py-2 transition-all"
                            >
                              <Trash2 className="w-4 h-4 inline" /> Purge Room
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  /* Form interface for Suite Edit/Creation */
                  <form onSubmit={handleSuiteSubmit} className="space-y-6">
                    <div className="flex items-center justify-between border-b border-[#22211E]/10 pb-4">
                      <div>
                        <h2 className="font-serif text-2xl text-[#22211E]">
                          {suiteEditId === 'NEW' ? 'Register New Chambers Settings' : `Edit: ${suiteForm.name}`}
                        </h2>
                        <p className="font-sans text-[11px] text-[#22211E]/55 uppercase tracking-widest">Adjust physical layout values on the secure manifest</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSuiteEditId(null)}
                        className="border border-[#22211E]/15 hover:bg-[#EFECE6]/50 p-2 text-[#22211E]/60 hover:text-black flex items-center gap-1 text-xs font-sans uppercase tracking-widest"
                      >
                        <X className="w-4 h-4" /> Cancel
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-[10px] font-sans uppercase tracking-widest text-[#22211E]/50 mb-1">Chamber ID (Unique Slugs)</label>
                        <input
                          required
                          disabled={suiteEditId !== 'NEW'}
                          type="text"
                          value={suiteForm.id}
                          onChange={(e) => setSuiteForm({...suiteForm, id: e.target.value.toLowerCase().replace(/\s+/g, '-')})}
                          placeholder="e.g. garden-suite"
                          className="w-full bg-[#FAF9F6] border border-[#22211E]/10 py-3 px-4 text-xs font-sans text-[#22211E]"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-sans uppercase tracking-widest text-[#22211E]/50 mb-1">Room Title</label>
                        <input
                          required
                          type="text"
                          value={suiteForm.name}
                          onChange={(e) => setSuiteForm({...suiteForm, name: e.target.value})}
                          placeholder="e.g. Garden Suite"
                          className="w-full bg-[#FAF9F6] border border-[#22211E]/10 py-3 px-4 text-xs font-sans text-[#22211E]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                      <div>
                        <label className="block text-[10px] font-sans uppercase tracking-widest text-[#22211E]/50 mb-1">Price Per Night ($ USD)</label>
                        <input
                          required
                          type="number"
                          value={suiteForm.pricePerNight}
                          onChange={(e) => setSuiteForm({...suiteForm, pricePerNight: parseInt(e.target.value)})}
                          placeholder="480"
                          className="w-full bg-[#FAF9F6] border border-[#22211E]/10 py-3 px-4 text-xs font-sans text-[#22211E]"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-sans uppercase tracking-widest text-[#22211E]/50 mb-1">Accommodation Limit</label>
                        <input
                          type="text"
                          value={suiteForm.capacity}
                          onChange={(e) => setSuiteForm({...suiteForm, capacity: e.target.value})}
                          placeholder="e.g. 2 Adults"
                          className="w-full bg-[#FAF9F6] border border-[#22211E]/10 py-3 px-4 text-xs font-sans text-[#22211E]"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-sans uppercase tracking-widest text-[#22211E]/50 mb-1">Area Size</label>
                        <input
                          type="text"
                          value={suiteForm.size}
                          onChange={(e) => setSuiteForm({...suiteForm, size: e.target.value})}
                          placeholder="e.g. 80 m²"
                          className="w-full bg-[#FAF9F6] border border-[#22211E]/10 py-3 px-4 text-xs font-sans text-[#22211E]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-[10px] font-sans uppercase tracking-widest text-[#22211E]/50 mb-1">Scenic Views Bounds</label>
                        <input
                          type="text"
                          value={suiteForm.view}
                          onChange={(e) => setSuiteForm({...suiteForm, view: e.target.value})}
                          placeholder="e.g. Private Cliffside & Sea"
                          className="w-full bg-[#FAF9F6] border border-[#22211E]/10 py-3 px-4 text-xs font-sans text-[#22211E]"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-sans uppercase tracking-widest text-[#22211E]/50 mb-1">Bed Configuration</label>
                        <input
                          type="text"
                          value={suiteForm.bed}
                          onChange={(e) => setSuiteForm({...suiteForm, bed: e.target.value})}
                          placeholder="e.g. Super King Bed"
                          className="w-full bg-[#FAF9F6] border border-[#22211E]/10 py-3 px-4 text-xs font-sans text-[#22211E]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-sans uppercase tracking-widest text-[#22211E]/50 mb-1">Visual Banner link (Unsplash or Assets URL)</label>
                      <input
                        type="url"
                        value={suiteForm.imageUrl}
                        onChange={(e) => setSuiteForm({...suiteForm, imageUrl: e.target.value})}
                        className="w-full bg-[#FAF9F6] border border-[#22211E]/10 py-3 px-4 text-xs font-sans text-[#22211E] font-mono"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-sans uppercase tracking-widest text-[#22211E]/50 mb-1">Editorial Tagline Card</label>
                      <input
                        type="text"
                        value={suiteForm.tagline}
                        onChange={(e) => setSuiteForm({...suiteForm, tagline: e.target.value})}
                        placeholder="Quiet sanctuary framed by courtyard olive trees..."
                        className="w-full bg-[#FAF9F6] border border-[#22211E]/10 py-3 px-4 text-xs font-sans text-[#22211E]"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-sans uppercase tracking-widest text-[#22211E]/50 mb-1">Concise Directory Explanation</label>
                      <textarea
                        rows={3}
                        value={suiteForm.description}
                        onChange={(e) => setSuiteForm({...suiteForm, description: e.target.value})}
                        placeholder="Brief summary used in catalog sheets..."
                        className="w-full bg-[#FAF9F6] border border-[#22211E]/10 py-3 px-4 text-xs font-sans text-[#22211E] leading-relaxed"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-sans uppercase tracking-widest text-[#22211E]/50 mb-1">Travertine Deep Detail Narrative (Long Paragraph)</label>
                      <textarea
                        rows={6}
                        value={suiteForm.longDescription}
                        onChange={(e) => setSuiteForm({...suiteForm, longDescription: e.target.value})}
                        placeholder="Comprehensive immersive description rendered on details subpage..."
                        className="w-full bg-[#FAF9F6] border border-[#22211E]/10 py-3 px-4 text-xs font-sans text-[#22211E] leading-relaxed"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-sans uppercase tracking-widest text-[#22211E]/50 mb-1">Feature Inclusions List (Comma Separated)</label>
                      <textarea
                        rows={3}
                        value={suiteForm.features?.join(', ')}
                        onChange={(e) => setSuiteForm({...suiteForm, features: e.target.value.split(',').map(s => s.trim()).filter(Boolean)})}
                        placeholder="e.g. Private Plunge Pool, Linen Towels, Acoustic Stereo"
                        className="w-full bg-[#FAF9F6] border border-[#22211E]/10 py-3 px-4 text-xs font-sans text-[#22211E] leading-relaxed"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-[#22211E] hover:bg-[#8E8372] text-[#FAF9F6] py-4 text-xs font-sans uppercase font-bold tracking-[0.2em] transition-colors"
                    >
                      Commit Chamber Config
                    </button>
                  </form>
                )}
              </div>
            )}

            {/* TAB IV: CHRONICLES PUBLISHER */}
            {activeTab === 'journal' && (
              <div className="space-y-8">
                
                {journalEditId === null ? (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between border-b border-[#22211E]/10 pb-5">
                      <div>
                        <h2 className="font-serif text-2xl text-[#22211E]">The Journal Editorial Desk</h2>
                        <p className="font-sans text-[11px] text-[#22211E]/55 uppercase tracking-widest">Publish and edit architectural records, recipes, and restorative advice</p>
                      </div>
                      <button
                        onClick={initNewJournalForm}
                        className="bg-[#22211E] hover:bg-[#8E8372] text-[#FAF9F6] font-sans text-xs uppercase tracking-widest px-4 py-2.5 flex items-center gap-2 transition-all cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                        Write Cozy Story
                      </button>
                    </div>

                    <div className="space-y-4">
                      {localJournal.map((article) => (
                        <div key={article.id} className="border border-[#22211E]/10 p-5 bg-[#EFECE6]/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                          <div className="flex items-start gap-4">
                            <div className="w-16 h-16 bg-gray-200 border overflow-hidden shrink-0">
                              <img src={article.imageUrl} alt={article.title} className="w-full h-full object-cover" />
                            </div>
                            <div>
                              <span className="font-sans text-[9px] uppercase tracking-widest bg-[#8E8372]/25 text-[#22211E] px-2.5 py-0.5 rounded-full block w-fit font-semibold mb-1.5">{article.category}</span>
                              <h3 className="font-serif text-lg font-bold text-[#22211E]">{article.title}</h3>
                              <p className="font-sans text-[11px] text-[#22211E]/50 uppercase tracking-widest">{article.date} &bull; {article.readTime}</p>
                            </div>
                          </div>

                          <div className="flex items-center gap-3 self-end md:self-center">
                            <button
                              onClick={() => selectJournalForEdit(article)}
                              className="text-xs font-sans uppercase tracking-widest bg-transparent hover:bg-[#22211E] border border-[#22211E] text-[#22211E] hover:text-white px-4 py-2"
                            >
                              Edit Block
                            </button>
                            <button
                              onClick={() => handleJournalDelete(article.id)}
                              className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 border border-transparent hover:border-red-500/20"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  /* Editorial Rich Form draft */
                  <form onSubmit={handleJournalSubmit} className="space-y-6">
                    <div className="flex items-center justify-between border-b border-[#22211E]/10 pb-4">
                      <div>
                        <h2 className="font-serif text-2xl text-[#22211E]">
                          {journalEditId === 'NEW' ? 'Draft Chronicle Essay' : `Refine Chronicles: ${journalForm.title}`}
                        </h2>
                        <p className="font-sans text-[11px] text-[#22211E]/55 uppercase tracking-widest">Pen down traditional wisdom &amp; architectural records</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setJournalEditId(null)}
                        className="border border-[#22211E]/15 hover:bg-[#EFECE6]/50 p-2 text-[#22211E]/60 flex items-center gap-1 text-xs font-sans uppercase"
                      >
                        <X className="w-4 h-4" /> Exit Draft
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-[10px] font-sans uppercase tracking-widest text-[#22211E]/50 mb-1">Story Slug (Unique ID Key)</label>
                        <input
                          required
                          disabled={journalEditId !== 'NEW'}
                          type="text"
                          value={journalForm.id}
                          onChange={(e) => setJournalForm({...journalForm, id: e.target.value.toLowerCase().replace(/\s+/g, '-')})}
                          placeholder="e.g. art-of-slow-living"
                          className="w-full bg-[#FAF9F6] border border-[#22211E]/10 py-3 px-4 text-xs font-sans"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-sans uppercase tracking-widest text-[#22211E]/50 mb-1">Chronicle Sphere</label>
                        <select
                          value={journalForm.category}
                          onChange={(e) => setJournalForm({...journalForm, category: e.target.value})}
                          className="w-full bg-[#FAF9F6] border border-[#22211E]/10 py-3 px-4 text-xs font-sans"
                        >
                          <option value="Design & Philosophy">Design & Philosophy</option>
                          <option value="Culinary Traditions">Culinary Traditions</option>
                          <option value="Somatic Recovery">Somatic Recovery</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                      <div className="sm:col-span-2">
                        <label className="block text-[10px] font-sans uppercase tracking-widest text-[#22211E]/50 mb-1">Essay Heading Title</label>
                        <input
                          required
                          type="text"
                          value={journalForm.title}
                          onChange={(e) => setJournalForm({...journalForm, title: e.target.value})}
                          placeholder="Title banner"
                          className="w-full bg-[#FAF9F6] border border-[#22211E]/10 py-3 px-4 text-xs font-sans"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-sans uppercase tracking-widest text-[#22211E]/50 mb-1">Estimated Reading Interval</label>
                        <input
                          type="text"
                          value={journalForm.readTime}
                          onChange={(e) => setJournalForm({...journalForm, readTime: e.target.value})}
                          placeholder="e.g. 5 min read"
                          className="w-full bg-[#FAF9F6] border border-[#22211E]/10 py-3 px-4 text-xs font-sans"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-sans uppercase tracking-widest text-[#22211E]/50 mb-1">Scenic Banner URL</label>
                      <input
                        type="url"
                        value={journalForm.imageUrl}
                        onChange={(e) => setJournalForm({...journalForm, imageUrl: e.target.value})}
                        className="w-full bg-[#FAF9F6] border border-[#22211E]/10 py-3 px-4 text-xs font-sans font-mono"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-sans uppercase tracking-widest text-[#22211E]/50 mb-1">Excerpt Summary Preview (2-3 lines)</label>
                      <textarea
                        required
                        rows={3}
                        value={journalForm.excerpt}
                        onChange={(e) => setJournalForm({...journalForm, excerpt: e.target.value})}
                        className="w-full bg-[#FAF9F6] border border-[#22211E]/10 py-3 px-4 text-xs font-sans leading-relaxed"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <label className="block text-[10px] font-sans uppercase tracking-widest text-[#22211E]/50">Chronicle Body Content (Somatic Text/Markdown)</label>
                        <span className="text-[9px] font-sans text-amber-800 uppercase tracking-widest">TIP: Use "## Heading" to write subheaders</span>
                      </div>
                      <textarea
                        required
                        rows={12}
                        value={journalForm.content}
                        onChange={(e) => setJournalForm({...journalForm, content: e.target.value})}
                        placeholder="Write down the narrative..."
                        className="w-full bg-[#FAF9F6] border border-[#22211E]/10 py-3 px-4 text-sm font-sans leading-relaxed whitespace-pre"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-[#22211E] hover:bg-[#8E8372] text-[#FAF9F6] py-4 text-xs font-sans uppercase font-bold tracking-[0.2em]"
                    >
                      Publish of Journal Chronicle &rarr;
                    </button>
                  </form>
                )}
              </div>
            )}

            {/* TAB V: EXPERIENCES, WELLNESS, DINING & GATHERINGS */}
            {activeTab === 'amenities' && (
              <div className="space-y-8">
                
                {/* Switch sub-tabs */}
                <div className="border-b border-[#22211E]/15 pb-4 flex items-center gap-2 overflow-x-auto no-scrollbar">
                  {[
                    { id: 'dining', label: 'Gastronomy (Dining)' },
                    { id: 'wellness', label: 'Sanctuaries (Wellness)' },
                    { id: 'experience', label: 'Curated Experiences' },
                    { id: 'gathering', label: 'Assemblies (Events)' }
                  ].map((btn) => (
                    <button
                      key={btn.id}
                      type="button"
                      onClick={() => {
                        setAmenityType(btn.id as any);
                        setAmenityEditId(null);
                      }}
                      className={`px-3 py-1.5 text-[10px] font-sans uppercase tracking-widest border transition-all ${
                        amenityType === btn.id
                          ? 'bg-[#22211E] text-white'
                          : 'bg-[#EFECE6]/40 text-[#22211E]/80 border-transparent hover:border-[#22211E]/10'
                      }`}
                    >
                      {btn.label}
                    </button>
                  ))}
                </div>

                {/* Sub audit lists */}
                {amenityEditId === null ? (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h3 className="font-serif text-xl font-light text-[#22211E] uppercase tracking-wider">{amenityType} Ledger Inventory</h3>
                      <button
                        type="button"
                        onClick={() => initAmenityNew(amenityType)}
                        className="bg-[#22211E] hover:bg-[#8E8372] text-[#FAF9F6] font-sans text-[10px] uppercase tracking-widest px-3 py-2 flex items-center gap-1 transition-all"
                      >
                        <Plus className="w-3.5 h-3.5" /> Add {amenityType} record
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {amenityType === 'dining' && localDining.map((item) => (
                        <div key={item.id} className="border border-[#22211E]/10 p-5 bg-white space-y-4">
                          <img src={item.imageUrl} alt={item.name} className="aspect-[16/10] w-full object-cover border" />
                          <div>
                            <span className="font-mono text-[9px] uppercase tracking-widest text-[#8E8372] font-semibold">{item.id} • {item.hours}</span>
                            <h4 className="font-serif text-lg font-medium text-[#22211E] mt-1">{item.name}</h4>
                            <p className="font-serif text-xs italic text-[#22211E]/70">“{item.tagline}”</p>
                            <p className="font-sans text-[11px] text-[#22211E]/60 mt-2 line-clamp-2">{item.description}</p>
                            <div className="mt-3 pt-3 border-t">
                              <span className="text-[9px] text-[#8E8372] uppercase font-bold tracking-widest block">Menu Highlights</span>
                              <p className="text-[10px] text-[#22211E]/80">{item.menuHighlights?.join(', ')}</p>
                            </div>
                          </div>
                          <div className="pt-3 border-t flex justify-between text-xs font-sans tracking-widest uppercase">
                            <button onClick={() => selectAmenityForEdit('dining', item)} className="text-[#8E8372] hover:text-[#22211E] font-bold">Edit</button>
                            <button onClick={() => handleAmenityDelete('dining', item.id)} className="text-red-500 hover:text-red-700">Purge</button>
                          </div>
                        </div>
                      ))}

                      {amenityType === 'wellness' && localWellness.map((item) => (
                        <div key={item.id} className="border border-[#22211E]/10 p-5 bg-white space-y-4">
                          <img src={item.imageUrl} alt={item.name} className="aspect-[16/10] w-full object-cover border" />
                          <div>
                            <span className="font-mono text-[9px] uppercase tracking-widest text-[#8E8372] font-semibold">{item.id} • {item.hours}</span>
                            <h4 className="font-serif text-lg font-medium text-[#22211E] mt-1">{item.name}</h4>
                            <p className="font-serif text-xs italic text-[#22211E]/70 font-light">“{item.tagline}”</p>
                            <p className="font-sans text-[11px] text-[#22211E]/60 mt-2 line-clamp-2">{item.description}</p>
                            <div className="mt-3 pt-3 border-t">
                              <span className="text-[9px] text-[#8E8372] uppercase font-bold tracking-widest block">Focused Treatments</span>
                              <p className="text-[10px] text-[#22211E]/80">{item.treatments?.join(', ')}</p>
                            </div>
                          </div>
                          <div className="pt-3 border-t flex justify-between text-xs font-sans tracking-widest uppercase">
                            <button onClick={() => selectAmenityForEdit('wellness', item)} className="text-[#8E8372] hover:text-[#22211E] font-bold">Edit</button>
                            <button onClick={() => handleAmenityDelete('wellness', item.id)} className="text-red-500 hover:text-red-700">Purge</button>
                          </div>
                        </div>
                      ))}

                      {amenityType === 'experience' && localExperiences.map((item) => (
                        <div key={item.id} className="border border-[#22211E]/10 p-5 bg-white space-y-4">
                          <img src={item.imageUrl} alt={item.name} className="aspect-[16/10] w-full object-cover border" />
                          <div>
                            <div className="flex justify-between items-baseline gap-2">
                              <span className="font-mono text-[9px] uppercase tracking-widest text-[#8E8372] font-semibold">{item.id} • {item.duration}</span>
                              <span className="font-sans text-xs font-bold text-emerald-800">{item.price}</span>
                            </div>
                            <h4 className="font-serif text-lg font-medium text-[#22211E] mt-1">{item.name}</h4>
                            <p className="font-serif text-xs italic text-[#22211E]/70">“{item.tagline}”</p>
                            <p className="font-sans text-[11px] text-[#22211E]/60 mt-2 line-clamp-2">{item.description}</p>
                          </div>
                          <div className="pt-3 border-t flex justify-between text-xs font-sans tracking-widest uppercase">
                            <button onClick={() => selectAmenityForEdit('experience', item)} className="text-[#8E8372] hover:text-[#22211E] font-bold">Edit</button>
                            <button onClick={() => handleAmenityDelete('experience', item.id)} className="text-red-500 hover:text-red-700">Purge</button>
                          </div>
                        </div>
                      ))}

                      {amenityType === 'gathering' && localGatherings.map((item) => (
                        <div key={item.id} className="border border-[#22211E]/10 p-5 bg-white space-y-4">
                          <img src={item.imageUrl} alt={item.name} className="aspect-[16/10] w-full object-cover border" />
                          <div>
                            <span className="font-mono text-[9px] uppercase tracking-widest text-[#8E8372] font-semibold">{item.id} • Cap: {item.capacity}</span>
                            <h4 className="font-serif text-lg font-medium text-[#22211E] mt-1">{item.name}</h4>
                            <p className="font-serif text-xs italic text-[#22211E]/70 font-light">“{item.tagline}”</p>
                            <p className="font-sans text-[11px] text-[#22211E]/60 mt-2 line-clamp-2">{item.description}</p>
                            <div className="mt-3 pt-3 border-t">
                              <span className="text-[9px] text-[#8E8372] uppercase font-bold tracking-widest block">Structural Specs</span>
                              <p className="text-[10px] text-[#22211E]/80">{item.features?.join(', ')}</p>
                            </div>
                          </div>
                          <div className="pt-3 border-t flex justify-between text-xs font-sans tracking-widest uppercase">
                            <button onClick={() => selectAmenityForEdit('gathering', item)} className="text-[#8E8372] hover:text-[#22211E] font-bold">Edit</button>
                            <button onClick={() => handleAmenityDelete('gathering', item.id)} className="text-red-500 hover:text-red-700">Purge</button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  /* Form draft for dynamic sub-items */
                  <form onSubmit={handleAmenitySubmit} className="space-y-5">
                    <div className="flex items-center justify-between border-b pb-3">
                      <h4 className="font-serif text-lg font-bold text-[#22211E] uppercase">Audit {amenityType}: {amenityForm.name || 'New draft'}</h4>
                      <button type="button" onClick={() => setAmenityEditId(null)} className="text-xs font-sans uppercase">Cancel</button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-sans uppercase tracking-widest text-[#22211E]/50 mb-1">Entry ID (Unique Key)</label>
                        <input
                          required
                          disabled={amenityEditId !== 'NEW'}
                          type="text"
                          value={amenityForm.id}
                          onChange={(e) => setAmenityForm({...amenityForm, id: e.target.value.toLowerCase().replace(/\s+/g, '-')})}
                          placeholder="unique key identifier"
                          className="w-full bg-[#FAF9F6] border border-[#22211E]/15 p-2 text-xs font-sans"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-sans uppercase tracking-widest text-[#22211E]/50 mb-1">Title Name</label>
                        <input
                          required
                          type="text"
                          value={amenityForm.name}
                          onChange={(e) => setAmenityForm({...amenityForm, name: e.target.value})}
                          placeholder="e.g. Traditional Hearth Cooking"
                          className="w-full bg-[#FAF9F6] border border-[#22211E]/15 p-2 text-xs font-sans"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-sans uppercase tracking-widest text-[#22211E]/50 mb-1">Tagline banner</label>
                      <input
                        type="text"
                        value={amenityForm.tagline}
                        onChange={(e) => setAmenityForm({...amenityForm, tagline: e.target.value})}
                        placeholder="Poetic tagline"
                        className="w-full bg-[#FAF9F6] border border-[#22211E]/15 p-2 text-xs font-sans"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-sans uppercase tracking-widest text-[#22211E]/50 mb-1">Graphic Banner Photo Link</label>
                      <input
                        type="url"
                        value={amenityForm.imageUrl}
                        onChange={(e) => setAmenityForm({...amenityForm, imageUrl: e.target.value})}
                        className="w-full bg-[#FAF9F6] border border-[#22211E]/15 p-2 text-xs font-sans font-mono"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {(amenityType === 'dining' || amenityType === 'wellness') && (
                        <div>
                          <label className="block text-[10px] font-sans uppercase tracking-widest text-[#22211E]/50 mb-1">Operating Hours</label>
                          <input
                            type="text"
                            value={amenityForm.hours}
                            onChange={(e) => setAmenityForm({...amenityForm, hours: e.target.value})}
                            placeholder="Breakfast: 7:00 AM - 10:00 AM"
                            className="w-full bg-[#FAF9F6] border border-[#22211E]/15 p-2 text-xs font-sans"
                          />
                        </div>
                      )}

                      {amenityType === 'gathering' && (
                        <div>
                          <label className="block text-[10px] font-sans uppercase tracking-widest text-[#22211E]/50 mb-1">Capacity parameters</label>
                          <input
                            type="text"
                            value={amenityForm.capacity}
                            onChange={(e) => setAmenityForm({...amenityForm, capacity: e.target.value})}
                            placeholder="Up to 60 guests seated"
                            className="w-full bg-[#FAF9F6] border border-[#22211E]/15 p-2 text-xs font-sans"
                          />
                        </div>
                      )}

                      {amenityType === 'experience' && (
                        <>
                          <div>
                            <label className="block text-[10px] font-sans uppercase tracking-widest text-[#22211E]/50 mb-1">Activity Interval duration</label>
                            <input
                              type="text"
                              value={amenityForm.duration}
                              onChange={(e) => setAmenityForm({...amenityForm, duration: e.target.value})}
                              placeholder="Half Day (4 hours)"
                              className="w-full bg-[#FAF9F6] border border-[#22211E]/15 p-2 text-xs font-sans"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-sans uppercase tracking-widest text-[#22211E]/50 mb-1">Pricing terms</label>
                            <input
                              type="text"
                              value={amenityForm.price}
                              onChange={(e) => setAmenityForm({...amenityForm, price: e.target.value})}
                              placeholder="$120 per guest"
                              className="w-full bg-[#FAF9F6] border border-[#22211E]/15 p-2 text-xs font-sans"
                            />
                          </div>
                        </>
                      )}
                    </div>

                    <div>
                      <label className="block text-[10px] font-sans uppercase tracking-widest text-[#22211E]/50 mb-1">Detailed Explanation</label>
                      <textarea
                        rows={4}
                        value={amenityForm.description}
                        onChange={(e) => setAmenityForm({...amenityForm, description: e.target.value})}
                        className="w-full bg-[#FAF9F6] border border-[#22211E]/15 p-2 text-xs font-sans font-light"
                      />
                    </div>

                    {amenityType === 'dining' && (
                      <div>
                        <label className="block text-[10px] font-sans uppercase tracking-widest text-[#22211E]/50 mb-1">Menu Highlights (Comma-separated)</label>
                        <input
                          type="text"
                          value={amenityForm.menuHighlights}
                          onChange={(e) => setAmenityForm({...amenityForm, menuHighlights: e.target.value})}
                          placeholder="Wood-fired sea bass, Smoked heirloom potatoes"
                          className="w-full bg-[#FAF9F6] border border-[#22211E]/15 p-2 text-xs font-sans"
                        />
                      </div>
                    )}

                    {amenityType === 'wellness' && (
                      <div>
                        <label className="block text-[10px] font-sans uppercase tracking-widest text-[#22211E]/50 mb-1">Treatments list (Comma-separated)</label>
                        <input
                          type="text"
                          value={amenityForm.treatments}
                          onChange={(e) => setAmenityForm({...amenityForm, treatments: e.target.value})}
                          placeholder="Vinyasa sessions, Tibetan bowl healing"
                          className="w-full bg-[#FAF9F6] border border-[#22211E]/15 p-2 text-xs font-sans"
                        />
                      </div>
                    )}

                    {amenityType === 'gathering' && (
                      <div>
                        <label className="block text-[10px] font-sans uppercase tracking-widest text-[#22211E]/50 mb-1">Venue Specialties & Specs (Comma-separated)</label>
                        <input
                          type="text"
                          value={amenityForm.features}
                          onChange={(e) => setAmenityForm({...amenityForm, features: e.target.value})}
                          placeholder="Heated slate flooring, Surround audio deck"
                          className="w-full bg-[#FAF9F6] border border-[#22211E]/15 p-2 text-xs font-sans"
                        />
                      </div>
                    )}

                    <button
                      type="submit"
                      className="w-full bg-[#22211E] hover:bg-[#8E8372] text-[#FAF9F6] py-3 text-xs font-sans uppercase tracking-[0.2em]"
                    >
                      Save Space Configuration
                    </button>
                  </form>
                )}
              </div>
            )}

            {/* TAB VI: LEDGER SETTINGS */}
            {activeTab === 'settings' && (
              <div className="space-y-12">
                <div className="border-b border-[#22211E]/10 pb-5">
                  <h2 className="font-serif text-2xl text-[#22211E]">Curator System Configuration</h2>
                  <p className="font-sans text-[11px] text-[#22211E]/55 uppercase tracking-widest">Manage security, passkeys, and purge local tests buffers</p>
                </div>

                {/* Sub-block 1: Change Password */}
                <div className="bg-[#EFECE6]/30 border border-[#22211E]/5 p-6 md:p-8 space-y-6">
                  <h3 className="font-serif text-xl border-b pb-2">Modify Security Passcode</h3>
                  
                  <form onSubmit={handlePassChange} className="space-y-4 max-w-md">
                    <div>
                      <label className="block text-[10px] font-sans uppercase tracking-widest text-[#22211E]/50 mb-1">Current Passcode</label>
                      <input
                        required
                        type="password"
                        value={newPassForm.current}
                        onChange={(e) => setNewPassForm({...newPassForm, current: e.target.value})}
                        className="w-full bg-white border border-[#22211E]/15 p-2.5 text-xs font-sans focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-sans uppercase tracking-widest text-[#22211E]/50 mb-1">New Passcode</label>
                      <input
                        required
                        type="password"
                        value={newPassForm.newPass}
                        onChange={(e) => setNewPassForm({...newPassForm, newPass: e.target.value})}
                        className="w-full bg-white border border-[#22211E]/15 p-2.5 text-xs font-sans focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-sans uppercase tracking-widest text-[#22211E]/50 mb-1">Confirm New Passcode</label>
                      <input
                        required
                        type="password"
                        value={newPassForm.confirm}
                        onChange={(e) => setNewPassForm({...newPassForm, confirm: e.target.value})}
                        className="w-full bg-white border border-[#22211E]/15 p-2.5 text-xs font-sans focus:outline-none"
                      />
                    </div>

                    {passError && <p className="text-red-600 font-sans text-[10px] tracking-widest">{passError}</p>}
                    {passSuccess && <p className="text-emerald-700 font-sans text-[10px] tracking-widest font-bold">{passSuccess}</p>}

                    <button
                      type="submit"
                      className="bg-[#22211E] hover:bg-[#8E8372] text-[#FAF9F6] font-sans text-xs uppercase tracking-widest px-6 py-3 transition-colors cursor-pointer"
                    >
                      Apply New Passkey
                    </button>
                  </form>
                </div>

                {/* Sub-block 2: System Database Reset */}
                <div className="bg-red-50/55 border border-red-200 p-6 md:p-8 space-y-4">
                  <div className="flex items-center gap-2 text-red-800">
                    <AlertTriangle className="w-5 h-5" />
                    <h3 className="font-serif text-xl font-bold">System Hard Reset Presets</h3>
                  </div>
                  <p className="font-sans text-xs text-red-900/75 leading-relaxed">
                    This triggers a clean master-state wipe of your client-side workspace. Resort Suites inventory configurations, Gastronomy listings, somatic journals, guest letters, and historic bookings registries will be immediately purged back to standard local hotel presets. This action cannot be reversed.
                  </p>
                  <button
                    onClick={handleSystemRestore}
                    className="bg-red-800 hover:bg-red-900 text-white font-sans text-xs uppercase tracking-[0.15em] px-6 py-3 transition-all cursor-pointer"
                  >
                    Restore Master System Presets
                  </button>
                </div>

              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
}
