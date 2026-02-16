
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomeSection from './sections/HomeSection';
import AboutSection from './sections/AboutSection';
import ServiceSection from './sections/ServiceSection';
import PortfolioSection from './sections/PortfolioSection';
import ProcessSection from './sections/ProcessSection';
import ContactSection from './sections/ContactSection';
import Chatbox from './components/Chatbox';

const App: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(true);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  return (
    <div className={`${isDarkMode ? 'dark' : ''} min-h-screen transition-colors duration-700`}>
      <div className="flex flex-col min-h-screen selection:bg-[#C5A022] selection:text-white bg-white dark:bg-black text-gray-900 dark:text-white">
        <Navbar isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
        <main className="flex-grow">
          <section id="home">
            <HomeSection />
          </section>
          <section id="about">
            <AboutSection />
          </section>
          <section id="services">
            <ServiceSection />
          </section>
          <section id="portfolio">
            <PortfolioSection />
          </section>
          <section id="process">
            <ProcessSection />
          </section>
          <section id="contact">
            <ContactSection />
          </section>
        </main>
        <Footer />
        <Chatbox />
      </div>
    </div>
  );
};

export default App;
