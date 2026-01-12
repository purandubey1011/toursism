import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, ChevronRight, Phone, Mail, Instagram, Facebook, X } from 'lucide-react';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeSection, setActiveSection] = useState('home');

  const slides = [
    {
      image: "/assets/enfield.png",
      heading: <>Discover The<br /><span className="text-gradient">Untold Stories</span></>,
      paragraph: "Navigate through some of the world's highest motorable roads, where every turn reveals breathtaking vistas of the mighty Himalayas"
    },
    {
      image: "/assets/sikkim.jpg",
      heading: <>Explore The<br /><span className="text-gradient">Silk Route</span></>,
      paragraph: "Immerse yourself in the vibrant traditions and ancient heritage of the Seven Sisters, connecting hearts across the nation."
    },
    {
      image: "/assets/arunachalPradesh.jpg",
      heading: <>Journey To The<br /><span className="text-gradient">Wild Frontier</span></>,
      paragraph: "From lush tropical rainforests to snow-capped peaks, experience the raw, untouched beauty of India's frontier."
    }
  ];

  // Auto-slide effect
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  // Handle scroll effect for navbar and section tracking
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Track active section
      const sections = ['home', 'experiences', 'about', 'gallery', 'register'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          // Check if the section is roughly in the middle of the viewport
          return rect.top <= 150 && rect.bottom >= 150;
        }
        return false;
      });

      if (current) {
        setActiveSection(current);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollToggle = () => {
    const scrollHeight = document.documentElement.scrollHeight;
    const windowHeight = window.innerHeight;
    const currentScroll = window.scrollY;

    if (currentScroll < (scrollHeight - windowHeight) / 2) {
      window.scrollTo({ top: scrollHeight, behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const customStyles = `
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;900&display=swap');
    
    :root {
      --primary: rgb(16, 123, 79); 
      --primary-hover: rgb(21, 145, 95);
      --background: #ffffff;
      --card: #f9fafb;
      --text-dark: #111827;
      --text-muted: #4b5563;
    }

    body {
      font-family: 'Inter', sans-serif;
      background-color: var(--background);
      color: var(--text-dark);
    }

    .font-display {
      font-family: 'Inter', sans-serif;
    }

    .text-gradient {
      background: linear-gradient(to right, rgb(16, 123, 79), rgb(34, 197, 94));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .bg-gradient-primary {
      background: linear-gradient(135deg, rgb(16, 123, 79) 0%, rgb(10, 80, 52) 100%);
    }

    .glow-primary {
      box-shadow: 0 0 20px rgba(16, 123, 79, 0.2);
    }

    .glow-primary-intense {
      box-shadow: 0 0 30px rgba(16, 123, 79, 0.4);
    }

    .noise-overlay {
      position: relative;
    }

    .noise-overlay::before {
      content: "";
      position: absolute;
      inset: 0;
      background-image: url("https://www.transparenttextures.com/patterns/white-diamond.png");
      opacity: 0.1;
      pointer-events: none;
    }

    html {
      scroll-behavior: smooth;
    }
  `;

  const circuits = [
    { id: 1, title: "MITHUN", subtitle: "Arunachal–Assam–Meghalaya Circuit", image: "/assets/mithun-himalaya.png" },
    { id: 2, title: "Women-Only Drive", subtitle: "Assam-Arunachal-Meghalaya", image: "/assets/womenCarDrive.png" },
    { id: 3, title: "Women-Only Drive", subtitle: "Assam-Meghalaya", image: "/assets/womenOnlyDrive.png" },
    { id: 4, title: "Women-Only Drive", subtitle: "Assam-Nagaland-Meghalaya", image: "/assets/womenOnyDrive2.png" },
    { id: 5, title: "RED PANDA", subtitle: "Sikkim Circuit", image: "/assets/redPanda.png" }
  ];

  const galleryItems = [
    { 
      name: "Sikkim", 
      img: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&q=80&w=1000",
      description: "Gurudongmar Lake"
    },
    { 
      name: "Arunachal Pradesh", 
      img: "https://media.gettyimages.com/id/93000167/photo/the-chimmey-monastery-visited-by-tibetan-spritual-leader-the-dalai-lama-is-seen-in-tawang-in.jpg?s=612x612&w=0&k=20&c=hwHaVHpwrSdf6IoZdmVba2uqXVZhqHI-ZTXITwco4uc=",
      description: "Tawang Monastery"
    },
    { 
      name: "Meghalaya", 
      img: "https://media.gettyimages.com/id/640375354/photo/living-root-bridge.jpg?s=612x612&w=0&k=20&c=s5PXlMGcEnBLPSBJPYec9HgJ9UrXdIcYH2A4TyJDAi4=",
      description: "Living Root Bridge"
    },
    { 
      name: "Assam", 
      img: "https://media.gettyimages.com/id/1211749825/photo/tea-garden-against-foggy-mountains.jpg?s=612x612&w=0&k=20&c=rJnn7_jHZqprvI2bT65PH55_4Fy5ae_LUH3-ZL-DFQQ=",
      description: "Tea Gardens of Upper Assam"
    },
    { 
      name: "Nagaland", 
      img: "https://t3.ftcdn.net/jpg/04/32/18/42/240_F_432184207_8FwHrrkZCGMjzMnWcduYdOQ1cfKfeDAc.jpg",
      description: "Surreal Dzukou Valley"
    },
    { 
      name: "Manipur", 
      img: "https://media.gettyimages.com/id/92601889/photo/lok-tak-lake-manipur-india.jpg?s=612x612&w=0&k=20&c=mwKZefC6lZemTv8mkNwJpCWFbaxmcK6NFG_KY0Y7I2U=",
      description: "Loktak Floating Lake"
    },
    { 
      name: "Mizoram", 
      img: "https://media.gettyimages.com/id/1358995355/photo/high-angle-view-of-buildings-in-city-against-sky-aizawl-mizoram-india.jpg?s=612x612&w=0&k=20&c=wRZ_4NjKodiYS-ggyqk-4OZ63paDL3i1x1lSmUnIYYk=",
      description: "The Hills of Aizawl"
    },
    { 
      name: "Tripura", 
      img: "https://media.gettyimages.com/id/982596224/photo/ujjayanta-palace.jpg?s=612x612&w=0&k=20&c=mr_Z8gKhDZIJFlv6E_1GU7WDZKrLpL7QpD1UHfe-Zcs=",
      description: "Ujjayanta Palace"
    },
  ];

  const navItems = [
    { name: 'Home', id: 'home' },
    { name: 'Circuits', id: 'experiences' },
    { name: 'About', id: 'about' },
    { name: 'Gallery', id: 'gallery' },
    { name: 'Register', id: 'register' }
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <style>{customStyles}</style>

      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 border-b-2 transition-all duration-300 ${scrolled ? 'bg-white/90 border-emerald-700 backdrop-blur-md' : 'bg-transparent border-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <a href="#home" className="group relative flex items-center justify-center py-2 px-4 transition-transform active:scale-95">
              <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none">
                <svg 
                  viewBox="0 0 100 100" 
                  className={`w-16 h-16 opacity-30 transition-all duration-500 group-hover:rotate-90 group-hover:opacity-20 ${scrolled ? 'text-gray-900' : 'text-white'}`}
                >
                  <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="2" fill="none" strokeDasharray="8 4" />
                  <circle cx="50" cy="50" r="30" stroke="currentColor" strokeWidth="1" fill="none" />
                  <path d="M50 5 L50 95 M5 50 L95 50 M18 18 L82 82 M18 82 L82 18" stroke="currentColor" strokeWidth="0.5" />
                </svg>
              </div>

              <div className="relative z-10 flex flex-col items-center">
                <span className={`font-display font-black text-xl tracking-[0.1em] transition-colors duration-300 ${scrolled ? 'text-gray-900' : 'text-white'}`}>
                  NORTH<span className="text-[rgb(16,123,79)]">EAST</span>
                </span>
                <div className="flex items-center gap-2 w-full">
                  <div className={`h-[1px] flex-grow transition-colors ${scrolled ? 'bg-gray-300' : 'bg-white/30'}`}></div>
                  <span className={`text-[10px] font-bold uppercase tracking-[0.3em] transition-colors ${scrolled ? 'text-gray-500' : 'text-white/80'}`}>
                    On Wheels
                  </span>
                  <div className={`h-[1px] flex-grow transition-colors ${scrolled ? 'bg-gray-300' : 'bg-white/30'}`}></div>
                </div>
              </div>
            </a>
            
            <ul className="hidden md:flex items-center gap-8">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.name}>
                    <a 
                      href={`#${item.id}`} 
                      className={`relative font-display text-sm font-semibold uppercase tracking-wider transition-colors duration-300 py-1 ${
                        isActive 
                          ? 'text-[rgb(16,123,79)]' 
                          : scrolled ? 'text-gray-600 hover:text-[rgb(16,123,79)]' : 'text-white/80 hover:text-white'
                      }`}
                    >
                      {item.name}
                      {isActive && (
                        <motion.div 
                          layoutId="activeNav"
                          className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[rgb(16,123,79)] rounded-full"
                          initial={false}
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>

            <button 
              className={`md:hidden p-2 transition-colors ${scrolled ? 'text-gray-900' : 'text-white'}`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-b border-emerald-700/20 p-4 space-y-4">
            {navItems.map((item) => (
              <a 
                key={item.name}
                href={`#${item.id}`}
                className={`block font-display text-sm font-semibold uppercase tracking-wider ${activeSection === item.id ? 'text-[rgb(16,123,79)]' : 'text-gray-800'}`}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section with Carousel */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
        <div className="absolute inset-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5 }}
              className="absolute inset-0"
            >
              <img 
                alt={`Northeast expedition`} 
                className="w-full h-full object-cover grayscale-[40%]" 
                src={slides[currentSlide].image} 
              />
              <div className="absolute inset-0 bg-black/40"></div>
            </motion.div>
          </AnimatePresence>
        </div>
        
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-white/10 pointer-events-none"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-[rgb(16,123,79)]/20 to-transparent pointer-events-none"></div>

        <div className="relative z-10 text-center px-4 max-w-5xl">
          <div className="flex items-center justify-center gap-6 sm:gap-10 mb-6 mt-12">
            <div className="bg-transparent p-2 rounded-lg backdrop-blur-sm">
              <img alt="North East On Wheels" className="w-32 sm:w-40 lg:w-32" src="/assets/heroleft.png" />
            </div>
            <div className="bg-transparent p-2 rounded-lg backdrop-blur-sm">
              <img alt="Women On Wheels" className="w-32 sm:w-40 lg:w-32" src="/assets/herowomen.png" />
            </div>
          </div>
          
          <p className="font-display text-lg sm:text-xl font-bold uppercase tracking-[0.3em] text-[rgb(16,123,79)] mb-4">
            April 2026
          </p>

          <div className="h-[260px] sm:h-[220px] md:h-[280px] flex flex-col items-center justify-start overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -50 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
              >
                <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-black uppercase text-white mb-6 leading-tight tracking-wide drop-shadow-lg">
                  {slides[currentSlide].heading}
                </h1>
                <p className="text-lg sm:text-xl text-white mb-8 max-w-2xl mx-auto drop-shadow-md">
                  {slides[currentSlide].paragraph}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <a href="#register" className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-primary text-white font-display font-bold uppercase tracking-wider rounded-full glow-primary hover:glow-primary-intense hover:scale-105 transition-all duration-300">
            Register Now <ChevronRight size={20} />
          </a>

          <div className="flex justify-center gap-3 mt-8">
            {slides.map((_, index) => (
              <button 
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-3 rounded-full transition-all duration-300 ${currentSlide === index ? 'bg-[rgb(16,123,79)] w-8' : 'bg-white/40 w-3'}`}
              ></button>
            ))}
          </div>
        </div>
      </section>

      {/* STICKY MOUSE INDICATOR - Always visible & Functional */}
      <motion.div 
        onClick={handleScrollToggle}
        className="fixed bottom-8 right-8 cursor-pointer z-[60] group flex flex-col items-center"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div className={`w-6 h-10 border-2 rounded-full flex justify-center p-1.5 transition-all duration-300 ${scrolled ? 'border-[rgb(16,123,79)] bg-white/80 shadow-lg' : 'border-white/50 bg-black/20'} backdrop-blur-sm`}>
          <motion.div 
            animate={{ 
              y: [0, 15, 0],
              opacity: [1, 0.5, 1]
            }}
            transition={{ 
              duration: 2, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
            className="w-1.5 h-2.5 bg-[rgb(16,123,79)] rounded-full"
          />
        </div>
        <div className={`mt-2 px-2 py-0.5 rounded text-[8px] font-bold uppercase tracking-widest transition-all duration-300 ${scrolled ? 'text-[rgb(16,123,79)] bg-white/80' : 'text-white/40 bg-black/20'} backdrop-blur-sm`}>
          {activeSection === 'register' ? 'To Top' : 'To Bottom'}
        </div>
      </motion.div>

      {/* Circuits Section */}
      <section id="experiences" className="py-20 sm:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black uppercase text-gray-900 mb-4">
              2026 <span className="text-gradient">Circuits</span>
            </h2>
            <div className="w-24 h-1.5 bg-gradient-primary mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            {circuits.slice(0, 2).map((item) => (
              <div key={item.id} className="group relative rounded-2xl overflow-hidden cursor-pointer aspect-[16/9] shadow-lg">
                <img alt={item.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src={item.image} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none"></div>
                <div className="absolute inset-0 border-2 border-[rgb(16,123,79)]/30 rounded-2xl group-hover:border-[rgb(16,123,79)] transition-colors"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-[rgb(16,123,79)] font-display text-sm font-bold uppercase tracking-wider mb-1">{item.subtitle}</p>
                  <h3 className="font-display text-2xl font-bold text-white uppercase tracking-wide">{item.title}</h3>
                </div>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {circuits.slice(2).map((item) => (
              <div key={item.id} className="group relative rounded-2xl overflow-hidden cursor-pointer aspect-[4/3] shadow-lg">
                <img alt={item.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src={item.image} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute inset-0 border-2 border-[rgb(16,123,79)]/30 rounded-2xl group-hover:border-[rgb(16,123,79)] transition-colors"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-[rgb(16,123,79)] font-display text-sm font-bold uppercase tracking-wider mb-1">{item.subtitle}</p>
                  <h3 className="font-display text-xl font-bold text-white uppercase tracking-wide">{item.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="py-16 sm:py-24 bg-gray-50/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-black uppercase text-gray-900 mb-4">
              Experience The <span className="text-gradient">Adventure</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-primary mx-auto rounded-full"></div>
          </div>
          <div className="relative rounded-2xl overflow-hidden border-2 border-[rgb(16,123,79)]/30 shadow-2xl shadow-[rgb(16,123,79)]/10">
            <div className="aspect-video">
              <iframe 
                src="https://www.youtube.com/embed/Y1k6hxSKx3o" 
                title="NorthEast OnWheels Expedition" 
                className="w-full h-full"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 sm:py-32 bg-gray-50 relative noise-overlay">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <div className="w-64 sm:w-80 mx-auto mb-8 bg-gray-50 rounded-xl flex items-center justify-center">
              <img alt="Amazing Namaste Foundation" className="w-64 sm:w-80 mx-auto" src="/assets/ANF.png" />
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black uppercase text-gray-900 mb-4">
              Amazing <span className="text-gradient">Namaste Foundation</span>
            </h2>
            <div className="w-24 h-1.5 bg-gradient-primary mx-auto rounded-full"></div>
          </div>

          <div className="max-w-4xl mx-auto text-center mb-16">
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              We are a Section 8 company dedicated to its core objective to promote the rich cultural heritage and tourism potential of North East to India. Beyond the adventure, this is a non-profit mission for national unity, bringing our shared heritage to the forefront of <span className="text-[rgb(16,123,79)] font-semibold">One People, One Nation</span>.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              The foundation organizes expeditions, events and cultural initiatives to bridge the gap between the North East and the rest of India, often operating under the <span className="text-[rgb(16,123,79)] font-semibold">"Dekho Apna Desh"</span> initiative.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { val: "7", label: "Days of Adventure" },
              { val: "17,982", label: "Feet Max Altitude" },
              { val: "1,200+", label: "Kilometers Journey" },
              { val: "5", label: "Mountain Passes" }
            ].map((stat, i) => (
              <div key={i} className="bg-white border-t-4 border-[rgb(16,123,79)] rounded-xl p-6 text-center shadow-md">
                <p className="font-display text-4xl sm:text-5xl font-black text-[rgb(16,123,79)] mb-2">{stat.val}</p>
                <p className="text-sm text-gray-500 uppercase tracking-wider">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 sm:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black uppercase text-gray-900 mb-4">
              Adventure <span className="text-gradient">Awaits</span>
            </h2>
            <div className="w-24 h-1.5 bg-gradient-primary mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {galleryItems.map((item, i) => (
              <div key={i} className="relative aspect-[4/3] rounded-xl overflow-hidden group cursor-pointer shadow-md">
                <img alt={item.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src={item.img} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute inset-0 border-2 border-[rgb(16,123,79)]/20 rounded-xl group-hover:border-[rgb(16,123,79)] transition-colors"></div>
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="font-display text-lg font-bold text-white uppercase tracking-wide leading-tight">{item.name}</p>
                  <p className="font-display text-[10px] text-emerald-400 uppercase tracking-widest font-semibold opacity-0 group-hover:opacity-100 transition-opacity">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Registration Form */}
      <section id="register" className="py-20 sm:py-32 bg-gray-50 relative noise-overlay">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black uppercase text-gray-900 mb-4">
              Join The <span className="text-gradient">Pack</span>
            </h2>
            <div className="w-24 h-1.5 bg-gradient-primary mx-auto rounded-full"></div>
          </div>

          <div className="max-w-2xl mx-auto">
            <form 
              className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100" 
              onSubmit={(e) => {
                e.preventDefault();
                const modal = document.getElementById('success-modal');
                if (modal) modal.style.display = 'flex';
              }}
            >
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-display font-semibold uppercase tracking-wide text-gray-700 mb-2">Full Name</label>
                  <input className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-100 rounded-xl text-gray-900 focus:border-[rgb(16,123,79)] focus:outline-none focus:bg-white transition-all" placeholder="Enter your full name" required type="text" />
                </div>
                <div>
                  <label className="block text-sm font-display font-semibold uppercase tracking-wide text-gray-700 mb-2">Email Address</label>
                  <input className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-100 rounded-xl text-gray-900 focus:border-[rgb(16,123,79)] focus:outline-none focus:bg-white transition-all" placeholder="your@email.com" required type="email" />
                </div>
                <div>
                  <label className="block text-sm font-display font-semibold uppercase tracking-wide text-gray-700 mb-2">Phone Number</label>
                  <input className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-100 rounded-xl text-gray-900 focus:border-[rgb(16,123,79)] focus:outline-none focus:bg-white transition-all" placeholder="+91 98765 43210" required type="tel" />
                </div>
                <div>
                  <label className="block text-sm font-display font-semibold uppercase tracking-wide text-gray-700 mb-2">Riding Experience</label>
                  <select className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-100 rounded-xl text-gray-900 focus:border-[rgb(16,123,79)] focus:outline-none focus:bg-white transition-all" required>
                    <option value="">Select your experience level</option>
                    <option value="beginner">Beginner (Less than 1 year)</option>
                    <option value="intermediate">Intermediate (1-3 years)</option>
                    <option value="experienced">Experienced (3-5 years)</option>
                    <option value="expert">Expert (5+ years)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-display font-semibold uppercase tracking-wide text-gray-700 mb-2">Message (Optional)</label>
                  <textarea rows="4" className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-100 rounded-xl text-gray-900 focus:border-[rgb(16,123,79)] focus:outline-none focus:bg-white transition-all resize-none" placeholder="Tell us about yourself..."></textarea>
                </div>
                <button type="submit" className="w-full py-4 bg-gradient-primary text-white font-display font-bold uppercase tracking-wider rounded-xl hover:scale-[1.02] hover:shadow-xl hover:shadow-emerald-900/30 transition-all duration-300">
                  Submit Registration
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Success Modal */}
      <div id="success-modal" className="fixed inset-0 z-[200] hidden items-center justify-center bg-gray-900/60 backdrop-blur-sm p-4">
        <div className="bg-white border-2 border-[rgb(16,123,79)] rounded-2xl p-8 max-w-sm w-full text-center shadow-2xl">
          <div className="w-16 h-16 bg-[rgb(16,123,79)]/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <ChevronRight className="text-[rgb(16,123,79)] rotate-90" size={32} />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">Success!</h3>
          <p className="text-gray-600 mb-6">Your registration has been submitted. We'll contact you soon.</p>
          <button 
            onClick={() => document.getElementById('success-modal').style.display = 'none'}
            className="w-full py-3 bg-[rgb(16,123,79)] text-white font-bold rounded-lg hover:bg-emerald-800 transition-colors"
          >
            Close
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="py-12 bg-white border-t-2 border-[rgb(16,123,79)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 text-center md:text-left">
            <div>
              <h3 className="font-display font-bold text-xl text-gray-900 mb-4">NORTHEAST<span className="text-[rgb(16,123,79)]">ONWHEELS</span></h3>
              <p className="text-gray-500 text-sm">Promoting the rich cultural heritage and tourism potential of North East to India.</p>
            </div>
            <div>
              <h4 className="font-display font-bold uppercase text-gray-900 mb-4 text-sm">Contact</h4>
              <div className="space-y-2 text-gray-500 text-sm">
                <p className="flex items-center justify-center md:justify-start gap-2">
                  <Phone size={16} className="text-[rgb(16,123,79)]" /> +91 98765 43210
                </p>
                <p className="flex items-center justify-center md:justify-start gap-2">
                  <Mail size={16} className="text-[rgb(16,123,79)]" /> Hello@NorthEastOnWheels.com
                </p>
              </div>
            </div>
            <div>
              <h4 className="font-display font-bold uppercase text-gray-900 mb-4 text-sm">Follow Us</h4>
              <div className="flex justify-center md:justify-start gap-4">
                <a href="#" className="text-gray-400 hover:text-[rgb(16,123,79)] transition-colors">
                  <Instagram size={24} />
                </a>
                <a href="#" className="text-gray-400 hover:text-[rgb(16,123,79)] transition-colors">
                  <Facebook size={24} />
                </a>
              </div>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-100 text-center">
            <p className="text-gray-400 text-xs">© 2026 NorthEast OnWheels, Amazing Namaste Foundation. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;