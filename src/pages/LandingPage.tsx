import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  CheckCircle, 
  TrendingUp, 
  Clock,
  Shield,
  Zap,
  Activity,
  Users,
  FileText,
  Calendar,
  AlertTriangle,
  DollarSign,
  Brain,
  Phone,
  ArrowRight,
  X,
  BarChart3,
  MessageSquare,
  UserPlus,
  Bot,
  Target,
  Search,
  Workflow,
  PhoneCall,
  PieChart
} from "lucide-react";
import Navigation from "@/components/Navigation";
import SectionDivider from "@/components/SectionDivider";
import Footer from "@/components/Footer";
import heroImage from "@/assets/hero-ai-sales-dashboard.jpg";
import aiProspecting from "@/assets/ai-prospecting-intelligence.jpg";
import aiSDR from "@/assets/ai-sdr-automation.jpg";
import aiCallIntelligence from "@/assets/ai-call-intelligence.jpg";
import pipelineForecasting from "@/assets/pipeline-forecasting.jpg";

const LandingPage = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative flex flex-col" style={{ minHeight: '100vh' }}>
        <div className="relative flex items-center justify-center flex-1 overflow-hidden">
          {/* Background Image */}
          <div 
            className="absolute inset-0 z-0"
            style={{ 
              backgroundImage: `url(${heroImage})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center center'
            }}
          />
          
          {/* Subtle Noise Overlay */}
          <div 
            className="absolute inset-0 z-5"
            style={{ 
              background: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.04'/%3E%3C/svg%3E")`,
            }}
          />
          
          {/* Dark Overlay */}
          <div className="absolute inset-0 z-10" style={{ backgroundColor: '#0E1A24', opacity: 0.55 }} />
          
          <div className="relative z-20 max-w-[700px] mx-auto px-6 text-center text-white" 
               style={{ paddingTop: '120px', paddingBottom: '120px' }}>
            <h1 className="font-bold text-white mb-8 leading-tight" 
                style={{ 
                  fontFamily: 'Inter, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial',
                  fontWeight: 900,
                  lineHeight: 1.1,
                  letterSpacing: '0.2px',
                  fontSize: 'clamp(36px,5vw,60px)'
                }}>
              Book 15–25 Qualified SaaS Demos Per Month With an AI-Powered Revenue Desk
            </h1>
            
            <p className="text-white/95 mb-8 leading-relaxed"
               style={{ 
                 fontFamily: 'Inter, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial',
                 fontWeight: 600,
                 lineHeight: 1.4,
                 fontSize: '20px'
               }}>
              We help B2B SaaS companies generate predictable demo flow, lower CAC, and scale ARR by unifying AI-driven prospecting, sales intelligence, and pipeline automation.
            </p>
            
            <p className="text-white/90 mb-16 leading-relaxed"
               style={{ 
                 fontFamily: 'Inter, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial',
                 fontWeight: 400,
                 lineHeight: 1.6,
                 fontSize: '18px'
               }}>
              B2B SaaS lives or dies by demo flow and conversion rates — yet most teams burn out SDRs, overspend on ads, and still face inconsistent pipelines. At EvolveWithAI, we install a fully integrated AI Revenue Desk that combines enriched ICP targeting, SDR automation, sales call intelligence, and pipeline forecasting. The result? 15–25 qualified demos per month, 20–30 hours saved per rep, and a predictable engine for ARR growth.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Button 
                size="xl"
                className="bg-primary text-white hover:bg-primary-dark shadow-button rounded-[22px] px-12 py-4 text-lg font-bold"
                onClick={() => document.getElementById('cta')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <Phone className="mr-2 h-4 w-4" />
                Book a Free SaaS Growth Audit
              </Button>
              <Button 
                variant="outline" 
                size="xl"
                className="border-white/30 text-white hover:bg-white/10 px-12 py-4 text-lg font-bold rounded-[22px]"
                onClick={() => document.getElementById('solutions')?.scrollIntoView({ behavior: 'smooth' })}
              >
                See Our Solutions
              </Button>
            </div>
          </div>
        </div>
        
        {/* Wave Divider */}
        <SectionDivider 
          type="wave" 
          position="bottom" 
          height="80px" 
          color="#F7F9FB" 
          flip={false} 
          opacity={1.0} 
        />
      </section>

      {/* Pain Points Section */}
      <section 
        className="px-6 md:px-8 relative"
        style={{ 
          background: 'linear-gradient(180deg, #F7F9FB 0%, #FFFFFF 100%)',
          paddingTop: '96px',
          paddingBottom: '80px'
        }}
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-center mb-16" 
              style={{ 
                fontFamily: 'Inter, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial',
                fontWeight: 900,
                lineHeight: 1.1,
                letterSpacing: '0.1px',
                fontSize: 'clamp(26px,3vw,36px)',
                color: '#0B0C0E'
              }}>
            SaaS Growth Challenges We Solve
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Calendar, title: "Inconsistent demo bookings and unpredictable pipeline", color: "text-red-600" },
              { icon: Users, title: "SDRs wasting hours on manual prospecting and follow-ups", color: "text-orange-600" },
              { icon: DollarSign, title: "High CAC eating into margins", color: "text-blue-600" },
              { icon: TrendingUp, title: "Low demo-to-close conversion rates", color: "text-purple-600" },
              { icon: BarChart3, title: "Unreliable sales forecasting", color: "text-green-600" },
              { icon: Shield, title: "Lack of visibility into rep performance", color: "text-yellow-600" }
            ].map((pain, index) => (
              <Card key={index} className="shadow-elevated bg-white border border-divider rounded-lg">
                <CardContent className="p-8 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center mx-auto">
                    <pain.icon className={`h-8 w-8 ${pain.color}`} />
                  </div>
                  <p style={{ 
                       fontFamily: 'Inter, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial',
                       fontWeight: 600,
                       lineHeight: 1.4,
                       fontSize: '16px',
                       color: 'hsl(var(--black))'
                     }}>
                    {pain.title}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section 
        id="solutions" 
        className="px-6 md:px-8 relative"
        style={{ 
          backgroundImage: `linear-gradient(rgba(255,255,255,0.95), rgba(255,255,255,0.95)), url(${aiProspecting})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          paddingTop: '80px',
          paddingBottom: '72px'
        }}
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-center mb-16" 
              style={{ 
                fontFamily: 'Inter, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial',
                fontWeight: 900,
                lineHeight: 1.1,
                letterSpacing: '0.1px',
                fontSize: 'clamp(26px,3vw,36px)',
                color: '#0B0C0E'
              }}>
            AI-Powered Revenue Desk Solutions
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { 
                icon: Search, 
                title: "Intelligent Prospect Targeting & Enrichment", 
                desc: "AI-enhanced ICP targeting with buying signals, firmographics, funding, and technographics." 
              },
              { 
                icon: Bot, 
                title: "AI-Powered SDR Automation", 
                desc: "Multi-channel outreach (email, LinkedIn, SMS, calls) with hyper-personalized messaging and automated follow-ups." 
              },
              { 
                icon: PhoneCall, 
                title: "AI Sales Call Intelligence", 
                desc: "AI analyzes every call for objections, talk ratios, and next steps — generating follow-up messaging and coaching insights." 
              },
              { 
                icon: PieChart, 
                title: "Pipeline Automation & Forecasting", 
                desc: "Automated demo reminders, nurture flows, and AI-powered dashboards for accurate revenue forecasting." 
              }
            ].map((solution, index) => (
              <Card key={index} className="shadow-elevated bg-white border border-divider rounded-lg">
                <CardContent className="p-8 text-center space-y-6">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                    <solution.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 style={{ 
                       fontFamily: 'Inter, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial',
                       fontWeight: 900,
                       fontSize: '20px',
                       color: 'hsl(var(--black))'
                     }}>
                    {solution.title}
                  </h3>
                  <p style={{ 
                       fontFamily: 'Inter, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial',
                       fontWeight: 400,
                       lineHeight: 1.6,
                       fontSize: '14px',
                       color: 'hsl(var(--muted-foreground))'
                     }}>
                    {solution.desc}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Transformation Section */}
      <section 
        id="transformation"
        className="px-6 md:px-8 text-white relative flex flex-col"
        style={{ 
          backgroundImage: `linear-gradient(rgba(15,15,35,0.9), rgba(15,15,35,0.9)), url(${aiCallIntelligence})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          paddingTop: '88px',
          paddingBottom: '88px'
        }}
      >
        {/* Angle Divider Top */}
        <SectionDivider 
          type="angle" 
          position="top" 
          height="56px" 
          color="#FFFFFF" 
          opacity={1} 
        />
        
        <div className="max-w-6xl mx-auto">
          <h2 className="text-center mb-8 text-white" 
              style={{ 
                fontFamily: 'Inter, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial',
                fontWeight: 900,
                lineHeight: 1.1,
                letterSpacing: '0.1px',
                fontSize: 'clamp(26px,3vw,36px)'
              }}>
            Before & After Transformation
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12 mt-16">
            {/* Before */}
            <div className="text-center">
              <div className="w-20 h-20 rounded-full bg-red-500/20 flex items-center justify-center mx-auto mb-8">
                <X className="h-10 w-10 text-red-300" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-6">Before</h3>
              <div className="space-y-4 text-white/90">
                <p>Unpredictable demos, high CAC, reps stuck in admin, and leadership blind spots in forecasting.</p>
              </div>
            </div>
            
            {/* After */}
            <div className="text-center">
              <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-8">
                <CheckCircle className="h-10 w-10 text-green-300" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-6">After</h3>
              <div className="space-y-4 text-white/90">
                <p>15–25 qualified demos/month, reduced CAC, 20–30 hours saved per rep, faster close rates, and predictable ARR growth.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section 
        id="why-us" 
        className="px-6 md:px-8 text-white relative" 
        style={{ 
          backgroundImage: `linear-gradient(rgba(15,15,35,0.9), rgba(15,15,35,0.9)), url(${pipelineForecasting})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          paddingTop: '88px',
          paddingBottom: '88px'
        }}
      >
        <div className="max-w-5xl mx-auto">
          <h2 className="text-center mb-16 text-white" 
              style={{ 
                fontFamily: 'Inter, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial',
                fontWeight: 900,
                lineHeight: 1.1,
                letterSpacing: '0.1px',
                fontSize: 'clamp(26px,3vw,36px)'
              }}>
            Why Choose Evolve with AI
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {[
              "20+ years as an entrepreneur across data, sales, and marketing.",
              "7+ years running a digital/data agency + 10+ years in B2B sales.",
              "Deep expertise in data enrichment, identity resolution, and AI SDR automation.",
              "10 Demos in 60 Days Guarantee: If we don't deliver, we work free until the target is hit."
            ].map((point, index) => (
              <div key={index} className="flex items-start gap-4">
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <p className="text-white/95" 
                   style={{ 
                     fontFamily: 'Inter, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial',
                     fontWeight: 400,
                     lineHeight: 1.6,
                     fontSize: '16px'
                   }}>
                  {point}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who It's For Section */}
      <section 
        id="who-for"
        className="px-6 md:px-8 relative flex flex-col"
        style={{ 
          background: 'linear-gradient(180deg, #FFFFFF 0%, #F9FBFD 100%)',
          paddingTop: '88px',
          paddingBottom: '72px'
        }}
      >
        {/* Curve Dividers */}
        <SectionDivider 
          type="curve" 
          position="top" 
          height="72px" 
          color="#EEF2F6" 
          opacity={1} 
        />
        
        <div className="max-w-5xl mx-auto">
          <h2 className="text-center mb-16" 
              style={{ 
                fontFamily: 'Inter, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial',
                fontWeight: 900,
                lineHeight: 1.1,
                letterSpacing: '0.1px',
                fontSize: 'clamp(26px,3vw,36px)',
                color: '#0B0C0E'
              }}>
            Is Evolve with AI Right for You?
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12">
            {/* You're a fit */}
            <Card className="shadow-elevated bg-green-50 border border-green-200 rounded-lg">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <CheckCircle className="h-8 w-8 text-green-600" />
                  <h3 className="text-2xl font-bold text-green-900">You're a fit if...</h3>
                </div>
                <div className="space-y-4">
                  {[
                    "You're a B2B SaaS company ($5M–$50M ARR, 50–500 employees).",
                    "You want predictable demo flow without ballooning SDR headcount.",
                    "You're ready to reduce CAC and scale ARR with AI."
                  ].map((item, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-1" />
                      <p className="text-green-800">{item}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Not for you */}
            <Card className="shadow-elevated bg-red-50 border border-red-200 rounded-lg">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <X className="h-8 w-8 text-red-600" />
                  <h3 className="text-2xl font-bold text-red-900">Not for you if...</h3>
                </div>
                <div className="space-y-4">
                  {[
                    "You don't rely on demos to drive growth.",
                    "You're unwilling to adopt AI-driven automation.",
                    "You're only looking for one-off campaigns instead of a revenue system."
                  ].map((item, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <X className="h-5 w-5 text-red-600 flex-shrink-0 mt-1" />
                      <p className="text-red-800">{item}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section 
        id="cta"
        className="px-6 md:px-8 text-white relative flex flex-col"
        style={{ 
          backgroundImage: `linear-gradient(rgba(15,15,35,0.9), rgba(15,15,35,0.9)), url(${aiSDR})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          paddingTop: '88px',
          paddingBottom: '88px'
        }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="mb-8 text-white" 
              style={{ 
                fontFamily: 'Inter, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial',
                fontWeight: 900,
                lineHeight: 1.1,
                letterSpacing: '0.1px',
                fontSize: 'clamp(26px,3vw,36px)'
              }}>
            Stop relying on SDR burnout and unpredictable ads. Start scaling demos and ARR with an AI-powered Revenue Desk built for SaaS.
          </h2>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button 
              size="xl"
              className="bg-white text-ink hover:bg-white/95 shadow-button rounded-[22px] px-12 py-4 text-lg font-bold"
            >
              <Phone className="mr-2 h-5 w-5" />
              Book Your Free SaaS Growth Audit Today
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LandingPage;