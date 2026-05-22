import { motion, type Variants } from 'framer-motion';

const qualities = [
  "Your personality",
  "Your kindness",
  "Your heart",
  "The way you make me feel understood",
  "Your laugh",
];

export const AboutHer = () => {
  const container: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.3 }
    }
  };

  const item: Variants = {
    hidden: { opacity: 0, y: 50, filter: 'blur(10px)' },
    show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 1.2, ease: "easeOut" } }
  };

  return (
    <section className="min-h-[120vh] flex flex-col items-center justify-center p-6 py-32 relative z-10">
      <motion.h2 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-20%" }}
        transition={{ duration: 1.5 }}
        className="font-serif text-4xl md:text-6xl text-gray-800 mb-24 text-center drop-shadow-sm"
      >
        What I Like About You
      </motion.h2>

      <motion.div 
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-10%" }}
        className="flex flex-wrap justify-center gap-10 max-w-5xl w-full"
        style={{ perspective: 1000 }}
      >
        {qualities.map((text, index) => (
          <motion.div
            key={index}
            variants={item}
            whileHover={{ 
              y: -15, 
              rotateX: 5, 
              rotateY: index % 2 === 0 ? 5 : -5,
              scale: 1.03
            }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className={`glass rounded-[2rem] p-10 flex items-center justify-center text-center h-56 transition-all duration-300 relative overflow-hidden group w-full md:w-[calc(50%-1.25rem)] ${index === 4 ? 'md:max-w-xl mx-auto md:w-full' : ''}`}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <p className="text-2xl md:text-3xl text-gray-700 font-light tracking-wide relative z-10 leading-relaxed drop-shadow-sm px-4">
              {text}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};
