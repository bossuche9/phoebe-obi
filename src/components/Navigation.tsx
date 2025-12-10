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

  // Floating Glass Dock Container Styles
  const navContainerStyle: React.CSSProperties = {
    position: 'fixed',
    top: '24px',
    left: '50%',
    transform: 'translateX(-50%)',
    width: '90%',
    maxWidth: '1100px',
    zIndex: 9999,
    background: 'rgba(15, 15, 15, 0.85)',
    backdropFilter: 'blur(24px)',
    WebkitBackdropFilter: 'blur(24px)',
    border: '1px solid rgba(255, 255, 255, 0.12)',
    borderRadius: '100px',
    boxShadow: '0px 8px 32px rgba(0, 0, 0, 0.4)',
    padding: '12px 32px',
  };

  // Content Layout
  const navContentStyle: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
  };

  // Logo Style
  const logoStyle: React.CSSProperties = {
    fontFamily: "'Playfair Display', Georgia, serif",
    fontSize: '1.1rem',
    fontWeight: 600,
    color: '#FFFFFF',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: 0,
  };

  // Center Links Container
  const linksContainerStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: '32px',
  };

  // Link Style
  const linkStyle: React.CSSProperties = {
    fontFamily: "'Inter', sans-serif",
    fontSize: '0.9rem',
    color: '#FFFFFF',
    opacity: 0.7,
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: 0,
    transition: 'opacity 0.2s ease',
  };

  // CTA Button Style
  const ctaStyle: React.CSSProperties = {
    fontFamily: "'Inter', sans-serif",
    fontSize: '0.85rem',
    fontWeight: 600,
    color: '#000000',
    backgroundColor: '#FFFFFF',
    border: 'none',
    borderRadius: '100px',
    padding: '10px 24px',
    cursor: 'pointer',
    transition: 'transform 0.2s ease',
  };

  // Mobile Menu Container
  const mobileMenuStyle: React.CSSProperties = {
    position: 'fixed',
    top: '90px',
    left: '50%',
    transform: 'translateX(-50%)',
    width: '90%',
    maxWidth: '1100px',
    zIndex: 9998,
    background: 'rgba(15, 15, 15, 0.95)',
    backdropFilter: 'blur(24px)',
    WebkitBackdropFilter: 'blur(24px)',
    border: '1px solid rgba(255, 255, 255, 0.12)',
    borderRadius: '24px',
    boxShadow: '0px 8px 32px rgba(0, 0, 0, 0.4)',
    padding: '24px 32px',
  };

  return (
    <>
      {/* Floating Glass Dock Navigation */}
      <nav style={navContainerStyle}>
        <div style={navContentStyle}>
          {/* Logo - Left */}
          <button 
            onClick={() => scrollToSection('hero')} 
            style={logoStyle}
          >
            Susan H. Read
          </button>

          {/* Desktop Links - Center */}
          <div className="hidden md:flex" style={linksContainerStyle}>
            <button 
              onClick={() => scrollToSection('methodology')} 
              style={linkStyle}
              onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
              onMouseLeave={(e) => e.currentTarget.style.opacity = '0.7'}
            >
              Methodology
            </button>
            <button 
              onClick={() => scrollToSection('portfolio')} 
              style={linkStyle}
              onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
              onMouseLeave={(e) => e.currentTarget.style.opacity = '0.7'}
            >
              Portfolio
            </button>
            <button 
              onClick={() => scrollToSection('about')} 
              style={linkStyle}
              onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
              onMouseLeave={(e) => e.currentTarget.style.opacity = '0.7'}
            >
              About
            </button>
          </div>

          {/* CTA Button - Right (Desktop) */}
          <button 
            onClick={() => scrollToSection('contact')} 
            style={ctaStyle}
            className="hidden md:block"
            onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
          >
            Consult
          </button>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            style={{ 
              background: 'none', 
              border: 'none', 
              cursor: 'pointer',
              padding: '8px',
              display: 'flex',
              flexDirection: 'column',
              gap: '5px'
            }}
          >
            <div style={{ 
              width: '22px', 
              height: '2px', 
              backgroundColor: '#FFFFFF',
              borderRadius: '2px',
              transition: 'all 0.3s ease',
              transform: isMobileMenuOpen ? 'rotate(45deg) translateY(7px)' : 'none'
            }}></div>
            <div style={{ 
              width: '22px', 
              height: '2px', 
              backgroundColor: '#FFFFFF',
              borderRadius: '2px',
              transition: 'all 0.3s ease',
              opacity: isMobileMenuOpen ? 0 : 1
            }}></div>
            <div style={{ 
              width: isMobileMenuOpen ? '22px' : '16px', 
              height: '2px', 
              backgroundColor: '#FFFFFF',
              borderRadius: '2px',
              transition: 'all 0.3s ease',
              transform: isMobileMenuOpen ? 'rotate(-45deg) translateY(-7px)' : 'none'
            }}></div>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div style={mobileMenuStyle} className="md:hidden">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <button 
              onClick={() => scrollToSection('methodology')} 
              style={{ ...linkStyle, textAlign: 'left', padding: '8px 0', opacity: 0.8 }}
            >
              Methodology
            </button>
            <button 
              onClick={() => scrollToSection('portfolio')} 
              style={{ ...linkStyle, textAlign: 'left', padding: '8px 0', opacity: 0.8 }}
            >
              Portfolio
            </button>
            <button 
              onClick={() => scrollToSection('about')} 
              style={{ ...linkStyle, textAlign: 'left', padding: '8px 0', opacity: 0.8 }}
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection('contact')} 
              style={{ ...ctaStyle, marginTop: '8px', width: '100%', textAlign: 'center' }}
            >
              Consult
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Navigation;