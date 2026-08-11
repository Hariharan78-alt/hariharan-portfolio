import { motion } from 'framer-motion';

export default function ShieldFallback() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        className="relative w-72 h-72 md:w-96 md:h-96"
      >
        <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-[0_0_40px_rgba(209,36,36,0.3)]">
          <circle cx="100" cy="100" r="95" fill="none" stroke="#d12424" strokeWidth="4" />
          <circle cx="100" cy="100" r="80" fill="none" stroke="#c2c8d4" strokeWidth="3" opacity="0.6" />
          <circle cx="100" cy="100" r="62" fill="none" stroke="#2563eb" strokeWidth="3" opacity="0.6" />
          <circle cx="100" cy="100" r="48" fill="none" stroke="#c2c8d4" strokeWidth="2" opacity="0.5" />
          <circle cx="100" cy="100" r="38" fill="#1c2c4a" opacity="0.6" />
          <path
            d="M100 60 L108 88 L138 88 L114 106 L122 134 L100 116 L78 134 L86 106 L62 88 L92 88 Z"
            fill="#c2c8d4"
          />
        </svg>
      </motion.div>
    </div>
  );
}
