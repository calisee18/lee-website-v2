import { motion } from 'framer-motion';

export const Ending = () => {
  return (
    <section className="min-h-[100vh] flex flex-col items-center justify-center p-6 relative z-10 overflow-hidden mt-32">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, filter: 'blur(30px)' }}
        whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
        viewport={{ once: true, margin: "-20%" }}
        transition={{ duration: 3, ease: "easeOut" }}
        className="text-center max-w-5xl px-8 relative"
      >
        <div className="absolute -inset-20 bg-gradient-to-r from-transparent via-white/50 to-transparent blur-[60px] -z-10" />
        
        <p className="font-serif text-3xl md:text-5xl lg:text-7xl text-gray-800 leading-tight italic drop-shadow-[0_0_20px_rgba(255,255,255,1)]">
          "And until the distance disappears…<br/>
          <span className="block mt-8 text-[#d9aab7] opacity-90 drop-shadow-[0_0_15px_rgba(217,170,183,0.8)]">
            I’ll still choose you."
          </span>
        </p>

        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="mt-20 text-[#f4a6b8] text-5xl md:text-7xl drop-shadow-[0_0_25px_rgba(244,166,184,0.8)]"
        >
          ♥
        </motion.div>
      </motion.div>
    </section>
  );
};
