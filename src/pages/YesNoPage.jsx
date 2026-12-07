import { useState, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ParticleCanvas from '../components/ParticleCanvas';

const NO_LABELS = [
  'No way! 🥺',
  'Nice try 😅',
  'Too slow! 💨',
  'Not an option 🙅‍♀️',
  'Still trying? 🤭',
];

const REACTION_MESSAGES = [
  '',
  'Wait — it jumped!! 😭',
  'You really thought you could tap No? 😏',
  'Look how big the Yes button is getting 👀✨',
  'Almost! (not really) 😂',
  'Okay, the No button left the chat 🏃‍♂️💨',
];

const MOOD_EMOJIS = ['💌', '🥺', '😭', '😏', '🤭', '💖'];

const ZONE_HEIGHT = 78;
const BTN_HEIGHT = 42;
const BTN_WIDTH = 144;

export default function YesNoPage({ name, onYes }) {
  const zoneRef = useRef(null);
  const [pos, setPos] = useState({ x: 68, y: 18 });
  const [noText, setNoText] = useState('No thanks 😅');
  const [tries, setTries] = useState(0);
  const [accepted, setAccepted] = useState(false);

  const firstName = name?.split(' ')[0] || 'Rohit';

  const dodgeNo = useCallback(() => {
    const zoneWidth = zoneRef.current?.clientWidth || 280;
    const maxX = Math.max(0, zoneWidth - BTN_WIDTH);
    const maxY = Math.max(0, ZONE_HEIGHT - BTN_HEIGHT);

    setPos((prev) => {
      let nextX = Math.random() * maxX;
      let nextY = Math.random() * maxY;
      if (Math.abs(nextX - prev.x) < 40 && maxX > 60) {
        nextX = prev.x > maxX / 2 ? Math.random() * (maxX * 0.4) : maxX * 0.6 + Math.random() * (maxX * 0.4);
      }
      return { x: nextX, y: nextY };
    });

    setTries((prev) => {
      const next = prev + 1;
      setNoText(NO_LABELS[next % NO_LABELS.length]);
      return next;
    });
  }, []);

  const handleYesClick = () => {
    if (accepted) return;
    setAccepted(true);
    setTimeout(() => {
      onYes();
    }, 550);
  };

  const noHidden = tries >= 5;
  const yesScale = 1 + Math.min(tries * 0.05, 0.22);
  const noScale = Math.max(0.76, 1 - tries * 0.05);
  const reactionMsg =
    REACTION_MESSAGES[Math.min(tries, REACTION_MESSAGES.length - 1)];
  const moodEmoji = accepted
    ? '🥰'
    : MOOD_EMOJIS[Math.min(tries, MOOD_EMOJIS.length - 1)];

  return (
    <div className="page theme-romantic-dark yesno-page">
      <ParticleCanvas mode={accepted ? 'confetti' : 'petals'} active={true} />

      <div className="splash-aura splash-aura-1" />
      <div className="splash-aura splash-aura-2" />

      <div className="p3-wrap">
        <motion.div
          className="yesno-glass-card p3-content"
          initial={{ opacity: 0, scale: 0.94, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            key={moodEmoji}
            className="yesno-badge-icon"
            initial={{ scale: 0.8, rotate: -10 }}
            animate={{
              scale: [1, 1.08, 1],
              rotate: [0, 5, -5, 0],
            }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            {moodEmoji}
          </motion.div>

          <h2 className="yesno-question">
            <span className="yesno-name-highlight">{firstName}</span>, would you
            like to go on a fun birthday hangout with me? ✨
          </h2>

          <p className="p3-hint" style={{ marginBottom: '2px' }}>
            (spoiler: it&apos;s your birthday, so no excuses 😉)
          </p>

          <AnimatePresence mode="wait">
            {reactionMsg && (
              <motion.p
                key={reactionMsg}
                className="p3-shake"
                initial={{ opacity: 0, y: -6, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
              >
                {reactionMsg}
              </motion.p>
            )}
          </AnimatePresence>

          <div className="yesno-actions">
            <motion.button
              className="btn-splash yesno-yes-btn"
              onClick={handleYesClick}
              animate={{ scale: accepted ? 1.06 : yesScale }}
              whileHover={{ scale: yesScale + 0.03 }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 280, damping: 18 }}
            >
              {accepted ? 'Yay!! Going to be fun 🎉✨' : 'Yes! Let’s do it ✨'}
            </motion.button>

            {!noHidden && (
              <div
                ref={zoneRef}
                className="no-btn-zone"
                style={{ height: ZONE_HEIGHT }}
              >
                <motion.button
                  type="button"
                  className="btn-no yesno-no-btn"
                  onMouseEnter={dodgeNo}
                  onTouchStart={dodgeNo}
                  onClick={dodgeNo}
                  animate={{ x: pos.x, y: pos.y, scale: noScale }}
                  transition={{
                    type: 'spring',
                    stiffness: 360,
                    damping: 18,
                    mass: 0.75,
                  }}
                  style={{ top: 0, left: 0, width: BTN_WIDTH }}
                >
                  {noText}
                </motion.button>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
