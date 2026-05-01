import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Search, ShieldAlert, Cpu } from 'lucide-react';
import { WORLDVIEW, RACES, CHARACTERS, ASSETS } from '../data';

const NEWS_ITEMS = [
  "간밤 한강 수변 구역에서 미등록 이종족 소행 추정 실종 사건 발생, 특무국 현장 급파...",
  "이종족 공존기구 오늘 오전 긴급 브리핑 '제3구역 불법 거주지 통제 한계 인정 못해'...",
  "천족 보호단체와 타천종 관련 시민단체 충돌 격화, 경찰 병력 30개 중대 투입...",
  "유튜브 자경단 채널 '정도현', 특무국 대응 실패 진압 과정 강도 높게 비판하며 논란...",
  "마왕 측 대변인, 최근 사태와 관련해 '우리는 융합 협약을 철저히 준수 중' 공식 입장 발표...",
  "서초동 마족계 로펌, 부당 해고 수인족 노동자 관련 인간 기업 대상 대규모 집단 소송 예고...",
  "야간 물류업체 '환성' 노조, 적법한 혈액 공급망 긴급 확충 요구하며 무기한 파업 시사...",
  "특무국 제1조사과, 이태원 일대 불법 마나 추출기 유통 혐의로 밀수 조직 일망타진..."
];

export function MainSite() {
  const [activeTab, setActiveTab] = useState<'WORLDVIEW' | 'MAP' | 'CHARACTERS'>('WORLDVIEW');

  return (
    <motion.div 
      className="min-h-screen bg-surface-900 text-text-main relative pb-32"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.5 }}
    >
      <div className="absolute inset-0 bg-noise-subtle z-0"></div>
      <div className="scanline z-50"></div>
      
      {/* Hero Header */}
      <header className="relative w-full h-80 md:h-[450px] overflow-hidden border-b border-white/5 z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-surface-900/30 via-surface-900/60 to-surface-900 z-10"></div>
        <img 
          src={ASSETS.MAIN_BG} 
          alt="Seoul 2050" 
          className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-luminosity"
          style={{ objectPosition: 'center 25%' }}
        />
        
        <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 z-20 max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-4 opacity-70">
            <ShieldAlert size={18} className="text-brand-accent" />
            <span className="font-mono text-brand-accent text-xs tracking-[0.4em] uppercase">Security Clearance Level V</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black tracking-[-0.04em] text-white">
            국가이종대응특무국 <span className="font-light text-brand-cyan tracking-widest ml-4">N.H.T.F</span>
          </h1>
          <p className="mt-6 font-mono text-[10px] text-text-muted opacity-80 max-w-2xl tracking-[0.2em] bg-surface-800/80 inline-block px-4 py-2 border-l border-brand-accent backdrop-blur-sm">
            [ ENCRYPTED NETWORK / AUTHORIZED PERSONNEL ONLY ]
          </p>
        </div>
      </header>

      {/* Navigation */}
      <nav className="sticky top-0 z-40 bg-surface-900/90 backdrop-blur-xl border-b border-white/5 font-mono tracking-widest text-xs md:text-sm">
        <div className="max-w-7xl mx-auto px-4 flex overflow-x-auto hide-scrollbar">
          {(['WORLDVIEW', 'MAP', 'CHARACTERS'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-8 py-5 transition-all duration-300 whitespace-nowrap cursor-pointer relative ${activeTab === tab ? 'text-white' : 'text-text-muted hover:text-white'}`}
            >
              {tab === 'WORLDVIEW' ? 'SYS.WORLD' : tab === 'MAP' ? 'SYS.MAP' : 'SYS.PERSONNEL'}
              {activeTab === tab && (
                <motion.div 
                  layoutId="indicator" 
                  className="absolute bottom-0 left-0 w-full h-[2px] bg-brand-cyan" 
                />
              )}
            </button>
          ))}
        </div>
      </nav>

      {/* Content Area */}
      <main className="max-w-7xl mx-auto px-4 py-16 relative z-20">
        <AnimatePresence mode="wait">
          {activeTab === 'WORLDVIEW' && <WorldviewSection key="worldview" />}
          {activeTab === 'MAP' && <MapSection key="map" />}
          {activeTab === 'CHARACTERS' && <CharactersSection key="characters" />}
        </AnimatePresence>
      </main>

      {/* News Ticker */}
      <div className="fixed bottom-0 left-0 w-full h-10 bg-surface-900 border-t border-white/5 z-50 flex items-center overflow-hidden">
        <div className="bg-brand-accent text-white font-mono text-[10px] px-6 py-1 shrink-0 z-10 flex items-center h-full tracking-[0.2em] relative">
          <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse mr-3"></span>
          NETWORK_FEED
        </div>
        <div className="flex-1 overflow-hidden relative flex items-center h-full opacity-70 pl-6">
          <div className="marquee-container text-text-main font-mono text-xs whitespace-nowrap">
             <span className="mx-4">{NEWS_ITEMS.join('   •   ')}   •   </span>
             <span className="mx-4">{NEWS_ITEMS.join('   •   ')}   •   </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function WorldviewSection() {
  const getRaceStyle = (name: string) => {
    if (name.includes('타천족')) return { text: 'text-[#f43f5e]', border: 'border-[#f43f5e]', bg: 'bg-[#f43f5e]/5', shadow: 'hover:shadow-[0_0_15px_rgba(244,63,94,0.2)]', hex: '#f43f5e' };
    if (name.includes('천족')) return { text: 'text-[#38bdf8]', border: 'border-[#38bdf8]', bg: 'bg-[#38bdf8]/5', shadow: 'hover:shadow-[0_0_15px_rgba(56,189,248,0.2)]', hex: '#38bdf8' };
    if (name.includes('엘프')) return { text: 'text-[#4ade80]', border: 'border-[#4ade80]', bg: 'bg-[#4ade80]/5', shadow: 'hover:shadow-[0_0_15px_rgba(74,222,128,0.2)]', hex: '#4ade80' };
    if (name.includes('마족')) return { text: 'text-[#a855f7]', border: 'border-[#a855f7]', bg: 'bg-[#a855f7]/5', shadow: 'hover:shadow-[0_0_15px_rgba(168,85,247,0.2)]', hex: '#a855f7' };
    if (name.includes('수인족')) return { text: 'text-[#fb923c]', border: 'border-[#fb923c]', bg: 'bg-[#fb923c]/5', shadow: 'hover:shadow-[0_0_15px_rgba(251,146,60,0.2)]', hex: '#fb923c' };
    if (name.includes('흡혈귀')) return { text: 'text-[#ef4444]', border: 'border-[#ef4444]', bg: 'bg-[#ef4444]/5', shadow: 'hover:shadow-[0_0_15px_rgba(239,68,68,0.2)]', hex: '#ef4444' };
    if (name.includes('펜시')) return { text: 'text-[#fbcfe8]', border: 'border-[#fbcfe8]', bg: 'bg-[#fbcfe8]/5', shadow: 'hover:shadow-[0_0_15px_rgba(251,207,232,0.2)]', hex: '#fbcfe8' };
    return { text: 'text-neon-secondary', border: 'border-neon-secondary', bg: 'bg-neon-secondary/5', shadow: 'hover:shadow-[0_0_15px_rgba(255,42,75,0.2)]', hex: 'var(--color-neon-secondary)' };
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-16"
    >
      {/* Worldview Core */}
      <section className="relative">
        <div className="absolute -left-4 top-0 bottom-0 w-[1px] bg-gradient-to-b from-neon-primary via-neon-primary/20 to-transparent hidden md:block"></div>
        <div className="md:pl-8">
          <div className="flex items-center gap-4 mb-8">
            <div className="relative flex items-center justify-center w-12 h-12 bg-brand-cyan/5 border border-brand-cyan/20 rounded-sm">
              <Cpu className="text-brand-cyan" size={24} />
              <div className="absolute -top-1 -right-1 w-2 h-2 bg-brand-cyan animate-pulse"></div>
            </div>
            <div>
              <h2 className="text-xs font-mono tracking-[0.3em] text-brand-cyan/70 mb-1">SYSTEM_OVERVIEW</h2>
              <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight">{WORLDVIEW.title}</h2>
            </div>
          </div>
          
          <div className="bg-surface-800 border border-white/5 relative overflow-hidden backdrop-blur-sm rounded-sm mb-10">
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-cyan/5 blur-[100px] rounded-full mix-blend-screen pointer-events-none"></div>
            <div className="absolute top-0 left-0 w-8 h-[1px] bg-brand-cyan/50"></div>
            <div className="absolute top-0 left-0 w-[1px] h-8 bg-brand-cyan/50"></div>
            
            <div className="p-8 md:p-12 relative z-10">
              <p className="text-lg md:text-xl leading-[1.8] text-text-main font-light whitespace-pre-wrap">
                {WORLDVIEW.description}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative">
            {WORLDVIEW.details.map((detail, idx) => (
              <div key={idx} className="bg-surface-800/50 border border-white/5 hover:border-white/10 p-8 rounded-sm transition-all duration-300 relative group overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-brand-cyan/0 via-transparent to-brand-cyan/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="absolute top-0 left-0 w-0 h-[1px] bg-brand-cyan/50 group-hover:w-full transition-all duration-500 delay-100"></div>
                <h3 className="text-brand-cyan font-mono text-xs md:text-sm mb-4 tracking-[0.1em] flex items-center">
                  <span className="w-4 h-[1px] bg-brand-cyan mr-4 opacity-50"></span>
                  {detail.subtitle}
                </h3>
                <p className="text-sm md:text-base leading-relaxed text-text-muted relative z-10 font-light">{detail.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Races */}
      <section className="relative pt-8">
        <div className="absolute -left-4 top-16 bottom-0 w-[1px] bg-gradient-to-b from-white/20 to-transparent hidden md:block"></div>
        <div className="md:pl-8">
          <div className="flex items-end justify-between border-b mx-0 border-white/10 pb-4 mb-8 relative">
            <div className="absolute bottom-[-1px] left-0 w-32 h-[1px] bg-white/50"></div>
            <div>
              <h2 className="text-xs font-mono tracking-[0.3em] text-text-muted mb-1">DATABASE_CONNECTION</h2>
              <h2 className="text-2xl font-bold text-white font-mono tracking-tight flex items-center">
                <span className="text-brand-cyan mr-2">sys.</span>races_database
                <span className="ml-4 px-2 py-0.5 bg-white/10 text-white/50 text-[10px] rounded-sm">V2.4</span>
              </h2>
            </div>
            <div className="hidden sm:flex items-center gap-2 font-mono text-[10px] text-text-muted">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span> ONLINE
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {RACES.map((race, idx) => {
              const style = getRaceStyle(race.name);
              return (
                <div key={idx} className={`bg-surface-800 p-6 md:p-8 border border-white/5 ${style.shadow} transition-all duration-300 relative group overflow-hidden rounded-sm hover:-translate-y-1`}>
                  {/* Decorative background overlay */}
                  <div className={`absolute top-0 right-0 w-32 h-32 ${style.bg} blur-[50px] rounded-full mix-blend-screen opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}></div>
                  
                  {/* Hexagon icon decorative shape */}
                  <svg className={`absolute -right-4 -bottom-4 w-32 h-32 ${style.text} opacity-5 group-hover:opacity-10 transition-opacity duration-500 transform group-hover:rotate-12 group-hover:scale-110 pointer-events-none`} viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2L22 7.77V16.22L12 22L2 16.22V7.77L12 2Z" />
                  </svg>
                  
                  <div className="absolute top-0 left-0 w-1 h-full opacity-50 group-hover:opacity-100 transition-opacity" style={{ backgroundColor: style.hex }}></div>
                  
                  <div className="flex justify-between items-start mb-6 border-b border-white/5 pb-4">
                    <h3 className={`text-xl font-bold font-sans tracking-tight ${style.text}`}>{race.name}</h3>
                    <div className="font-mono text-[10px] text-text-muted bg-surface-900 px-2 py-1 rounded-sm border border-white/5">
                      RC-{1000+idx}
                    </div>
                  </div>
                  
                  <p className="text-sm text-text-muted leading-relaxed font-sans font-light relative z-10 group-hover:text-text-main transition-colors">{race.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </motion.div>
  );
}

function MapSection() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="flex flex-col items-center"
    >
      <div className="w-full bg-surface-800/80 border border-white/5 rounded-sm p-4 md:p-8 relative overflow-hidden group">
        <div className="absolute inset-0 bg-brand-cyan/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none mix-blend-overlay"></div>
        <div className="absolute top-6 left-6 z-10 flex items-center gap-3 bg-surface-900/80 px-4 py-2 rounded-sm border border-white/10 backdrop-blur-md">
          <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
          <span className="font-mono text-[10px] text-brand-cyan tracking-widest">LIVE TRACKING</span>
        </div>
        <img 
          src={ASSETS.MAP} 
          alt="Seoul Sector Map" 
          className="w-full h-auto rounded-sm object-contain relative z-0 opacity-80"
          style={{ filter: "grayscale(100%) contrast(1.2)" }} 
        />
        
        {/* Decorative Grid overlays */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTU5LjVIMTJWMTJoNDcuNXY0Ny41em0wIDBIMTJWMTJoNDcuNXY0Ny41eiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDMpIiBzdHJva2UtbGluZWNhcD0ic3F1YXJlIi8+PC9zdmc+')] opacity-50 pointer-events-none"></div>
      </div>
    </motion.div>
  );
}

function CharactersSection() {
  const [selectedChar, setSelectedChar] = useState<typeof CHARACTERS[0] | null>(null);
  const [activeFilter, setActiveFilter] = useState<'ALL' | 'NON_HUMAN' | 'HUMAN'>('ALL');

  // Encode the URL for Korean characters
  const getCharImgUrl = (name: string) => {
    let imgName = name;
    if (name === '마테오 벨리니') imgName = '마테오';
    if (name === '레이첼 먼로') imgName = '레이첼';
    return `https://d7a.uk/37/${imgName}/01.webp`;
  };

  const filteredCharacters = CHARACTERS.filter(char => {
    const isHuman = char.race.includes('인간');
    if (activeFilter === 'HUMAN') return isHuman;
    if (activeFilter === 'NON_HUMAN') return !isHuman;
    return true;
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
    >
      <div className="flex flex-col sm:flex-row items-center justify-between mb-8 gap-4">
        <h2 className="text-2xl font-bold font-mono text-white w-full sm:w-auto flex items-center gap-2 border-b border-white/10 pb-2">
          <span className="text-brand-cyan">query</span> <span className="text-text-muted font-light">FROM</span> <span>personnel</span>
        </h2>
        
        <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto hide-scrollbar">
          <button 
            onClick={() => setActiveFilter('ALL')}
            className={`px-6 py-2 font-mono text-xs border rounded-sm transition-all duration-300 ${activeFilter === 'ALL' ? 'bg-white/10 text-white border-white/20' : 'bg-surface-800 text-text-muted border-white/5 hover:bg-surface-700'}`}
          >
            ALL
          </button>
          <button 
            onClick={() => setActiveFilter('NON_HUMAN')}
            className={`px-6 py-2 font-mono text-xs border rounded-sm transition-all duration-300 ${activeFilter === 'NON_HUMAN' ? 'bg-brand-accent/10 text-brand-accent border-brand-accent/30' : 'bg-surface-800 text-text-muted border-white/5 hover:bg-surface-700'}`}
          >
            이종족
          </button>
          <button 
            onClick={() => setActiveFilter('HUMAN')}
            className={`px-6 py-2 font-mono text-xs border rounded-sm transition-all duration-300 ${activeFilter === 'HUMAN' ? 'bg-brand-cyan/10 text-brand-cyan border-brand-cyan/30' : 'bg-surface-800 text-text-muted border-white/5 hover:bg-surface-700'}`}
          >
            인간
          </button>
        </div>
      </div>

      <motion.div layout className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
        <AnimatePresence>
        {filteredCharacters.map((char, idx) => (
          <motion.div
            layout
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            key={char.name}
            className="group cursor-pointer relative bg-surface-800 border border-white/5 rounded-sm overflow-hidden hover:border-white/20 transition-all pb-4"
            whileHover={{ y: -4 }}
            onClick={() => setSelectedChar(char)}
          >
            <div className="aspect-[3/4] overflow-hidden relative mb-4 bg-surface-900 border-b border-white/5">
              <div className="absolute inset-0 bg-gradient-to-t from-surface-800 to-transparent z-10 bottom-0 top-auto h-1/3 opacity-80"></div>
              <img 
                src={getCharImgUrl(char.name)} 
                alt={char.name}
                className="w-full h-full object-cover object-top opacity-80 group-hover:scale-[1.02] group-hover:opacity-100 transition-all duration-700"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = 'https://d7a.uk/37/%28NPC%29/01.webp';
                }}
              />
              <div className="absolute top-3 right-3 z-20 font-mono text-[9px] bg-surface-900/80 px-2 py-1 rounded-sm text-text-muted border border-white/10 backdrop-blur-md uppercase tracking-wider">
                {char.race}
              </div>
            </div>
            
            <div className="px-4">
              <h3 className="font-bold text-white text-lg font-sans mb-1 tracking-tight">{char.name}</h3>
              <p className="font-mono text-[10px] text-text-muted line-clamp-1">{char.role}</p>
            </div>
          </motion.div>
        ))}
        </AnimatePresence>
      </motion.div>

      {/* Character Detail Modal */}
      <AnimatePresence>
        {selectedChar && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-surface-900/95 backdrop-blur-md"
            onClick={() => setSelectedChar(null)}
          >
            <motion.div
              initial={{ 
                opacity: 0, 
                clipPath: "polygon(0 50%, 100% 50%, 100% 50%, 0 50%)",
                filter: "contrast(150%) hue-rotate(30deg) grayscale(80%) blur(4px)" 
              }}
              animate={{ 
                opacity: [0.5, 1, 0.8, 1], 
                x: [10, -5, 5, 0], 
                y: [-2, 5, -2, 0],
                clipPath: [
                  "polygon(0 20%, 100% 20%, 100% 25%, 0 25%)", 
                  "polygon(0 60%, 100% 60%, 100% 90%, 0 90%)", 
                  "polygon(0 5%, 100% 5%, 100% 10%, 0 10%)", 
                  "polygon(0 0, 100% 0, 100% 100%, 0 100%)"
                ],
                filter: [
                  "contrast(150%) hue-rotate(30deg) invert(20%)", 
                  "contrast(120%) hue-rotate(-10deg) blur(2px)", 
                  "contrast(200%) grayscale(50%)", 
                  "contrast(100%) hue-rotate(0deg) grayscale(0%) blur(0px)"
                ]
              }}
              exit={{ 
                opacity: [1, 0.5, 0], 
                x: [0, -10, 20], 
                scale: [1, 1.02, 0.95],
                clipPath: [
                  "polygon(0 0, 100% 0, 100% 100%, 0 100%)", 
                  "polygon(0 40%, 100% 40%, 100% 60%, 0 60%)", 
                  "polygon(0 50%, 100% 50%, 100% 50%, 0 50%)"
                ],
                filter: ["contrast(100%)", "invert(20%) contrast(150%) hue-rotate(30deg)", "blur(8px) brightness(1.5)"]
              }}
              transition={{ duration: 0.5, times: [0, 0.2, 0.4, 1], ease: "easeOut" }}
              className="bg-surface-800 border border-white/10 shadow-[0_0_50px_rgba(255,255,255,0.05)] max-w-4xl w-full max-h-[90vh] overflow-y-auto overflow-x-hidden flex flex-col md:flex-row relative rounded-sm"
              onClick={e => e.stopPropagation()}
            >
              <button 
                onClick={() => setSelectedChar(null)}
                className="absolute top-4 right-4 z-50 p-2 bg-surface-900/50 text-text-muted hover:text-white rounded-full transition-colors cursor-pointer"
              >
                <X size={20} />
              </button>

              {/* Image Side */}
              <div className="w-full md:w-1/2 aspect-[3/4] md:aspect-auto md:min-h-[600px] relative bg-surface-900">
                <img 
                  src={getCharImgUrl(selectedChar.name)} 
                  alt={selectedChar.name}
                  className="absolute inset-0 w-full h-full object-cover object-top opacity-90"
                   onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = 'https://d7a.uk/37/%28NPC%29/01.webp';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-surface-800 hidden md:block opacity-80"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-surface-800 to-transparent md:hidden opacity-80"></div>
                <div className="absolute inset-0 bg-noise-subtle opacity-50 mix-blend-overlay pointer-events-none"></div>
              </div>

              {/* Content Side */}
              <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col pt-8 md:pt-14 relative z-10">
                <div className="text-brand-cyan font-mono text-xs tracking-[0.2em] mb-4 flex items-center gap-2">
                  <Search size={14} /> DOSSIER: {selectedChar.name.toUpperCase()}
                </div>
                
                <h2 className="text-4xl md:text-5xl font-black text-white mb-2 tracking-tight">{selectedChar.name}</h2>
                <div className="text-xl text-text-main font-light mb-8 pb-6 border-b border-white/5">{selectedChar.role}</div>

                <div className="space-y-8 flex-grow">
                  <div>
                    <h3 className="font-mono text-[10px] text-text-muted mb-3 uppercase tracking-[0.2em]">Species</h3>
                    <div className="inline-block px-4 py-1.5 border border-brand-cyan/20 text-brand-cyan bg-brand-cyan/5 font-mono text-xs tracking-wider rounded-sm">
                      {selectedChar.race}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-surface-900/50 p-4 border border-white/5 rounded-sm">
                      <h3 className="font-mono text-[10px] text-text-muted mb-2 tracking-[0.1em]">MBTI</h3>
                      <div className="font-mono text-lg font-bold text-white tracking-[0.2em]">{selectedChar.mbti}</div>
                    </div>
                    <div className="bg-surface-900/50 p-4 border border-white/5 rounded-sm">
                      <h3 className="font-mono text-[10px] text-text-muted mb-2 tracking-[0.1em]">Type</h3>
                      <div className="font-mono text-lg font-bold text-white tracking-[0.2em]">{selectedChar.enneagram}</div>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-mono text-[10px] text-text-muted mb-3 uppercase tracking-[0.2em]">Psychological Profile</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedChar.tags.map(tag => (
                        <span key={tag} className="px-3 py-1.5 bg-surface-900 text-text-main border border-white/5 text-xs rounded-sm font-light">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {selectedChar.note && (
                    <div className="mt-8 bg-brand-accent/5 border border-brand-accent/20 p-5 rounded-sm relative overflow-hidden">
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-brand-accent"></div>
                      <h3 className="font-mono text-[10px] text-brand-accent mb-2 uppercase tracking-[0.2em] flex items-center gap-2">
                        <ShieldAlert size={14} /> CAUTION
                      </h3>
                      <p className="text-sm text-brand-accent/80 leading-relaxed font-light">{selectedChar.note}</p>
                    </div>
                  )}
                </div>
                
                <div className="mt-12 font-mono text-[10px] text-text-muted/50 text-center flex justify-between items-center border-t border-white/5 pt-6 tracking-widest">
                  <span>CONFIDENTIAL - N.H.T.F ONLY</span>
                  <div className="flex gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-cyan/50"></div>
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-cyan/30"></div>
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-cyan/10"></div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
