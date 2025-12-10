import { useState, useEffect } from 'react';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-alabaster/95 backdrop-blur-sm border-b border-bronze/20' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <button 
            onClick={() => scrollToSection('hero')}
            className="font-serif text-xl tracking-tight text-charcoal hover:text-charcoal/70 transition-colors"
          >
            Susan H. Read
          </button>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-10">
            <button 
              onClick={() => scrollToSection('methodology')}
              className="font-sans text-sm text-charcoal/70 hover:text-charcoal transition-colors tracking-wide"
            >
              Methodology
            </button>
            <button 
              onClick={() => scrollToSection('portfolio')}
              className="font-sans text-sm text-charcoal/70 hover:text-charcoal transition-colors tracking-wide"
            >
              Portfolio
            </button>
            <button 
              onClick={() => scrollToSection('about')}
              className="font-sans text-sm text-charcoal/70 hover:text-charcoal transition-colors tracking-wide"
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="font-sans text-sm px-6 py-2.5 rounded-pill bg-charcoal text-cream hover:bg-charcoal/90 transition-colors tracking-wide"
            >
              Consult
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2"
            aria-label="Menu"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <div className={`w-6 h-0.5 bg-charcoal mb-1.5 transition-all ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></div>
            <div className={`w-6 h-0.5 bg-charcoal mb-1.5 transition-all ${isMobileMenuOpen ? 'opacity-0' : ''}`}></div>
            <div className={`w-4 h-0.5 bg-charcoal transition-all ${isMobileMenuOpen ? '-rotate-45 -translate-y-2 w-6' : ''}`}></div>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-alabaster border-t border-bronze/20 py-6">
            <div className="flex flex-col gap-4">
              <button 
                onClick={() => scrollToSection('methodology')}
                className="font-sans text-sm text-charcoal/70 hover:text-charcoal transition-colors tracking-wide py-2"
              >
                Methodology
              </button>
              <button 
                onClick={() => scrollToSection('portfolio')}
                className="font-sans text-sm text-charcoal/70 hover:text-charcoal transition-colors tracking-wide py-2"
              >
                Portfolio
              </button>
              <button 
                onClick={() => scrollToSection('about')}
                className="font-sans text-sm text-charcoal/70 hover:text-charcoal transition-colors tracking-wide py-2"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="font-sans text-sm px-6 py-2.5 rounded-pill bg-charcoal text-cream hover:bg-charcoal/90 transition-colors tracking-wide mt-2"
              >
                Consult
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;