import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.2, delayChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const POLAROID_IMAGES = [
  {
    src: 'https://images.unsplash.com/photo-1518199266791-5375a83164ba?w=500&auto=format&fit=crop&q=60',
    alt: 'Memory 1',
    caption: 'Every moment ✨',
  },
  {
    src: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=500&auto=format&fit=crop&q=60',
    alt: 'Memory 2',
    caption: 'Together forever 💖',
  },
  {
    src: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500&auto=format&fit=crop&q=60',
    alt: 'Memory 3',
    caption: 'My favorite view 🌊',
  },
];

export default function MessagePage({ name, onNext }) {
  const firstName = name?.split(' ')[0] || 'Rohit';
  const [activeIdx, setActiveIdx] = useState(0);

  const nextSlide = () => {
    setActiveIdx((prev) => (prev + 1) % POLAROID_IMAGES.length);
  };

  const prevSlide = () => {
    setActiveIdx((prev) => (prev - 1 + POLAROID_IMAGES.length) % POLAROID_IMAGES.length);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % POLAROID_IMAGES.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="page theme-night" style={{ overflowY: 'auto', display: 'block' }}>
      <motion.div
        className="p2-content"
        variants={containerVariants}
        initial="hidden"
        animate="show"
        style={{ paddingTop: '40px', paddingBottom: '60px', margin: '0 auto' }}
      >
        <motion.div
          variants={itemVariants}
          style={{ textAlign: 'center', marginBottom: '20px' }}
        >
          <h3 className="p2-title" style={{ color: 'rgba(255,255,255,0.7)' }}>
            To the one &amp; only
          </h3>
          <h1 className="p2-name-night" style={{ color: '#fef08a' }}>
            {firstName} ✨
          </h1>
        </motion.div>

        <motion.div variants={itemVariants} className="polaroid-slider-wrap">
          <div className="polaroid-stack">
            {POLAROID_IMAGES.map((photo, idx) => {
              const offset =
                (idx - activeIdx + POLAROID_IMAGES.length) % POLAROID_IMAGES.length;
              const isFront = offset === 0;
              const isNext = offset === 1;

              const animateState = isFront
                ? {
                    x: 0,
                    y: 0,
                    scale: 1,
                    rotate: -2,
                    opacity: 1,
                    zIndex: 30,
                    filter: 'brightness(1)',
                  }
                : isNext
                  ? {
                      x: 24,
                      y: 10,
                      scale: 0.92,
                      rotate: 6,
                      opacity: 0.85,
                      zIndex: 20,
                      filter: 'brightness(0.86)',
                    }
                  : {
                      x: -24,
                      y: 16,
                      scale: 0.85,
                      rotate: -9,
                      opacity: 0.65,
                      zIndex: 10,
                      filter: 'brightness(0.72)',
                    };

              return (
                <motion.div
                  key={photo.alt}
                  className={`polaroid-card polaroid-deck-card ${isFront ? 'is-front' : ''}`}
                  initial={false}
                  animate={animateState}
                  transition={{
                    type: 'spring',
                    stiffness: 210,
                    damping: 22,
                    mass: 0.9,
                  }}
                  drag={isFront ? 'x' : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.35}
                  whileDrag={{ scale: 1.03, rotate: 2 }}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -45) nextSlide();
                    else if (info.offset.x > 45) prevSlide();
                  }}
                  onClick={() => {
                    if (isFront) nextSlide();
                  }}
                >
                  <div className="polaroid-img-frame">
                    <motion.img
                      src={photo.src}
                      alt={photo.alt}
                      animate={{ scale: isFront ? 1.06 : 1 }}
                      transition={{ duration: 3.5, ease: 'easeOut' }}
                    />
                  </div>
                  <div className="polaroid-caption">{photo.caption}</div>
                  {isFront && (
                    <motion.div
                      className="heart-badge"
                      initial={{ scale: 0, rotate: -20 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 16 }}
                    >
                      ❤️
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </div>

          <div className="polaroid-dots">
            {POLAROID_IMAGES.map((_, idx) => (
              <button
                key={idx}
                type="button"
                className={`polaroid-dot ${idx === activeIdx ? 'active' : ''}`}
                onClick={() => setActiveIdx(idx)}
                aria-label={`Show photo ${idx + 1}`}
              />
            ))}
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="paper-stack">
          <div className="paper-layer" />
          <div className="paper-layer" />
          <div className="paper-content">
            <p className="letter-text">
              My dearest {firstName},
              <br />
              <br />
              Happy Birthday to my entire world! The day you were born was the
              best day in history, because the universe was making my soulmate. 🥰
              <br />
              <br />
              You are my peace, my home, and the most gorgeous girl I&apos;ve ever
              laid eyes on. Every second with you feels like a dream I never want
              to wake up from. I promise to love you, annoy you, and spoil you
              today and every single day.
              <br />
              <br />
              I love you endlessly and beyond the stars. ❤️
            </p>
            <div className="letter-sign">Forever yours, 🤍</div>
          </div>
        </motion.div>

        <motion.div
          variants={itemVariants}
          style={{
            marginTop: '40px',
            marginBottom: '50px',
            display: 'flex',
            justifyContent: 'center',
            width: '100%',
          }}
        >
          <button
            className="btn-primary"
            onClick={onNext}
            style={{
              padding: '0',
              width: '50px',
              height: '50px',
              borderRadius: '50%',
              background: '#fff',
              color: 'var(--text-dark)',
              border: 'none',
              boxShadow: '0 4px 15px rgba(255,255,255,0.2)',
              fontSize: '1.2rem',
            }}
          >
            ↓
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
}
