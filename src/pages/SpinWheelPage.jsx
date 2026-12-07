import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ParticleCanvas from '../components/ParticleCanvas';

const SLICES = [
  { emoji: '☕', label: 'Coffee Treat', color: '#7c3aed', reward: 'A cozy coffee & dessert treat on me ☕✨' },
  { emoji: '🍨', label: 'Ice Cream', color: '#db2777', reward: 'Late-night ice-cream run, zero excuses 🍨🚗' },
  { emoji: '🎶', label: 'Car DJ Pass', color: '#9333ea', reward: '100% playlist control on our next drive 🎶🔥' },
  { emoji: '🍫', label: 'Chocolates', color: '#e11d48', reward: 'Your favorite chocolates box coming right up 🍫💝' },
  { emoji: '🎬', label: 'Movie Treat', color: '#6d28d9', reward: 'Movie tickets + big tub of popcorn on me 🎬🍿' },
  { emoji: '🎁', label: 'Mystery Gift', color: '#be185d', reward: 'A special surprise gift waiting for you 🎁✨' },
];

const SLICE_DEG = 360 / SLICES.length;

function buildWheelGradient() {
  const stops = SLICES.map((s, i) => {
    const start = i * SLICE_DEG;
    const end = (i + 1) * SLICE_DEG;
    return `${s.color} ${start}deg ${end}deg`;
  });
  return `conic-gradient(${stops.join(', ')})`;
}

export default function SpinWheelPage({ name, onNext }) {
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [wonSlice, setWonSlice] = useState(null);

  const firstName = name?.split(' ')[0] || 'Rohit';

  const handleSpin = () => {
    if (spinning) return;
    setSpinning(true);
    setWonSlice(null);

    const targetIdx = Math.floor(Math.random() * SLICES.length);
    // Center of targetIdx slice is (targetIdx + 0.5) * SLICE_DEG from top clockwise.
    // To bring it to 0deg (top pointer), rotate by 360 - centerAngle.
    const sliceCenter = (targetIdx + 0.5) * SLICE_DEG;
    const extraTurns = 360 * 5;
    const currentMod = rotation % 360;
    const deltaToTarget = (360 - sliceCenter - currentMod + 360) % 360;
    const nextRotation = rotation + extraTurns + deltaToTarget;

    setRotation(nextRotation);

    setTimeout(() => {
      setSpinning(false);
      setWonSlice(SLICES[targetIdx]);
    }, 3700);
  };

  return (
    <div className="page theme-romantic-dark wheel-page">
      <ParticleCanvas mode={wonSlice ? 'confetti' : 'petals'} active={true} />
      <div className="splash-aura splash-aura-1" />
      <div className="splash-aura splash-aura-2" />

      <motion.div
        className="wheel-glass-card"
        initial={{ opacity: 0, y: 22, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="splash-tag">
          <span className="splash-tag-dot" />
          Birthday Treat Wheel 🎡
        </div>

        <h2 className="wheel-title">
          Spin for a <span className="splash-name-gradient">Treat</span>,{' '}
          {firstName}!
        </h2>
        <p className="wheel-subtitle">
          Every slice is a birthday perk — tap spin &amp; see what you win ✨
        </p>

        <div className="wheel-stage">
          <div className="wheel-pointer" aria-hidden="true">
            ▼
          </div>

          <div className="wheel-outer-ring">
            <motion.div
              className="wheel-disc"
              style={{ background: buildWheelGradient() }}
              animate={{ rotate: rotation }}
              transition={{
                duration: 3.6,
                ease: [0.16, 0.88, 0.24, 1],
              }}
            >
              {SLICES.map((slice, idx) => {
                const angle = (idx + 0.5) * SLICE_DEG;
                return (
                  <div
                    key={slice.label}
                    className="wheel-slice-label"
                    style={{
                      transform: `rotate(${angle}deg) translateY(-74px)`,
                    }}
                  >
                    <span className="wheel-slice-emoji">{slice.emoji}</span>
                  </div>
                );
              })}
            </motion.div>

            <button
              type="button"
              className="wheel-center-hub"
              onClick={handleSpin}
              disabled={spinning}
              aria-label="Spin the wheel"
            >
              {spinning ? '✨' : 'SPIN'}
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {wonSlice ? (
            <motion.div
              key={wonSlice.label}
              className="wheel-result-box"
              initial={{ opacity: 0, scale: 0.9, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <span className="wheel-result-badge">
                {wonSlice.emoji} You Won: {wonSlice.label}!
              </span>
              <p className="wheel-result-desc">{wonSlice.reward}</p>
            </motion.div>
          ) : (
            <motion.p
              key="hint"
              className="wheel-idle-hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {spinning
                ? 'Spinning... good luck! 🤞✨'
                : 'Tap SPIN in the center or the button below 👇'}
            </motion.p>
          )}
        </AnimatePresence>

        <div className="wheel-actions">
          {!wonSlice ? (
            <motion.button
              type="button"
              className="btn-splash btn-shimmer"
              onClick={handleSpin}
              disabled={spinning}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
            >
              {spinning ? 'Spinning... 🎡' : 'Spin the Wheel 🎡✨'}
            </motion.button>
          ) : (
            <motion.button
              type="button"
              className="btn-splash btn-shimmer"
              onClick={onNext}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
            >
              Claim Treat &amp; Cut Cake 🎂 →
            </motion.button>
          )}
        </div>
      </motion.div>
    </div>
  );
}
