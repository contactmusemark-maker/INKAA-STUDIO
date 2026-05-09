import { motion, AnimatePresence } from 'framer-motion';
import { Layers, Cpu, Brain, Heart, ArrowRight, UploadCloud, CheckCircle2, Activity, Moon, Footprints, Flame } from 'lucide-react';
import { useState, useEffect } from 'react';

export function Hero() {
  const [activeTab, setActiveTab] = useState('space');

  const tabs = [
    { id: 'space', label: 'Inkaa Space', icon: <Layers size={18} /> },
    { id: 'core', label: 'Inkaa Core', icon: <Cpu size={18} /> },
    { id: 'mind', label: 'Inkaa Mind', icon: <Brain size={18} /> },
    { id: 'care', label: 'Inkaa Care', icon: <Heart size={18} /> },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTab((current) => {
        const currentIndex = tabs.findIndex(t => t.id === current);
        const nextIndex = (currentIndex + 1) % tabs.length;
        return tabs[nextIndex].id;
      });
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const renderOverlayContent = () => {
    switch(activeTab) {
      case 'space':
        return (
          <div className="flex flex-col h-full justify-between">
            <div>
              <h4 className="font-bold text-[#111827] mb-1">AI Workspace Organization</h4>
              <div className="flex justify-between text-xs text-gray-500 mb-2">
                <span>Progress</span>
                <span>72%</span>
              </div>
              <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden mb-4">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: "72%" }}
                  className="h-full bg-gradient-to-r from-[#FF5A4F] to-[#FF8A7A]"
                />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-3 bg-gray-50 rounded-lg p-2">
                  <UploadCloud size={14} className="text-gray-400" />
                  <div className="flex-1 h-2 bg-gray-200 rounded-full w-24"></div>
                  <CheckCircle2 size={14} className="text-[#FF5A4F]" />
                </div>
              ))}
            </div>
          </div>
        );
      case 'core':
        return (
          <div className="flex flex-col h-full justify-between">
            <div>
              <h4 className="font-bold text-[#111827] mb-1">AI Intelligence Engine</h4>
              <div className="flex justify-between text-xs text-gray-500 mb-2">
                <span>Optimization</span>
                <span>89%</span>
              </div>
              <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden mb-4">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: "89%" }}
                  className="h-full bg-gradient-to-r from-[#8B5CF6] to-[#FF5A4F]"
                />
              </div>
            </div>
            <div className="flex-1 flex items-center justify-center relative">
              <div className="grid grid-cols-3 gap-4">
                {[...Array(9)].map((_, i) => (
                  <motion.div 
                    key={i}
                    animate={{ 
                      opacity: [0.3, 1, 0.3],
                      scale: [1, 1.2, 1]
                    }}
                    transition={{ 
                      duration: 2,
                      repeat: Infinity,
                      delay: i * 0.2
                    }}
                    className="w-2 h-2 rounded-full bg-[#FF5A4F]"
                  />
                ))}
              </div>
            </div>
          </div>
        );
      case 'mind':
        return (
          <div className="flex flex-col h-full justify-between">
            <div>
              <h4 className="font-bold text-[#111827] mb-1">Mental Wellness Insights</h4>
              <div className="flex justify-between text-xs text-gray-500 mb-2">
                <span>Clarity Score</span>
                <span>64%</span>
              </div>
              <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden mb-4">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: "64%" }}
                  className="h-full bg-gradient-to-r from-[#FFB020] to-[#FF5A4F]"
                />
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <span className="text-xs font-medium w-12 text-gray-500">Focus</span>
                <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                  <motion.div initial={{width:0}} animate={{width:"80%"}} className="h-full bg-[#FF5A4F]" />
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-medium w-12 text-gray-500">Mood</span>
                <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                  <motion.div initial={{width:0}} animate={{width:"60%"}} className="h-full bg-[#FF8A7A]" />
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-medium w-12 text-gray-500">Energy</span>
                <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                  <motion.div initial={{width:0}} animate={{width:"90%"}} className="h-full bg-[#FFB020]" />
                </div>
              </div>
            </div>
          </div>
        );
      case 'care':
        return (
          <div className="flex flex-col h-full justify-between">
            <div>
              <h4 className="font-bold text-[#111827] mb-1">Health & Wellness System</h4>
              <div className="flex justify-between text-xs text-gray-500 mb-2">
                <span>Daily Goal</span>
                <span>81%</span>
              </div>
              <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden mb-4">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: "81%" }}
                  className="h-full bg-gradient-to-r from-[#10B981] to-[#059669]"
                />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="bg-gray-50 rounded-xl p-2 flex flex-col items-center justify-center gap-1">
                <Moon size={16} className="text-[#8B5CF6]" />
                <span className="text-[10px] font-medium">7h 20m</span>
              </div>
              <div className="bg-gray-50 rounded-xl p-2 flex flex-col items-center justify-center gap-1">
                <Footprints size={16} className="text-[#3B82F6]" />
                <span className="text-[10px] font-medium">8.4k</span>
              </div>
              <div className="bg-gray-50 rounded-xl p-2 flex flex-col items-center justify-center gap-1">
                <Activity size={16} className="text-[#EF4444]" />
                <span className="text-[10px] font-medium">68 bpm</span>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <section className="px-6 pt-32 pb-16 max-w-7xl mx-auto text-center min-h-screen flex flex-col justify-center relative">
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="inline-flex items-center gap-2 rounded-full bg-white border border-[#FFE1DD] px-4 py-2 shadow-sm mb-8 relative z-10"
      >
        <span className="w-2 h-2 rounded-full bg-[#FF5A4F] animate-glow-pulse" />
        <span className="text-sm font-medium text-[#111827]">AI-powered ecosystem for the future</span>
      </motion.div>

      <motion.h1 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="text-6xl md:text-7xl lg:text-[88px] font-normal leading-[1.05] tracking-tight text-[#111827] mb-6 relative z-10"
      >
        Designing Intelligent<br />
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#FF5A4F] via-[#FF8A7A] to-[#FFC3BA]">Digital Experiences</span><br />
        For Modern Life.
      </motion.h1>

      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="text-lg md:text-xl text-[#6B7280] mb-10 max-w-3xl mx-auto leading-relaxed relative z-10"
      >
        Inkaa builds AI-native products, cinematic interfaces, and emotionally intelligent digital systems that help people work, create, think, and live better.
      </motion.p>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="flex flex-col sm:flex-row gap-4 justify-center relative z-10"
      >
        <button className="bg-gradient-to-r from-[#FF5A4F] to-[#FF8A7A] text-white rounded-full px-8 py-3.5 font-medium shadow-[0_8px_30px_rgb(255,90,79,0.3)] hover:scale-105 transition-transform flex items-center justify-center gap-2">
          Explore Ecosystem
        </button>
        <button className="bg-white/80 backdrop-blur border border-gray-200 text-[#111827] rounded-full px-8 py-3.5 font-medium hover:bg-white transition-colors flex items-center justify-center">
          Watch Demo
        </button>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="mt-16 mb-8 relative z-10"
      >
        <div className="bg-white/80 backdrop-blur-md rounded-2xl p-2 shadow-lg inline-flex flex-wrap gap-2 mx-auto justify-center border border-white">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium flex items-center gap-2 transition-all duration-300 ${
                activeTab === tab.id 
                  ? 'bg-gradient-to-r from-[#FF5A4F] to-[#FF8A7A] text-white shadow-md' 
                  : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="relative rounded-[2rem] overflow-hidden h-[420px] md:h-[560px] w-full bg-gradient-to-br from-[#1a0a08] via-[#2d1410] to-[#050505] shadow-2xl border border-[#FFE1DD]/20"
      >
        {/* Abstract animated particles background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <div 
              key={i}
              className="absolute w-2 h-2 bg-white/10 rounded-full"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animation: `floatParticle ${5 + Math.random() * 5}s ease-in-out infinite`,
                animationDelay: `${Math.random() * 2}s`
              }}
            />
          ))}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#FF5A4F]/20 blur-[120px] rounded-full pointer-events-none" />
        </div>

        {/* Small top right card */}
        <div className="absolute top-8 right-8 bg-black/40 backdrop-blur-xl border border-white/10 rounded-xl px-4 py-2 flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-[#FF5A4F] animate-glow-pulse" />
          <span className="text-xs font-medium text-white/90 tracking-wide uppercase">12 AI Models Active</span>
        </div>

        {/* Dynamic Overlay Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.4 }}
            className="absolute bottom-8 left-8 md:bottom-12 md:left-12 bg-white/90 backdrop-blur-xl rounded-2xl p-6 shadow-2xl border border-white/80 w-72 h-48 text-left"
          >
            {renderOverlayContent()}
          </motion.div>
        </AnimatePresence>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.8 }}
        className="mt-20 flex flex-col items-center gap-8"
      >
        <p className="text-sm font-semibold text-gray-400 tracking-widest uppercase">
          Trusted by creators and visionary startups worldwide
        </p>
        <div className="flex flex-wrap gap-8 md:gap-16 justify-center items-center text-gray-400/60 font-semibold text-lg tracking-widest uppercase">
          <span>NOVA</span>
          <span className="w-1.5 h-1.5 rounded-full bg-gray-200" />
          <span>LUMEN</span>
          <span className="w-1.5 h-1.5 rounded-full bg-gray-200" />
          <span>ETHOS</span>
          <span className="w-1.5 h-1.5 rounded-full bg-gray-200" />
          <span>VERTEX</span>
          <span className="w-1.5 h-1.5 rounded-full bg-gray-200" />
          <span>AURELIA</span>
          <span className="w-1.5 h-1.5 rounded-full bg-gray-200" />
          <span>MONO</span>
        </div>
      </motion.div>
      
    </section>
  );
}
