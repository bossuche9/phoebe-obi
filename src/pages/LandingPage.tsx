import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Eye, LayoutGrid, CircleDot } from "lucide-react";
import heroBoardroom from "@/assets/hero-boardroom.png";

const LandingPage = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-alabaster">
      <Navigation />
      
      {/* Hero Section */}
      <section id="hero" style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {/* Background Image */}
        <div 
          style={{ 
            position: 'absolute', 
            inset: 0, 
            backgroundImage: `url(${heroBoardroom})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />
        
        {/* FORCED Scrim Gradient - 90% black on RIGHT, 60% at center, transparent on LEFT */}
        <div 
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to left, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.6) 50%, transparent 100%)',
            zIndex: 1
          }}
        />
        
        {/* Content Container - FORCED to RIGHT 50%, vertically centered */}
        <div style={{ 
          position: 'relative', 
          zIndex: 10, 
          width: '100%', 
          minHeight: 'calc(100vh - 80px)', 
          paddingTop: '80px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-end'
        }}>
          <div style={{ 
            width: '50%',
            paddingLeft: '56px',
            paddingRight: '80px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'flex-start',
            textAlign: 'left'
          }}>
            {/* Eyebrow */}
            <p style={{ 
              fontFamily: "'Inter', sans-serif",
              fontSize: '14px',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              marginBottom: '32px',
              color: 'rgba(255,255,255,0.75)'
            }}>
              Executive Strategy & Transformation
            </p>
            
            {/* Headline - FORCED Semi-bold (600), tight line-height, text-shadow */}
            <h1 style={{ 
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: 'clamp(40px, 5.5vw, 72px)',
              fontWeight: 600,
              lineHeight: 1.1,
              color: '#FFFFFF',
              marginBottom: '32px',
              textAlign: 'left',
              textShadow: '0px 4px 20px rgba(0,0,0,0.5)'
            }}>
              Strategic<br />
              Transformation.<br />
              <span style={{ color: 'rgba(255,255,255,0.85)' }}>Intelligently Executed.</span>
            </h1>
            
            {/* Subheadline - Pure white */}
            <p style={{ 
              fontFamily: "'Inter', sans-serif",
              fontSize: '18px',
              lineHeight: 1.7,
              color: '#FFFFFF',
              maxWidth: '400px',
              marginBottom: '48px',
              textAlign: 'left'
            }}>
              Bridging the gap between executive vision and operational reality.<br />
              <span style={{ fontWeight: 600 }}>Susan H. Read, MBA.</span>
            </p>
            
            {/* CTA Button */}
            <button 
              onClick={() => scrollToSection('contact')}
              style={{ 
                backgroundColor: '#FFFFFF',
                color: '#000000',
                padding: '16px 32px',
                borderRadius: '999px',
                fontSize: '14px',
                fontWeight: 500,
                fontFamily: "'Inter', sans-serif",
                display: 'inline-flex',
                alignItems: 'center',
                gap: '12px',
                cursor: 'pointer',
                border: 'none',
                boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
                transition: 'transform 0.2s ease'
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              Consult on Strategy
              <span>→</span>
            </button>
          </div>
        </div>
        
        {/* Social Proof - Client Logos at bottom right */}
        <div style={{ 
          position: 'absolute', 
          bottom: 0, 
          right: 0, 
          width: '50%', 
          zIndex: 10,
          paddingLeft: '56px',
          paddingRight: '80px',
          paddingBottom: '40px'
        }}>
          <div style={{ 
            paddingTop: '32px', 
            borderTop: '1px solid rgba(255,255,255,0.2)'
          }}>
            <p style={{ 
              fontFamily: "'Inter', sans-serif",
              fontSize: '12px',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.6)',
              marginBottom: '20px'
            }}>
              Trusted by Industry Leaders
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px' }}>
              {['Teck', 'Central 1', 'Ledcor', 'ICBC', 'Artemis Gold'].map((logo) => (
                <span 
                  key={logo} 
                  style={{ 
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '14px',
                    letterSpacing: '0.025em',
                    color: 'rgba(255,255,255,0.5)'
                  }}
                >
                  {logo}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Narrative Bridge Section - Soft Beige background */}
      <section className="section-padding-lg" style={{ backgroundColor: '#EBE9E4' }}>
        <div className="max-w-4xl mx-auto text-center px-6">
          <div className="w-12 h-px bg-bronze mx-auto mb-12"></div>
          <p className="font-serif text-h2 text-charcoal leading-snug">
            "Complexity is Industry-Agnostic. Whether navigating HSEC compliance in Mining or modernizing Claims Systems in Insurance, the bottleneck is always the gap between 
            <span className="italic"> Strategy </span>
            and 
            <span className="italic"> Execution.</span>"
          </p>
          <div className="w-12 h-px bg-bronze mx-auto mt-12"></div>
        </div>
      </section>

      {/* Methodology Section */}
      <section id="methodology" className="bg-alabaster section-padding-lg">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-20">
            <p className="font-sans text-sm tracking-[0.2em] text-charcoal/50 uppercase mb-4">
              The Approach
            </p>
            <h2 className="font-serif text-h1 text-charcoal">
              A Proven Methodology
            </h2>
          </div>

          {/* Three Column Grid with Vertical Dividers - Left Aligned Content */}
          <div className="grid md:grid-cols-3">
            {/* Column 1 */}
            <div className="p-8 lg:p-12 md:border-r border-bronze text-left">
              <div className="w-12 h-12 rounded-full border border-bronze flex items-center justify-center mb-8">
                <Eye className="w-5 h-5 text-bronze" />
              </div>
              <h3 className="font-serif text-h3 text-charcoal mb-4 text-left">
                The Strategic Audit
              </h3>
              <p className="font-sans text-charcoal/60 leading-relaxed text-left">
                Analyzing operational maturity, identifying risk vectors, and mapping the true state of organizational readiness.
              </p>
            </div>

            {/* Column 2 */}
            <div className="p-8 lg:p-12 md:border-r border-bronze border-t md:border-t-0 text-left">
              <div className="w-12 h-12 rounded-full border border-bronze flex items-center justify-center mb-8">
                <LayoutGrid className="w-5 h-5 text-bronze" />
              </div>
              <h3 className="font-serif text-h3 text-charcoal mb-4 text-left">
                Intelligent Architecture
              </h3>
              <p className="font-sans text-charcoal/60 leading-relaxed text-left">
                Mapping AI workflows and technology investments directly to business goals and measurable outcomes.
              </p>
            </div>

            {/* Column 3 */}
            <div className="p-8 lg:p-12 border-t md:border-t-0 text-left">
              <div className="w-12 h-12 rounded-full border border-bronze flex items-center justify-center mb-8">
                <CircleDot className="w-5 h-5 text-bronze" />
              </div>
              <h3 className="font-serif text-h3 text-charcoal mb-4 text-left">
                Change Management
              </h3>
              <p className="font-sans text-charcoal/60 leading-relaxed text-left">
                Ensuring stakeholders embrace the new efficiency through structured adoption and cultural alignment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="bg-beige section-padding-lg">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <p className="font-sans text-sm tracking-[0.2em] text-charcoal/50 uppercase mb-4">
              Case Studies
            </p>
            <h2 className="font-serif text-h1 text-charcoal">
              Selected Portfolio
            </h2>
          </div>

          {/* Bento Grid - Clean cards without grey text background */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Card 1 - Large */}
            <div className="lg:col-span-2 group cursor-pointer">
              <div className="aspect-[4/3] bg-charcoal/8 rounded-lg overflow-hidden mb-6 relative">
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/20 to-transparent group-hover:from-charcoal/30 transition-all"></div>
                <div className="absolute bottom-6 left-6">
                  <span className="font-sans text-xs tracking-widest text-charcoal/60 uppercase">
                    Mining & Resources
                  </span>
                </div>
              </div>
              <h3 className="font-serif text-h3 text-charcoal group-hover:text-charcoal/70 transition-colors mb-2">
                Resource Sector Portfolio
              </h3>
              <p className="font-sans text-charcoal/50">
                $300M+ Governance & HSEC Compliance Transformation
              </p>
            </div>

            {/* Card 2 */}
            <div className="group cursor-pointer">
              <div className="aspect-[4/3] bg-charcoal/8 rounded-lg overflow-hidden mb-6 relative">
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/20 to-transparent group-hover:from-charcoal/30 transition-all"></div>
                <div className="absolute bottom-6 left-6">
                  <span className="font-sans text-xs tracking-widest text-charcoal/60 uppercase">
                    Financial Services
                  </span>
                </div>
              </div>
              <h3 className="font-serif text-h3 text-charcoal group-hover:text-charcoal/70 transition-colors mb-2">
                Banking & Finance
              </h3>
              <p className="font-sans text-charcoal/50">
                Strategic Prioritization & Digital Modernization
              </p>
            </div>

            {/* Card 3 */}
            <div className="group cursor-pointer">
              <div className="aspect-[4/3] bg-charcoal/8 rounded-lg overflow-hidden mb-6 relative">
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/20 to-transparent group-hover:from-charcoal/30 transition-all"></div>
                <div className="absolute bottom-6 left-6">
                  <span className="font-sans text-xs tracking-widest text-charcoal/60 uppercase">
                    Enterprise
                  </span>
                </div>
              </div>
              <h3 className="font-serif text-h3 text-charcoal group-hover:text-charcoal/70 transition-colors mb-2">
                Enterprise Integration
              </h3>
              <p className="font-sans text-charcoal/50">
                7,000+ User System Consolidation
              </p>
            </div>

            {/* Card 4 */}
            <div className="lg:col-span-2 group cursor-pointer">
              <div className="aspect-[4/3] bg-charcoal/8 rounded-lg overflow-hidden mb-6 relative">
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/20 to-transparent group-hover:from-charcoal/30 transition-all"></div>
                <div className="absolute bottom-6 left-6">
                  <span className="font-sans text-xs tracking-widest text-charcoal/60 uppercase">
                    Insurance
                  </span>
                </div>
              </div>
              <h3 className="font-serif text-h3 text-charcoal group-hover:text-charcoal/70 transition-colors mb-2">
                Claims Modernization
              </h3>
              <p className="font-sans text-charcoal/50">
                End-to-End Process Automation & AI Integration
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section id="about" className="bg-alabaster section-padding-lg">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            {/* Portrait Placeholder */}
            <div className="order-2 lg:order-1">
              <div className="aspect-[3/4] bg-beige rounded-lg relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/5 to-transparent"></div>
                <div className="absolute bottom-8 left-8 right-8">
                  <div className="w-16 h-px bg-bronze mb-6"></div>
                  <p className="font-sans text-xs tracking-widest text-charcoal/40 uppercase">
                    Portrait
                  </p>
                </div>
              </div>
            </div>

            {/* Bio */}
            <div className="order-1 lg:order-2">
              <p className="font-sans text-sm tracking-[0.2em] text-charcoal/50 uppercase mb-6">
                The Founder
              </p>
              <h2 className="font-serif text-h1 text-charcoal mb-8">
                Susan H. Read
              </h2>
              <p className="font-sans text-lg text-charcoal/70 mb-4">
                MBA, PMP
              </p>
              <p className="font-sans text-body-lg text-charcoal/60 leading-relaxed mb-10">
                20+ years leading complex transformations across Mining, Financial Services, Insurance, and Technology sectors. A trusted advisor to C-suite executives navigating the intersection of strategy, technology, and organizational change.
              </p>
              
              {/* Quote */}
              <div className="border-l-2 border-bronze pl-8">
                <p className="font-serif text-h3 text-charcoal italic">
                  "Technology without strategy is just overhead."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LandingPage;