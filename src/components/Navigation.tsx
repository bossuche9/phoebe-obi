import { useState } from 'react';

const Navigation = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav 
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        backgroundColor: 'rgba(10, 10, 10, 0.6)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
        height: '80px',
      }}
    >
      <div className="h-full max-w-7xl mx-auto px-8 lg:px-12">
        <div className="flex items-center justify-between h-full">
          {/* Logo - Pure White, Serif */}
          <button 
            onClick={() => scrollToSection('hero')}
            className="font-serif text-xl font-semibold tracking-tight hover:opacity-80 transition-opacity"
            style={{ color: '#FFFFFF' }}
          >
            Susan H. Read
          </button>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-10">
            <button 
              onClick={() => scrollToSection('methodology')}
              className="font-sans text-sm hover:opacity-70 transition-opacity tracking-wide"
              style={{ color: '#FFFFFF' }}
            >
              Methodology
            </button>
            <button 
              onClick={() => scrollToSection('portfolio')}
              className="font-sans text-sm hover:opacity-70 transition-opacity tracking-wide"
              style={{ color: '#FFFFFF' }}
            >
              Portfolio
            </button>
            <button 
              onClick={() => scrollToSection('about')}
              className="font-sans text-sm hover:opacity-70 transition-opacity tracking-wide"
              style={{ color: '#FFFFFF' }}
            >
              About
            </button>
            {/* CTA Button - Solid White pill with Black text */}
            <button 
              onClick={() => scrollToSection('contact')}
              className="font-sans text-sm px-7 py-2.5 rounded-pill transition-all font-medium hover:-translate-y-0.5"
              style={{ 
                backgroundColor: '#FFFFFF', 
                color: '#000000' 
              }}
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
            <div className={`w-6 h-0.5 bg-white mb-1.5 transition-all ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></div>
            <div className={`w-6 h-0.5 bg-white mb-1.5 transition-all ${isMobileMenuOpen ? 'opacity-0' : ''}`}></div>
            <div className={`w-4 h-0.5 bg-white transition-all ${isMobileMenuOpen ? '-rotate-45 -translate-y-2 w-6' : ''}`}></div>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div 
          className="md:hidden py-6 px-8"
          style={{ 
            backgroundColor: 'rgba(10, 10, 10, 0.9)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            borderTop: '1px solid rgba(255, 255, 255, 0.1)'
          }}
        >
          <div className="flex flex-col gap-4">
            <button 
              onClick={() => scrollToSection('methodology')}
              className="font-sans text-sm hover:opacity-70 transition-opacity tracking-wide py-2 text-left"
              style={{ color: '#FFFFFF' }}
            >
              Methodology
            </button>
            <button 
              onClick={() => scrollToSection('portfolio')}
              className="font-sans text-sm hover:opacity-70 transition-opacity tracking-wide py-2 text-left"
              style={{ color: '#FFFFFF' }}
            >
              Portfolio
            </button>
            <button 
              onClick={() => scrollToSection('about')}
              className="font-sans text-sm hover:opacity-70 transition-opacity tracking-wide py-2 text-left"
              style={{ color: '#FFFFFF' }}
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="font-sans text-sm px-6 py-2.5 rounded-pill transition-all mt-2 font-medium"
              style={{ 
                backgroundColor: '#FFFFFF', 
                color: '#000000' 
              }}
            >
              Consult
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;