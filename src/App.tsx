import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion';
import { ArrowRight, MessageSquare, X, Star, ArrowUpRight, Video, Box, Rotate3D, Menu } from 'lucide-react';
import { useState, useEffect, type MouseEvent, type ReactNode } from 'react';
import RotatingText from './components/RotatingText';
import ContactSection from './components/ContactSection';
import ChatWidget from './components/ChatWidget';
import { FloatingImage } from './components/FloatingImage';

const TiltImage = ({ children, className = '', ...props }: any) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], [15, -15]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], [-15, 15]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    x.set(mouseX / width - 0.5);
    y.set(mouseY / height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      {...props}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        perspective: 1000,
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
        ...props.style
      }}
      className={className}
    >
      <div style={{ transform: 'translateZ(30px)' }} className="w-full h-full">
        {children}
      </div>
    </motion.div>
  );
};

const GlassCard = ({ children, className = '' }: { children: ReactNode, className?: string }) => {
  return (
    <motion.div 
      whileHover={{ y: -12 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={`glass-panel rounded-[3rem] p-10 relative overflow-hidden ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default function App() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-50% 0px -50% 0px' }
    );

    const sections = document.querySelectorAll('section[id]');
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-[#000000] text-[#F5F5F5] selection:bg-[#FF6600] selection:text-[#000000] min-h-screen relative overflow-hidden font-body bg-gradient-mesh">
      {/* Background glowing orbs */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[20%] left-[10%] w-[600px] h-[600px] bg-[#FF6600]/10 rounded-full blur-[160px]"></div>
        <div className="absolute bottom-[20%] right-[10%] w-[500px] h-[500px] bg-[#CC5200]/5 rounded-full blur-[140px]"></div>
      </div>

      <div className="relative z-10">
        {/* Navbar */}
        <nav className="fixed top-0 w-full z-[100] bg-[#000000]/90 backdrop-blur-md border-b border-white/5">
          <div className="flex justify-between items-center max-w-7xl mx-auto px-6 md:px-8 py-4 md:py-6">
            <div className="text-2xl md:text-3xl font-bold text-white font-headline z-50">Pulse Renders</div>
            
            <div className="hidden lg:flex items-center gap-12 font-body text-[11px] uppercase tracking-[0.25em] font-medium">
              {[
                { name: 'WORK', href: '#work' },
                { name: 'SERVICES', href: '#services' },
                { name: 'TEAM', href: '#team' },
                { name: 'METRICS', href: '#metrics' },
                { name: 'TESTIMONIALS', href: '#testimonials' },
              ].map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`relative pb-1 transition-colors after:content-[''] after:absolute after:w-full after:h-[1px] after:bottom-0 after:left-0 after:bg-[#FF6600] after:origin-bottom-right after:transition-transform after:duration-300 after:ease-[cubic-bezier(0.25,1,0.5,1)] hover:after:scale-x-100 hover:after:origin-bottom-left ${
                    activeSection === link.href.substring(1)
                      ? 'text-[#FF6600] after:scale-x-100'
                      : 'text-white/70 hover:text-[#FF6600] after:scale-x-0'
                  }`}
                >
                  {link.name}
                </a>
              ))}
            </div>

            <div className="flex items-center gap-4 z-50">
              <a 
                href="#contact"
                className="bg-gradient-to-br from-[#FF9D4D] to-[#E65C00] text-[#1A1A1A] px-5 py-2.5 md:px-8 md:py-3 rounded-full font-bold transition-all text-[10px] md:text-[11px] tracking-[0.2em] uppercase hover:brightness-110 shadow-[0_0_15px_rgba(255,102,0,0.2)] inline-block"
              >
                ENQUIRE
              </a>
              <button 
                className="lg:hidden text-white p-2 hover:text-[#FF6600] transition-colors"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </nav>

        {/* Mobile Menu Popup */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <>
              {/* Backdrop to close on click outside */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsMobileMenuOpen(false)}
                className="fixed inset-0 z-[150] bg-black/20 backdrop-blur-sm lg:hidden"
              />
              {/* Dropdown Menu */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: -10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -10 }}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                className="fixed top-20 right-6 w-56 z-[200] bg-[#0a0a0a] border border-white/10 rounded-2xl shadow-2xl flex flex-col overflow-hidden lg:hidden origin-top-right"
              >
                <div className="flex flex-col py-2">
                  {[
                    { name: 'WORK', href: '#work' },
                    { name: 'SERVICES', href: '#services' },
                    { name: 'TEAM', href: '#team' },
                    { name: 'METRICS', href: '#metrics' },
                    { name: 'TESTIMONIALS', href: '#testimonials' },
                  ].map((link, i) => (
                    <motion.a
                      key={link.name}
                      href={link.href}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`px-6 py-3 text-xs font-body tracking-[0.2em] uppercase transition-colors hover:bg-white/5 ${
                        activeSection === link.href.substring(1)
                          ? 'text-[#FF6600]'
                          : 'text-white/80 hover:text-[#FF6600]'
                      }`}
                    >
                      {link.name}
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Hero */}
        <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-24 overflow-hidden" id="hero">
          <div className="max-w-6xl mx-auto text-center relative z-10 mb-20">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-6xl md:text-[8rem] font-bold tracking-tighter leading-[0.9] text-white font-headline"
            >
              Crafting Digital <br/>
              <span className="text-[#FF6600] font-script normal-case text-[0.8em] block -mt-4 italic">Experiences</span>
              <span className="block -mt-4">That Matter</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="mt-10 text-lg md:text-xl text-white/50 max-w-2xl mx-auto font-body leading-relaxed"
            >
              Architecting the extraordinary through flawless 3D renders and pixel-perfect precision.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="inline-flex flex-col lg:flex-row items-center justify-center gap-y-2 lg:gap-y-0 lg:gap-x-3 mb-12 bg-transparent py-6 px-4 sm:px-12 mx-auto mt-12"
            >
              <span className="text-4xl sm:text-5xl md:text-6xl font-semibold text-white tracking-wider font-headline">
                We Create
              </span>
              <RotatingText
                texts={[
                  'Graphics', 
                  'VFX Designs', 
                  'Room Decors', 
                  '& Edit Videos', 
                  '3D Models'
                ]}
                mainClassName="text-[#FA6D38] italic font-display font-black overflow-hidden py-0.5 sm:py-1 md:py-2 text-4xl sm:text-5xl md:text-6xl drop-shadow-[0_0_20px_rgba(254,119,67,0.3)]"
                staggerFrom="first"
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: "-120%", opacity: 0 }}
                staggerDuration={0.04}
                transition={{ type: "spring", damping: 25, stiffness: 200, mass: 0.8 }}
                rotationInterval={3000}
              />
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-12"
            >
              <a className="group glass-panel px-12 py-5 rounded-2xl font-bold transition-all hover:border-[#FF6600]/60 flex items-center gap-3 uppercase text-[10px] tracking-widest text-white" href="#services">
                Explore Services
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-[#FF6600]" />
              </a>
              <a className="group border border-white/10 text-white/40 px-12 py-5 rounded-2xl font-bold transition-all hover:bg-white hover:text-black uppercase text-[10px] tracking-widest" href="#work">
                View Portfolio
              </a>
            </motion.div>
          </div>

          <div className="w-full max-w-7xl mx-auto px-4 relative mt-12">
            <div className="grid grid-cols-12 gap-8 items-center">
              <div className="col-span-12 md:col-span-8">
                <FloatingImage 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD064OJoTrpjmwhPA1QezlyUy1tnXB8X8yyEzDdfR9ebEiQTOCFFcpOT6bkLZXo5iQu8IhpGR7nST5GR3JAXc61tgFseMwlEbnffKhiiPTF5p_7GVw_hMx2-z7OGZ9XDlymA4c_zI33FfLnRldKZd2PZ4hdcVwzcj4g12K2g5ye7ah4qbTC6wm5IOnQj2JYxk_GrWnqrTitmCExm1a6UqaYzjOOQWEA62DiW6u35nIdijwN302vbKt7pERI1T4vQUY30znfYpuD69Y"
                  alt="high-end photorealistic 3D architectural render"
                  containerClassName="rotate-[-2deg]"
                  aspectRatioClassName="aspect-[16/9]"
                />
              </div>
              <div className="col-span-12 md:col-span-4">
                <FloatingImage 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDGe-lQTv1cAuek8i52HKCB1q_3BFpTPd11hHElP3iaLmnjKy6YOdGyb4BLOcpatGVO9cq7_vyCwJ8sYy06LpOK-1DGO17Ns-Wb8D2tz_0i7wG0Uy3sPW0X67fQpsM9XLZOXMB4Yces8wCUbsc2747U6cbE0svJzUS9TKkzTbT1pfhNX1NQyis34Zgk5IOsBUZSX8f_e87HoULROK09Oc1YOU4bRCNTbJ9b3UcMKu7rdcUDA5sACd_1E6gCkxMnWsaiSw7WbX7E_YM"
                  alt="tactile orange plastic material"
                  containerClassName="rotate-[4deg] translate-y-12"
                  aspectRatioClassName="aspect-square"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="py-40 px-8 max-w-7xl mx-auto relative" id="services">
          <div className="mb-24 space-y-4">
            <span className="text-[#FF6600] font-bold tracking-[0.4em] uppercase text-[10px]">Curation of Services</span>
            <h2 className="text-5xl md:text-7xl font-bold tracking-tight text-white leading-tight font-headline">
              Tailored Creative <br/><span className="italic font-script normal-case text-[0.9em] text-[#FF6600]">Solutions</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <GlassCard className="group">
              <div className="flex justify-between items-start mb-8">
                <div className="w-16 h-16 glass-panel rounded-2xl flex items-center justify-center">
                  <Video className="text-[#FF6600] w-8 h-8" />
                </div>
                <span className="text-[10px] text-white/20 uppercase tracking-widest pt-2">01. Service</span>
              </div>
              <h3 className="text-4xl font-bold mb-6 text-white font-headline italic">Video Editing</h3>
              <p className="text-white/40 text-lg leading-relaxed mb-10 font-body">Cinema-grade pacing and precise color science for global commercial projects.</p>
              <div className="h-80 rounded-2xl overflow-hidden mb-8 border border-white/5 bg-[#0A0A0A]">
                <img className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 opacity-80 group-hover:opacity-100" alt="cinematic video editing workspace" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAWZxK55t9dujhZ0hAxEJALCLE8M8i93j2WUSjl2AnERfgErkTVA2psLiSZRcVQqG-mok-spt61gVd1tRoTggk7tNalPlipVrN8yn9XSn6oGivAs61Nusmi-QCotaOJBiE58C1H-xa6Ek932iKSkNRdy3wT_pddKwoQ5XCdmthR0SToRIxFjbaiezPkjNF1xN8EUoXM_uUg8caNUxNFbHEPvOgJokWxsi6x_q5_NroPgzarXWYWWZF8RR-5bdQciaVn3GfK1zdOLYo"/>
              </div>
              <a className="flex items-center gap-2 text-[#FF6600] font-bold uppercase tracking-widest text-[10px]" href="#">
                View Details
                <ArrowRight className="w-4 h-4" />
              </a>
            </GlassCard>
            <GlassCard className="group mt-12 md:mt-0">
              <div className="flex justify-between items-start mb-8">
                <div className="w-16 h-16 glass-panel rounded-2xl flex items-center justify-center">
                  <Box className="text-[#FF6600] w-8 h-8" />
                </div>
                <span className="text-[10px] text-white/20 uppercase tracking-widest pt-2">02. Service</span>
              </div>
              <h3 className="text-4xl font-bold mb-6 text-white font-headline italic">3D Model Designing</h3>
              <p className="text-white/40 text-lg leading-relaxed mb-10 font-body">From organic characters to complex industrial assets with production-ready topology.</p>
              <div className="h-80 rounded-2xl overflow-hidden mb-8 border border-white/5 bg-[#0A0A0A]">
                <img className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 opacity-80 group-hover:opacity-100" alt="intricate 3D wireframe" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCZ6yWpq2lzFpSPczCVqMxcqWYjBbvsDfj6tY4b6DLf43yUSxgPpuyYcfAWA0qTGWSba7OKiQYn8IRXywz8PQjOMfZNw2bmv2fCerz1_2t30ZrdgjH8S1JJy_yn66-8tkKbzzL3UykKptdCDwGvRwki_sMG7LEGq1KTfdNJ3ReM4_HzPlm5hHDdcbv6IzanG7v3ZXQ_-93NFRRRCdfXhe8Fhl8xMxpepXx5OwDqO2mFcH6W0xLMTpAPvkgoKFtWPb5DE8QwXM1b8h0"/>
              </div>
              <a className="flex items-center gap-2 text-[#FF6600] font-bold uppercase tracking-widest text-[10px]" href="#">
                View Details
                <ArrowRight className="w-4 h-4" />
              </a>
            </GlassCard>
          </div>
        </section>

        {/* Exhibition */}
        <section className="py-40" id="work">
          <div className="max-w-7xl mx-auto px-8">
            <div className="text-center mb-32 space-y-4">
              <h2 className="text-5xl font-bold text-white font-headline italic">The Exhibition</h2>
              <div className="w-20 h-[1px] bg-[#FF6600] mx-auto opacity-30"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <TiltImage 
                className="group glass-panel p-4 rounded-[2rem] -rotate-2"
              >
                <div className="aspect-[4/5] rounded-[1.5rem] overflow-hidden mb-6">
                  <img className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt="abstract architectural render" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBeiLLWbVxJvluPXT26gq7gq33ZjM15ULJ_u24Tr5QJC6HJ3tRjI2bGDlcP_QIAwGOK_VBesOk9e7bAQ2qDqbBhKlmPo3oGbXJeVcQqG-DT9UyZ7p9tjt4mAGSskHwhUkOc00QkX7-yAUu2ERZLtzLUdvDseDwiEgW0gyw6ETo_RfSqD_H_3105v50XHZPgr7n9EIZ5-oHnqaDnb2IJ_GKwlIXU_MhM4cLqXKVCg8SQ3lUoAVEi1KQgR59cFCA69ZfiXP3xiW_zdMw"/>
                </div>
                <div className="px-2 pb-2">
                  <h4 className="text-xl font-bold text-white font-headline">Abstract Architecture</h4>
                  <p className="text-[#FF6600] font-script text-lg opacity-80 mt-1">Conceptual Study</p>
                </div>
              </TiltImage>
              <TiltImage 
                className="group glass-panel p-4 rounded-[2rem] translate-y-16"
              >
                <div className="aspect-[4/5] rounded-[1.5rem] overflow-hidden mb-6">
                  <img className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt="professional product shot" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBFG4vMsuwaTnxQYr6gmVdilRzTndgUJNtWdYOOFq82Q3_JWDqLJMDiFKvl-VccdbOMWkeYbJFIttYFaCE4gk7RsmDbEZHHoVvyGfwZd-Re5_-COqFmMMcfw4DciNv65ZlOxAKlM-iNaHVCHcUnjTV5kISYvz9_yWoo9DXhCclaTdRhPTgIhhcBk1R1QvBCaK7H58m4grITuMXb7XaIf26BQMeu2__Y8HENb9InbcnI7-HVUeOgH8FEbPf30B5SRWSoD9fnXCp8gE0"/>
                </div>
                <div className="px-2 pb-2">
                  <h4 className="text-xl font-bold text-white font-headline">Industrial Product</h4>
                  <p className="text-[#FF6600] font-script text-lg opacity-80 mt-1">Retail Visualization</p>
                </div>
              </TiltImage>
              <TiltImage 
                className="group glass-panel p-4 rounded-[2rem] rotate-2"
              >
                <div className="aspect-[4/5] rounded-[1.5rem] overflow-hidden mb-6">
                  <img className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt="surreal digital sculpture" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB-YSICsed_pGhZneEcDnf3XBZg13wQ-GmuSoVQuLuoAIsoT0mxOhzaTn5aD7-saRaTsfXQzp0b0z-n1pwPZqTBzq0vy0g-W3Ch9W4-5WpAqUlWZB_2ODNvVSbHBj6OuY4-eXYcVQjPKqX3JXsVGptVoh7lKaB015ZcYwKo0a3HqW5LCurip9vie52js62jnm3LaexXvtrN4B5iI8ta5coKeBW5ctfaTbr8E83Zr_HnbaI-GHADCzpx2-j3njYbe25Yv-X994w3gbA"/>
                </div>
                <div className="px-2 pb-2">
                  <h4 className="text-xl font-bold text-white font-headline">Kinetic Sculptures</h4>
                  <p className="text-[#FF6600] font-script text-lg opacity-80 mt-1">Artistic Commission</p>
                </div>
              </TiltImage>
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-40 px-8 max-w-7xl mx-auto relative overflow-hidden" id="team">
          <div className="mb-24 text-center">
            <h2 className="text-5xl md:text-[5.5rem] font-bold tracking-tight mb-8 text-white font-headline leading-none">
              Your ideas, <br/><span className="italic font-script normal-case text-[#FF6600] text-[0.8em]">guided by our hands.</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 relative">
            <motion.div 
              whileHover={{ y: -8 }}
              className="flex flex-col xl:flex-row gap-10 items-center bg-[#030303] border border-[#FF6600]/30 p-8 rounded-[3rem]"
            >
              <div className="w-full xl:w-56 aspect-square rounded-[2rem] overflow-hidden shrink-0 bg-[#000000]">
                <img className="w-full h-full object-cover grayscale" alt="portrait of Marcus Sterling" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC7XjPA7E9Q_7SlREFqruUuJFgsO3z5nEaykwcc969Tuzk0oOtWBuWYgI6YtXy20so9itHiYloFIkUFgZVoHdkIpaqeoGnUPWBDFkvxAV_Pq1oItCk6kPdv1Lb2tjk5CDafHsKRVBcT93qvN2nG8k1cAu03ES5H61__IjwulIEbh7pewVAvosUZCWxqEPPsH2YJvOEBbRBN--lNuQoDE4fOVbEdkAUuZ4XwM1KNCaSCPF5as_XUV6gU7hVYSgr5fhYY7lLP956xX3o"/>
              </div>
              <div className="flex-1 space-y-5">
                <div>
                  <span className="text-[#FF6600] font-bold uppercase tracking-[0.25em] text-[10px]">Principal Artist</span>
                  <h3 className="text-4xl font-bold mt-2 text-white font-headline italic">Marcus Sterling</h3>
                </div>
                <p className="text-white/50 leading-relaxed font-body text-sm">"Specializes at the intersection of procedural generation and organic physics."</p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <span className="px-5 py-2 border border-[#FF6600]/30 text-white/60 font-medium text-[9px] rounded-full uppercase tracking-widest bg-transparent">Color Grading</span>
                  <span className="px-5 py-2 border border-[#FF6600]/30 text-white/60 font-medium text-[9px] rounded-full uppercase tracking-widest bg-transparent">VFX</span>
                </div>
              </div>
            </motion.div>
            <motion.div 
              whileHover={{ y: -8 }}
              className="flex flex-col xl:flex-row gap-10 items-center bg-[#030303] border border-[#FF6600]/30 p-8 rounded-[3rem]"
            >
              <div className="w-full xl:w-56 aspect-square rounded-[2rem] overflow-hidden shrink-0 bg-[#000000]">
                <img className="w-full h-full object-cover grayscale" alt="portrait of Elena Voss" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAItjkgFkKsEdYW1Hvt-3yp6Vis_gpGcTQjjRL4u2Q_pj3tJY-Dj8oqhv9jxJKMkWIfgVFQj0PgqzXZ-8f6wXZHVb2KJOn1-Ud9gtMFYmiFMRN6PrRJT1s_gLFaxlh_01YTQg8G0oVANS1Op-XUn0hlzFrl9AUDDNprYQjKAeRPMZO5kivy0qv8-gBt0GAZoU0EXL-ewOUFy4DW3EYXqpN36CHdphxJKEdkUok12HcdEITA-5hbMH_fHVRs386QZHtXLbsrBZpPXJI"/>
              </div>
              <div className="flex-1 space-y-5">
                <div>
                  <span className="text-[#FF6600] font-bold uppercase tracking-[0.25em] text-[10px]">Lead Motion Director</span>
                  <h3 className="text-4xl font-bold mt-2 text-white font-headline italic">Elena Voss</h3>
                </div>
                <p className="text-white/50 leading-relaxed font-body text-sm">"Her work has defined the visual language for global technology giants."</p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <span className="px-5 py-2 border border-[#FF6600]/30 text-white/60 font-medium text-[9px] rounded-full uppercase tracking-widest bg-transparent">Cinema 4D</span>
                  <span className="px-5 py-2 border border-[#FF6600]/30 text-white/60 font-medium text-[9px] rounded-full uppercase tracking-widest bg-transparent">Motion</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Metrics */}
        <section className="py-32" id="metrics">
          <div className="max-w-7xl mx-auto px-8">
            <div className="glass-panel rounded-[4rem] p-16 grid grid-cols-1 md:grid-cols-3 gap-16 text-center">
              <div className="space-y-2">
                <div className="text-7xl font-bold text-white font-headline">500<span className="text-[#FF6600] font-script text-4xl ml-1">+</span></div>
                <p className="text-white/40 font-bold tracking-[0.4em] uppercase text-[10px]">Happy Clients</p>
              </div>
              <div className="space-y-2 relative">
                <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-white/5 hidden md:block"></div>
                <div className="text-7xl font-bold text-white font-headline">1000<span className="text-[#FF6600] font-script text-4xl ml-1">+</span></div>
                <p className="text-white/40 font-bold tracking-[0.4em] uppercase text-[10px]">Projects Done</p>
                <div className="absolute right-0 top-0 bottom-0 w-[1px] bg-white/5 hidden md:block"></div>
              </div>
              <div className="space-y-2">
                <div className="text-7xl font-bold text-white font-headline">10<span className="text-[#FF6600] font-script text-4xl ml-1">+</span></div>
                <p className="text-white/40 font-bold tracking-[0.4em] uppercase text-[10px]">Years Studio</p>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-40 px-8 max-w-7xl mx-auto" id="testimonials">
          <div className="text-center mb-24">
            <span className="text-[#FF6600] font-bold tracking-[0.4em] uppercase text-[10px]">Reviews</span>
            <h2 className="text-5xl font-bold text-white mt-4 font-headline italic">What Clients Say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <GlassCard className="space-y-8 p-10 rounded-[3rem]">
              <div className="flex text-[#FF6600] gap-0.5">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-lg italic text-white/60 leading-relaxed font-body styled-quote-open">The level of detail is unlike anything we've seen. They elevate the entire concept.</p>
              <div className="pt-6 border-t border-white/5">
                <div className="font-bold text-white font-headline italic">Sarah Jenkins</div>
                <div className="text-[#FF6600] text-[9px] uppercase tracking-widest mt-1">Creative Director, NeoFlow</div>
              </div>
            </GlassCard>
            <GlassCard className="space-y-8 p-10 rounded-[3rem] -translate-y-4 border-b-4 border-b-[#FF6600]/30">
              <div className="flex text-[#FF6600] gap-0.5">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-lg italic text-white/60 leading-relaxed font-body styled-quote-open">Delivered complex models ahead of schedule. Technically sound and stunning.</p>
              <div className="pt-6 border-t border-white/5">
                <div className="font-bold text-white font-headline italic">Robert Chen</div>
                <div className="text-[#FF6600] text-[9px] uppercase tracking-widest mt-1">Head of Design, AeroMotiv</div>
              </div>
            </GlassCard>
            <GlassCard className="space-y-8 p-10 rounded-[3rem]">
              <div className="flex text-[#FF6600] gap-0.5">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-lg italic text-white/60 leading-relaxed font-body styled-quote-open">Their motion design gave our brand personality. A core part of our UI now.</p>
              <div className="pt-6 border-t border-white/5">
                <div className="font-bold text-white font-headline italic">Lila Montagu</div>
                <div className="text-[#FF6600] text-[9px] uppercase tracking-widest mt-1">Founder, Aura Tech</div>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* Contact Section */}
        <ContactSection />

        {/* Footer */}
        <footer className="bg-[#000000]/90 backdrop-blur-xl w-full pt-24 pb-12 border-t border-white/5">
          <div className="flex flex-col md:flex-row justify-between items-start gap-12 max-w-7xl mx-auto px-12">
            <div className="w-full md:w-1/2 space-y-6">
              <div className="text-2xl md:text-3xl font-bold text-white font-headline">Pulse Renders</div>
              <p className="text-white/40 text-sm font-body max-w-xs leading-relaxed">
                Architecting the extraordinary through flawless 3D renders and pixel-perfect precision.
              </p>
            </div>
            <div className="w-full md:w-1/2 grid grid-cols-2 gap-12 font-body text-[10px] leading-relaxed tracking-[0.2em] uppercase font-semibold">
              <div className="space-y-10">
                <h4 className="text-white/20">Navigation</h4>
                <ul className="space-y-6 text-white/60">
                  <li><a className="hover:text-[#FF6600] transition-colors" href="#services">Services</a></li>
                  <li><a className="hover:text-[#FF6600] transition-colors" href="#work">Work</a></li>
                  <li><a className="hover:text-[#FF6600] transition-colors" href="#team">Team</a></li>
                  <li><a className="hover:text-[#FF6600] transition-colors" href="#">Process</a></li>
                </ul>
              </div>
              <div className="space-y-10">
                <h4 className="text-white/20">Socials</h4>
                <ul className="space-y-6 text-white/60">
                  <li><a className="hover:text-[#FF6600] transition-colors flex items-center gap-2" href="#">Instagram <ArrowUpRight className="w-3 h-3" /></a></li>
                  <li><a className="hover:text-[#FF6600] transition-colors flex items-center gap-2" href="#">LinkedIn <ArrowUpRight className="w-3 h-3" /></a></li>
                  <li><a className="hover:text-[#FF6600] transition-colors flex items-center gap-2" href="#">Behance <ArrowUpRight className="w-3 h-3" /></a></li>
                  <li><a className="hover:text-[#FF6600] transition-colors" href="#">Twitter</a></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-12 mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-white/20 text-[10px] uppercase tracking-[0.3em] font-body">© 2026 Pulse Render Studio. All Rights Reserved.</div>
            <div className="text-xl font-bold text-white/10 tracking-tighter font-headline">PULSE</div>
          </div>
        </footer>

        {/* Chat Widget */}
        <ChatWidget />
      </div>
    </div>
  );
}
