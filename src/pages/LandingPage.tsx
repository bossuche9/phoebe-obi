import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, TrendingUp, Clock, Shield, Zap, Activity, Users, FileText, Calendar, AlertTriangle, DollarSign, Brain, Phone, ArrowRight, X, BarChart3, MessageSquare, UserPlus, Bot, Target, Search, Workflow, PhoneCall, PieChart, UserCheck, Eye, Repeat } from "lucide-react";
import Navigation from "@/components/Navigation";
import SectionDivider from "@/components/SectionDivider";
import Footer from "@/components/Footer";
import heroImage from "@/assets/hero-recruiting-ai.jpg";
import aiDashboard from "@/assets/ai-recruiting-dashboard.jpg";
import aiScreening from "@/assets/ai-screening-automation.jpg";
import recruitingAnalytics from "@/assets/recruitment-analytics.jpg";
import recruitingSuccess from "@/assets/recruiting-success.jpg";
import podcastBanner from "@/assets/talk-to-phoebe-podcast.png.asset.json";
const LandingPage = () => {
  return <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative flex flex-col" style={{
      minHeight: '100vh'
    }}>
        <div className="relative flex items-center justify-center flex-1 overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0 z-0" style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center center'
        }} />
          
          {/* Subtle Noise Overlay */}
          <div className="absolute inset-0 z-5" style={{
          background: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.04'/%3E%3C/svg%3E")`
        }} />
          
          {/* Dark Overlay */}
          <div className="absolute inset-0 z-10" style={{
          backgroundColor: '#1E293B',
          opacity: 0.55
        }} />
          
          <div className="relative z-20 max-w-[700px] mx-auto px-6 text-center text-white" style={{
          paddingTop: '120px',
          paddingBottom: '120px'
        }}>
            <h1 className="font-bold text-white mb-8 leading-tight" style={{
            fontFamily: 'Inter, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial',
            fontWeight: 900,
            lineHeight: 1.1,
            letterSpacing: '0.2px',
            fontSize: 'clamp(36px,5vw,60px)'
          }}>
              Cut Placement Time in Half With AI-Powered Recruiting Workflows
            </h1>
            
            <p className="text-white/95 mb-8 leading-relaxed" style={{
            fontFamily: 'Inter, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial',
            fontWeight: 600,
            lineHeight: 1.4,
            fontSize: '20px'
          }}>
              We help staffing and recruiting firms double candidate pipelines, reduce time-to-fill, and win more client contracts with AI automation.
            </p>
            
            <p className="text-white/90 mb-16 leading-relaxed" style={{
            fontFamily: 'Inter, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial',
            fontWeight: 400,
            lineHeight: 1.6,
            fontSize: '18px'
          }}>
              Staffing firms live and die by speed — but recruiters are drowning in manual outreach, repetitive screening, and candidate ghosting. Pipelines stall, clients leave, and placements take too long. At Phoebe AI Solutions, we deliver an AI SDR & Talent Pipeline Engine that automates candidate outreach, qualification, and client follow-up. The result? 2–3x more outreach volume, 50% faster placements, and recruiters free to focus on interviews and closing.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Button size="xl" className="bg-primary text-white hover:bg-primary-dark shadow-button rounded-[22px] px-12 py-4 text-lg font-bold" onClick={() => document.getElementById('cta')?.scrollIntoView({
              behavior: 'smooth'
            })}>
                <Phone className="mr-2 h-4 w-4" />
                Book a Free Pipeline Audit
              </Button>
              <Button variant="outline" size="xl" className="border-white/30 text-white hover:bg-white/10 px-12 py-4 text-lg font-bold rounded-[22px]" onClick={() => document.getElementById('solutions')?.scrollIntoView({
              behavior: 'smooth'
            })}>
                See Our Solutions
              </Button>
            </div>
          </div>
        </div>
        
        {/* Wave Divider */}
        <SectionDivider type="wave" position="bottom" height="80px" color="#F7F9FB" flip={false} opacity={1.0} />
      </section>

      {/* Pain Points Section */}
      <section className="px-6 md:px-8 relative" style={{
      background: 'linear-gradient(180deg, #F7F9FB 0%, #FFFFFF 100%)',
      paddingTop: '96px',
      paddingBottom: '80px'
    }}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-center mb-16" style={{
          fontFamily: 'Inter, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial',
          fontWeight: 900,
          lineHeight: 1.1,
          letterSpacing: '0.1px',
          fontSize: 'clamp(26px,3vw,36px)',
          color: '#0B0C0E'
        }}>
            Recruiting Challenges We Solve
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[{
            icon: Search,
            title: "Struggling to consistently source qualified candidates",
            color: "text-red-600"
          }, {
            icon: Users,
            title: "Recruiters wasting hours on repetitive outreach and resume screening",
            color: "text-orange-600"
          }, {
            icon: MessageSquare,
            title: "Candidate ghosting and poor engagement during hiring cycles",
            color: "text-blue-600"
          }, {
            icon: Clock,
            title: "Losing clients due to slow turnaround times",
            color: "text-purple-600"
          }, {
            icon: Target,
            title: "Over-reliance on referrals and job boards with weak outbound systems",
            color: "text-green-600"
          }, {
            icon: DollarSign,
            title: "High cost per placement from manual workflows",
            color: "text-yellow-600"
          }].map((pain, index) => <Card key={index} className="shadow-elevated bg-white border border-divider rounded-lg">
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
              </Card>)}
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section id="solutions" style={{
      backgroundImage: `linear-gradient(rgba(255,255,255,0.95), rgba(255,255,255,0.95)), url(${aiDashboard})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      paddingTop: '80px',
      paddingBottom: '72px'
    }} className="px-6 md:px-8 relative bg-slate-900 rounded-lg my-0 py-[40px]">
        <div className="max-w-6xl mx-auto">
          <h2 style={{
          fontFamily: 'Inter, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial',
          fontWeight: 900,
          lineHeight: 1.1,
          letterSpacing: '0.1px',
          fontSize: 'clamp(26px,3vw,36px)',
          color: '#0B0C0E'
        }} className="text-center mb-16 text-slate-200 font-bold text-4xl">
            AI-Powered Solutions
          </h2>
          
          {/* AI-Powered Management Suite */}
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Workflow className="h-6 w-6 text-primary" />
              </div>
              <h3 style={{
                fontFamily: 'Inter, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial',
                fontWeight: 800,
                fontSize: '22px',
                color: '#0B0C0E'
              }}>
                AI-Powered Management Suite
              </h3>
            </div>
            <Card className="shadow-elevated bg-white border border-divider rounded-lg">
              <CardContent className="p-8">
                <p style={{
                  fontFamily: 'Inter, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial',
                  fontWeight: 400,
                  lineHeight: 1.6,
                  fontSize: '16px',
                  color: 'hsl(var(--muted-foreground))'
                }}>
                  Comprehensive AI-driven management tools that streamline operations, enhance decision-making, and automate administrative workflows across your organization.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* AI-Powered HRM Process & Skills */}
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <h3 style={{
                fontFamily: 'Inter, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial',
                fontWeight: 800,
                fontSize: '22px',
                color: '#0B0C0E'
              }}>
                AI-Powered HRM Process & Skills
              </h3>
            </div>
            <Card className="shadow-elevated bg-white border border-divider rounded-lg">
              <CardContent className="p-8">
                <p style={{
                  fontFamily: 'Inter, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial',
                  fontWeight: 400,
                  lineHeight: 1.6,
                  fontSize: '16px',
                  color: 'hsl(var(--muted-foreground))'
                }}>
                  AI-enhanced human resource management that optimizes employee development, skills tracking, performance management, and workforce planning.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* AI-Powered Recruitment & Talent Placement */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <UserPlus className="h-6 w-6 text-primary" />
              </div>
              <h3 style={{
                fontFamily: 'Inter, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial',
                fontWeight: 800,
                fontSize: '22px',
                color: '#0B0C0E'
              }}>
                AI-Powered Recruitment & Talent Placement
              </h3>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[{
              icon: Bot,
              title: "AI SDR Outreach",
              desc: "Automated, personalized multi-channel outreach to candidates and clients → booked calls and appointments."
            }, {
              icon: UserCheck,
              title: "Smart Candidate Screening",
              desc: "AI parses resumes, scores against job criteria, and delivers shortlists of the top 10%."
            }, {
              icon: Repeat,
              title: "Engagement & Retention Engine",
              desc: "Automated reminders and follow-up sequences reduce ghosting and drop-offs."
            }, {
              icon: BarChart3,
              title: "Predictive Insights Dashboard",
              desc: "Live analytics predict time-to-fill, placement likelihood, and at-risk hires."
            }].map((solution, index) => <Card key={index} className="shadow-elevated bg-white border border-divider rounded-lg">
                  <CardContent className="p-6 text-center space-y-4">
                    <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                      <solution.icon className="h-7 w-7 text-primary" />
                    </div>
                    <h4 style={{
                  fontFamily: 'Inter, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial',
                  fontWeight: 700,
                  fontSize: '16px',
                  color: 'hsl(var(--black))'
                }}>
                      {solution.title}
                    </h4>
                    <p style={{
                  fontFamily: 'Inter, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial',
                  fontWeight: 400,
                  lineHeight: 1.5,
                  fontSize: '13px',
                  color: 'hsl(var(--muted-foreground))'
                }}>
                      {solution.desc}
                    </p>
                  </CardContent>
                </Card>)}
            </div>
          </div>
        </div>
      </section>

      {/* Transformation Section */}
      <section id="transformation" className="px-6 md:px-8 text-white relative flex flex-col" style={{
      backgroundImage: `linear-gradient(rgba(30,41,59,0.9), rgba(30,41,59,0.9)), url(${aiScreening})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      paddingTop: '88px',
      paddingBottom: '88px'
    }}>
        {/* Angle Divider Top */}
        
        
        <div className="max-w-6xl mx-auto">
          <h2 className="text-center mb-8 text-white" style={{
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
                <p>Recruiters bogged down with manual tasks, slow placements, high costs, and missed contracts.</p>
              </div>
            </div>
            
            {/* After */}
            <div className="text-center">
              <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-8">
                <CheckCircle className="h-10 w-10 text-green-300" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-6">After</h3>
              <div className="space-y-4 text-white/90">
                <p>2–3x outreach, placements in 20–25 days instead of 45, lower cost per hire, and more client wins.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section id="why-us" style={{
      backgroundImage: `linear-gradient(rgba(30,41,59,0.9), rgba(30,41,59,0.9)), url(${recruitingAnalytics})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      paddingTop: '88px',
      paddingBottom: '88px'
    }} className="px-6 md:px-8 text-white relative bg-slate-950 rounded-sm py-[40px]">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-center mb-16 text-white" style={{
          fontFamily: 'Inter, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial',
          fontWeight: 900,
          lineHeight: 1.1,
          letterSpacing: '0.1px',
          fontSize: 'clamp(26px,3vw,36px)'
        }}>
            Why Choose Phoebe AI Solutions
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {["10–15 years in management training, recruitment, and consulting.", "Strong background in building client trust and repeat business.", "Proven AI workflows that augment recruiters instead of replacing them.", "Placement Pipeline Guarantee: At least 20 qualified candidates + 5 client appointments in 60 days, or your next month is free."].map((point, index) => <div key={index} className="flex items-start gap-4">
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <p className="text-white/95" style={{
              fontFamily: 'Inter, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial',
              fontWeight: 400,
              lineHeight: 1.6,
              fontSize: '16px'
            }}>
                  {point}
                </p>
              </div>)}
          </div>
        </div>
      </section>

      {/* Who It's For Section */}
      <section id="who-for" className="px-6 md:px-8 relative flex flex-col" style={{
      background: 'linear-gradient(180deg, #FFFFFF 0%, #F9FBFD 100%)',
      paddingTop: '88px',
      paddingBottom: '72px'
    }}>
        {/* Curve Dividers */}
        
        
        <div className="max-w-5xl mx-auto">
          <h2 className="text-center mb-16" style={{
          fontFamily: 'Inter, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial',
          fontWeight: 900,
          lineHeight: 1.1,
          letterSpacing: '0.1px',
          fontSize: 'clamp(26px,3vw,36px)',
          color: '#0B0C0E'
        }}>
            Is Phoebe AI Solutions Right for You?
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
                  {["You're a staffing/recruiting firm (10–100 employees) in healthcare, IT, or industrial staffing.", "You want more placements without adding recruiter headcount.", "You're ready to adopt automation for sourcing, screening, and follow-up."].map((item, index) => <div key={index} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-1" />
                      <p className="text-green-800">{item}</p>
                    </div>)}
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
                  {["You don't rely on consistent candidate pipelines.", "You're unwilling to modernize workflows.", "You only want job boards or manual outreach."].map((item, index) => <div key={index} className="flex items-start gap-3">
                      <X className="h-5 w-5 text-red-600 flex-shrink-0 mt-1" />
                      <p className="text-red-800">{item}</p>
                    </div>)}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Podcast Section */}
      <section id="podcast" className="px-6 md:px-8 relative" style={{
        background: 'linear-gradient(180deg, #0B1437 0%, #1a1f4d 100%)',
        paddingTop: '88px',
        paddingBottom: '88px'
      }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="uppercase tracking-[0.3em] text-amber-400 text-sm font-semibold mb-4">
              Tune In
            </p>
            <h2 className="text-white mb-4" style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontWeight: 900,
              lineHeight: 1.1,
              fontSize: 'clamp(28px,3.5vw,42px)'
            }}>
              Listen to the <span className="text-amber-400">Talk to Phoebe</span> Podcast
            </h2>
            <p className="text-white/80 max-w-2xl mx-auto text-lg">
              Real conversations. Real insight. Real impact. Join Phoebe for candid discussions on leadership, communication, teamwork, and growth.
            </p>
          </div>

          <a
            href="https://www.youtube.com/@PHOEBEOBI"
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-2xl overflow-hidden shadow-2xl ring-1 ring-amber-400/30 hover:ring-amber-400/60 transition-all duration-300 hover:scale-[1.01] max-w-5xl mx-auto"
          >
            <img
              src={podcastBanner.url}
              alt="Talk to Phoebe Podcast — Host Phoebe Obi, Leadership & Communication Expert"
              className="w-full h-auto block"
            />
          </a>

          <div className="grid md:grid-cols-2 gap-8 mt-14 max-w-6xl mx-auto">
            {[
              { id: 'qFMpM-LmT2A', list: 'PLmbVQ5OCQsIY9-7CmaUalkWe2KgZRs6lR', title: 'Featured Series 1' },
              { id: 'xvjfhJJKYlw', list: 'PLmbVQ5OCQsIZ1JSLnhf3ClQd0mrGLjKXV', title: 'Featured Series 2' }
            ].map((pl) => (
              <div key={pl.list} className="rounded-2xl overflow-hidden shadow-2xl ring-1 ring-amber-400/30 bg-black">
                <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                  <iframe
                    className="absolute inset-0 w-full h-full"
                    src={`https://www.youtube.com/embed/${pl.id}?list=${pl.list}`}
                    title={pl.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center mt-10">
            <Button
              size="xl"
              className="bg-red-600 text-white hover:bg-red-700 shadow-button rounded-[22px] px-10 py-4 text-lg font-bold"
              onClick={() => window.open('https://www.youtube.com/@PHOEBEOBI', '_blank', 'noopener,noreferrer')}
            >
              Watch on YouTube @PHOEBEOBI
            </Button>
          </div>

        </div>
      </section>

      {/* CTA Section */}
      <section id="cta" className="px-6 md:px-8 text-white relative flex flex-col" style={{
      backgroundImage: `linear-gradient(rgba(30,41,59,0.9), rgba(30,41,59,0.9)), url(${recruitingSuccess})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      paddingTop: '88px',
      paddingBottom: '88px'
    }}>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="mb-8 text-white" style={{
          fontFamily: 'Inter, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial',
          fontWeight: 900,
          lineHeight: 1.1,
          letterSpacing: '0.1px',
          fontSize: 'clamp(26px,3vw,36px)'
        }}>
            Stop losing placements to slow processes and manual screening. Start filling roles faster with AI systems built for staffing and recruiting firms.
          </h2>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button size="xl" className="bg-white text-ink hover:bg-white/95 shadow-button rounded-[22px] px-12 py-4 text-lg font-bold">
              <Phone className="mr-2 h-5 w-5" />
              Book Your Free Pipeline Audit Today
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>;
};
export default LandingPage;