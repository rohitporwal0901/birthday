import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ParticleCanvas from '../components/ParticleCanvas';

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15, delayChildren: 0.15 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const BURST_PARTICLES = [
  { emoji: '💖', x: -95, y: -155, delay: 0.15, scale: 1.2 },
  { emoji: '✨', x: 92, y: -145, delay: 0.2, scale: 1.1 },
  { emoji: '💕', x: -55, y: -190, delay: 0.28, scale: 1.0 },
  { emoji: '🌸', x: 60, y: -185, delay: 0.32, scale: 1.05 },
  { emoji: '❤️', x: 0, y: -210, delay: 0.24, scale: 1.25 },
  { emoji: '✨', x: -120, y: -95, delay: 0.35, scale: 0.9 },
  { emoji: '💫', x: 118, y: -90, delay: 0.38, scale: 0.95 },
];

export default function EnvelopePage({ onNext }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => {
    if (isOpen) return;
    setIsOpen(true);
    setTimeout(() => {
      onNext();
    }, 2800);
  };

  return (
    <div className="page theme-romantic-dark envelope-page">
      <ParticleCanvas mode={isOpen ? 'confetti' : 'petals'} active={true} />
      <div className="splash-aura splash-aura-1" />
      <div className="splash-aura splash-aura-2" />

      <motion.div className="p1-content" style={{ gap: '10px' }}>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '4px',
            marginBottom: '12px',
          }}
        >
          <motion.div variants={itemVariants}>
            <h2
              className="p1-title"
              style={{
                fontSize: '1.75rem',
                fontFamily: "'Playfair Display', serif",
                fontWeight: 700,
                color: '#fef08a',
              }}
            >
              A special gift for you 💝
            </h2>
          </motion.div>
          <motion.p
            className="p1-subtitle"
            variants={itemVariants}
            style={{
              color: 'rgba(255,255,255,0.75)',
              fontSize: '0.9rem',
              marginBottom: '6px',
            }}
          >
            Not material... just good vibes &amp; warm wishes ✨
          </motion.p>
        </motion.div>

        <motion.div
          className="env-stage"
          animate={
            isOpen
              ? { y: 18, scale: 1.03, rotate: 0 }
              : { y: [0, -10, 0], rotate: [-1, 1, -1] }
          }
          transition={
            isOpen
              ? { type: 'spring', stiffness: 180, damping: 18 }
              : { duration: 4, repeat: Infinity, ease: 'easeInOut' }
          }
        >
          <div className={`env-magic-aura ${isOpen ? 'is-open' : ''}`} />

          <AnimatePresence>
            {isOpen &&
              BURST_PARTICLES.map((p, idx) => (
                <motion.span
                  key={idx}
                  className="env-burst-particle"
                  initial={{ opacity: 0, x: 0, y: 0, scale: 0.3 }}
                  animate={{
                    opacity: [0, 1, 1, 0],
                    x: p.x,
                    y: p.y,
                    scale: [0.4, p.scale, p.scale * 0.9],
                    rotate: [0, idx % 2 === 0 ? 18 : -18],
                  }}
                  transition={{
                    duration: 1.8,
                    delay: p.delay,
                    ease: 'easeOut',
                  }}
                >
                  {p.emoji}
                </motion.span>
              ))}
          </AnimatePresence>

          <div
            className={`css-env-wrapper ${isOpen ? 'is-open' : ''}`}
            onClick={handleOpen}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') handleOpen();
            }}
            aria-label="Open love envelope"
          >
            <div className="css-env-back" />

            <div className="css-env-flap">
              <div className="flap-front" />
              <div className="flap-back" />
              <div className="seal-heart">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              </div>
            </div>

            <div className="css-env-letter">
              <div className={`letter-instruction ${isOpen ? 'hidden' : ''}`}>
                Click to open
                <br />
                your surprise ♡
              </div>
              <div className={`letter-msg ${isOpen ? 'visible' : ''}`}>
                So glad we met!
                <br />
                Happy Birthday ♡
                <div className="letter-heart">✨</div>
              </div>
            </div>

            <div className="css-env-front">
              <div className="env-part env-left" />
              <div className="env-part env-right" />
              <div className="env-part env-bottom" />
            </div>
          </div>
        </motion.div>

        <AnimatePresence>
          {!isOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.7 } }}
              exit={{ opacity: 0, transition: { duration: 0.4 } }}
              className="pulse-tap"
              style={{
                marginTop: '14px',
                fontSize: '0.9rem',
                color: 'rgba(255,255,255,0.82)',
              }}
            >
              Tap the envelope ✨
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
