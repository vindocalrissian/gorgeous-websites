/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { 
  ArrowRight, 
  ChevronRight, 
  Star, 
  Zap, 
  Shield, 
  Layout, 
  MousePointer2,
  Menu,
  X,
  CheckCircle2,
  Quote
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// --- Components ---

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between w-full px-8 py-6">
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 bg-indigo-600 rounded-sm flex items-center justify-center">
          <div className="w-2 h-2 bg-white rounded-full" />
        </div>
        <span className="font-bold text-xl tracking-tight text-zinc-900">MonoRivo</span>
      </div>
      
      <div className="hidden md:flex items-center bg-white/80 backdrop-blur-sm border border-zinc-200 rounded-full px-6 py-2 gap-8 shadow-sm">
        {["Services", "Pricing", "About", "Contact us"].map((item) => (
          <a key={item} href={`#${item.toLowerCase()}`} className="text-sm font-medium text-zinc-600 hover:text-zinc-900 transition-colors">
            {item}
          </a>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden sm:flex items-center gap-1 text-sm font-medium text-zinc-500 cursor-pointer hover:text-zinc-900">
          <span>English</span>
          <ChevronRight className="w-4 h-4 rotate-90" />
        </div>
        <button className="flex items-center gap-2 bg-zinc-900 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-zinc-800 transition-all group">
          <div className="w-5 h-5 bg-white/20 rounded-full flex items-center justify-center group-hover:bg-white/30 transition-colors">
            <ChevronRight className="w-3 h-3" />
          </div>
          Let's Connect
        </button>
      </div>
    </nav>
  );
};

const FeatureCard = ({ icon: Icon, title, description }: { icon: any, title: string, description: string }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="p-8 bg-white border border-zinc-100 rounded-3xl shadow-sm hover:shadow-md transition-all"
  >
    <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center mb-6">
      <Icon className="w-6 h-6 text-indigo-600" />
    </div>
    <h3 className="text-xl font-semibold mb-3 text-zinc-900">{title}</h3>
    <p className="text-zinc-500 leading-relaxed text-sm">{description}</p>
  </motion.div>
);

const TestimonialCarousel = () => {
  const testimonials = [
    {
      name: "Sarah Jenkins",
      role: "CEO at TechFlow",
      content: "MonoRivo transformed our bounce rate from 65% to 22% in just three months. Their design isn't just pretty; it's a conversion machine.",
      image: "https://picsum.photos/seed/sarah/100/100"
    },
    {
      name: "Marcus Thorne",
      role: "Founder of Bloom",
      content: "The attention to detail is unmatched. They understood our brand vision and translated it into a digital experience that our customers love.",
      image: "https://picsum.photos/seed/marcus/100/100"
    },
    {
      name: "Elena Rodriguez",
      role: "Marketing Director",
      content: "Working with MonoRivo was the best investment we made this year. Our sales have increased by 40% since the new site launch.",
      image: "https://picsum.photos/seed/elena/100/100"
    }
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative overflow-hidden py-12">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="max-w-3xl mx-auto text-center px-6"
        >
          <Quote className="w-12 h-12 text-indigo-200 mx-auto mb-8" />
          <p className="text-2xl md:text-3xl font-medium text-zinc-800 leading-tight mb-8">
            "{testimonials[current].content}"
          </p>
          <div className="flex items-center justify-center gap-4">
            <img 
              src={testimonials[current].image} 
              alt={testimonials[current].name} 
              className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm"
              referrerPolicy="no-referrer"
            />
            <div className="text-left">
              <div className="font-bold text-zinc-900">{testimonials[current].name}</div>
              <div className="text-sm text-zinc-500">{testimonials[current].role}</div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
      
      <div className="flex justify-center gap-2 mt-8">
        {testimonials.map((_, idx) => (
          <button 
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`w-2 h-2 rounded-full transition-all ${current === idx ? 'w-8 bg-indigo-600' : 'bg-zinc-300'}`}
          />
        ))}
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [isCrazyMode, setIsCrazyMode] = useState(false);

  return (
    <div className={`min-h-screen transition-colors duration-700 ${isCrazyMode ? 'bg-indigo-950' : 'bg-[#F5F2ED]'}`}>
      {/* Outer Frame (The Dark Border from the image) */}
      <div className="p-4 md:p-8 min-h-screen flex flex-col">
        <div className={`flex-1 rounded-[40px] overflow-hidden flex flex-col transition-colors duration-700 ${isCrazyMode ? 'bg-zinc-900' : 'bg-zinc-950'}`}>
          
          {/* Inner Content Area */}
          <div className={`flex-1 m-2 rounded-[32px] overflow-y-auto scroll-smooth transition-colors duration-700 ${isCrazyMode ? 'bg-indigo-900' : 'bg-[#F5F2ED]'}`}>
            
            {/* Hero Section */}
            <section className="relative min-h-[90vh] flex flex-col">
              <Navbar />
              
              <div className="flex-1 flex flex-col md:flex-row items-center px-8 md:px-20 py-12 gap-12">
                <div className="flex-1 space-y-8 z-10">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                  >
                    <h1 className={`text-6xl md:text-8xl font-bold tracking-tight leading-[0.95] ${isCrazyMode ? 'text-white' : 'text-zinc-900'}`}>
                      Turn Viewers <br />
                      <span className="flex items-center gap-4">
                        <div className="w-16 h-16 md:w-20 md:h-20 bg-orange-100 rounded-2xl flex items-center justify-center rotate-6 shadow-sm">
                          <MousePointer2 className="w-8 h-8 md:w-10 md:h-10 text-orange-500" />
                        </div>
                        Into Buyers.
                      </span>
                    </h1>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="max-w-md"
                  >
                    <div className="flex items-center gap-2 mb-4">
                      <button className="flex items-center gap-2 text-sm font-bold text-zinc-900 group">
                        <div className="w-6 h-6 bg-zinc-900 text-white rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                          <ChevronRight className="w-3 h-3" />
                        </div>
                        Contact Us
                      </button>
                    </div>
                    <div className="h-[1px] w-full bg-zinc-300 mb-6" />
                    <p className={`text-sm leading-relaxed ${isCrazyMode ? 'text-indigo-200' : 'text-zinc-500'}`}>
                      MonoRivo is a conversion-first design agency that builds gorgeous digital experiences. 
                      We don't just make things look good; we make them perform.
                    </p>
                  </motion.div>
                </div>

                <div className="flex-1 relative flex items-center justify-center">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    transition={{ duration: 0.8, type: "spring" }}
                    className="relative z-10"
                  >
                    {/* 3D-like Asset Representation */}
                    <div className="relative w-72 h-72 md:w-[500px] md:h-[500px]">
                      <div className="absolute inset-0 bg-gradient-to-br from-orange-400/20 to-indigo-400/20 rounded-full blur-3xl" />
                      <img 
                        src="https://picsum.photos/seed/agency/800/800" 
                        alt="Abstract Design" 
                        className="w-full h-full object-contain drop-shadow-2xl rounded-3xl rotate-3"
                        referrerPolicy="no-referrer"
                      />
                      {/* Floating elements to mimic the image's layered look */}
                      <motion.div 
                        animate={{ y: [0, -20, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute -top-10 -right-10 w-32 h-32 bg-white rounded-2xl shadow-xl p-4 flex items-center justify-center"
                      >
                        <Layout className="w-12 h-12 text-indigo-600" />
                      </motion.div>
                      <motion.div 
                        animate={{ y: [0, 20, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                        className="absolute -bottom-10 -left-10 w-24 h-24 bg-orange-500 rounded-full shadow-xl flex items-center justify-center"
                      >
                        <Zap className="w-10 h-10 text-white" />
                      </motion.div>
                    </div>
                  </motion.div>
                </div>
              </div>

              {/* Crazy Mode Toggle (Bottom Right like the image) */}
              <div className="absolute bottom-8 right-8 flex items-center gap-4 bg-white/50 backdrop-blur-md p-2 rounded-full border border-white/20 shadow-lg">
                <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-600 ml-4">Crazy mode:</span>
                <div className="flex bg-zinc-200 rounded-full p-1">
                  <button 
                    onClick={() => setIsCrazyMode(true)}
                    className={`px-4 py-1 rounded-full text-[10px] font-bold transition-all ${isCrazyMode ? 'bg-zinc-900 text-white shadow-sm' : 'text-zinc-500 hover:text-zinc-700'}`}
                  >
                    On
                  </button>
                  <button 
                    onClick={() => setIsCrazyMode(false)}
                    className={`px-4 py-1 rounded-full text-[10px] font-bold transition-all ${!isCrazyMode ? 'bg-zinc-900 text-white shadow-sm' : 'text-zinc-500 hover:text-zinc-700'}`}
                  >
                    Off
                  </button>
                </div>
              </div>
            </section>

            {/* Features Section */}
            <section id="services" className={`py-24 px-8 md:px-20 transition-colors duration-700 ${isCrazyMode ? 'bg-indigo-950/50' : 'bg-white'}`}>
              <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                  <div className="max-w-2xl">
                    <h2 className={`text-4xl md:text-5xl font-bold mb-6 tracking-tight ${isCrazyMode ? 'text-white' : 'text-zinc-900'}`}>
                      We build websites that <br />
                      actually work for you.
                    </h2>
                    <p className={`text-lg ${isCrazyMode ? 'text-indigo-200' : 'text-zinc-500'}`}>
                      Our approach combines high-end aesthetics with conversion psychology to ensure your visitors take action.
                    </p>
                  </div>
                  <button className="px-8 py-4 bg-indigo-600 text-white rounded-full font-bold hover:bg-indigo-700 transition-all">
                    View Our Services
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <FeatureCard 
                    icon={Layout}
                    title="Conversion Design"
                    description="Every pixel is placed with intent. We use data-driven design patterns to guide users toward your primary goals."
                  />
                  <FeatureCard 
                    icon={Zap}
                    title="Lightning Speed"
                    description="A slow site is a dead site. We optimize every asset and line of code to ensure your site loads in the blink of an eye."
                  />
                  <FeatureCard 
                    icon={Shield}
                    title="Trust Architecture"
                    description="We build credibility into your design, using social proof and security indicators to make buyers feel safe."
                  />
                </div>
              </div>
            </section>

            {/* Social Proof / Testimonials */}
            <section className={`py-24 px-8 md:px-20 transition-colors duration-700 ${isCrazyMode ? 'bg-indigo-900' : 'bg-[#F5F2ED]'}`}>
              <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                  <span className="text-indigo-600 font-bold tracking-widest uppercase text-xs">Social Proof</span>
                  <h2 className={`text-4xl font-bold mt-4 ${isCrazyMode ? 'text-white' : 'text-zinc-900'}`}>Trusted by Industry Leaders</h2>
                </div>
                <TestimonialCarousel />
              </div>
            </section>

            {/* CTA Section */}
            <section id="contact" className="py-24 px-8 md:px-20 bg-zinc-900 text-white">
              <div className="max-w-5xl mx-auto text-center space-y-12">
                <h2 className="text-5xl md:text-7xl font-bold tracking-tighter leading-none">
                  Ready to turn your <br />
                  viewers into buyers?
                </h2>
                <p className="text-zinc-400 text-xl max-w-2xl mx-auto">
                  Let's build something gorgeous that actually converts. 
                  Book a free strategy call today.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-8">
                  <button className="px-10 py-5 bg-white text-zinc-900 rounded-full font-bold text-lg hover:bg-zinc-200 transition-all flex items-center gap-2">
                    Start Your Project <ArrowRight className="w-5 h-5" />
                  </button>
                  <button className="px-10 py-5 border border-white/20 rounded-full font-bold text-lg hover:bg-white/10 transition-all">
                    View Portfolio
                  </button>
                </div>
              </div>
            </section>

            {/* Footer */}
            <footer className="py-12 px-8 md:px-20 border-t border-zinc-800 bg-zinc-950 text-zinc-500 text-sm">
              <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 bg-indigo-600 rounded-sm" />
                  <span className="font-bold text-white">MonoRivo</span>
                </div>
                <div className="flex gap-8">
                  <a href="#" className="hover:text-white transition-colors">Twitter</a>
                  <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
                  <a href="#" className="hover:text-white transition-colors">Instagram</a>
                </div>
                <div>© 2026 MonoRivo Agency. All rights reserved.</div>
              </div>
            </footer>
          </div>
        </div>
      </div>

      {/* Sticky CTA (Mobile/Bottom) */}
      <motion.div 
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 md:hidden"
      >
        <button className="bg-indigo-600 text-white px-8 py-4 rounded-full font-bold shadow-2xl flex items-center gap-2">
          Get Started <Zap className="w-4 h-4 fill-current" />
        </button>
      </motion.div>
    </div>
  );
}
