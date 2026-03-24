import { useEffect, useRef, useState } from 'react';
import './App.css';
import HeroSection from './components/HeroSection';
import IntroSection from './components/IntroSection';
import TimelineSection from './components/TimelineSection';
import DressCodeSection from './components/DressCodeSection';
import OrganizationSection from './components/OrganizationSection';
import LocationSection from './components/LocationSection';
import InvitationOverlay from './components/InvitationOverlay';

export default function App() {
  const START_TIME = 39;
  const [showInvite, setShowInvite] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);
  const observerRef = useRef(null);

  const handleInviteClose = () => {
    setShowInvite(false);
    if (audioRef.current) {
      if (audioRef.current.currentTime < START_TIME) {
        audioRef.current.currentTime = START_TIME;
      }
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    }
  };

  const toggleAudio = () => {
    if (!audioRef.current) return;
    if (audioRef.current.paused) {
      if (audioRef.current.currentTime < START_TIME) {
        audioRef.current.currentTime = START_TIME;
      }
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    } else {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  };

  useEffect(() => {
    if (observerRef.current) {
      observerRef.current.disconnect();
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    observerRef.current = observer;
    const sections = document.querySelectorAll('.section');
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <main className="page">
      <audio ref={audioRef} src="/song.mp3" loop preload="auto" />
      {showInvite && <InvitationOverlay onClose={handleInviteClose} />}
      <button
        type="button"
        className={`audio-toggle ${isPlaying ? 'playing' : 'paused'}`}
        onClick={toggleAudio}
        aria-label={isPlaying ? 'Pause music' : 'Play music'}
      >
        <span className="audio-icon" />
      </button>
      <HeroSection />
      <IntroSection />
      <TimelineSection />
      <DressCodeSection />
      <OrganizationSection />
      <LocationSection />
    </main>
  );
}
