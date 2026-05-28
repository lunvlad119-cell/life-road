import { motion } from 'framer-motion';
import { useStore } from '../store';

/**
 * Visible drifting fog/steam blobs for Vibe, Library, Profile screens.
 * Clearly noticeable but not overwhelming.
 */
export default function AtmosphericHaze() {
  const dk = useStore(s => s.theme === 'dark');

  return (
    <div className="fixed inset-0 z-[1] pointer-events-none overflow-hidden">
      {/* Big fog blob — top, drifts right-down */}
      <motion.div
        animate={{
          x: [0, 60, -20, 0],
          y: [0, 40, -10, 0],
          scale: [1, 1.1, 0.95, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        className={`absolute -top-16 -left-10 rounded-full blur-[80px] ${
          dk ? 'w-[320px] h-[320px] bg-white/[0.04]' : 'w-[280px] h-[280px] bg-[#b5a090]/[0.08]'
        }`}
      />

      {/* Medium fog — bottom right, drifts left-up */}
      <motion.div
        animate={{
          x: [0, -50, 25, 0],
          y: [0, -35, 15, 0],
          scale: [1, 1.15, 1, 1],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
        className={`absolute -bottom-10 -right-10 rounded-full blur-[70px] ${
          dk ? 'w-[260px] h-[260px] bg-white/[0.035]' : 'w-[240px] h-[240px] bg-[#c9956b]/[0.06]'
        }`}
      />

      {/* Center breathing glow — warm steam feel */}
      <motion.div
        animate={{
          scale: [1, 1.25, 1],
          opacity: dk ? [0.03, 0.07, 0.03] : [0.04, 0.09, 0.04],
        }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        className={`absolute top-[40%] left-1/2 -translate-x-1/2 w-[420px] h-[220px] rounded-full blur-[100px] ${
          dk ? 'bg-[#d4b896]' : 'bg-[#c9956b]'
        }`}
      />

      {/* Small wisp — top right, slow float */}
      <motion.div
        animate={{
          x: [0, -30, 10, 0],
          y: [0, 20, -15, 0],
          opacity: dk ? [0.025, 0.06, 0.025] : [0.03, 0.07, 0.03],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className={`absolute top-24 right-0 w-[200px] h-[200px] rounded-full blur-[60px] ${
          dk ? 'bg-white' : 'bg-[#b5a090]'
        }`}
      />
    </div>
  );
}
