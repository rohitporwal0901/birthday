import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ParticleCanvas from '../components/ParticleCanvas';

const VIBES = [
  {
    id: 'queen',
    badge: '👑 Birthday Queen',
    aura: 'rgba(251, 191, 36, 0.36)',
    compliment: 'Official 10/10 Birthday Glow — main character energy all day ✨',
  },
  {
    id: 'butterfly',
    badge: '🦋 Pure Sunshine',
    aura: 'rgba(232, 121, 249, 0.34)',
    compliment: 'Every room literally lights up the second you walk in 🌟',
  },
  {
    id: 'streak',
    badge: '🔥 Top Streak Vibe',
    aura: 'rgba(251, 113, 133, 0.38)',
    compliment: 'Zero boring moments when talking to you — instant good mood 😊',
  },
];

const SNAP_EMOJIS = ['🔥', '🥳', '🫶', '✨', '🦋', '😍'];

export default function SnapVibePage({ name, onNext }) {
  const [vibeIdx, setVibeIdx] = useState(0);
  const [taps, setTaps] = useState(0);
  const [bursts, setBursts] = useState([]);

  const firstName = name?.split(' ')[0] || 'Rohit';
  const currentVibe = VIBES[vibeIdx];

  const triggerEmojiBurst = useCallback((emoji) => {
    setTaps((prev) => prev + 1);
    const idBase = Date.now() + Math.random();
    const newItems = Array.from({ length: 5 }, (_, i) => ({
      id: `${idBase}-${i}`,
      emoji,
      startX: (Math.random() - 0.5) * 160,
      driftX: (Math.random() - 0.5) * 220,
      endY: -220 - Math.random() * 180,
      rotate: (Math.random() - 0.5) * 60,
      scale: 0.9 + Math.random() * 0.7,
    }));

    setBursts((prev) => [...prev.slice(-24), ...newItems]);
  }, []);

  return (
    <div className="page theme-romantic-dark snap-page">
      <ParticleCanvas mode={taps >= 6 ? 'confetti' : 'petals'} active={true} />
      <div className="splash-aura splash-aura-1" />
      <div className="splash-aura splash-aura-2" />

      <div className="snap-floating-layer" aria-hidden="true">
        <AnimatePresence>
          {bursts.map((item) => (
            <motion.span
              key={item.id}
              className="snap-burst-emoji"
              initial={{
                opacity: 0,
                x: item.startX,
                y: 80,
                scale: 0.4,
                rotate: 0,
              }}
              animate={{
                opacity: [0, 1, 1, 0],
                x: item.driftX,
                y: item.endY,
                scale: [0.5, item.scale, item.scale * 0.9],
                rotate: item.rotate,
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.45, ease: 'easeOut' }}
            >
              {item.emoji}
            </motion.span>
          ))}
        </AnimatePresence>
      </div>

      <motion.div
        className="snap-glass-card"
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55 }}
      >
        <div className="snap-streak-pill">
          <span>🔥 {taps > 0 ? `${taps}x` : 'New'} Birthday Vibe</span>
          <span className="snap-streak-dot" />
          <span>Snap Mood ✨</span>
        </div>

        <motion.div
          className="snap-avatar-aura"
          style={{ boxShadow: `0 0 42px ${currentVibe.aura}` }}
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          onClick={() => setVibeIdx((prev) => (prev + 1) % VIBES.length)}
        >
          <span className="snap-avatar-emoji">
            {currentVibe.badge.split(' ')[0]}
          </span>
        </motion.div>

        <h2 className="snap-name-title">
          {firstName}&apos;s <span className="splash-name-gradient">Aura</span>
        </h2>

        <div className="snap-vibe-tabs">
          {VIBES.map((v, idx) => (
            <button
              key={v.id}
              type="button"
              className={`snap-vibe-tab ${idx === vibeIdx ? 'active' : ''}`}
              onClick={() => setVibeIdx(idx)}
            >
              {v.badge}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.p
            key={currentVibe.id}
            className="snap-compliment"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
          >
            {currentVibe.compliment}
          </motion.p>
        </AnimatePresence>

        <div className="snap-reaction-dock">
          <span className="snap-dock-hint">
            Tap emojis to hype up your birthday! 👇
          </span>
          <div className="snap-emoji-row">
            {SNAP_EMOJIS.map((emoji) => (
              <motion.button
                key={emoji}
                type="button"
                className="snap-emoji-btn"
                onClick={() => triggerEmojiBurst(emoji)}
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.82 }}
              >
                {emoji}
              </motion.button>
            ))}
          </div>
        </div>

        <motion.button
          type="button"
          className="btn-splash btn-shimmer"
          onClick={onNext}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.96 }}
        >
          {taps > 0 ? 'Loving This Vibe! Next 🎂 →' : 'Continue to Cake 🎂 →'}
        </motion.button>
      </motion.div>
    </div>
  );
}
