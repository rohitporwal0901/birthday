import { motion } from 'framer-motion';
import ParticleCanvas from '../components/ParticleCanvas';

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14, delayChildren: 0.15 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function SplashPage({ name, onNext }) {
  const firstName = name?.split(' ')[0] || 'Rohit';

  return (
    <div className="page theme-romantic-dark splash-page">
      <ParticleCanvas mode="petals" active={true} />

      <div className="splash-aura splash-aura-1" />
      <div className="splash-aura splash-aura-2" />

      <motion.div
        className="splash-glass-card"
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
        <motion.div variants={itemVariants}>
          <div className="splash-tag">
            <span className="splash-tag-dot" />
            A little birthday surprise, just for you ✨
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="splash-heading-group">
          <h1 className="splash-title">Happy Birthday,</h1>
          <h2 className="splash-name-row">
            <span className="splash-name-gradient">{firstName}!</span>{' '}
            <span className="splash-cake-emoji" aria-hidden="true">
              🎂
            </span>
          </h2>
        </motion.div>

        <motion.p className="splash-subtitle" variants={itemVariants}>
          Wishing you the happiest birthday! Ready to unwrap a few fun little
          surprises made just for you? 🎉✨
        </motion.p>

        <motion.div
          className="splash-gift-wrap"
          variants={itemVariants}
          whileHover={{ scale: 1.07 }}
          whileTap={{ scale: 0.94 }}
          onClick={onNext}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') onNext();
          }}
          aria-label="Tap gift box to open surprise"
        >
          <div className="splash-gift-glow" />
          <div className="splash-gift-emoji anim-float">🎁</div>
        </motion.div>

        <motion.div variants={itemVariants} style={{ width: '100%' }}>
          <motion.button
            className="btn-splash"
            onClick={onNext}
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.96 }}
          >
            <span>Open Your Surprise</span>
            <span className="btn-splash-arrow">→</span>
          </motion.button>
        </motion.div>
      </motion.div>
    </div>
  );
}
