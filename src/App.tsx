/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sword, 
  Shield, 
  ScrollText, 
  Crown, 
  Users, 
  Map as MapIcon, 
  Info, 
  ChevronRight,
  Sparkles,
  Heart,
  Ban,
  Quote,
  Zap,
  Eye,
  Coffee,
  Moon,
  Flame,
  X,
  Cake
} from 'lucide-react';
import { CHARACTERS, HEAVENLY_KINGS, WORLD_LOCATIONS, Character } from './types.ts';

const SectionHeader = ({ title, icon: Icon, subtitle, id }: { title: string; icon: any; subtitle?: string; id?: string }) => (
  <div className="flex flex-col items-center mb-16 scroll-mt-24" id={id}>
    <motion.div 
      initial={{ scale: 0.8, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      className="p-4 rounded-2xl bg-red-900/20 text-red-500 mb-6 shadow-[0_0_20px_rgba(239,68,68,0.2)] border border-red-500/20"
    >
      <Icon size={40} />
    </motion.div>
    <h2 className="text-4xl font-bold text-white tracking-tight text-center mb-4">{title}</h2>
    {subtitle && <p className="hidden md:block text-gray-400 mt-2 text-center max-w-2xl text-lg leading-relaxed">{subtitle}</p>}
  </div>
);

const getCharacterImg = (id: string, type: 'portrait' | 'full' = 'portrait') => {
  const portraitVisuals: Record<string, string> = {
    yukai: "https://raw.githubusercontent.com/StL63/A/main/M5/Y1.png",
    kitrus: "https://raw.githubusercontent.com/StL63/A/main/M5/K1.png",
    polrod: "https://raw.githubusercontent.com/StL63/A/main/M5/P1.png",
    kitlo: "https://raw.githubusercontent.com/StL63/A/main/M5/T1.png",
    seraphine: "https://raw.githubusercontent.com/StL63/A/main/M5/S1.png",
    gargan: "https://raw.githubusercontent.com/StL63/A/main/M5/G1.png",
    rizella: "https://raw.githubusercontent.com/StL63/A/main/M5/L1.png",
    volk: "https://raw.githubusercontent.com/StL63/A/main/M5/V1.png"
  };

  const fullVisuals: Record<string, string> = {
    yukai: "https://raw.githubusercontent.com/StL63/A/main/M5/001.png",
    kitrus: "https://raw.githubusercontent.com/StL63/A/main/M5/023.png",
    polrod: "https://raw.githubusercontent.com/StL63/A/main/M5/037.png",
    kitlo: "https://raw.githubusercontent.com/StL63/A/main/M5/051.png",
    seraphine: "https://raw.githubusercontent.com/StL63/A/main/M5/068.png",
    gargan: "https://raw.githubusercontent.com/StL63/A/main/M5/082.png",
    rizella: "https://raw.githubusercontent.com/StL63/A/main/M5/096.png",
    volk: "https://raw.githubusercontent.com/StL63/A/main/M5/110.png"
  };

  const source = type === 'portrait' ? portraitVisuals : fullVisuals;
  return source[id] || "https://images.unsplash.com/photo-1614728263952-84ea256f9679?auto=format&fit=crop&q=80&w=800";
};

const getIcon = (id: string, size: number = 32) => {
  switch(id) {
    case 'yukai': return <Crown size={size} />;
    case 'kitrus': return <ScrollText size={size} />;
    case 'polrod': return <Sword size={size} />;
    case 'kitlo': return <Heart size={size} />;
    case 'seraphine': return <Eye size={size} />;
    case 'gargan': return <Shield size={size} />;
    case 'rizella': return <Moon size={size} />;
    case 'volk': return <Flame size={size} />;
    default: return <Users size={size} />;
  }
};

const CharacterDetailModal = ({ char, isOpen, onClose }: { char: Character; isOpen: boolean; onClose: () => void }) => {

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/90 backdrop-blur-md"
          />
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative w-full max-w-5xl bg-[#0f0f12] rounded-[2.5rem] border border-white/10 overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh] overflow-y-auto md:overflow-hidden"
          >
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 z-50 p-3 rounded-full bg-black/50 text-white hover:bg-white hover:text-black transition-all border border-white/10"
            >
              <X size={24} />
            </button>

            {/* Left: Image area - Optimized for Mobile (Full) vs PC (Portrait) */}
            <div className="w-full md:w-1/2 relative bg-gray-950 flex flex-col items-center border-b md:border-b-0 md:border-r border-white/5">
              {/* Mobile Image: Full Body (001 series) - Ensuring NO cropping, natural 4:3 or original ratio */}
              <div className="w-full md:hidden">
                <img 
                  src={getCharacterImg(char.id, 'full')} 
                  alt={`${char.name} full`}
                  className="w-full h-auto block"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              {/* PC Image: Portrait (Y1 series) - Kept as is for PC */}
              <div className="hidden md:block w-full h-full overflow-y-auto custom-scrollbar">
                <img 
                  src={getCharacterImg(char.id, 'portrait')} 
                  alt={`${char.name} portrait`}
                  className="w-full h-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* PC Only Description Overlay */}
              <div className="hidden md:block absolute bottom-0 left-0 right-0 p-8 pt-20 bg-gradient-to-t from-[#0f0f12] via-[#0f0f12]/80 to-transparent pointer-events-none">
                <div className="border-l-4 border-red-600 pl-6 py-1">
                  {char.description.split(/[.,]/).filter(s => s.trim()).slice(0, 2).map((line, i) => (
                    <p key={i} className="text-lg md:text-xl text-white leading-tight font-light italic drop-shadow-lg mb-1">
                      {line.trim()}
                    </p>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Content */}
            <div className="w-full md:w-1/2 p-6 md:p-10 flex flex-col overflow-y-auto custom-scrollbar bg-gradient-to-br from-[#0f0f12] to-[#0a0a0c]">
              <div className="mb-3">
                <div className="flex items-center gap-4 mb-3">
                  <div className="h-px flex-grow bg-white/10" />
                </div>
                
                <div className="flex items-end gap-5 mb-3">
                  <h3 className="text-3xl md:text-4xl font-black text-white tracking-tighter italic uppercase leading-none">
                    {char.name.split(' (')[0].toUpperCase()}
                  </h3>
                  <div className="flex flex-col mb-0.5 border-l-2 border-red-600/50 pl-4">
                    <span className="text-xs font-black text-red-500 uppercase tracking-widest leading-tight">
                      {char.name.includes(' (') ? char.name.split(' (')[1].replace(')', '') : char.name}
                    </span>
                    <span className="text-[9px] font-bold text-gray-500 uppercase tracking-[0.2em] leading-tight mt-1 opacity-60">
                      {char.title.split(' (')[0]}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 mb-3 pb-3 border-b border-white/5 text-xs font-bold">
                   <span className="text-gray-300">{char.species}</span>
                   {char.age && (
                     <>
                       <span className="text-white/10 mx-1">|</span>
                       <span className="text-gray-400">{char.age}세</span>
                     </>
                   )}
                   <span className="text-white/10 mx-1">|</span>
                   <span className="text-gray-400">{char.height}</span>
                   {char.birthday && (
                     <>
                       <span className="text-white/10 mx-1">|</span>
                       <span className="text-gray-400">{char.birthday}</span>
                     </>
                   )}
                </div>
              </div>

              <div className="space-y-4 flex-grow flex flex-col">
                <div className="space-y-4">
                  <div className="px-1 border-l-2 border-red-600/30">
                    {char.description.split(/[.,]/).filter(s => s.trim()).map((line, i) => (
                      <p key={i} className="text-[11px] text-gray-500 leading-tight font-medium py-0.5">
                        {line.trim()}
                      </p>
                    ))}
                  </div>

                  <div className="bg-white/[0.02] p-4 rounded-[1.25rem] border border-white/5">
                    <h4 className="text-[9px] font-black text-red-500 mb-2 flex items-center gap-2 tracking-[0.2em] uppercase">
                       <Sparkles size={12} /> LIKES
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {char.likes.map(l => (
                        <span key={l} className="text-[11px] text-gray-400 bg-red-900/10 px-2.5 py-1 rounded-md border border-red-900/20">{l}</span>
                      ))}
                    </div>
                  </div>
                  <div className="bg-white/[0.02] p-4 rounded-[1.25rem] border border-white/5">
                    <h4 className="text-[9px] font-black text-gray-500 mb-2 flex items-center gap-2 tracking-[0.2em] uppercase">
                       <Ban size={12} /> DISLIKES
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {char.dislikes.map(d => (
                        <span key={d} className="text-[11px] text-gray-500 bg-white/5 px-2.5 py-1 rounded-md border border-white/10">{d}</span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="bg-white/[0.02] p-5 rounded-[1.25rem] border border-white/5">
                  <h4 className="text-[9px] font-black text-gray-400 mb-2 flex items-center gap-2 tracking-[0.2em] uppercase">
                      <Info size={12} /> PERSONALITY
                  </h4>
                  <div className="space-y-1.5 overflow-hidden">
                    {char.personality.split(/[.?!]\s+|, \s*/).filter(p => p.trim()).map((trait, i) => (
                      <motion.div 
                        key={i} 
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-start gap-2 group/item"
                      >
                        <div className="w-1 h-1 rounded-full bg-red-600/50 mt-1.5 shrink-0 group-hover/item:scale-150 transition-transform" />
                        <p className="text-[12px] text-gray-400 leading-relaxed font-light group-hover/item:text-gray-300 transition-colors">
                          {trait.trim()}{trait.endsWith('.') || trait.endsWith('!') || trait.endsWith('?') ? '' : '.'}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </div>
                {char.location && (
                  <div className="bg-white/[0.02] p-5 rounded-[1.25rem] border border-white/5">
                    <h4 className="text-[9px] font-black text-gray-400 mb-2 flex items-center gap-2 tracking-[0.2em] uppercase">
                        <MapIcon size={12} /> 주로 머무는 장소 (STAYS AT)
                    </h4>
                    <p className="text-[12px] text-gray-400 leading-relaxed font-light">{char.location}</p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const CharacterCard: React.FC<{ char: Character }> = ({ char }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <motion.div 
        layout
        onClick={() => setIsModalOpen(true)}
        className="relative group bg-[#0f0f12] border border-white/5 rounded-[1.5rem] md:rounded-[2rem] overflow-hidden hover:border-red-500/50 transition-all duration-700 shadow-2xl flex flex-col h-full cursor-pointer"
      >
        {/* Character Image Area */}
        <div className="relative aspect-[4/5] overflow-hidden bg-gray-950">
          <img 
            src={getCharacterImg(char.id, 'portrait')} 
            alt={char.name}
            className="w-full h-full group-hover:scale-105 transition-all duration-[1500ms] opacity-100 object-cover object-top"
            referrerPolicy="no-referrer"
          />
          
          {/* PC Only Icon Overlay */}
          <div className="hidden md:flex absolute top-4 left-4 z-20">
             <div className="w-10 h-10 rounded-xl bg-red-600/90 flex items-center justify-center text-white shadow-lg border border-white/20 backdrop-blur-sm group-hover:scale-110 transition-transform">
                {getIcon(char.id, 24)}
             </div>
          </div>

          {/* PC Only Title/Name Overlay - Top Pushed */}
          <div className="hidden md:block absolute bottom-0 left-0 right-0 p-6 pt-20 z-20 bg-gradient-to-t from-black via-black/40 to-transparent">
            <span className="block text-[10px] font-black text-red-500 uppercase tracking-[0.2em] mb-0.5 opacity-90">
              {char.title.split(' (')[0]}
            </span>
            <h3 className="text-3xl font-black text-white tracking-tighter italic uppercase drop-shadow-lg">
              {char.name.split(' (')[0]}
            </h3>
          </div>
        </div>
        
        {/* Info Area (Mobile: Simple / PC: Detailed) */}
        <div className="relative flex-grow flex flex-col p-5 bg-[#0f0f12]">
          {/* Mobile View: Name Only */}
          <h3 className="md:hidden text-xl font-black text-white tracking-tighter italic uppercase text-center">
            {char.name.split(' (')[0]}
          </h3>

          {/* PC Detailed Info */}
          <div className="hidden md:flex flex-col h-full">
            <p className="text-[13px] text-gray-400 leading-relaxed font-light italic mb-4 line-clamp-2 min-h-[40px]">
               "{char.cardDescription || char.description.split('.')[0]}"
            </p>

            <div className="flex flex-wrap gap-1 mt-auto">
              {char.traits.map(trait => (
                <span key={trait} className="px-2 py-0.5 text-[9px] font-bold bg-white/5 text-gray-500 rounded-full border border-white/5 uppercase tracking-wider group-hover:text-red-500/70 transition-colors">
                  #{trait}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      <CharacterDetailModal 
        char={char} 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </>
  );
};


export default function App() {
  const [activeTab, setActiveTab] = useState<'characters' | 'locations'>('characters');
  const [isMapModalOpen, setIsMapModalOpen] = useState(false);
  const characterRef = React.useRef<HTMLDivElement>(null);
  const locationRef = React.useRef<HTMLDivElement>(null);

  const scroll = (ref: React.RefObject<HTMLDivElement>, direction: 'left' | 'right') => {
    if (ref.current) {
      const scrollAmount = window.innerWidth * 0.8;
      ref.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#070709] text-gray-300 font-sans selection:bg-red-500 selection:text-white pb-24">
      {/* Hero Header */}
      <div className="relative pt-20 pb-10 md:pt-48 md:pb-32 flex flex-col items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#070709]/80 to-[#070709]"></div>
          <div className="w-full h-full bg-[url('https://raw.githubusercontent.com/StL63/A/main/M5/143.png')] bg-cover bg-center opacity-40"></div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative z-10 text-center px-6"
        >
          {/* Main Title Badge */}
          <div className="mb-6">
            <motion.h1 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, type: "spring" }}
              className="font-cute text-6xl md:text-8xl lg:text-9xl text-white drop-shadow-[0_10px_40px_rgba(239,68,68,0.5)] mb-4 leading-tight md:leading-normal"
            >
              <span className="md:hidden">마왕님은<br />500살!</span>
              <span className="hidden md:inline">마왕님은 500살!</span>
            </motion.h1>
            <div className="h-2 w-24 bg-red-600 mx-auto rounded-full shadow-[0_0_20px_rgba(220,38,38,0.5)]" />
          </div>
          
          <div className="w-1 h-12 bg-gradient-to-b from-red-600 to-transparent mx-auto rounded-full opacity-50 mt-8" />
        </motion.div>
      </div>

      {/* Sticky Tabs Section */}
      <div className="sticky top-0 z-40 w-full bg-[#070709]/90 backdrop-blur-md border-y border-white/5 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-center gap-12 px-6">
          <button 
            onClick={() => setActiveTab('characters')}
            className={`group relative flex items-center gap-3 text-xs font-black uppercase tracking-[0.3em] transition-all duration-300 py-3 px-6 rounded-2xl ${activeTab === 'characters' ? 'text-red-500 bg-red-950/20' : 'text-gray-500 hover:text-white bg-transparent'}`}
          >
            <Users size={18} className={`${activeTab === 'characters' ? 'text-red-500' : 'text-gray-600 group-hover:text-gray-400'}`} />
            <span>등장인물 (Cast)</span>
            {activeTab === 'characters' && (
              <motion.div layoutId="tab-underline" className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2/3 h-0.5 bg-red-600" />
            )}
          </button>

          <button 
            onClick={() => setActiveTab('locations')}
            className={`group relative flex items-center gap-3 text-xs font-black uppercase tracking-[0.3em] transition-all duration-300 py-3 px-6 rounded-2xl ${activeTab === 'locations' ? 'text-red-500 bg-red-950/20' : 'text-gray-500 hover:text-white bg-transparent'}`}
          >
            <MapIcon size={18} className={`${activeTab === 'locations' ? 'text-red-500' : 'text-gray-600 group-hover:text-gray-400'}`} />
            <span>장소 (World)</span>
            {activeTab === 'locations' && (
              <motion.div layoutId="tab-underline" className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2/3 h-0.5 bg-red-600" />
            )}
          </button>
        </div>
      </div>

      {/* Content Area */}
      <main className="max-w-7xl mx-auto px-6 mt-12 md:mt-24 min-h-[800px]">
        <AnimatePresence mode="wait">
          {activeTab === 'characters' && (
            <motion.div
              key="characters-tab"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="space-y-8"
            >
              <div className="hidden md:block">
                <SectionHeader 
                  title="등장인물" 
                  icon={Users} 
                />
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
                {[...CHARACTERS, ...HEAVENLY_KINGS].map((char) => (
                  <div key={char.id}>
                    <CharacterCard char={char} />
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'locations' && (
            <motion.div
              key="locations-tab"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="space-y-16"
            >
              <div className="hidden md:block">
                <SectionHeader 
                  title="마왕성 구조" 
                  icon={MapIcon} 
                />
              </div>

              {/* Main Castle Overview Image */}
              <div 
                className="w-full rounded-[2.5rem] overflow-hidden border border-white/5 bg-gray-950 shadow-2xl cursor-pointer md:cursor-default"
                onClick={() => {
                  if (window.innerWidth < 768) {
                    setIsMapModalOpen(true);
                  }
                }}
              >
                <img 
                  src="https://raw.githubusercontent.com/StL63/A/main/M5/M1.png" 
                  alt="Demon Castle Structure" 
                  className="w-full h-auto object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Mobile Only Map Modal */}
              <AnimatePresence>
                {isMapModalOpen && (
                  <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black">
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 z-0"
                      onClick={() => setIsMapModalOpen(false)}
                    />
                    <motion.div 
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.9, opacity: 0 }}
                      className="relative z-10 w-full h-full flex flex-col overflow-auto bg-black"
                    >
                      <button 
                        onClick={() => setIsMapModalOpen(false)}
                        className="fixed top-6 right-6 z-[210] p-4 rounded-full bg-red-600 text-white shadow-2xl border border-white/20"
                      >
                        <X size={24} />
                      </button>
                      <div className="flex-grow flex items-center justify-center p-4">
                        <img 
                          src="https://raw.githubusercontent.com/StL63/A/main/M5/M1.png" 
                          alt="Full Map View" 
                          className="max-w-none w-full h-auto"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    </motion.div>
                  </div>
                )}
              </AnimatePresence>

              {[
                {
                  category: "통치구역",
                  items: [
                    { name: "옥좌의방", id: "132" },
                    { name: "집무실", id: "134" },
                    { name: "정무실", id: "135" },
                    { name: "지하감옥", id: "142" }
                  ]
                },
                {
                  category: "군사구역",
                  items: [
                    { name: "군령실", id: "136" },
                    { name: "연무장&훈련소", id: "137" }
                  ]
                },
                {
                  category: "생활구역",
                  items: [
                    { name: "마왕의 침실", id: "138" },
                    { name: "식당", id: "139" },
                    { name: "정원", id: "140" },
                    { name: "온실", id: "141" },
                    { name: "응접실", id: "133" }
                  ]
                }
              ].map((group, groupIdx) => (
                <div key={group.category} className="space-y-8">
                  <div className="flex items-center gap-6">
                    <h3 className="text-xl md:text-3xl font-black text-red-600 tracking-widest uppercase italic whitespace-nowrap">
                      {group.category}
                    </h3>
                    <div className="h-px w-full bg-gradient-to-r from-red-600/40 to-transparent" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-10">
                    {group.items.map((loc, i) => (
                      <motion.div 
                        key={loc.name}
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                        viewport={{ once: true }}
                        className="group relative bg-[#0f0f12] border border-white/5 rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden hover:border-red-500/50 transition-all duration-700 min-h-[220px] md:min-h-[350px] flex flex-col cursor-pointer"
                      >
                        <div className="absolute inset-0 z-0">
                          <img 
                            src={`https://raw.githubusercontent.com/StL63/A/main/M5/${loc.id}.png`}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 grayscale-0 md:grayscale md:group-hover:grayscale-0 opacity-80 md:opacity-60"
                            alt={loc.name}
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/40 to-transparent" />
                        </div>
                        
                        <div className="relative z-10 p-6 md:p-10 mt-auto">
                          <h4 className="text-2xl md:text-4xl font-black text-white tracking-tighter italic uppercase drop-shadow-lg">{loc.name}</h4>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="mt-20 md:mt-64 border-t border-white/5 pt-16 md:pt-32 pb-32 px-6">
        <div className="max-w-4xl mx-auto text-center space-y-16">
          <motion.a
            href="https://share.crack.wrtn.ai/pmoi0kk"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block px-12 py-6 bg-red-600 text-white font-black text-xl md:text-2xl tracking-[0.2em] rounded-xl shadow-[0_20px_50px_rgba(220,38,38,0.3)] border border-red-400/30 hover:bg-red-500 transition-all uppercase"
          >
            마왕성에 진입하기
          </motion.a>

          <p className="text-[10px] text-gray-800 pt-16 uppercase tracking-[0.6em]">
            &copy; 2026 Chronicles of the Demon King's Castle. ALL RIGHTS RESERVED.
          </p>
        </div>
      </footer>
    </div>
  );
}

const ArrowRight = ({ size, className }: { size?: number, className?: string }) => (
  <svg 
    width={size || 24} 
    height={size || 24} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);
