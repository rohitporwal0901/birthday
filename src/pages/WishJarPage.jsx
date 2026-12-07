import { useState } from 'react';
import { motion } from 'framer-motion';
import { saveWish } from '../services/firebase';

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function WishJarPage({ onNext }) {
  const [wish, setWish] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!wish.trim()) return;
    setSaving(true);
    try {
      await saveWish(wish);
    } catch (err) {
      console.error('Error saving wish', err);
    }
    onNext();
  };

  return (
    <div className="page theme-night">
      <motion.div
        className="p1-content"
        variants={containerVariants}
        initial="hidden"
        animate="show"
        style={{ gap: '10px', maxWidth: '400px' }}
      >
        <motion.div variants={itemVariants}>
          <h2 className="p1-title" style={{ color: 'white', fontSize: '2.2rem' }}>
            Make a Wish ✨
          </h2>
        </motion.div>

        <motion.p
          className="p1-subtitle"
          variants={itemVariants}
          style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '10px' }}
        >
          Close your eyes and make a wish
          <br />
          I&apos;ll keep it safe in my heart 💖
        </motion.p>

        <motion.div
          variants={itemVariants}
          style={{ width: '100%', display: 'flex', justifyContent: 'center' }}
        >
          <form onSubmit={handleSubmit} className="wish-input-container">
            <input
              type="text"
              className="wish-input"
              placeholder="Type your wish here..."
              value={wish}
              onChange={(e) => setWish(e.target.value)}
              disabled={saving}
            />
            <button
              type="submit"
              className="wish-submit-btn"
              disabled={saving || !wish.trim()}
            >
              ♥
            </button>
          </form>
        </motion.div>
      </motion.div>
    </div>
  );
}
