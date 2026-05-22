import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useRef } from 'react';

export const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-[120vh] flex flex-col items-center justify-center text-center p-6">
      <motion.div
        style={{ y: y1, opacity }}
        className="max-w-4xl z-10"
      >
        <motion.h1 
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl text-gray-800 leading-tight mb-10 drop-shadow-sm px-4"
        >
          “But no one really knows me like you”
        </motion.h1>
        
        <motion.p
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="text-xl md:text-3xl text-gray-600 font-light italic tracking-wide px-4"
        >
          “Distance means so little when someone means this much.”
        </motion.p>
      </motion.div>

      <motion.div
        className="absolute bottom-32 z-10"
        style={{ opacity }}
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ChevronDown className="text-[#d9aab7] opacity-80 w-10 h-10 drop-shadow-md" />
      </motion.div>
    </section>
  );
};
