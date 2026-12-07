import { useState } from 'react';
import { motion } from 'framer-motion';
import ParticleCanvas from '../components/ParticleCanvas';

const COUPONS = [
  {
    id: 'argument',
    emoji: '🏆',
    title: 'Win Any Argument Pass',
    desc: 'Valid anytime — even when I am clearly right 😌',
  },
  {
    id: 'dessert',
    emoji: '🍨',
    title: 'Midnight Ice-Cream Run',
    desc: 'Zero excuses. Say the word and we go 🚗💨',
  },
  {
    id: 'coffee',
    emoji: '☕',
    title: 'Free Coffee & Dessert Treat',
    desc: 'Whenever you crave something sweet ✨',
  },
  {
    id: 'dj',
    emoji: '🎶',
    title: '100% Car DJ Rights',
    desc: 'Your playlist rules our next drive 🚗✨',
  },
];

export default function CouponPage({ onNext }) {
  const [claimed, setClaimed] = useState([]);

  const toggleClaim = (id) => {
    setClaimed((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const allClaimed = claimed.length === COUPONS.length;

  return (
    <div className="page theme-romantic-dark coupon-page">
      <ParticleCanvas mode={allClaimed ? 'confetti' : 'petals'} active={true} />
      <div className="splash-aura splash-aura-1" />
      <div className="splash-aura splash-aura-2" />

      <div className="p4-scroll">
        <motion.div
          className="p4-header"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="splash-tag" style={{ marginBottom: '12px' }}>
            <span className="splash-tag-dot" />
            Birthday VIP Perks 🎟️
          </div>
          <h2 className="p4-title">Your Birthday Perks 🎟️</h2>
          <p className="p4-sub">
            Tap to claim your official birthday vouchers (no expiry date 😉)
          </p>
        </motion.div>

        <div className="coupon-list">
          {COUPONS.map((c, idx) => {
            const isClaimed = claimed.includes(c.id);
            return (
              <motion.button
                key={c.id}
                type="button"
                className={`coupon-card ${isClaimed ? 'claimed' : ''}`}
                onClick={() => toggleClaim(c.id)}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.08 }}
                whileTap={{ scale: 0.97 }}
              >
                <div className="coupon-emoji">{c.emoji}</div>
                <div className="coupon-info">
                  <span className="coupon-title">{c.title}</span>
                  <span className="coupon-desc">{c.desc}</span>
                </div>
                <span className={`coupon-stamp ${isClaimed ? 'claimed' : ''}`}>
                  {isClaimed ? 'CLAIMED ✓' : 'TAP'}
                </span>
              </motion.button>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35 }}
          style={{ marginTop: '6px' }}
        >
          <button
            type="button"
            className="btn-splash btn-shimmer"
            onClick={onNext}
          >
            {claimed.length > 0
              ? `Keep ${claimed.length} Coupon${claimed.length > 1 ? 's' : ''} & Continue →`
              : 'Continue to Cake 🎂 →'}
          </button>
        </motion.div>
      </div>
    </div>
  );
}
