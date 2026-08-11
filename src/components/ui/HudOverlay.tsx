import { motion } from 'framer-motion';

export function HudOverlay() {
  return (
    <div className="fixed inset-0 pointer-events-none z-30 select-none">
      {/* Top-left HUD */}
      <div className="absolute top-20 left-6 hidden lg:block">
        <div className="font-mono text-[10px] text-steel-400/60 space-y-1">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span>SYSTEM ONLINE</span>
          </div>
          <div>MISSION STATUS: ACTIVE</div>
          <div>LOCATION: INDIA</div>
          <div>ROLE: DEVELOPER</div>
        </div>
      </div>

      {/* Top-right HUD */}
      <div className="absolute top-20 right-6 hidden lg:block">
        <div className="font-mono text-[10px] text-steel-400/60 text-right space-y-1">
          <div>v2.6.0</div>
          <div className="flex items-center gap-2 justify-end">
            <span>FPS: 60</span>
            <span className="w-2 h-2 rounded-full bg-accent-blue animate-pulse" />
          </div>
          <div>SHIELD: ACTIVE</div>
        </div>
      </div>

      {/* Bottom-left coordinates */}
      <div className="absolute bottom-6 left-6 hidden lg:block">
        <div className="font-mono text-[10px] text-steel-400/40 space-y-1">
          <div>LAT: 12.9716° N</div>
          <div>LON: 77.5946° E</div>
        </div>
      </div>

      {/* Scan line */}
      <motion.div
        className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-red/20 to-transparent"
        animate={{ top: ['0%', '100%'] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
      />
    </div>
  );
}
