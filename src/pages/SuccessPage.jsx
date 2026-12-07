import { motion } from 'framer-motion';
import ParticleCanvas from '../components/ParticleCanvas';

export default function SuccessPage({
  name,
  selectedActivity,
  selectedTimeSlot,
  specialNote,
}) {
  const firstName = name?.split(' ')[0] || 'Rohit';

  return (
    <div className="page theme-romantic-dark success-page">
      <ParticleCanvas mode="confetti" active={true} />

      <div className="splash-aura splash-aura-1" />
      <div className="splash-aura splash-aura-2" />

      <motion.div
        className="p5-content"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <motion.div
          className="check-circle"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', delay: 0.15 }}
        >
          ✓
        </motion.div>

        <motion.h2
          className="p5-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          It&apos;s a Plan! 🎉✨
        </motion.h2>

        <motion.p
          className="p5-msg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          Get ready for a super fun birthday celebration! ✨
        </motion.p>

        <motion.div
          className="vip-ticket-card"
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.5 }}
        >
          <div className="vip-ticket-header">
            <span className="vip-ticket-title">🎟️ VIP BIRTHDAY PASS</span>
            <span className="vip-badge">CONFIRMED</span>
          </div>

          <div className="vip-ticket-row">
            <span className="vip-label">Guest of Honor</span>
            <span className="vip-value">{firstName} ✨</span>
          </div>
          <div className="vip-ticket-row">
            <span className="vip-label">Date Vibe</span>
            <span className="vip-value">{selectedActivity || 'Surprise Date'}</span>
          </div>
          <div className="vip-ticket-row">
            <span className="vip-label">Time Slot</span>
            <span className="vip-value">{selectedTimeSlot || 'Evening'}</span>
          </div>
          {specialNote && (
            <div className="vip-ticket-row">
              <span className="vip-label">Special Request</span>
              <span className="vip-value">{specialNote}</span>
            </div>
          )}
        </motion.div>

        <motion.div
          className="quote-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <p className="quote-text">
            “Good times and great company make the best birthday memories.”
          </p>
          <p className="quote-author">— Happy Birthday, {firstName} 🥂</p>
        </motion.div>
      </motion.div>
    </div>
  );
}
