import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Eye, LayoutGrid, CircleDot, Target } from "lucide-react";
import heroDaylightBoardroom from "@/assets/hero-daylight-boardroom.png";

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
            backgroundImage: `url(${heroDaylightBoardroom})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />
        
        {/* Scrim Gradient for bright image - 85% black on RIGHT, 40% at center, transparent on LEFT */}
        <div 
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to left, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.4) 50%, transparent 100%)',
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
              Executive Strategy & Business Transformation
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
      </section>

      {/* Narrative Bridge Section - Soft Beige background */}
      <section className="section-padding-lg" style={{ backgroundColor: '#EBE9E4' }}>
        <div className="max-w-4xl mx-auto text-center px-6">
          <div className="w-12 h-px bg-bronze mx-auto mb-12"></div>
          <h2 className="font-serif text-h2 text-charcoal leading-snug mb-8">
            Defining Your Desired Future State.
          </h2>
          <p className="font-sans text-body-lg text-charcoal/70 leading-relaxed max-w-3xl mx-auto">
            Organizations often believe their challenges are unique. But whether the goal is revenue growth, cost savings, or improved customer experience, the path to success requires the same thing: A disciplined framework that links investment to execution. We focus on identifying and delivering your strategic outcomes—ensuring your transformation delivers results without wasting time or capital.
          </p>
          <div className="w-12 h-px bg-bronze mx-auto mt-12"></div>
        </div>
      </section>

      {/* Methodology Section - 2x2 Grid */}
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

          {/* 2x2 Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* Card 1 */}
            <div className="bg-white p-8 lg:p-12 rounded-lg border border-bronze/20">
              <div className="w-12 h-12 rounded-full border border-bronze flex items-center justify-center mb-8">
                <Eye className="w-5 h-5 text-bronze" />
              </div>
              <h3 className="font-serif text-h3 text-charcoal mb-4">
                Strategic Current State Audit
              </h3>
              <p className="font-sans text-charcoal/60 leading-relaxed">
                Conduct a current-state assessment that captures business values and strategic direction, benchmarks maturity, exposes value leakage and risks, and documents technical stack and business processes.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-8 lg:p-12 rounded-lg border border-bronze/20">
              <div className="w-12 h-12 rounded-full border border-bronze flex items-center justify-center mb-8">
                <LayoutGrid className="w-5 h-5 text-bronze" />
              </div>
              <h3 className="font-serif text-h3 text-charcoal mb-4">
                Map Desired Future State
              </h3>
              <p className="font-sans text-charcoal/60 leading-relaxed">
                Design a target operating model, capabilities, and data/technology blueprint that links AI-enabled workflows and investments directly to prioritized business outcomes and measurable value.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white p-8 lg:p-12 rounded-lg border border-bronze/20">
              <div className="w-12 h-12 rounded-full border border-bronze flex items-center justify-center mb-8">
                <CircleDot className="w-5 h-5 text-bronze" />
              </div>
              <h3 className="font-serif text-h3 text-charcoal mb-4">
                Transition to Future State
              </h3>
              <p className="font-sans text-charcoal/60 leading-relaxed">
                Iterative, wave‑based delivery with quality and security controls. We engage key stakeholders, update roles, scale implementation in waves, and track benefits to lock in performance gains.
              </p>
            </div>

            {/* Card 4 */}
            <div className="bg-white p-8 lg:p-12 rounded-lg border border-bronze/20">
              <div className="w-12 h-12 rounded-full border border-bronze flex items-center justify-center mb-8">
                <Target className="w-5 h-5 text-bronze" />
              </div>
              <h3 className="font-serif text-h3 text-charcoal mb-4">
                Business Outcomes
              </h3>
              <p className="font-sans text-charcoal/60 leading-relaxed">
                Focus on faster time-to-value, high user adoption, measurable operational improvements (revenue uplift, cost-to-serve reduction), and a scalable operating model.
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
                Susan H. Read, MBA
              </h2>
              <p className="font-sans text-body-lg text-charcoal/60 leading-relaxed mb-10">
                20+ years leading complex transformation across Hospitality and Tourism, Insurance, Telecom, Construction, Mining, Finance, and Technology sectors. A trusted advisor to C-suite executives navigating the intersection of strategy, organizational change, and technology.
              </p>
              
              {/* Quote */}
              <div className="border-l-2 border-bronze pl-8">
                <p className="font-serif text-h3 text-charcoal italic">
                  "Technology is not a strategy. It creates measurable value only when anchored to explicit business outcomes and embedded with the right processes, skills, and incentives."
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