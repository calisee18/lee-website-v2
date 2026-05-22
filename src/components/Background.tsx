import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';
import { Peony } from './Peony';
import { useEffect, useState } from 'react';

const whispers = [
  "you feel like home",
  "always you",
  "still here",
  "one day",
  "you make life softer",
  "my favorite place is you"
];

const Whispers = () => {
  const [activeWhispers, setActiveWhispers] = useState<Array<{id: number, text: string, top: string, left: string}>>([]);

  useEffect(() => {
    let idCounter = 0;
    // Initial random whispers immediately
    const initW = { id: idCounter++, text: whispers[0], top: '20%', left: '30%' };
    setActiveWhispers([initW]);

    const interval = setInterval(() => {
      const text = whispers[Math.floor(Math.random() * whispers.length)];
      const top = Math.random() * 70 + 15 + "%";
      const left = Math.random() * 70 + 15 + "%";
      const newWhisper = { id: idCounter++, text, top, left };
      
      setActiveWhispers(prev => [...prev, newWhisper]);
      
      setTimeout(() => {
        setActiveWhispers(prev => prev.filter(w => w.id !== newWhisper.id));
      }, 15000); // Extends existence so multiple can be on screen
    }, 5000); 

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
      {activeWhispers.map(w => (
        <motion.div
          key={w.id}
          className="absolute font-serif italic text-2xl md:text-4xl text-gray-500/80 drop-shadow-[0_0_15px_rgba(255,255,255,0.8)] whitespace-nowrap mix-blend-multiply"
          style={{ top: w.top, left: w.left }}
          initial={{ opacity: 0, filter: 'blur(15px)', y: 30 }}
          animate={{ opacity: [0, 0.4, 0], filter: ['blur(15px)', 'blur(3px)', 'blur(15px)'], y: -60 }}
          transition={{ duration: 15, ease: "easeInOut" }}
        >
          {w.text}
        </motion.div>
      ))}
    </div>
  );
};

export const Background = ({ audioReact, mouseX, mouseY }: { audioReact?: MotionValue<number>, mouseX?: MotionValue<number>, mouseY?: MotionValue<number> }) => {
  const { scrollYProgress } = useScroll();

  // Scroll Parallax mapping for immense depth
  const yFar = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const yMid = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);
  const yNear = useTransform(scrollYProgress, [0, 1], ["0%", "-40%"]);

  // Mouse Parallax mapping (gentle reactive shift)
  const mxFar = useTransform(mouseX || new MotionValue(0), [-0.5, 0.5], ["2%", "-2%"]);
  const myFar = useTransform(mouseY || new MotionValue(0), [-0.5, 0.5], ["2%", "-2%"]);
  const mxNear = useTransform(mouseX || new MotionValue(0), [-0.5, 0.5], ["-4%", "4%"]);
  const myNear = useTransform(mouseY || new MotionValue(0), [-0.5, 0.5], ["-4%", "4%"]);

  // Audio Reactive Scale and Opacity (fallback to 0 if not provided)
  const safeAudioReact = audioReact || new MotionValue(0);
  const reactiveScale = useTransform(safeAudioReact, [0, 1], [1, 1.08]);
  const reactiveOpacity = useTransform(safeAudioReact, [0, 1], [0.3, 0.6]);
  const reactiveGlow = useTransform(safeAudioReact, [0, 1], [0.4, 0.8]);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10 bg-[#fdf5f7]">
      
      {/* Audio Reactive Deep Mesh Gradients */}
      <motion.div
        style={{ scale: reactiveScale, opacity: reactiveOpacity }}
        animate={{ rotate: [0, 90, 360] }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className="absolute top-[-30%] left-[-20%] w-[80vw] h-[80vw] rounded-full bg-gradient-to-br from-[#f4a6b8] via-[#ffdbe3] to-transparent blur-[140px] mix-blend-multiply"
      />
      
      <motion.div
        style={{ scale: reactiveScale, opacity: reactiveOpacity }}
        animate={{ rotate: [360, 180, 0] }}
        transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-[-20%] right-[-10%] w-[90vw] h-[90vw] rounded-full bg-gradient-to-tl from-[#d9aab7] via-[#fdf5f7] to-[#f4a6b8] blur-[160px] mix-blend-multiply"
      />

      {/* Soft Cinematic Light Beams */}
      <motion.div 
        style={{ y: yMid, x: mxFar, opacity: reactiveGlow }}
        className="absolute top-[-50%] left-[-20%] w-[150vw] h-[100vh] bg-gradient-to-b from-white/60 via-transparent to-transparent rotate-45 blur-[80px] mix-blend-overlay"
      />
      <motion.div 
        style={{ y: yFar, x: mxNear, opacity: reactiveGlow }}
        className="absolute top-[20%] right-[-30%] w-[150vw] h-[100vh] bg-gradient-to-b from-[#f4a6b8]/40 via-transparent to-transparent -rotate-[30deg] blur-[100px] mix-blend-overlay"
      />

      <Whispers />

      {/* Mouse & Scroll Parallax Giant Blurred Peony Silhouettes */}
      <motion.div style={{ y: yFar, x: mxFar, translateY: myFar }} className="absolute inset-0">
        <Peony 
          className="absolute -top-40 -right-20 w-[700px] h-[700px] text-[#f4a6b8] opacity-30 blur-[50px] drop-shadow-[0_0_50px_rgba(244,166,184,0.5)]"
          animate={{ rotate: 360, scale: [1, 1.2, 1] }}
          transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
        />
      </motion.div>
      <motion.div style={{ y: yMid, x: mxNear, translateY: myNear }} className="absolute inset-0">
        <Peony 
          className="absolute -bottom-40 -left-20 w-[900px] h-[900px] text-[#d9aab7] opacity-25 blur-[60px] drop-shadow-[0_0_60px_rgba(217,170,183,0.4)]"
          animate={{ rotate: -360, scale: [1, 1.2, 1] }}
          transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
        />
      </motion.div>

      {/* Floating Paper-like Particles and Peony Petals */}
      <motion.div style={{ y: yNear, x: mxNear, translateY: myNear }} className="absolute inset-0">
        {[...Array(25)].map((_, i) => (
          <Peony
            key={`petal-${i}`}
            className="absolute text-[#f4a6b8] opacity-40 drop-shadow-[0_0_8px_rgba(244,166,184,0.6)]"
            style={{
              width: Math.random() * 30 + 15 + 'px',
              height: Math.random() * 30 + 15 + 'px',
              left: Math.random() * 120 - 10 + '%',
              top: Math.random() * 120 - 10 + '%',
              filter: `blur(${Math.random() * 3}px)`
            }}
            animate={{
              y: [0, Math.random() * -400 - 200],
              x: [0, Math.random() * 200 - 100],
              rotate: [0, Math.random() * 360],
              opacity: [0, Math.random() * 0.6 + 0.2, 0],
              scale: [0, Math.random() * 1.5 + 0.8, 0]
            }}
            transition={{
              duration: Math.random() * 25 + 15,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: Math.random() * 15
            }}
          />
        ))}

        {/* Paper Particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={`paper-${i}`}
            className="absolute bg-white/40 backdrop-blur-sm"
            style={{
              width: Math.random() * 15 + 5 + 'px',
              height: Math.random() * 8 + 3 + 'px',
              left: Math.random() * 120 - 10 + '%',
              top: Math.random() * 120 - 10 + '%',
              filter: `blur(${Math.random() * 2}px)`,
              borderRadius: '2px'
            }}
            animate={{
              y: [0, Math.random() * -500 - 200],
              x: [0, Math.random() * 300 - 150],
              rotate: [0, Math.random() * 720],
              opacity: [0, Math.random() * 0.8 + 0.2, 0],
            }}
            transition={{
              duration: Math.random() * 20 + 15,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: Math.random() * 10
            }}
          />
        ))}
      </motion.div>

      {/* Richer Ambient Magical Sparkles */}
      <motion.div style={{ y: yMid, x: mxFar, translateY: myFar }} className="absolute inset-0">
        {[...Array(40)].map((_, i) => (
          <motion.div
            key={`sparkle-${i}`}
            className="absolute rounded-full bg-white shadow-[0_0_20px_rgba(255,255,255,1)]"
            style={{
              width: Math.random() * 4 + 2 + 'px',
              height: Math.random() * 4 + 2 + 'px',
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
              filter: `blur(${Math.random() * 2}px)`
            }}
            animate={{
              y: [0, Math.random() * -300 - 100],
              x: [0, Math.random() * 150 - 75],
              opacity: [0, Math.random() * 0.9 + 0.3, 0],
              scale: [0, Math.random() * 1.5 + 0.5, 0]
            }}
            transition={{
              duration: Math.random() * 15 + 10,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: Math.random() * 10
            }}
          />
        ))}
      </motion.div>
    </div>
  );
};
