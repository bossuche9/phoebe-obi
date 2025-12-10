const Footer = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer id="contact" className="bg-charcoal text-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-28">
        {/* CTA Section */}
        <div className="text-center mb-16">
          <p className="font-sans text-cream/60 text-sm tracking-widest uppercase mb-6">
            Next Step
          </p>
          <h2 className="font-serif text-h2 text-cream mb-8 max-w-2xl mx-auto">
            Ready to future-proof your portfolio?
          </h2>
          <button 
            onClick={() => scrollToSection('hero')}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-pill bg-cream text-charcoal font-sans text-sm tracking-wide hover:bg-cream/90 transition-colors"
          >
            Book a Confidential Strategy Review
            <span className="text-lg">→</span>
          </button>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-cream/10 mb-12"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="font-serif text-lg text-cream/80">
            Susan H. Read
          </div>
          
          <div className="flex items-center gap-8">
            <button 
              onClick={() => scrollToSection('methodology')}
              className="text-sm text-cream/50 hover:text-cream transition-colors"
            >
              Methodology
            </button>
            <button 
              onClick={() => scrollToSection('portfolio')}
              className="text-sm text-cream/50 hover:text-cream transition-colors"
            >
              Portfolio
            </button>
            <button 
              onClick={() => scrollToSection('about')}
              className="text-sm text-cream/50 hover:text-cream transition-colors"
            >
              About
            </button>
          </div>
          
          <p className="text-sm text-cream/40">
            © {new Date().getFullYear()} All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;