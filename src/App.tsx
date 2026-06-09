/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import SuitesView from './components/SuitesView';
import SuiteDetailView from './components/SuiteDetailView';
import DiningView from './components/DiningView';
import WellnessView from './components/WellnessView';
import ExperiencesView from './components/ExperiencesView';
import GatheringsView from './components/GatheringsView';
import JournalView from './components/JournalView';
import JournalDetailView from './components/JournalDetailView';
import ContactView from './components/ContactView';
import BookView from './components/BookView';
import AdminView from './components/AdminView';

export default function App() {
  const [route, setRoute] = useState('home');
  const [activeItemId, setActiveItemId] = useState<string | undefined>(undefined);

  // Sync hash routing on initiation & change
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (!hash) {
        setRoute('home');
        setActiveItemId(undefined);
        return;
      }

      const parts = hash.split('/');
      const mainRoute = parts[0];
      const param = parts[1];

      setRoute(mainRoute);
      if (param) {
        setActiveItemId(param);
      } else {
        setActiveItemId(undefined);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    // Initial call
    handleHashChange();

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Custom navigation trigger
  const navigate = (newRoute: string, itemId?: string) => {
    if (itemId) {
      window.location.hash = `${newRoute}/${itemId}`;
    } else {
      window.location.hash = newRoute === 'home' ? '' : newRoute;
    }
    // Force backup scroll top smoothly
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderView = () => {
    switch (route) {
      case 'home':
        return <HomeView onNavigate={navigate} />;
      case 'suites':
        return <SuitesView onNavigate={navigate} />;
      case 'suite-detail':
        return <SuiteDetailView suiteId={activeItemId || ''} onNavigate={navigate} />;
      case 'dining':
        return <DiningView onNavigate={navigate} />;
      case 'wellness':
        return <WellnessView onNavigate={navigate} />;
      case 'experiences':
        return <ExperiencesView onNavigate={navigate} />;
      case 'gatherings':
        return <GatheringsView onNavigate={navigate} />;
      case 'journal':
        return <JournalView onNavigate={navigate} />;
      case 'journal-detail':
        return <JournalDetailView postId={activeItemId || ''} onNavigate={navigate} />;
      case 'contact':
        return <ContactView />;
      case 'book':
        return <BookView initialSuiteId={activeItemId} onNavigate={navigate} />;
      case 'admin':
        return <AdminView onNavigate={navigate} />;
      default:
        return <HomeView onNavigate={navigate} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen text-[#22211E] bg-[#FAF9F6] selection:bg-[#8E8372] selection:text-[#FAF9F6]">
      {/* Floating Header Navbar */}
      <Navbar currentRoute={route} onNavigate={navigate} />

      {/* Main Content Area */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={route + (activeItemId || '')}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
          >
            {renderView()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Standard Editorial Footer */}
      <Footer onNavigate={navigate} />
    </div>
  );
}

