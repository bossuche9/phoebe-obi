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

  // Force inline styles
  const navStyle: React.CSSProperties = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 50,
    backgroundColor: '#1A1A1A',
    height: '80px',
    borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
  };

  const linkStyle: React.CSSProperties = {
    color: '#FFFFFF',
    fontSize: '14px',
    letterSpacing: '0.025em',
  };

  const logoStyle: React.CSSProperties = {
    color: '#FFFFFF',
    fontSize: '20px',
    fontWeight: 600,
    fontFamily: "'Playfair Display', Georgia, serif",
  };

  const ctaButtonStyle: React.CSSProperties = {
    backgroundColor: '#FFFFFF',
    color: '#000000',
    padding: '10px 28px',
    borderRadius: '999px',
    fontSize: '14px',
    fontWeight: 500,
  };

  return (
    <nav style={navStyle}>
      <div style={{ height: '100%', maxWidth: '1280px', margin: '0 auto', padding: '0 32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '100%' }}>
          {/* Logo */}
          <button onClick={() => scrollToSection('hero')} style={logoStyle}>
            Susan H. Read
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex" style={{ display: 'flex', alignItems: 'center', gap: '40px' }}>
            <button onClick={() => scrollToSection('methodology')} style={linkStyle}>
              Methodology
            </button>
            <button onClick={() => scrollToSection('portfolio')} style={linkStyle}>
              Portfolio
            </button>
            <button onClick={() => scrollToSection('about')} style={linkStyle}>
              About
            </button>
            <button onClick={() => scrollToSection('contact')} style={ctaButtonStyle}>
              Consult
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            style={{ padding: '8px' }}
          >
            <div style={{ width: '24px', height: '2px', backgroundColor: '#FFFFFF', marginBottom: '6px' }}></div>
            <div style={{ width: '24px', height: '2px', backgroundColor: '#FFFFFF', marginBottom: '6px' }}></div>
            <div style={{ width: '16px', height: '2px', backgroundColor: '#FFFFFF' }}></div>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div style={{ 
          backgroundColor: '#1A1A1A', 
          padding: '24px 32px',
          borderTop: '1px solid rgba(255,255,255,0.1)'
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <button onClick={() => scrollToSection('methodology')} style={{ ...linkStyle, textAlign: 'left', padding: '8px 0' }}>
              Methodology
            </button>
            <button onClick={() => scrollToSection('portfolio')} style={{ ...linkStyle, textAlign: 'left', padding: '8px 0' }}>
              Portfolio
            </button>
            <button onClick={() => scrollToSection('about')} style={{ ...linkStyle, textAlign: 'left', padding: '8px 0' }}>
              About
            </button>
            <button onClick={() => scrollToSection('contact')} style={{ ...ctaButtonStyle, marginTop: '8px' }}>
              Consult
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;