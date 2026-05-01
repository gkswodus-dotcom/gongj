import React, { useState, useCallback } from 'react';
import { IntroSequence, Controls, GlobalAudio } from './components/Intro';
import { MainSite } from './components/MainSite';
import { ASSETS } from './data';

export type AppStage = 'INITIAL' | 'STUDIO' | 'LOGO' | 'HACKING' | 'MAIN';

export default function App() {
  const [stage, setStage] = useState<AppStage>('INITIAL');
  const [bgmPlaying, setBgmPlaying] = useState(false);

  const handleStartSequence = useCallback((newStage: AppStage) => {
    setStage(newStage);
    if (newStage === 'STUDIO') {
      setBgmPlaying(true);
    }
  }, []);

  const handleSkip = useCallback(() => {
    setStage('MAIN');
    setBgmPlaying(true);
  }, []);

  const toggleBgm = useCallback(() => {
    setBgmPlaying(prev => !prev);
  }, []);

  return (
    <div className="w-full min-h-screen bg-surface-900 text-white overflow-hidden">
      <GlobalAudio play={bgmPlaying} src={ASSETS.BGM} />
      
      <Controls 
        bgmPlaying={bgmPlaying} 
        toggleBgm={toggleBgm} 
        onSkip={handleSkip} 
      />

      {stage !== 'MAIN' ? (
        <IntroSequence stage={stage} setStage={handleStartSequence} />
      ) : (
        <MainSite />
      )}
    </div>
  );
}

