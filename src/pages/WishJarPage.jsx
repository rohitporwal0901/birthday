import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { saveWish } from '../services/firebase';
import ParticleCanvas from '../components/ParticleCanvas';

const QUICK_WISHES = [
  'Lots of laughter & good vibes ☕✨',
  'An awesome getaway trip ✈️🌍',
  'A fun shopping spree 🛍️🎉',
  'More memorable hangouts 🥂✨',
];

export default function WishJarPage({ onNext }) {
  const [wish, setWish] = useState('');
  const [saving, setSaving] = useState(false);
  const [sealed, setSealed] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!wish.trim() || saving || sealed) return;
    setSaving(true);
    try {
      await saveWish(wish.trim());
    } catch (err) {
      console.error('Error saving wish', err);
    }
    setSealed(true);
    setTimeout(() => {
      onNext();
    }, 1500);
  };

  return (
    <div className="page theme-night wishjar-page">
      <ParticleCanvas mode={sealed ? 'confetti' : 'petals'} active={true} />

      <motion.div
        className="wishjar-glass-card"
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55 }}
      >
        <motion.div
          className={`wishjar-orb ${sealed ? 'sealed' : ''}`}
          animate={
            sealed
              ? { scale: [1, 1.25, 1], rotate: [0, 8, -8, 0] }
              : { y: [0, -6, 0] }
          }
          transition={{
            duration: sealed ? 0.65 : 3.2,
            repeat: sealed ? 0 : Infinity,
            ease: 'easeInOut',
          }}
        >
          {sealed ? '🌟' : '🪄'}
        </motion.div>

        <div className="splash-tag">
          <span className="splash-tag-dot" />
          {sealed ? 'Wish Locked in the Jar ✨' : 'The Midnight Wish Jar ✨'}
        </div>

        <h2 className="wishjar-title">
          {sealed ? 'Your Wish is Safe! 💫' : 'Make a Birthday Wish'}
        </h2>

        <p className="wishjar-subtitle">
          {sealed
            ? 'Hope this wish comes true really soon! 🌟'
            : 'Close your eyes, pick a vibe or type your birthday wish — sending good energy your way ✨'}
        </p>

        {!sealed && (
          <>
            <div className="wish-chips-wrap">
              {QUICK_WISHES.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  className={`wish-chip ${wish === chip ? 'active' : ''}`}
                  onClick={() => setWish(chip)}
                >
                  {chip}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="wish-form-modern">
              <div className="wish-input-container wish-input-modern">
                <input
                  type="text"
                  className="wish-input"
                  placeholder="Type your birthday wish..."
                  value={wish}
                  onChange={(e) => setWish(e.target.value)}
                  disabled={saving}
                />
                <motion.button
                  type="submit"
                  className="wish-submit-btn"
                  disabled={saving || !wish.trim()}
                  whileTap={{ scale: 0.9 }}
                >
                  {saving ? '✨' : '♥'}
                </motion.button>
              </div>
            </form>
          </>
        )}

        <AnimatePresence>
          {sealed && (
            <motion.div
              className="wish-sealed-badge"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              ✨ Wish Sealed ✨
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
