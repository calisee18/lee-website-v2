import { Play, Pause } from 'lucide-react';
import { motion } from 'framer-motion';

interface MusicPlayerProps {
  isPlaying: boolean;
  togglePlay: () => void;
}

export const MusicPlayer = ({ isPlaying, togglePlay }: MusicPlayerProps) => {
  return (
    <div className="fixed bottom-8 right-8 z-50">
      <motion.button
        onClick={togglePlay}
        className="glass p-4 rounded-full flex items-center justify-center text-gray-500 hover:text-[#d9aab7] transition-colors shadow-lg"
        whileHover={{ scale: 1.1, rotate: isPlaying ? 0 : 5 }}
        whileTap={{ scale: 0.9 }}
        aria-label={isPlaying ? 'Pause Music' : 'Play Music'}
      >
        {isPlaying ? (
          <Pause size={20} fill="currentColor" />
        ) : (
          <Play size={20} fill="currentColor" className="ml-1" />
        )}
      </motion.button>
    </div>
  );
};
