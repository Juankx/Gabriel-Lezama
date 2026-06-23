import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ContentProvider } from './context/ContentContext';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import SobreMi from './components/SobreMi';
import Portafolio from './components/Portafolio';
import Servicios from './components/Servicios';
import Testimonios from './components/Testimonios';
import Contacto from './components/Contacto';
import Footer from './components/Footer';
import AdminPanel from './pages/AdminPanel';

function useHashRoute() {
  const [hash, setHash] = useState(window.location.hash);

  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash);
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  return hash;
}

function PortfolioSite({ darkMode, toggleDarkMode }) {
  return (
    <>
      <Header darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      <main>
        <HeroSection />
        <SobreMi />
        <Portafolio />
        <Servicios />
        <Testimonios />
        <Contacto />
      </main>
      <Footer />
    </>
  );
}

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const hash = useHashRoute();
  const isAdmin = hash === '#/admin' || hash.startsWith('#/admin');

  useEffect(() => {
    // Check for saved dark mode preference
    const savedDarkMode = localStorage.getItem('darkMode');
    if (savedDarkMode !== null) {
      setDarkMode(JSON.parse(savedDarkMode));
    } else {
      // Check system preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setDarkMode(prefersDark);
    }

    // Skip loading delay on admin panel
    const delay = hash === '#/admin' || hash.startsWith('#/admin') ? 0 : 2000;
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, delay);

    return () => clearTimeout(timer);
  }, [hash]);

  useEffect(() => {
    // Save dark mode preference
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    
    // Apply dark mode to document
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  // Loading Screen (skip on admin)
  if (isLoading && !isAdmin) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-50 to-accent-50 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="w-20 h-20 border-4 border-primary-600 border-t-transparent rounded-full mx-auto mb-6"
          />
          <h1 className="text-3xl font-bold font-display text-gradient mb-2">
            GABRIEL
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Cargando portafolio...
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <ContentProvider>
      <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
        {isAdmin ? (
          <AdminPanel />
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={darkMode ? 'dark' : 'light'}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <PortfolioSite darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </ContentProvider>
  );
}

export default App;
