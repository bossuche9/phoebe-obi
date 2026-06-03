import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X, Phone } from 'lucide-react';
import logo from '@/assets/phoebe-logo.png.asset.json';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');


  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 40);
      
      // Update active section based on scroll position
      const sections = ['solutions', 'why-us', 'who-for', 'transformation', 'cta'];
      let currentSection = '';
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            currentSection = section;
          }
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCTAClick = () => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector('#cta');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled 
            ? 'shadow-soft' 
            : 'bg-transparent'
        }`}
        style={{
          backgroundColor: isScrolled ? 'hsl(var(--ink))' : 'transparent'
        }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between py-4 md:py-5">
          {/* Brand */}
            <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center">
              <img src={logo.url} alt="Phoebe AI Solutions" className="h-12 md:h-14 w-auto bg-white rounded-md p-1" />
            </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {[
              { label: "AI Solutions", href: "#solutions" },
              { label: "Why Phoebe AI", href: "#why-us" },
              { label: "Who It's For", href: "#who-for" },
              { label: "Results", href: "#transformation" }
            ].map((item) => (
              <button
                key={item.href}
                onClick={() => handleNavClick(item.href)}
                className={`transition-colors duration-200 font-medium ${
                  activeSection === item.href.substring(1) ? 'text-white' : 'text-white/85 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
            
            <Button 
              onClick={handleCTAClick}
              size="default"
              className="bg-primary text-white hover:bg-primary-dark shadow-button rounded-[22px]"
            >
            <Phone className="mr-2 h-4 w-4" />
            Book Free Pipeline Audit
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-white p-2"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden backdrop-blur-md border-t border-white/10"
               style={{ backgroundColor: 'hsl(var(--ink) / 0.95)' }}>
            <div className="py-4 space-y-2">
               {[
                { label: "AI Solutions", href: "#solutions" },
                { label: "Why Phoebe AI", href: "#why-us" },
                { label: "Who It's For", href: "#who-for" },
                { label: "Results", href: "#transformation" }
               ].map((item) => (
                <button
                  key={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className={`block w-full text-left px-4 py-3 transition-all duration-200 ${
                    activeSection === item.href.substring(1) 
                      ? 'text-white bg-white/5' 
                      : 'text-white/85 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              
              <div className="px-4 py-2">
                <Button 
                  onClick={handleCTAClick}
                  size="default"
                  className="w-full bg-primary text-white hover:bg-primary-dark shadow-button rounded-[22px]"
                >
              <Phone className="mr-2 h-4 w-4" />
              Book Free Pipeline Audit
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;