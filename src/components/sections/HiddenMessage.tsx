import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Peony } from '../Peony';

export const HiddenMessage = () => {
  const [isRevealed, setIsRevealed] = useState(false);

  return (
    <section className="min-h-[120vh] flex flex-col items-center justify-center p-6 relative z-10">
      
      {!isRevealed ? (
        <motion.button
          onClick={() => setIsRevealed(true)}
          initial={{ opacity: 0, filter: 'blur(10px)' }}
          whileInView={{ opacity: 1, filter: 'blur(0px)' }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.15, rotate: 15 }}
          whileTap={{ scale: 0.9 }}
          className="relative group p-8"
        >
          <motion.div 
            animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.7, 0.4] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0 bg-[#f4a6b8]/40 rounded-full blur-3xl transition-all duration-500 group-hover:blur-[40px] group-hover:bg-[#f4a6b8]/60" 
          />
          <Peony className="relative text-[#d9aab7] w-24 h-24 md:w-32 md:h-32 drop-shadow-[0_0_25px_rgba(244,166,184,0.9)] transition-colors duration-500 group-hover:text-white group-hover:drop-shadow-[0_0_40px_rgba(255,255,255,1)]" />
        </motion.button>
      ) : (
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0, scale: 0.9, filter: 'blur(20px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="text-center max-w-4xl px-8 relative"
          >
            <motion.div 
              className="absolute -inset-10 bg-white/20 blur-3xl rounded-full -z-10"
              animate={{ opacity: [0.5, 0.8, 0.5] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
            <p className="font-serif text-3xl md:text-5xl lg:text-6xl text-gray-800 leading-relaxed italic drop-shadow-md">
              "It might be hard or near the impossible to make this work, but I’m not planning to leave you."
            </p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2, duration: 1.5 }}
              className="mt-12 text-[#d9aab7] text-4xl drop-shadow-[0_0_15px_rgba(217,170,183,0.8)]"
            >
              ♥
            </motion.div>
          </motion.div>
        </AnimatePresence>
      )}

    </section>
  );
};
