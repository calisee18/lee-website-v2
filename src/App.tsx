import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue } from 'framer-motion';
import { Cursor } from './components/Cursor';
import { Background } from './components/Background';
import { MusicPlayer } from './components/MusicPlayer';
import { Hero } from './components/sections/Hero';
import { AboutHer } from './components/sections/AboutHer';
import { FutureUs } from './components/sections/FutureUs';
import { OpenWhen } from './components/sections/OpenWhen';
import { HiddenMessage } from './components/sections/HiddenMessage';
import { Ending } from './components/sections/Ending';
import { Peony } from './components/Peony';

function App() {
  const [entered, setEntered] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const dataArrayRef = useRef<Uint8Array | null>(null);
  
  // Motion values for global reactivity
  const audioReact = useMotionValue(0);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Track mouse for parallax
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX / window.innerWidth - 0.5); // -0.5 to 0.5
      mouseY.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  // Track audio frequency for reactive glow
  useEffect(() => {
    let animationFrame: number;
    const updateAudioData = () => {
      if (analyserRef.current && dataArrayRef.current) {
        analyserRef.current.getByteFrequencyData(dataArrayRef.current as any);
        let sum = 0;
        for (let i = 0; i < dataArrayRef.current.length; i++) {
          sum += dataArrayRef.current[i];
        }
        const avg = sum / dataArrayRef.current.length;
        audioReact.set(Math.min(avg / 128, 1));
      }
      animationFrame = requestAnimationFrame(updateAudioData);
    };
    if (isPlaying) {
      updateAudioData();
    }
    return () => cancelAnimationFrame(animationFrame);
  }, [isPlaying, audioReact]);

  const handleEnter = () => {
    setEntered(true);
    if (audioRef.current) {
      if (!audioContextRef.current) {
        const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
        audioContextRef.current = new AudioContextClass();
        analyserRef.current = audioContextRef.current.createAnalyser();
        analyserRef.current.fftSize = 64; 
        const source = audioContextRef.current.createMediaElementSource(audioRef.current);
        source.connect(analyserRef.current);
        analyserRef.current.connect(audioContextRef.current.destination);
        dataArrayRef.current = new Uint8Array(analyserRef.current.frequencyBinCount);
      }
      
      if (audioContextRef.current.state === 'suspended') {
        audioContextRef.current.resume();
      }

      audioRef.current.volume = 0;
      audioRef.current.play().then(() => {
        setIsPlaying(true);
        let currentVol = 0;
        const fadeInterval = setInterval(() => {
          if (currentVol < 0.3) {
            currentVol += 0.01;
            if (audioRef.current) audioRef.current.volume = Math.min(currentVol, 0.3);
          } else {
            clearInterval(fadeInterval);
          }
        }, 100);
      }).catch(e => console.log('Audio autoplay blocked or file missing', e));
    }
  };

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <>
      <Cursor />
      <Background audioReact={audioReact} mouseX={mouseX} mouseY={mouseY} />
      
      <audio ref={audioRef} src="/music/valentine.mp3" crossOrigin="anonymous" loop />
      
      <AnimatePresence mode="wait">
        {!entered ? (
          <motion.div
            key="intro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, filter: 'blur(30px)', scale: 1.1 }}
            transition={{ duration: 2.5, ease: "easeInOut" }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#fdf5f7] backdrop-blur-3xl"
          >
            <motion.div 
              initial={{ scale: 0.8, filter: 'blur(20px)' }}
              animate={{ scale: 1, filter: 'blur(0px)' }}
              transition={{ duration: 4, ease: "easeOut" }}
              className="relative flex items-center justify-center mb-16"
            >
              <div className="absolute inset-0 bg-[#f4a6b8]/30 blur-[60px] rounded-full animate-pulse" />
              <Peony 
                className="w-48 h-48 md:w-64 md:h-64 text-[#d9aab7] drop-shadow-[0_0_30px_rgba(217,170,183,0.6)]" 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 4, ease: "easeInOut" }}
              />
            </motion.div>
            
            <motion.button
              onClick={handleEnter}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2, duration: 1.5 }}
              whileHover={{ scale: 1.05, textShadow: "0 0 20px rgba(217,170,183,0.9)" }}
              whileTap={{ scale: 0.95 }}
              className="font-serif text-2xl md:text-4xl tracking-widest text-gray-500 hover:text-[#d9aab7] transition-all duration-500"
            >
              Enter Our Little World
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 3, ease: "easeOut", delay: 0.5 }}
            className="w-full relative"
          >
            <MusicPlayer isPlaying={isPlaying} togglePlay={togglePlay} />
            
            <main>
              <Hero />
              <AboutHer />
              <FutureUs />
              <OpenWhen />
              <HiddenMessage />
              <Ending />
            </main>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default App;
