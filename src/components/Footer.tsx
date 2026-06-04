import React from 'react';
import { Button } from '@/components/ui/button';
import { Phone, ArrowRight } from 'lucide-react';
import logo from '@/assets/phoebe-logo.png.asset.json';

const Footer = () => {
  const handleNavClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCTAClick = () => {
    const element = document.querySelector('#cta');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-white text-ink py-16 px-6 md:px-8 border-t border-divider">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <img src={logo.url} alt="Phoebe AI Solutions" className="h-16 w-auto mb-4" />
            <p className="text-ink/70 leading-relaxed">
              AI-powered recruiting workflows that help staffing firms double candidate pipelines, reduce time-to-fill, and win more client contracts.
            </p>
          </div>
          
          {/* Navigation */}
          <div className="md:col-span-1">
            <h4 className="text-ink font-semibold mb-4">Solutions</h4>
            <div className="space-y-3">
              <button
                onClick={() => handleNavClick('#solutions')}
                className="block text-ink/70 hover:text-primary transition-colors"
              >
                AI SDR Engine
              </button>
              <button
                onClick={() => handleNavClick('#transformation')}
                className="block text-ink/70 hover:text-primary transition-colors"
              >
                Results
              </button>
            </div>
          </div>
          
          {/* Company */}
          <div className="md:col-span-1">
            <h4 className="text-ink font-semibold mb-4">Company</h4>
            <div className="space-y-3">
              <button
                onClick={() => handleNavClick('#why-us')}
                className="block text-ink/70 hover:text-primary transition-colors"
              >
                Why Phoebe AI
              </button>
              <button
                onClick={() => handleNavClick('#who-for')}
                className="block text-ink/70 hover:text-primary transition-colors"
              >
                Who It's For
              </button>
              <button
                onClick={() => handleNavClick('#podcast')}
                className="block text-ink/70 hover:text-primary transition-colors"
              >
                Podcast
              </button>
            </div>
          </div>
          
          {/* CTA */}
          <div className="md:col-span-1">
            <h4 className="text-ink font-semibold mb-4">Get Started</h4>
            <Button 
              onClick={handleCTAClick}
              size="default"
              className="bg-primary text-white hover:bg-primary-dark rounded-[22px] w-full"
            >
              <Phone className="mr-2 h-4 w-4" />
              Book Free Pipeline Audit
            </Button>
          </div>
        </div>
        
        {/* Bottom */}
        <div className="border-t border-divider pt-8 text-center">
          <p className="text-ink/60">
            © 2024 Phoebe AI Solutions. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;