import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.2, delayChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const HANGING_PHOTOS = [
  {
    src: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=500&auto=format&fit=crop&q=60',
    alt: 'Memory 1',
    tilt: -4,
  },
  {
    src: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=500&auto=format&fit=crop&q=60',
    alt: 'Memory 2',
    tilt: 3,
  },
  {
    src: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=500&auto=format&fit=crop&q=60',
    alt: 'Memory 3',
    tilt: -3,
  },
  {
    src: 'https://images.unsplash.com/photo-1474552226712-ac0f0961a954?w=500&auto=format&fit=crop&q=60',
    alt: 'Memory 4',
    tilt: 4,
  },
];

function formatTime(sec) {
  if (!sec || Number.isNaN(sec)) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export default function MemoriesPage({ onNext }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef(null);
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = true;
      videoRef.current.play().catch(() => {});
    }
  }, []);

  const toggleAudio = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    }
  };

  const handleAudioEnded = () => {
    setIsPlaying(false);
    onNext();
  };

  const seriesItems = [...HANGING_PHOTOS, ...HANGING_PHOTOS];

  return (
    <div
      className="page theme-night memories-dark"
      style={{ overflowY: 'auto', display: 'block' }}
    >
      <audio
        ref={audioRef}
        src="/assets/memory-song.wav"
        preload="metadata"
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onEnded={handleAudioEnded}
      />

      <div className="string-lights-wrap">
        <div className="wire" />
        <div className="string-lights">
          {Array.from({ length: 7 }).map((_, i) => (
            <div
              key={i}
              className="light-bulb"
              style={{
                animationDelay: `${i * 0.3}s`,
                marginTop: i % 2 === 0 ? '5px' : '12px',
              }}
            />
          ))}
        </div>
      </div>

      <motion.div
        className="p2-content"
        variants={containerVariants}
        initial="hidden"
        animate="show"
        style={{ paddingTop: '50px', paddingBottom: '78px', margin: '0 auto' }}
      >
        <motion.div variants={itemVariants} style={{ textAlign: 'center' }}>
          <h2 className="p4-title memories-title" style={{ fontSize: '2.1rem' }}>
            Our Memories
          </h2>
          <p className="p4-sub memories-sub" style={{ fontSize: '0.92rem' }}>
            Little moments &amp; good vibes ✨
          </p>
        </motion.div>

        <motion.div variants={itemVariants} className="hanging-series-viewport">
          <div className="hanging-series-wire" />
          <motion.div
            className="hanging-series-track"
            animate={{ x: ['0%', '-50%'] }}
            transition={{
              repeat: Infinity,
              duration: 14,
              ease: 'linear',
            }}
          >
            {seriesItems.map((photo, idx) => (
              <motion.div
                key={`${photo.alt}-${idx}`}
                className="hanging-polaroid hanging-series-card"
                animate={{
                  rotate: [photo.tilt - 2, photo.tilt + 2, photo.tilt - 2],
                  y: idx % 2 === 0 ? [0, 4, 0] : [4, 0, 4],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 3.2 + (idx % 3) * 0.5,
                  ease: 'easeInOut',
                }}
              >
                <div className="clip" />
                <img src={photo.src} alt={photo.alt} />
                <span
                  style={{
                    position: 'absolute',
                    bottom: '-5px',
                    right: '5px',
                    fontSize: '1rem',
                  }}
                >
                  ❤️
                </span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div variants={itemVariants} className="main-memory">
          <div className="main-memory-video">
            <video
              ref={videoRef}
              src="https://assets.mixkit.co/videos/42262/42262-720.mp4"
              poster="https://images.unsplash.com/photo-1474552226712-ac0f0961a954?w=500&auto=format&fit=crop&q=60"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
            />
          </div>
          <p
            style={{
              fontFamily: "'Dancing Script', cursive",
              fontSize: '1.5rem',
              textAlign: 'center',
              marginTop: '10px',
              color: 'var(--text-dark)',
            }}
          >
            Happy Birthday! ❤️
          </p>
        </motion.div>

        <motion.div variants={itemVariants} className="audio-player-card">
          <p className="audio-text">
            Here&apos;s to great music, good vibes
            <br />
            &amp; fun times ahead ✨
          </p>
          <div className="audio-controls">
            <button
              className="play-btn"
              onClick={toggleAudio}
              aria-label={isPlaying ? 'Pause song' : 'Play song'}
            >
              {isPlaying ? '⏸' : '▶'}
            </button>
            <div className="waveform">
              {Array.from({ length: 20 }).map((_, i) => (
                <div key={i} className={`wave-bar ${isPlaying ? 'active' : ''}`} />
              ))}
            </div>
            <span className="audio-time">
              {formatTime(currentTime)}
              {duration ? ` / ${formatTime(duration)}` : ''}
            </span>
          </div>
          <p className="audio-status-hint">
            {isPlaying
              ? 'Playing... next surprise unlocks when the song ends ✨'
              : 'Tap ▶ to play the song & unlock the next page ✨'}
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
