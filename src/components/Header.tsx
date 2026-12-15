import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import logoUrl from "../assets/images/pacific_coast_av_logo_1783380189139.jpg";

interface HeaderProps {
  onContactClick: () => void;
}

export default function Header({ onContactClick }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ 
        y: 0,
        backgroundColor: scrolled ? "rgba(9, 9, 11, 0.95)" : "rgba(9, 9, 11, 0)", // glassmorphism effect
        backdropFilter: scrolled ? "blur(16px)" : "blur(0px)",
        WebkitBackdropFilter: scrolled ? "blur(16px)" : "blur(0px)",
        borderColor: scrolled ? "rgba(39, 39, 42, 1)" : "rgba(39, 39, 42, 0)", // zinc-800 border
        boxShadow: scrolled ? "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)" : "none"
      }}
      transition={{ duration: 0.4, ease: "easeInOut" }}
      className={`fixed top-0 left-0 right-0 z-50 border-b transition-colors`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-row justify-between items-center py-4 w-full">
        
        {/* Logo (left) */}
        <motion.a 
          href="#" 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.3 }}
          className="flex items-center gap-4 sm:gap-6 outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 rounded group z-10 shrink-0"
        >
          {/* Turntable Platter Container */}
          <div className="relative w-[120px] h-[120px] sm:w-[160px] sm:h-[160px] md:w-[200px] md:h-[200px] rounded-full bg-zinc-800 border-[3px] border-zinc-700 shadow-xl flex items-center justify-center shrink-0">
            {/* Platter edge details */}
            <div className="absolute inset-2 rounded-full border border-zinc-600/50" />
            <div className="absolute inset-4 rounded-full border border-zinc-900/30 bg-zinc-900/80 shadow-[inset_0_0_15px_rgba(0,0,0,0.8)] flex items-center justify-center">
              {/* Spinning Record (Logo) */}
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                className="w-[84px] h-[84px] sm:w-[112px] sm:h-[112px] md:w-[140px] md:h-[140px] rounded-full overflow-hidden shadow-[0_0_10px_rgba(0,0,0,0.5)] border-2 border-zinc-950 relative"
              >
                {/* Record grooves overlay */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_20%,_rgba(0,0,0,0.6)_100%)] z-10 pointer-events-none rounded-full border border-zinc-800" />
                <div className="absolute inset-0 rounded-full border-[1px] border-zinc-700/30 m-[5%]" />
                <div className="absolute inset-0 rounded-full border-[1px] border-zinc-700/30 m-[10%]" />
                <div className="absolute inset-0 rounded-full border-[1px] border-zinc-700/30 m-[15%]" />
                
                {/* Spindle hole */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-zinc-300 shadow-[inset_0_1px_3px_rgba(0,0,0,0.5)] z-20" />
                
                <img 
                  src={logoUrl} 
                  alt="Pacific Coast Audio Video Architects Logo" 
                  className="w-full h-full object-cover rounded-full mix-blend-screen" 
                />
              </motion.div>
            </div>
            
            {/* Tonearm */}
            <div className="absolute top-[10%] right-[-10%] sm:right-[-5%] w-1 sm:w-1.5 h-1/2 bg-gradient-to-r from-zinc-300 via-zinc-400 to-zinc-500 rounded-full origin-top transform rotate-12 shadow-[2px_2px_5px_rgba(0,0,0,0.5)] z-30">
              {/* Tonearm Pivot */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 sm:w-6 sm:h-6 rounded-full bg-zinc-200 border-2 border-zinc-400 shadow-md" />
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-zinc-600 shadow-inner" />
              
              {/* Headshell */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-[80%] w-3 h-5 sm:w-4 sm:h-7 bg-zinc-800 rounded-sm transform -rotate-12 border border-zinc-600 shadow-lg flex justify-end pr-0.5 pt-1">
                <div className="w-0.5 h-1 bg-amber-500 rounded-full" />
              </div>
            </div>
          </div>
          
          <div className="flex flex-col min-w-0">
            <span className="font-serif text-lg sm:text-xl md:text-2xl font-medium text-white tracking-tight leading-tight truncate">Pacific Coast</span>
            <span className="font-serif text-sm sm:text-base md:text-lg font-medium text-amber-500 tracking-tight leading-tight truncate">AV Architects</span>
          </div>
        </motion.a>

        {/* Mobile Menu Toggle (right on small screens) */}
        <button 
          className="lg:hidden text-zinc-300 hover:text-white p-2 z-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 rounded"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle mobile menu"
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
        
        {/* Desktop Navigation (right on large screens) */}
        <nav className="hidden lg:flex items-center justify-end gap-6 xl:gap-8 text-sm font-medium text-zinc-300 z-10 shrink-0">
          <a href="#concept" onClick={(e) => scrollToSection(e, 'concept')} className="hover:text-white transition-colors outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 rounded p-1">Concept</a>
          <a href="#about" onClick={(e) => scrollToSection(e, 'about')} className="hover:text-white transition-colors outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 rounded p-1">About</a>
          <a href="#services" onClick={(e) => scrollToSection(e, 'services')} className="hover:text-white transition-colors outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 rounded p-1">Services</a>
          <a href="#shop" onClick={(e) => scrollToSection(e, 'shop')} className="hover:text-white transition-colors outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 rounded p-1">Shop</a>
          <a href="#event-hire" onClick={(e) => scrollToSection(e, 'event-hire')} className="hover:text-white transition-colors outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 rounded p-1">Event Hire</a>
          <a href="#wedding-guide" onClick={(e) => scrollToSection(e, 'wedding-guide')} className="hover:text-white transition-colors outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 rounded p-1">Wedding Guide</a>
          
          <button 
            onClick={onContactClick}
            className="bg-zinc-100 text-zinc-950 px-5 xl:px-6 py-2.5 rounded-full hover:bg-white hover:scale-105 transition-all outline-none focus-visible:ring-4 focus-visible:ring-zinc-500 font-semibold shadow-md ml-2"
          >
            Get in Touch
          </button>
        </nav>
      </div>

      {/* Mobile Navigation Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden flex flex-col items-center gap-4 text-base font-medium text-zinc-300 w-full overflow-hidden absolute top-full left-0 right-0 bg-zinc-950/95 backdrop-blur-xl border-b border-zinc-800 pb-6 pt-4 shadow-xl z-40"
          >
            <a href="#concept" onClick={(e) => { scrollToSection(e, 'concept'); setMobileMenuOpen(false); }} className="hover:text-white transition-colors outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 rounded p-2 w-full text-center">Concept</a>
            <a href="#about" onClick={(e) => { scrollToSection(e, 'about'); setMobileMenuOpen(false); }} className="hover:text-white transition-colors outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 rounded p-2 w-full text-center">About</a>
            <a href="#services" onClick={(e) => { scrollToSection(e, 'services'); setMobileMenuOpen(false); }} className="hover:text-white transition-colors outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 rounded p-2 w-full text-center">Services</a>
            <a href="#shop" onClick={(e) => { scrollToSection(e, 'shop'); setMobileMenuOpen(false); }} className="hover:text-white transition-colors outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 rounded p-2 w-full text-center">Shop</a>
            <a href="#event-hire" onClick={(e) => { scrollToSection(e, 'event-hire'); setMobileMenuOpen(false); }} className="hover:text-white transition-colors outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 rounded p-2 w-full text-center">Event Hire</a>
            <a href="#wedding-guide" onClick={(e) => { scrollToSection(e, 'wedding-guide'); setMobileMenuOpen(false); }} className="hover:text-white transition-colors outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 rounded p-2 w-full text-center">Wedding Guide</a>
            
            <button 
              onClick={() => { onContactClick(); setMobileMenuOpen(false); }}
              className="bg-zinc-100 text-zinc-950 px-8 py-3 rounded-full hover:bg-white hover:scale-105 transition-all outline-none focus-visible:ring-4 focus-visible:ring-zinc-500 font-semibold shadow-md mt-2 w-full max-w-[200px]"
            >
              Get in Touch
            </button>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

