import { useState } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { Peony } from '../Peony';
import { X } from 'lucide-react';

const letters = [
  {
    id: "miss",
    title: "Open when you miss me",
    message: "Close your eyes and take a soft breath. Distance might keep us apart for now, but my heart is always sitting right next to yours. I miss you too, more than words can say."
  },
  {
    id: "sad",
    title: "Open when you feel sad",
    message: "I wish I could hold you right now. It's okay to feel whatever you're feeling. Let it pass through you, and remember that my love for you is a safe place you can always come back to."
  },
  {
    id: "overthink",
    title: "Open when you overthink",
    message: "Breathe. You are overthinking because you care so deeply, but you don't need to carry it all alone. Trust in us, trust in yourself. I am here, and I'm not going anywhere."
  },
  {
    id: "sleep",
    title: "Open when you can't sleep",
    message: "The night can feel so long and quiet. Just imagine my arms wrapped around you, keeping you warm and safe. Let your mind rest, my love. I'll be waiting for you in your dreams."
  },
  {
    id: "comfort",
    title: "Open when you need comfort",
    message: "Everything is going to be okay. Whatever is heavy on your chest right now, I'm helping you carry it. You are so strong, but with me, you are allowed to be soft. I've got you."
  },
  {
    id: "lonely",
    title: "Open when you feel lonely",
    message: "Look at the moon. I'm looking at it too. We share the same sky, the same time, and the same love. You are never truly alone, because you take up all the space in my heart."
  },
  {
    id: "motivation",
    title: "Open when you need motivation",
    message: "I believe in you so much it's crazy. You have this beautiful, quiet strength inside you that amazes me every single day. Take one small step. I'm cheering you on, always."
  },
  {
    id: "smile",
    title: "Open when you want to smile",
    message: "Has anyone told you today how absolutely breathtaking your smile is? Even just thinking about it makes me smile. I hope this little message puts that beautiful look back on your face."
  },
  {
    id: "doubt",
    title: "Open when you doubt us",
    message: "Distance is hard, and doubt is human. But this love is rare. What we have is worth every mile, every tear, and every waiting moment. We are building our 'One Day'. Don't let go."
  },
  {
    id: "misunderstood",
    title: "Open when you think nobody understands you",
    message: "I hear you, even when you're silent. I see the parts of you that you hide from the world, and those are the parts I love the absolute most. You make total sense to me, my love."
  }
];

export const OpenWhen = () => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selectedLetter = letters.find(l => l.id === selectedId);

  // Stagger variants for the message text reveal
  const textContainer: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.05, delayChildren: 0.3 }
    }
  };

  const textItem: Variants = {
    hidden: { opacity: 0, y: 10, filter: 'blur(5px)' },
    show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <section className="min-h-[120vh] flex flex-col items-center justify-center p-6 py-32 relative z-10">
      
      {/* Decorative Local Peonies */}
      <motion.div
        animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[10%] left-[5%] md:left-[10%] z-0 pointer-events-none"
      >
        <Peony className="w-40 h-40 md:w-64 md:h-64 text-[#f4a6b8] opacity-30 blur-sm drop-shadow-[0_0_20px_rgba(244,166,184,0.4)]" />
      </motion.div>
      
      <motion.div
        animate={{ y: [0, 15, 0], rotate: [0, -5, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-[10%] right-[5%] md:right-[10%] z-0 pointer-events-none"
      >
        <Peony className="w-48 h-48 md:w-72 md:h-72 text-[#d9aab7] opacity-20 blur-md drop-shadow-[0_0_30px_rgba(217,170,183,0.3)]" />
      </motion.div>

      <motion.h2 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-20%" }}
        transition={{ duration: 1.5 }}
        className="font-serif text-4xl md:text-6xl text-gray-800 mb-20 text-center drop-shadow-sm relative z-10"
      >
        Open When...
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl w-full relative z-10">
        {letters.map((letter, index) => (
          <motion.button
            key={letter.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-5%" }}
            transition={{ duration: 0.8, delay: (index % 5) * 0.1 }}
            onClick={() => setSelectedId(letter.id)}
            whileHover={{ scale: 1.02, y: -5, boxShadow: "0 15px 40px rgba(230,180,195,0.4)", backgroundColor: "rgba(255,255,255,0.4)" }}
            whileTap={{ scale: 0.98 }}
            className="w-full text-left glass rounded-[2rem] p-6 md:p-8 flex items-center justify-between transition-all duration-300 group overflow-hidden relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-[150%] group-hover:translate-x-[150%] transition-transform duration-700 ease-in-out" />
            <span className="font-serif text-lg md:text-2xl text-gray-700 relative z-10 drop-shadow-sm">{letter.title}</span>
            <span className="text-[#d9aab7] opacity-50 group-hover:opacity-100 transition-opacity relative z-10 text-2xl font-light pl-4">
              +
            </span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {selectedId && selectedLetter && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-[#fdf5f7]/60 backdrop-blur-md"
            onClick={() => setSelectedId(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.95, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: 30, scale: 0.95, filter: 'blur(10px)' }}
              transition={{ duration: 0.8, type: "spring", damping: 25, stiffness: 200 }}
              onClick={e => e.stopPropagation()}
              className="relative w-full max-w-2xl bg-white/70 backdrop-blur-3xl border border-white/80 rounded-[2.5rem] p-10 md:p-16 shadow-[0_20px_80px_rgba(230,180,195,0.4)] overflow-hidden"
            >
              {/* Inner modal glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#f4a6b8]/10 via-transparent to-[#d9aab7]/10 pointer-events-none" />
              
              <button 
                onClick={() => setSelectedId(null)}
                className="absolute top-8 right-8 text-gray-400 hover:text-[#d9aab7] transition-colors z-20 bg-white/50 p-2 rounded-full backdrop-blur-sm"
              >
                <X size={24} strokeWidth={1.5} />
              </button>

              <h3 className="font-serif text-3xl md:text-4xl text-gray-800 mb-10 border-b border-gray-200/50 pb-6 pr-12 relative z-10">
                {selectedLetter.title}
              </h3>
              
              <motion.div 
                variants={textContainer}
                initial="hidden"
                animate="show"
                className="font-light text-xl md:text-3xl text-gray-600 leading-relaxed tracking-wide relative z-10 flex flex-wrap"
              >
                {/* Word by word or chunk reveal for highly emotional read */}
                {selectedLetter.message.split(' ').map((word, i) => (
                  <motion.span key={i} variants={textItem} className="mr-2 mb-2">
                    {word}
                  </motion.span>
                ))}
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.5, duration: 1, type: "spring" }}
                className="mt-12 text-[#d9aab7] text-4xl drop-shadow-[0_0_15px_rgba(217,170,183,0.6)] text-right relative z-10"
              >
                ♥
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
};
