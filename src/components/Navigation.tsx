import { useState, useEffect } from 'react';

const Navigation = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const scrollToSection = (sectionId: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Floating Glass Dock - Polished
  const navContainerStyle: React.CSSProperties = {
    position: 'fixed',
    top: '24px',
    left: '50%',
    transform: 'translateX(-50%)',
    width: '90%',
    maxWidth: '1100px',
    zIndex: 9999,
    background: 'rgba(15, 15, 15, 0.70)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    borderRadius: '100px',
    boxShadow: '0px 8px 32px rgba(0, 0, 0, 0.4)',
    padding: '14px 32px',
  };

  const navContentStyle: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    height: '100%',
  };

  const logoStyle: React.CSSProperties = {
    fontFamily: "'Playfair Display', Georgia, serif",
    fontSize: '1.1rem',
    fontWeight: 600,
    color: '#FFFFFF',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: 0,
    lineHeight: 1,
  };

  const linksContainerStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: '32px',
  };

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
    lineHeight: 1,
  };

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
    lineHeight: 1,
  };

  // Full-screen Mobile Menu Overlay
  const mobileOverlayStyle: React.CSSProperties = {
    position: 'fixed',
    inset: 0,
    zIndex: 9998,
    background: 'rgba(10, 10, 10, 0.98)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '40px',
    opacity: isMobileMenuOpen ? 1 : 0,
    transform: isMobileMenuOpen ? 'translateY(0)' : 'translateY(-20px)',
    transition: 'opacity 0.3s ease, transform 0.3s ease',
    pointerEvents: isMobileMenuOpen ? 'auto' : 'none',
  };

  const mobileLinkStyle: React.CSSProperties = {
    fontFamily: "'Playfair Display', Georgia, serif",
    fontSize: '32px',
    fontWeight: 500,
    color: '#FFFFFF',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    textAlign: 'center',
    opacity: 0.9,
    transition: 'opacity 0.2s ease',
  };

  const closeButtonStyle: React.CSSProperties = {
    position: 'absolute',
    top: '32px',
    right: '32px',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: '8px',
  };

  return (
    <>
      {/* Floating Glass Dock Navigation */}
      <nav style={navContainerStyle}>
        <div style={navContentStyle}>
          {/* Logo - Left */}
          <button onClick={() => scrollToSection('hero')} style={logoStyle}>
            Innovative AI Solutions
          </button>

          {/* Desktop Links - Center (Hidden on Mobile) */}
          <div style={{ ...linksContainerStyle, display: 'none' }} className="md:!flex">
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

          {/* CTA Button - Right (Desktop Only) */}
          <button 
            onClick={() => scrollToSection('contact')} 
            style={{ ...ctaStyle, display: 'none' }}
            className="md:!block"
            onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
          >
            Consult
          </button>

          {/* Hamburger Menu Button (Mobile Only) */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            style={{ 
              background: 'none', 
              border: 'none', 
              cursor: 'pointer',
              padding: '8px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '5px',
            }}
            className="md:!hidden"
            aria-label="Toggle menu"
          >
            <div style={{ 
              width: '22px', 
              height: '2px', 
              backgroundColor: '#FFFFFF',
              borderRadius: '2px',
              transition: 'all 0.3s ease',
              transform: isMobileMenuOpen ? 'rotate(45deg) translateY(5px)' : 'none'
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
              transform: isMobileMenuOpen ? 'rotate(-45deg) translateY(-5px)' : 'none'
            }}></div>
          </button>
        </div>
      </nav>

      {/* Full-Screen Mobile Menu Overlay */}
      <div style={mobileOverlayStyle} className="md:!hidden">
        {/* Close Button */}
        <button 
          onClick={() => setIsMobileMenuOpen(false)} 
          style={closeButtonStyle}
          aria-label="Close menu"
        >
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        {/* Mobile Links */}
        <button 
          onClick={() => scrollToSection('methodology')} 
          style={mobileLinkStyle}
          onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
          onMouseLeave={(e) => e.currentTarget.style.opacity = '0.9'}
        >
          Methodology
        </button>
        <button 
          onClick={() => scrollToSection('portfolio')} 
          style={mobileLinkStyle}
          onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
          onMouseLeave={(e) => e.currentTarget.style.opacity = '0.9'}
        >
          Portfolio
        </button>
        <button 
          onClick={() => scrollToSection('about')} 
          style={mobileLinkStyle}
          onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
          onMouseLeave={(e) => e.currentTarget.style.opacity = '0.9'}
        >
          About
        </button>
        <button 
          onClick={() => scrollToSection('contact')} 
          style={{
            ...mobileLinkStyle,
            marginTop: '24px',
            fontSize: '18px',
            fontFamily: "'Inter', sans-serif",
            fontWeight: 600,
            backgroundColor: '#FFFFFF',
            color: '#000000',
            padding: '16px 48px',
            borderRadius: '100px',
          }}
        >
          Consult
        </button>
      </div>
    </>
  );
};

export default Navigation;