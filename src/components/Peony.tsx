import { motion, type SVGMotionProps } from 'framer-motion';

export const Peony = ({ className, ...props }: SVGMotionProps<SVGSVGElement>) => (
  <motion.svg
    viewBox="0 0 120 120"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    {...props}
  >
    {/* Center Core */}
    <circle cx="60" cy="60" r="10" fillOpacity="0.4" />
    
    {/* Inner Petals */}
    <path d="M60 45C50 35 40 45 45 60C40 75 50 85 60 75C70 85 80 75 75 60C80 45 70 35 60 45Z" fillOpacity="0.3" />
    <path d="M50 50C35 40 30 55 45 65C30 75 40 90 55 80C70 90 80 75 65 65C80 55 70 40 55 50Z" fillOpacity="0.25" transform="rotate(45 60 60)" />

    {/* Mid Petals */}
    <path d="M60 30C40 10 20 30 35 60C20 90 40 110 60 90C80 110 100 90 85 60C100 30 80 10 60 30Z" fillOpacity="0.2" />
    <path d="M60 30C40 10 20 30 35 60C20 90 40 110 60 90C80 110 100 90 85 60C100 30 80 10 60 30Z" fillOpacity="0.15" transform="rotate(30 60 60)" />
    <path d="M60 30C40 10 20 30 35 60C20 90 40 110 60 90C80 110 100 90 85 60C100 30 80 10 60 30Z" fillOpacity="0.15" transform="rotate(60 60 60)" />

    {/* Outer Lush Petals */}
    <path d="M60 15C30 -5 5 25 25 60C5 95 30 125 60 105C90 125 115 95 95 60C115 25 90 -5 60 15Z" fillOpacity="0.1" />
    <path d="M60 15C30 -5 5 25 25 60C5 95 30 125 60 105C90 125 115 95 95 60C115 25 90 -5 60 15Z" fillOpacity="0.1" transform="rotate(22.5 60 60)" />
    <path d="M60 15C30 -5 5 25 25 60C5 95 30 125 60 105C90 125 115 95 95 60C115 25 90 -5 60 15Z" fillOpacity="0.1" transform="rotate(67.5 60 60)" />
  </motion.svg>
);
