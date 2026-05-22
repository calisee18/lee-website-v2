import { motion } from 'framer-motion';

const futurePlans = [
  "Watching sunsets together",
  "Visiting flower gardens",
  "Late night drives",
  "Sharing headphones",
  "First real hug",
  "Matching outfits",
  "Getting cats to live with us",
  "Traveling together",
  "Cooking together",
];

export const FutureUs = () => {
  return (
    <section className="min-h-[120vh] flex flex-col items-center justify-center p-6 py-32 relative z-10 overflow-hidden">
      <motion.h2 
        initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
        whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
        viewport={{ once: true, margin: "-20%" }}
        transition={{ duration: 1.5 }}
        className="font-serif text-4xl md:text-6xl text-gray-800 mb-24 text-center drop-shadow-sm"
      >
        One Day
      </motion.h2>

      <div className="flex flex-wrap justify-center gap-6 md:gap-8 max-w-7xl">
        {futurePlans.map((plan, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 1, delay: index * 0.1, ease: "easeOut" }}
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ 
                duration: 4 + Math.random() * 2, 
                repeat: Infinity, 
                ease: "easeInOut",
                delay: Math.random() * 2 
              }}
              whileHover={{ 
                scale: 1.05, 
                rotate: index % 2 === 0 ? 3 : -3,
                boxShadow: "0 20px 50px rgba(230, 180, 195, 0.5)" 
              }}
              className="bg-white/50 backdrop-blur-xl border border-white/60 rounded-full px-8 md:px-10 py-4 md:py-5 cursor-default shadow-[0_8px_30px_rgba(230,180,195,0.15)] transition-all duration-300 relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-[150%] group-hover:translate-x-[150%] transition-transform duration-700 ease-in-out" />
              <p className="text-lg md:text-2xl text-gray-700 font-light tracking-wide relative z-10">
                {plan}
              </p>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
