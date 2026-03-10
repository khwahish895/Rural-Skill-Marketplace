/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, Suspense } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import ThreeBackground from './components/ThreeBackground';
import Hero from './components/Hero';
import ArtisanProfiles from './components/ArtisanProfiles';
import Marketplace from './components/Marketplace';
import ServiceBooking from './components/ServiceBooking';
import Messaging from './components/Messaging';
import Dashboard from './components/Dashboard';

export type Page = 'home' | 'artisans' | 'marketplace' | 'services' | 'messaging' | 'dashboard';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Hero onNavigate={setCurrentPage} />;
      case 'artisans':
        return <ArtisanProfiles />;
      case 'marketplace':
        return <Marketplace />;
      case 'services':
        return <ServiceBooking />;
      case 'messaging':
        return <Messaging />;
      case 'dashboard':
        return <Dashboard />;
      default:
        return <Hero onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-midnight">
      {/* 3D Background Layer */}
      <div className="fixed inset-0 z-0">
        <Suspense fallback={null}>
          <ThreeBackground />
        </Suspense>
      </div>

      {/* UI Layer */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />
        
        <main className="flex-grow container mx-auto px-6 pt-24 pb-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="w-full h-full"
            >
              {renderPage()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Loading Screen */}
      <AnimatePresence>
        {!isLoaded && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-midnight"
          >
            <div className="flex flex-col items-center">
              <motion.div
                animate={{ 
                  rotate: 360,
                  scale: [1, 1.2, 1],
                }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="w-16 h-16 border-t-2 border-copper rounded-full"
              />
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-4 text-copper font-display uppercase tracking-widest text-sm"
              >
                Initializing Rural Network...
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
