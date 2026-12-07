import { useState } from 'react';
import { motion } from 'framer-motion';
import ParticleCanvas from '../components/ParticleCanvas';

const ACTIVITIES = [
  { emoji: '🍝', name: 'Dinner & Good Food', desc: 'Great food & warm vibes' },
  { emoji: '☕', name: 'Cute Cafe Hangout', desc: 'Coffee & great talks' },
  { emoji: '🎬', name: 'Movie Plan', desc: 'Good film & popcorn' },
  { emoji: '🚗', name: 'Long Drive', desc: 'Music & sunset vibes' },
  { emoji: '🛍️', name: 'Shopping Spree', desc: 'Birthday treat day' },
  { emoji: '✨', name: 'Surprise Me', desc: 'Leave it to me 😉' },
];

const TIME_SLOTS = [
  { icon: '☀️', name: 'Morning', time: '10 – 12 PM' },
  { icon: '🌤️', name: 'Afternoon', time: '2 – 4 PM' },
  { icon: '🌅', name: 'Evening', time: '6 – 8 PM' },
  { icon: '🌙', name: 'Night', time: '8 – 10 PM' },
];

export default function RsvpPage({ onSubmit }) {
  const [selectedTimeSlot, setSelectedTimeSlot] = useState(null);
  const [selectedActivity, setSelectedActivity] = useState(null);
  const [specialNote, setSpecialNote] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleConfirm = async () => {
    setError('');
    if (!selectedActivity) {
      setError('Please choose a vibe! 🎈');
      return;
    }
    if (!selectedTimeSlot) {
      setError('Please pick a time! ⏰');
      return;
    }
    setSubmitting(true);
    try {
      await onSubmit({
        selectedActivity,
        selectedTimeSlot,
        specialNote: specialNote.trim(),
      });
    } catch {
      setError('Something went wrong 😭 try again!');
      setSubmitting(false);
    }
  };

  return (
    <div className="page theme-romantic-dark">
      <ParticleCanvas mode="petals" active={true} />

      <div className="p4-scroll">
        <div className="p4-header">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <h2 className="p4-title">Let&apos;s make this day unforgettable! ✨</h2>
            <p className="p4-sub">
              How should we celebrate your birthday today?
            </p>
          </motion.div>
        </div>

        <motion.div
          className="grid-container"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15 }}
        >
          {ACTIVITIES.map((act) => (
            <motion.div
              key={act.name}
              whileTap={{ scale: 0.96 }}
              className={`grid-card ${selectedActivity === act.name ? 'sel' : ''}`}
              onClick={() => setSelectedActivity(act.name)}
            >
              <span className="grid-emoji">{act.emoji}</span>
              <span className="grid-name">{act.name}</span>
              <span className="grid-desc">{act.desc}</span>
              {selectedActivity === act.name && (
                <motion.div
                  className="check-badge"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring' }}
                >
                  ✓
                </motion.div>
              )}
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25 }}
        >
          <p
            className="p4-sub"
            style={{
              textAlign: 'center',
              marginBottom: '12px',
              color: 'rgba(255,255,255,0.9)',
              fontWeight: '600',
            }}
          >
            When are we going? ⏰
          </p>
          <div className="time-grid">
            {TIME_SLOTS.map((slot) => (
              <motion.div
                key={slot.name}
                whileTap={{ scale: 0.96 }}
                className={`time-chip ${selectedTimeSlot === slot.name ? 'sel' : ''}`}
                onClick={() => setSelectedTimeSlot(slot.name)}
              >
                <span className="t-name">
                  {slot.icon} {slot.name}
                </span>
                <span className="t-time">{slot.time}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="rsvp-note-wrap"
        >
          <input
            type="text"
            className="rsvp-note-input"
            placeholder="Any special craving? (e.g. roses, chocolate cake 🍫)"
            value={specialNote}
            onChange={(e) => setSpecialNote(e.target.value)}
            disabled={submitting}
          />
        </motion.div>

        {error && (
          <motion.p
            className="err-msg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {error}
          </motion.p>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35 }}
          style={{ textAlign: 'center', marginTop: '4px' }}
        >
          <button
            className="btn-splash"
            onClick={handleConfirm}
            disabled={submitting}
            style={{ width: '100%', opacity: submitting ? 0.7 : 1 }}
          >
            {submitting ? 'Sending... 💌' : "That's the vibe! →"}
          </button>
        </motion.div>
      </div>
    </div>
  );
}
