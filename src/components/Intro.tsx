import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, SkipForward } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ASSETS } from '../data';

interface AppState {
  stage: 'INITIAL' | 'STUDIO' | 'LOGO' | 'HACKING' | 'MAIN';
  bgmPlaying: boolean;
}

const BOOT_SEQUENCE = [
  "SYSTEM BOOT INITIATED // N.H.T.F TERMINAL V2.4",
  "ESTABLISHING SECURE HANDSHAKE... [OK]",
  "VERIFYING CRYPTOGRAPHIC SIGNATURES... [OK]",
  "CONNECTING TO CLASSIFIED DATABASES...",
  "WARNING: ABNORMAL ETHER FLUCTUATIONS DETECTED IN SECTOR 4",
  "BYPASSING CIVILIAN PROTOCOLS... [OK]",
  "AUTHENTICATION REQUIRED: SPECIAL AGENT CREDENTIALS",
  "CREDENTIALS ACCEPTED. WELCOME, OPERATIVE.",
  "DOWNLOADING DOSSIER FILES... 34% ... 79% ... 100%",
  "DECRYPTING ARCHIVES... [OK]",
  "ACCESS GRANTED."
];

export function GlobalAudio({ play, src }: { play: boolean; src: string }) {
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.volume = 0.4;
      if (play) {
        const playPromise = audio.play();
        if (playPromise !== undefined) {
          playPromise.catch((err) => {
            console.error("Audio playback prevented:", err);
          });
        }
      } else {
        audio.pause();
      }
    }
  }, [play, src]);

  return <audio ref={audioRef} src={src} loop preload="auto" />;
}

export function Controls({ 
  bgmPlaying, 
  toggleBgm, 
  onSkip 
}: { 
  bgmPlaying: boolean; 
  toggleBgm: () => void; 
  onSkip: () => void;
}) {
  return (
    <div className="fixed top-6 right-6 z-50 flex items-center gap-4">
      <button 
        onClick={toggleBgm} 
        className="p-2.5 bg-surface-900/80 border border-white/10 text-text-muted hover:text-white rounded-sm hover:border-white/30 transition-all cursor-pointer backdrop-blur-md"
        title="BGM Toggle"
      >
        {bgmPlaying ? <Volume2 size={18} /> : <VolumeX size={18} />}
      </button>
      <button 
        onClick={onSkip} 
        className="flex items-center gap-2 px-4 py-2.5 bg-surface-900/80 border border-white/10 text-text-muted hover:text-white rounded-sm hover:border-white/30 transition-all cursor-pointer backdrop-blur-md font-mono tracking-[0.2em] text-[10px]"
      >
        <SkipForward size={14} />
        SKIP
      </button>
    </div>
  );
}

export function IntroSequence({ stage, setStage }: { stage: AppState['stage'], setStage: (s: AppState['stage']) => void }) {
  const [hackingLines, setHackingLines] = useState<string[]>([]);
  
  useEffect(() => {
    let timer: NodeJS.Timeout;
    let interval: NodeJS.Timeout;
    
    if (stage === 'STUDIO') {
      timer = setTimeout(() => setStage('HACKING'), 4000);
    } else if (stage === 'HACKING') {
      let currentLine = 0;
      interval = setInterval(() => {
        if (currentLine < BOOT_SEQUENCE.length) {
          setHackingLines(prev => {
            if (prev.includes(BOOT_SEQUENCE[currentLine])) return prev;
            return [...prev, BOOT_SEQUENCE[currentLine]];
          });
          currentLine++;
        } else {
          clearInterval(interval);
          timer = setTimeout(() => setStage('MAIN'), 1200);
        }
      }, 150);
    }

    return () => {
      if (timer) clearTimeout(timer);
      if (interval) clearInterval(interval);
    };
  }, [stage, setStage]);

  return (
    <AnimatePresence mode="wait">
      {stage === 'INITIAL' && (
        <motion.div 
          key="initial"
          className="fixed inset-0 bg-surface-900 flex flex-col items-center justify-center z-40"
          exit={{ opacity: 0, transition: { duration: 1.5, ease: "easeInOut" } }}
        >
          {/* Preload images */}
          <div className="hidden">
            <img src={ASSETS.INTRO_STUDIO} alt="preload" />
            <img src={ASSETS.MAIN_BG} alt="preload" />
          </div>
          <div className="absolute inset-0 bg-noise-subtle z-10"></div>
          
          <div className="absolute top-1/3 max-w-2xl text-center px-4 z-20 space-y-6">
            <h1 className="font-mono text-white text-xl md:text-2xl tracking-[0.4em] font-light">N.H.T.F TERMINAL</h1>
            <p className="font-mono text-brand-accent text-xs md:text-sm tracking-widest opacity-80 uppercase">
              Classified Database Access Request
            </p>
          </div>
          
          <button 
            onClick={() => setStage('STUDIO')}
            className="mt-32 group relative inline-flex items-center justify-center px-12 py-5 font-mono text-sm tracking-[0.3em] font-medium bg-transparent text-text-muted hover:text-white transition-colors duration-500 z-20 border border-white/10 hover:border-white/40"
          >
            <span className="absolute inset-0 w-full h-full bg-white/0 group-hover:bg-white/5 transition-colors duration-500"></span>
            <span className="relative z-10 flex items-center gap-4">
              <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity">/</span>
              AUTHENTICATE
            </span>
          </button>
        </motion.div>
      )}

      {stage === 'STUDIO' && (
        <motion.div 
          key="studio"
          className="fixed inset-0 bg-surface-900 flex items-center justify-center z-40 overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 1.5, ease: "easeInOut" } }}
        >
          <div className="absolute inset-0 bg-noise-subtle z-10"></div>
          <motion.img 
            src={ASSETS.INTRO_STUDIO} 
            alt="Studio Intro" 
            className="max-w-lg w-full px-12 relative z-20 object-contain mix-blend-screen opacity-90"
            initial={{ scale: 0.95, opacity: 0, filter: 'blur(10px)' }}
            animate={{ scale: 1, opacity: 1, filter: 'blur(0px)' }}
            exit={{ scale: 1.05, opacity: 0, filter: 'blur(10px)' }}
            transition={{ duration: 4, ease: [0.22, 1, 0.36, 1] }} /* Custom slow ease out */
          />
        </motion.div>
      )}

      {stage === 'HACKING' && (
        <motion.div 
          key="hacking"
          className="fixed inset-0 bg-surface-900 flex flex-col justify-center z-40 font-mono text-text-muted text-[11px] md:text-xs p-8 md:p-16 overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 1.5, ease: "easeInOut" } }}
        >
          <div className="absolute inset-0 bg-tech-grid opacity-30 z-10"></div>
          <div className="absolute inset-0 bg-noise-subtle z-10"></div>
          
          <div className="h-full flex flex-col justify-center gap-3 relative z-30 w-full max-w-4xl mx-auto">
            {hackingLines.map((line, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className={`tracking-widest \${line.includes('WARNING') ? 'text-brand-accent' : line.includes('[OK]') ? 'text-white' : ''}`}
              >
                <span className="opacity-30 mr-4 text-[10px]">sys.out</span> {line}
              </motion.div>
            ))}
            <div className="animate-pulse w-2 h-4 bg-white mt-4 opacity-70"></div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
