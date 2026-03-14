import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';

const MusicPlayer = () => {
  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showPrompt, setShowPrompt] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio('/flute-meditation.mp3');
    audio.loop = true;
    audio.volume = 0.3;
    audioRef.current = audio;
    return () => {
      audio.pause();
      audio.src = '';
    };
  }, []);

  const startMusic = () => {
    if (audioRef.current) {
      audioRef.current.play().catch(() => {});
      setIsPlaying(true);
    }
    setShowPrompt(false);
  };

  const dismissMusic = () => {
    setShowPrompt(false);
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    if (isMuted) {
      audioRef.current.volume = 0.3;
      setIsMuted(false);
    } else {
      audioRef.current.volume = 0;
      setIsMuted(true);
    }
  };

  return (
    <>
      {/* Initial prompt */}
      <AnimatePresence>
        {showPrompt && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-background/80 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="text-center px-8 py-12 max-w-sm"
            >
              <p className="font-sans text-[10px] tracking-[0.5em] uppercase text-muted-foreground mb-6">
                Welcome
              </p>
              <h2 className="font-display text-3xl md:text-4xl text-foreground mb-4">
                B & K
              </h2>
              <p className="font-sans text-sm text-muted-foreground mb-10 leading-relaxed">
                Would you like to enjoy our wedding site with calming music?
              </p>
              <div className="flex flex-col gap-3 items-center">
                <button
                  onClick={startMusic}
                  className="font-sans text-xs tracking-[0.3em] uppercase border border-gold/40 text-foreground px-8 py-3 hover:bg-gold/10 hover:border-gold/60 transition-all duration-500"
                >
                  Play Music
                </button>
                <button
                  onClick={dismissMusic}
                  className="font-sans text-xs tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-colors duration-300"
                >
                  Continue without music
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating mute/unmute button */}
      {isPlaying && !showPrompt && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          onClick={toggleMute}
          className="fixed bottom-6 right-6 z-50 w-11 h-11 flex items-center justify-center border border-gold-light/30 bg-card/80 backdrop-blur-md text-muted-foreground hover:text-gold hover:border-gold/50 transition-all duration-500 rounded-full shadow-lg"
          aria-label={isMuted ? 'Unmute music' : 'Mute music'}
        >
          {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </motion.button>
      )}
    </>
  );
};

export default MusicPlayer;
